// Turns a garment around to show its back (StoreRack.astro).
// While it turns, a WebGL cloth stands in for the pictures: the hanger leads, the twist travels down the fabric, and the
// hem and sleeves catch up. At rest the cloth lies flat and matches the pictures exactly, so the swap can't be seen.

const RINGS = 9; // the cloth's twist is tracked at this many heights, top to hem
const TURN = 2; // seconds the hanger takes to turn
const STIFF = 800, DRAG = 7, INNER = 20; // how fast the twist runs down the cloth, and what calms it
const COLS = 44, ROWS = 36;

const VERT = `#version 300 es
in vec2 p; out vec2 uv; out vec3 n; out float mid;
uniform float A[${RINGS}]; uniform float W[${RINGS}];
uniform vec2 view; uniform vec4 box; uniform vec2 axis; uniform float side; uniform int part; uniform sampler2D puff;
float ring(float a[${RINGS}], float v) { float f = clamp(v, 0., 1.) * ${RINGS - 1}.; int i = int(min(f, ${RINGS - 2}.)); return mix(a[i], a[i + 1], f - float(i)); }
vec3 cloth(vec2 q) {
  float w = box.z, x = box.x + q.x * w - axis.x, r = (q.x - .5) * 2.;
  float turn = ring(A, q.y) - .085 * ring(W, q.y) * r * r * (.4 + .6 * q.y); // the outer edges trail
  float open = pow(sin(turn), 2.); // flat when square to us, full when edge-on
  float full = smoothstep(.22, 1., textureLod(puff, clamp(q, 0., 1.), 0.).r); // 0 along the seams, 1 in the middle of the body
  float z = side * open * w * full * (.13 + .02 * q.y * sin(r * 11. + side));
  return vec3(x * cos(turn) + z * sin(turn), box.y + q.y * box.w, z * cos(turn) - x * sin(turn));
}
void main() {
  vec3 at;
  if (part == 1) { // hanger: the hook stays on the rail, the arms swivel under it
    float a = p.y > .5 ? A[0] : 0., x = box.x + p.x * box.z - axis.x;
    at = vec3(x * cos(a), box.y + p.y * box.w, -x * sin(a)); n = vec3(0., 0., 1.);
  } else {
    at = cloth(p);
    n = normalize(cross(cloth(p + vec2(.01, 0.)) - cloth(p - vec2(.01, 0.)), cloth(p + vec2(0., .01)) - cloth(p - vec2(0., .01)))) * side;
  }
  uv = p; mid = textureLod(puff, p, 0.).r;
  float far = view.y * 4.;
  vec2 c = vec2(axis.x, axis.y) + vec2(at.x, at.y - axis.y) * far / (far - at.z);
  gl_Position = vec4(c / view * 2. - 1., 0., 1.); gl_Position.y *= -1.;
}`;
const FRAG = `#version 300 es
precision highp float; precision highp int;
in vec2 uv; in vec3 n; in float mid; out vec4 o;
uniform sampler2D tex, neck; uniform float side, neckV; uniform int part; uniform float A0;
void main() {
  vec2 t = side < 0. ? vec2(1. - uv.x, uv.y) : uv;
  if (part == 1) { o = texture(tex, uv); return; }
  vec3 N = normalize(n);
  vec4 c = texture(tex, t);
  if (part == 3) { // side seams: thin layers that close the gap between front and back
    if (mid > .8) discard;
    o = vec4(.075, .07, .066, 1.) * texture(tex, vec2(1. - uv.x, uv.y)).a * min(1., pow(sin(A0), 2.) * 9.);
    return;
  }
  if (part == 0) { // inside of the garment, seen through the neck
    if (N.z > 0.) discard;
    o = vec4(vec3(.05, .042, .038), 1.) * c.a * min(1., pow(sin(A0), 2.) * 9.);
    if (side < 0. && uv.y < neckV) { vec4 k = texture(neck, vec2(uv.x, uv.y / neckV)); o = k + o * (1. - k.a); }
    return;
  }
  if (N.z <= 0.) discard;
  vec3 L = normalize(vec3(-.32, -.25, .9));
  float lit = clamp(dot(N, L) / L.z, .62, 1.35);
  float rim = pow(1. - N.z, 2.5);
  o = vec4(c.rgb * lit + vec3(1., .42, .12) * rim * .06 * c.a, c.a); // firelight from the wall catches the edge
}`;

/** How far each spot of the garment can stand away from its hanger: nothing at the side and shoulder seams, most mid-body. */
function puffMap(back: HTMLImageElement) {
  const N = 96, R = N * 0.24, c = document.createElement('canvas');
  c.width = c.height = N;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.translate(N, 0); g.scale(-1, 1); g.drawImage(back, 0, 0, N, N); // the back has no neck hole, so its outline is whole
  const a = g.getImageData(0, 0, N, N).data, out = new ImageData(N, N);
  const solid = (x: number, y: number) => x >= 0 && x < N && y >= 0 && (y >= N || a[(Math.min(y, N - 1) * N + x) * 4 + 3] > 128);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let d = 0;
    if (solid(x, y)) {
      let l = 0, r = 0, t = 0; // the hem is open, so it doesn't pinch
      while (l < R && solid(x - l - 1, y)) l++;
      while (r < R && solid(x + r + 1, y)) r++;
      while (t < R && solid(x, y - t - 1)) t++;
      d = Math.min(l, r, t) / R;
    }
    out.data.set([255 * Math.sqrt(Math.max(0, 1 - (1 - Math.min(d, 1)) ** 2)), 0, 0, 255], (y * N + x) * 4);
  }
  g.setTransform(1, 0, 0, 1, 0, 0); g.putImageData(out, 0, 0);
  const soft = document.createElement('canvas'); // shrinking it smooths out the steps
  soft.width = soft.height = 32;
  soft.getContext('2d')!.drawImage(c, 0, 0, 32, 32);
  return soft;
}

type Parts = { front: HTMLImageElement; back: HTMLImageElement; neck?: HTMLImageElement | null; hanger?: HTMLImageElement | null };
type Box = [x: number, y: number, w: number, h: number];

/** Where a picture sits inside its host, before any swinging. Rack pictures are centred with translateX(-50%). */
const place = (el: HTMLElement, centred: boolean): Box => [el.offsetLeft - (centred ? el.offsetWidth / 2 : 0), el.offsetTop, el.offsetWidth, el.offsetHeight];

function stage(host: HTMLElement, { front, back, neck, hanger }: Parts) {
  const at = place(front, !!hanger), pad = at[2] * 0.12;
  const x0 = at[0] - pad, y0 = Math.min(0, at[1]) - 4, w = at[2] + pad * 2, h = at[1] + at[3] + pad - y0;
  const canvas = document.createElement('canvas');
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  canvas.className = 'turning'; canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = `left:${x0}px;top:${y0}px;width:${w}px;height:${h}px;transform-origin:50% ${at[1] - y0}px`;
  const gl = canvas.getContext('webgl2', { antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);
  const u = (name: string) => gl.getUniformLocation(prog, name);

  const quads: number[] = [];
  const cell = (a: number, b: number, c: number, d: number) => quads.push(a, b, c, b, a, d, c, b, c, d, a, d);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) cell(c / COLS, r / ROWS, (c + 1) / COLS, (r + 1) / ROWS);
  const count = quads.length / 2;
  cell(0, 0, 1, 0.5); cell(0, 0.5001, 1, 1); // hanger: hook, arms
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(quads), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(prog, 'p');
  gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  const texture = (src: TexImageSource | null) => {
    const t = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (src) { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src); gl.generateMipmap(gl.TEXTURE_2D); }
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, src ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  };
  let hangerPic: HTMLCanvasElement | null = null;
  if (hanger) { // the hanger is an SVG: draw it at screen size first so it stays sharp
    hangerPic = document.createElement('canvas');
    hangerPic.width = Math.round(hanger.offsetWidth * dpr); hangerPic.height = Math.round(hanger.offsetHeight * dpr);
    hangerPic.getContext('2d')!.drawImage(hanger, 0, 0, hangerPic.width, hangerPic.height);
  }
  const tex = { front: texture(front), back: texture(back), neck: texture(neck ?? null), hanger: texture(hangerPic), puff: texture(puffMap(back)) };
  const local = ([x, y, bw, bh]: Box): Box => [x - x0, y - y0, bw, bh];
  const garment = local(at), arms = hanger && local(place(hanger, true));
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.uniform2f(u('view'), w, h);
  gl.uniform2f(u('axis'), (hanger ? host.offsetWidth / 2 : at[0] + at[2] / 2) - x0, garment[1] + garment[3] / 2);
  gl.uniform1i(u('tex'), 0); gl.uniform1i(u('neck'), 1); gl.uniform1i(u('puff'), 2);
  gl.uniform1f(u('neckV'), neck ? neck.offsetHeight / at[3] : 0);
  gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, tex.puff);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tex.neck); gl.activeTexture(gl.TEXTURE0);
  const U = { A: u('A'), W: u('W'), A0: u('A0'), box: u('box'), side: u('side'), part: u('part') };

  const cloth = (part: number) => {
    gl.uniform1i(U.part, part); gl.uniform4fv(U.box, garment);
    for (const [side, t] of [[1, tex.front], [-1, tex.back]] as const) {
      gl.uniform1f(U.side, side); gl.bindTexture(gl.TEXTURE_2D, t); gl.drawArrays(gl.TRIANGLES, 0, count);
    }
  };
  return {
    canvas,
    draw(angle: Float32Array, speed: Float32Array) {
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1fv(U.A, angle); gl.uniform1fv(U.W, speed); gl.uniform1f(U.A0, angle[0]);
      gl.uniform1i(U.part, 3); gl.uniform4fv(U.box, garment); gl.bindTexture(gl.TEXTURE_2D, tex.back);
      for (let i = -4; i <= 4; i++) { gl.uniform1f(U.side, i / 4.5 + 0.001); gl.drawArrays(gl.TRIANGLES, 0, count); }
      cloth(0);
      if (arms) {
        gl.uniform1i(U.part, 1); gl.uniform4fv(U.box, arms); gl.uniform1f(U.side, 1);
        gl.bindTexture(gl.TEXTURE_2D, tex.hanger); gl.drawArrays(gl.TRIANGLES, count, 12);
      }
      cloth(2);
    },
    lost: () => gl.isContextLost(),
    end() { canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
}

/** Lets a garment be turned around by its button, and by clicking the garment itself unless that's a link. `host` gets .is-back when the back faces us. */
export function flip(host: HTMLElement, button: HTMLButtonElement, parts: Parts, onTurn = () => {}) {
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const label = button.querySelector<HTMLElement>('[data-label]')!;
  const angle = new Float32Array(RINGS), speed = new Float32Array(RINGS);
  let toBack = false, busy = false, from = 0, push = 0, start = 0, end = 0, goal = 0, clock = 0;

  const ready = () => Promise.all([parts.front, parts.back, parts.neck, parts.hanger].map((i) => { if (!i) return; i.loading = 'eager'; return i.decode(); }));

  async function turn() {
    toBack = !toBack;
    button.setAttribute('aria-pressed', String(toBack));
    label.textContent = toBack ? 'See the front' : 'See the back';
    // Always carries on the same way round; a change of mind halfway turns it back.
    from = angle[0]; push = speed[0]; clock = 0;
    if (busy) { goal = goal === end ? start : end; return; }
    start = angle[0]; goal = end = start + Math.PI;
    busy = true;
    const rest = () => { host.classList.toggle('is-back', toBack); angle.fill(toBack ? Math.PI : 0); speed.fill(0); busy = false; };
    if (calm.matches) return rest();
    try { await ready(); } catch { return rest(); }
    const show = stage(host, parts);
    if (!show) return rest();
    show.draw(angle, speed);
    host.append(show.canvas);
    host.classList.add('is-turning');
    onTurn();
    let last = performance.now();
    const done = () => { rest(); host.classList.remove('is-turning'); show.end(); };
    const tick = (now: number) => {
      // The first frame can carry a time from just before the click: nothing to move yet.
      if (now <= last) { requestAnimationFrame(tick); return; }
      const dt = Math.min((now - last) / 1000, 0.1), steps = Math.ceil(dt / 0.004), h = dt / steps;
      last = now;
      for (let s = 0; s < steps; s++) {
        clock += h;
        const t = Math.min(clock / TURN, 1), e = t * t * t * (t * (6 * t - 15) + 10); // eases in and out, no jerk
        const lead = from + (goal - from) * e + push * TURN * t * (1 - t * t * (6 - t * (8 - 3 * t))); // keeps its speed if turned back midway
        speed[0] = (lead - angle[0]) / h; angle[0] = lead;
        for (let i = 1; i < RINGS; i++) {
          const below = i < RINGS - 1 ? i + 1 : i;
          const pull = STIFF * (angle[i - 1] + angle[below] - 2 * angle[i]) + INNER * (speed[i - 1] + speed[below] - 2 * speed[i]);
          speed[i] += (pull - DRAG * speed[i]) * h;
          angle[i] += speed[i] * h;
        }
      }
      const still = clock >= TURN && angle.every((a, i) => Math.abs(a - goal) < 0.012 && Math.abs(speed[i]) < 0.05);
      // Whatever goes wrong, end on the picture: a garment must never stay hidden.
      if (still || clock > 8 || !angle.every(Number.isFinite) || show.lost()) { done(); return; }
      show.draw(angle, speed);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  button.addEventListener('click', turn);
  if (!host.closest('a')) host.addEventListener('click', turn);
  host.addEventListener('pointerenter', () => { ready().catch(() => {}); }, { once: true });
}

/** Makes the "See the back" button work on every garment (Garment.astro) inside `root`. */
export function flipGarments(root: ParentNode, turned?: (el: HTMLElement) => void) {
  root.querySelectorAll<HTMLElement>('.rk').forEach((el) => {
    const button = el.querySelector<HTMLButtonElement>('.turn');
    const pic = (sel: string) => el.querySelector<HTMLImageElement>(sel);
    if (button) flip(el.querySelector<HTMLElement>('.rk__hang')!, button,
      { front: pic('.is-front')!, back: pic('.is-rear')!, neck: pic('.rk__neck'), hanger: pic('.rk__hanger') }, () => turned?.(el));
  });
}
