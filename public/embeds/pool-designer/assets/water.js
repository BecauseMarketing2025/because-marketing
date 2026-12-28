// Water. aerial(): the Home opening, a drone shot that ripples open and then drops into the pool on scroll.
// liquid(): the phone menu, which fills with pool water. Both are small WebGL2 shaders with no library.
const VS = `#version 300 es
in vec2 p; out vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }`;

const CAUSTIC = `
float caustic(vec2 p, float t){
  p = mod(p, 6.28318)-250.; vec2 i = p; float c = 1.; const float k = .005;
  for(int n=0;n<4;n++){ float q = t*(1.-(3.5/float(n+1)));
    i = p + vec2(cos(q-i.x)+sin(q+i.y), sin(q-i.y)+cos(q+i.x));
    c += 1./length(vec2(p.x/(sin(i.x+q)/k), p.y/(cos(i.y+q)/k))); }
  c = 1.17 - pow(c/4., 1.4); return min(pow(abs(c), 8.), 1.);
}`;

// Ripple simulation over the pool only. r = height, g = previous height. Rings bounce off the pool walls, because dry cells stay flat.
const SIM = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uH, uMask; uniform vec2 uT; uniform vec4 uBox; uniform vec3 uDrop; uniform float uAmt;
void main(){
  vec4 c = texture(uH, v);
  float s = texture(uH, v+vec2(uT.x,0.)).r + texture(uH, v-vec2(uT.x,0.)).r
          + texture(uH, v+vec2(0.,uT.y)).r + texture(uH, v-vec2(0.,uT.y)).r;
  float n = (s*.5 - c.g) * .985;
  vec2 d = (v-uDrop.xy)/uT; n += uAmt * exp(-dot(d,d)/(uDrop.z*uDrop.z));
  o = vec4(n * smoothstep(.1,.3, texture(uMask, uBox.xy + v*uBox.zw).r), c.r, 0., 1.);
}`;

const DRAW = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uImg, uMask, uH; uniform vec2 uRes, uT, uCen; uniform vec4 uBox, uCam; uniform float uTime, uP, uOpen, uAspect;
${CAUSTIC}
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }
vec3 photo(vec2 uv){ // the pool cleaner's hose is covered with clean water from beside it
  vec2 k = smoothstep(vec2(.488,.402), vec2(.512,.428), uv) * (1.-smoothstep(vec2(.612,.532), vec2(.632,.556), uv));
  vec3 c = texture(uImg, uv).rgb; float m = k.x*k.y;
  return m > 0. ? mix(c, texture(uImg, vec2(.50-(uv.x-.50)*.72, uv.y)).rgb, m) : c;
}
float bubbles(vec2 q, float n, float t){
  vec2 g = q*n, id = floor(g); float h = hash(id); if(h < .72) return 0.;
  vec2 f = fract(g)-.5 - (vec2(hash(id+3.1), hash(id+7.7))-.5)*.5; float r = .05+.13*hash(id+1.7);
  float d = length(f); return (smoothstep(r,r-.03,d)*.25 + smoothstep(.035,0.,abs(d-r))*.7) * (.6+.4*sin(t*3.+h*40.));
}
void main(){
  vec2 s = vec2(v.x, 1.-v.y), q = (s-.5)*vec2(uRes.x/uRes.y, 1.);
  float cr = length(q);
  // breaking the surface: a ring runs out from the middle of the screen
  float hit = clamp((uP-.56)/.26, 0., 1.), ring = hit*1.5;
  float band = exp(-pow((cr-ring)/.09, 2.)) * smoothstep(0.,.32,ring) * (1.-hit);
  q += normalize(q+1e-5) * band * .10;
  vec2 rq = mat2(cos(uCam.w), sin(uCam.w), -sin(uCam.w), cos(uCam.w)) * q;
  vec2 uv = uCam.xy + rq*uCam.z/vec2(uAspect,1.);

  // the opening: a wave leaves the pool and uncovers the yard as it goes
  vec2 dv = (uv-uCen)*vec2(uAspect,1.); float d = length(dv), a = atan(dv.y,dv.x);
  float R = uOpen*1.25 - .05;
  float wob = (sin(a*3.+uTime*1.3)*.020 + sin(a*7.-uTime*1.9)*.010 + sin(a*13.+uTime*2.3)*.005) * smoothstep(0.,.35,R);
  float e = d + wob - R, crest = exp(-e*e/.0022) * (1.-smoothstep(.75,1.,uOpen));
  uv -= normalize(dv+1e-5) * crest * .035 / vec2(uAspect,1.);
  float seen = smoothstep(.012,-.02, e);

  float m = texture(uMask, uv).r; vec2 b = (uv-uBox.xy)/uBox.zw;
  float hx = texture(uH, b+vec2(uT.x,0.)).r - texture(uH, b-vec2(uT.x,0.)).r;
  float hy = texture(uH, b+vec2(0.,uT.y)).r - texture(uH, b-vec2(0.,uT.y)).r;
  vec2 g = vec2(hx,hy), w = uv*vec2(uAspect,1.);
  float close = smoothstep(.55,.15,uCam.z);
  vec2 amb = vec2(sin(w.y*95.+uTime*1.3+sin(w.x*40.+uTime*.7)*1.6), cos(w.x*80.-uTime*1.1+sin(w.y*50.-uTime*.5)*1.4)) * .0011;
  vec3 col = photo(uv + (amb + g*.035)*m);
  float ca = m+crest > .01 ? caustic(w*34. + g*3., uTime*.55) : 0.;
  col += m*( ca*mix(.16,.26,close)*vec3(.55,.95,1.) + clamp(dot(g, vec2(-.6,-.8))*4.5,-.3,1.)*vec3(.62,.86,.95)*.7 );

  float glow = smoothstep(0.,.10,uOpen);                                  // the pool lights come on first
  vec3 dark = vec3(.018,.078,.142) + col*.05 + exp(-d*d*7.)*vec3(.0,.07,.10)*glow;
  dark = mix(dark, col*vec3(.75,1.05,1.15)+vec3(.0,.03,.05), m*glow);
  col = mix(dark, col, seen) + crest*vec3(.42,.80,.92)*(.35+.65*ca)*.55;

  if(hit > 0.){ // under water: looking down at the floor, then into the dark
    float in_ = smoothstep(ring+.02, ring-.05, cr); float dp = smoothstep(.66,1.,uP);
    float fl = caustic(w*30. + sin(uTime*.4), uTime*.6), f2 = caustic(q*5.-uTime*.05, uTime*.45);
    vec3 un = col*vec3(.42,.80,.95)*.8 + vec3(.01,.12,.18) + (fl*.30+f2*.16)*vec3(.55,.95,1.);
    float z = 1.+(uP-.56)*2.4;
    un += (bubbles(q/z+.2,7.,uTime) + bubbles(q/(z*z)-.3,12.,uTime)*.6) * smoothstep(0.,.2,hit)*(1.-dp)*vec3(.6,.92,1.)*.55;
    un = mix(un, vec3(.024,.102,.18), smoothstep(0.,1.,dp + cr*cr*dp*.6));
    col = mix(col, un, in_) + band*vec3(.6,.92,1.)*.55;
  }
  o = vec4(col, 1.);
}`;

const LIQ = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform vec2 uRes; uniform float uTime, uFill, uSlosh; uniform vec4 uDrop[6];
${CAUSTIC}
void main(){
  vec2 s = vec2(v.x, 1.-v.y); float ar = uRes.y/uRes.x; vec2 q = vec2(s.x, s.y*ar);
  float line = mix(1.10, -.14, uFill)
    + (sin(s.x*5.2+uTime*4.2)*.030 + sin(s.x*9.7-uTime*5.6)*.014 + (s.x-.5)*sin(uTime*3.1)*.10)*uSlosh + sin(s.x*21.+uTime*3.)*.0025;
  float under = smoothstep(-.0015,.0015, s.y-line); if(under <= 0.){ o = vec4(0.); return; }
  vec2 g = vec2(0.); float gl = 0.;
  for(int i=0;i<6;i++){ float t = uTime-uDrop[i].z; if(t<0.||t>2.6) continue; // rings from a finger
    vec2 d = q-uDrop[i].xy; float r = length(d)+1e-4, x = r-t*.42, k = exp(-x*x*260.)*exp(-t*1.7)*uDrop[i].w;
    float h = sin(x*70.)*k; g += d/r*h; gl += max(0.,h*dot(d/r, vec2(-.6,-.8))); }
  vec2 sw = vec2(sin(q.y*5.+uTime*.7), cos(q.x*6.-uTime*.6))*.035;
  float c1 = caustic((q+sw+g*.09)*6.2, uTime*.50), c2 = caustic((q*1.7-sw+g*.06)*6.2+2., uTime*.36);
  float dep = clamp((s.y-line)/1.15,0.,1.);
  vec3 col = mix(vec3(.022,.265,.380), vec3(.014,.100,.180), smoothstep(0.,1.,dep));
  col += (c1*.27 + c2*.10)*mix(1.,.5,dep)*vec3(.50,.95,1.);
  col += gl*vec3(.75,.97,1.)*1.1 + (g.x+g.y)*.05;
  float ray = pow(max(0., sin((s.x+s.y*.35)*9.+uTime*.35)*.5+.5), 6.); col += ray*(1.-dep)*.05*vec3(.5,.9,1.);
  col += exp(-abs(s.y-line)*uRes.y*.10)*vec3(.62,.93,1.)*.75 + exp(-(s.y-line)*26.)*vec3(.08,.30,.36)*smoothstep(1.,.8,uFill);
  o = vec4(col*under, under);
}`;

function setup(canvas, opt) {
  const gl = canvas.getContext('webgl2', { antialias: false, ...opt }); if (!gl) return null;
  const prog = (fs) => {
    const p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, fs]]) {
      const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(sh));
      gl.attachShader(p, sh);
    }
    gl.bindAttribLocation(p, 0, 'p'); gl.linkProgram(p);
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i).name; u[a] = gl.getUniformLocation(p, a); }
    return { p, u };
  };
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const size = (max) => {
    const d = Math.min(devicePixelRatio || 1, max), w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d);
    if (w && h && (canvas.width !== w || canvas.height !== h)) { canvas.width = w; canvas.height = h; }
  };
  return { gl, prog, size };
}
const mix = (a, b, k) => a + (b - a) * k, lim = (x, a, b) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const k = lim((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

// pools: water outlines in the photo, 0 to 1. center: where the wave starts. target: the deep water the camera drops into.
export function aerial(canvas, { src, pools, box, center, target, aspect, reduced = false, onfail }) {
  const s = setup(canvas, { powerPreference: 'high-performance' }); if (!s) return null;
  const { gl, prog, size } = s;
  const canFloat = gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'); gl.getExtension('OES_texture_float_linear');
  let sim, draw; try { sim = prog(SIM); draw = prog(DRAW); } catch (e) { console.warn('water', e); return null; }
  const tex = (w, h, fmt = gl.RGBA8, type = gl.UNSIGNED_BYTE, data = null) => {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (data) gl.texImage2D(gl.TEXTURE_2D, 0, fmt, gl.RGBA, type, data); else gl.texImage2D(gl.TEXTURE_2D, 0, fmt, w, h, 0, gl.RGBA, type, null);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    return t;
  };
  const W = 480, H = 280;
  const buf = [0, 1].map(() => {
    const t = tex(W, H, canFloat ? gl.RGBA16F : gl.RGBA8, canFloat ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE), f = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); return { t, f };
  });
  const mc = document.createElement('canvas'); mc.width = 1200; mc.height = 900;
  const mx = mc.getContext('2d'); mx.fillStyle = '#000'; mx.fillRect(0, 0, 1200, 900);
  pools.forEach(([x0, y0, x1, y1, a]) => { const c = Math.round(a * 255); mx.fillStyle = `rgb(${c},${c},${c})`; mx.fillRect(x0 * 1200, y0 * 900, (x1 - x0) * 1200, (y1 - y0) * 900); });
  const mask = tex(0, 0, gl.RGBA8, gl.UNSIGNED_BYTE, mc);

  const st = { p: 0, vis: true, ready: false, t0: 0, drops: [], cur: 0, still: null, steps: 2 }; let img = null;
  const im = new Image(); im.crossOrigin = 'anonymous';
  im.onload = () => { img = tex(0, 0, gl.RGBA8, gl.UNSIGNED_BYTE, im); st.ready = true; st.t0 = performance.now(); canvas.classList.add('on'); drop(...center, 6, 1.5); kick(); };
  im.onerror = () => onfail?.(); im.src = src;

  // the camera: x, y = middle of the view in the photo; z = photo heights the screen covers; w = turn
  const cam = () => {
    const ra = canvas.width / canvas.height, tall = ra < .9, open = reduced ? 1 : ss(0, 1, st.open);
    const s0 = tall ? Math.min(aspect, 1 / ra) : Math.min(1, aspect / ra), s1 = tall ? .27 : .145, a0 = s0 / (tall ? 1.24 : 1.34); // phones turn the photo a quarter, so the long side of the pool runs down the screen
    const k = ss(0, .64, st.p), z = Math.exp(mix(Math.log(a0), Math.log(s1), k)), h = (a0 - z) / (a0 - s1);
    const hw = (tall ? 1 : ra) * a0 / 2 / aspect, hh = (tall ? ra : 1) * a0 / 2;
    const x0 = lim(tall ? center[0] + .13 * a0 / aspect : center[0] - .185 * ra * a0 / aspect, hw, 1 - hw), y0 = lim(tall ? .42 : .455, hh, 1 - hh);
    return [mix(x0, target[0], h), mix(y0, target[1], h), z * (1 - .34 * (1 - open)), (tall ? -Math.PI / 2 : 0) + .42 * ss(.08, .8, st.p)];
  };
  const toImage = (x, y) => { const [cx, cy, z, w] = cam(), qx = (x - .5) * canvas.width / canvas.height, qy = y - .5; return [cx + (Math.cos(w) * qx - Math.sin(w) * qy) * z / aspect, cy + (Math.sin(w) * qx + Math.cos(w) * qy) * z]; };
  const drop = (x, y, r = 4, a = .5) => { if (st.drops.length < 8) st.drops.push([(x - box[0]) / box[2], (y - box[1]) / box[3], r, a]); };
  let last = 0;
  const move = (e) => {
    const b = canvas.getBoundingClientRect(), n = performance.now(); if (n - last < 24 || !st.ready) return; last = n;
    drop(...toImage((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height), 3.5, e.type === 'pointerdown' ? 1 : .2);
  };
  const host = canvas.parentElement; host.addEventListener('pointermove', move, { passive: true }); host.addEventListener('pointerdown', move, { passive: true });

  let raf = 0, rain = 1.2; st.open = 0;
  function frame(now) {
    raf = 0; if (!st.vis || !st.ready || !canvas.isConnected) return; size(innerWidth < 760 ? 1.5 : 1.6);
    const t = st.still ?? (now - st.t0) / 1000; st.open = reduced ? 1 : lim(t / 3.6, 0, 1);
    if (t > rain) { rain = t + .9 + Math.random() * 1.5; drop(box[0] + box[2] * (.1 + Math.random() * .8), box[1] + box[3] * (.4 + Math.random() * .5), 3.5, .5); }
    if (canFloat) {
      gl.useProgram(sim.p); gl.viewport(0, 0, W, H); gl.uniform1i(sim.u.uH, 0); gl.uniform1i(sim.u.uMask, 1); gl.uniform2f(sim.u.uT, 1 / W, 1 / H); gl.uniform4f(sim.u.uBox, ...box);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, mask); gl.activeTexture(gl.TEXTURE0);
      for (let i = 0; i < st.steps; i++) {
        const a = buf[st.cur], b = buf[1 - st.cur], d = st.drops.shift();
        gl.bindFramebuffer(gl.FRAMEBUFFER, b.f); gl.bindTexture(gl.TEXTURE_2D, a.t);
        gl.uniform3f(sim.u.uDrop, d ? d[0] : 0, d ? d[1] : 0, d ? d[2] : 1); gl.uniform1f(sim.u.uAmt, d ? d[3] : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3); st.cur = 1 - st.cur;
      }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(draw.p); const u = draw.u;
    [[img, 'uImg'], [mask, 'uMask'], [buf[st.cur].t, 'uH']].forEach(([x, n], i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[n], i); });
    gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform2f(u.uT, 1 / W, 1 / H); gl.uniform2f(u.uCen, ...center); gl.uniform4f(u.uBox, ...box); gl.uniform4f(u.uCam, ...cam());
    gl.uniform1f(u.uTime, reduced ? 0 : t); gl.uniform1f(u.uP, st.p); gl.uniform1f(u.uAspect, aspect);
    const o = st.open; gl.uniform1f(u.uOpen, o < .2 ? o / .2 * .10 : .10 + .90 * (o - .2) / .8 * mix(.55, 1, (o - .2) / .8));
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (!reduced && st.still === null) kick();
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { st.vis = e.isIntersecting; if (st.vis) kick(); }).observe(canvas);
  addEventListener('resize', kick, { passive: true });
  return { set p(v) { st.p = v; kick(); }, still(t, steps = 60) { st.still = t; st.steps = steps; kick(); } /* for tests: hold one moment */ };
}

export function liquid(canvas, { reduced = false } = {}) {
  const s = setup(canvas, { alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' }); if (!s) return null;
  const { gl, prog, size } = s; let P; try { P = prog(LIQ); } catch (e) { console.warn('water', e); return null; }
  const drops = Array.from({ length: 6 }, () => [0, 0, -9, 0]); let di = 0, to = 0, fill = 0, from = 0, t0 = 0, raf = 0, last = 0; const T = () => performance.now() / 1000 % 3600;
  const add = (e, a) => { const n = performance.now(); if (n - last < 70) return; last = n; const b = canvas.getBoundingClientRect(); drops[di++ % 6] = [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.width, T(), a]; };
  const host = canvas.parentElement; host.addEventListener('pointerdown', (e) => add(e, 1), { passive: true }); host.addEventListener('pointermove', (e) => add(e, .45), { passive: true });
  function frame() {
    raf = 0; if (!canvas.isConnected) return; size(1.5); const t = T(), k = reduced ? 1 : lim((performance.now() - t0) / (to ? 1150 : 620), 0, 1); fill = mix(from, to, to ? 1 - Math.pow(1 - k, 3) : k * k);
    gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(P.p); gl.uniform2f(P.u.uRes, canvas.width, canvas.height); gl.uniform1f(P.u.uTime, reduced ? 1 : t); gl.uniform1f(P.u.uFill, fill); gl.uniform1f(P.u.uSlosh, 1 - k * .8);
    gl.uniform4fv(P.u['uDrop[0]'], drops.flat()); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if ((to || k < 1) && !(reduced && k === 1)) raf = requestAnimationFrame(frame);
  }
  return { open(v) { from = fill; to = v ? 1 : 0; t0 = performance.now(); if (v) drops.forEach((d) => { d[2] = -9; }); if (!raf) raf = requestAnimationFrame(frame); } };
}

// ---- wash(): the water between pages. A wave runs out from the tap and covers the screen, then sinks to the site's own dark blue.
// The next page loads on that same blue, so there is no flash. There the water lights up again and opens like a ripple.
const WASH = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform vec2 uRes, uO; uniform float uTime, uIn, uOut, uDeep;
${CAUSTIC}
float wob(vec2 d, float t, float r){ float a = atan(d.y,d.x); return (sin(a*3.+t*2.1)*.020 + sin(a*7.-t*2.7)*.009 + sin(a*13.+t*3.3)*.004)*smoothstep(.05,.8,r); }
void main(){
  float ar = uRes.x/uRes.y; vec2 q = vec2(v.x*ar, 1.-v.y), c = vec2(uO.x*ar, uO.y), m = vec2(.5*ar,.5);
  float far = length(max(c, vec2(ar,1.)-c)) + .2, R = uIn*far, d = length(q-c), e = d + wob(q-c,uTime,R) - R;
  float H = uOut*(length(m)+.35) - .04, d2 = length(q-m), h = H - d2 - wob(q-m,uTime,H);             // h > 0 is inside the hole
  float body = smoothstep(.004,-.004,e) * smoothstep(.004,-.004,h);
  float lip = exp(-e*e/.0010)*(1.-smoothstep(.9,1.,uIn)) + exp(-h*h/.0014)*smoothstep(0.,.06,uOut);
  vec2 bend = normalize(q-c+1e-5)*exp(-e*e/.02)*.05 + normalize(q-m+1e-5)*exp(-h*h/.02)*.06*step(.001,uOut);
  vec2 sw = vec2(sin(q.y*5.+uTime*.9), cos(q.x*6.-uTime*.8))*.03;
  float c1 = caustic((q+sw+bend)*6.6, uTime*.6), c2 = caustic((q*1.7-sw+bend)*6.6+2., uTime*.42), dep = smoothstep(0.,1.,v.y);
  vec3 col = mix(vec3(.014,.115,.200), vec3(.022,.275,.390), dep) + (c1*.28+c2*.10)*vec3(.50,.95,1.) + lip*vec3(.60,.92,1.)*(.35+.65*c1)*.8;
  col = mix(col, vec3(.0235,.102,.1804), uDeep);
  float ahead = 0.; for(int i=1;i<4;i++){ float k = e - float(i)*.055; ahead += exp(-k*k/.00006)*(.34-.09*float(i)); }  // thin rings ahead of the wave, and left in the hole
  for(int i=1;i<4;i++){ float k = h - float(i)*.060; ahead += exp(-k*k/.00007)*(.34-.09*float(i))*step(.001,uOut); }
  ahead *= (1.-body)*smoothstep(0.,.1,uIn);
  o = vec4(col*body + vec3(.70,.95,1.)*ahead, body + ahead*.5);
}`;
export function wash(reduced = false) {
  if (window.__acpWash) return window.__acpWash;
  const box = document.createElement('div'), cv = document.createElement('canvas'), lg = document.createElement('div'); box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:fixed;inset:0;z-index:2147483000;visibility:hidden;pointer-events:none'; cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  lg.style.cssText = 'position:absolute;left:50%;top:50%;translate:-50% -50%;opacity:0;transition:opacity .3s'; box.append(cv, lg); document.documentElement.append(box);
  const s = reduced ? null : setup(cv, { alpha: true, premultipliedAlpha: true }); let P = null; if (s) try { P = s.prog(WASH); } catch (e) { console.warn('water', e); }
  let raf = 0, i0 = 0, o0 = 0, at = [.5, .5], cin = 0, full = null, guard, slow, leaving = false, deep = 0, last = 0; const IN = 620, OUT = 950;
  const plain = (v) => { box.style.transition = 'opacity .25s'; box.style.background = '#061a2e'; box.style.opacity = v; };
  function frame(now) {
    raf = 0; s.size(1.25); const { gl } = s; if (!cin) cin = lim((now - i0) / IN, 0, 1); else if (i0) cin = Math.max(cin, lim((now - i0) / IN, 0, 1));
    if (k1()) deep = lim(deep + (now - last) / (leaving ? 260 : -320), 0, 1); last = now;
    const k = cin, u = o0 ? lim((now - o0) / OUT, 0, 1) : 0;
    gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P.p); gl.uniform2f(P.u.uRes, cv.width, cv.height); gl.uniform2f(P.u.uO, ...at); gl.uniform1f(P.u.uTime, now / 1000 % 600);
    gl.uniform1f(P.u.uIn, k * k * (1.6 - .6 * k)); gl.uniform1f(P.u.uOut, u * u * (2.2 - 1.2 * u)); gl.uniform1f(P.u.uDeep, deep * deep * (3 - 2 * deep)); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (k >= 1) { full?.(); full = null; } if (u >= 1) return hide(); raf = requestAnimationFrame(frame);
  }
  const k1 = () => cin >= 1;
  const hide = () => { box.style.visibility = 'hidden'; api.on = false; cin = o0 = i0 = 0; clearTimeout(guard); };
  const begin = (instant, quiet) => {
    api.on = true; o0 = 0; box.style.visibility = 'visible'; clearTimeout(guard); clearTimeout(slow); guard = setTimeout(() => api.open(), 9000); // never leave someone under water
    slow = setTimeout(() => { if (!quiet) lg.style.opacity = 1; }, instant ? 250 : 750);
    if (!P) { plain(1); setTimeout(() => { full?.(); full = null; }, 260); return; } cin = deep = instant ? 1 : 0; leaving = !instant; last = performance.now(); i0 = instant ? 0 : last; if (!raf) raf = requestAnimationFrame(frame);
  };
  const api = window.__acpWash = {
    on: false, logo(src, mark) { if (mark) { lg.className = 'again'; lg.innerHTML = mark; } /* already drawn, so it simply fades in */
      else if (src && !lg.firstChild) lg.append(Object.assign(document.createElement('img'), { src, alt: '', style: 'display:block;width:min(230px,52vw);height:auto' })); },
    cover(x = .5, y = .5) { if (api.on) return Promise.resolve(); at = [x, y]; return new Promise((ok) => { full = ok; begin(false); }); },
    fill(quiet) { if (!api.on) begin(true, quiet); } /* quiet: the loading logo is already on screen */,
    open() { if (!api.on || o0) return; clearTimeout(slow); lg.style.opacity = 0; if (!P) { plain(0); setTimeout(hide, 280); o0 = 1; return; } cin = 1; leaving = false; o0 = performance.now(); if (!raf) raf = requestAnimationFrame(frame); },
  };
  addEventListener('pageshow', (e) => { if (e.persisted) api.open(); });
  return api;
}

// ---- stories(): full-screen photos on one canvas. Each photo has its own slow camera move, and a ripple from the water carries you to the next one.
const TALE = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uA, uB; uniform vec4 uVA, uVB; uniform vec2 uRes, uO; uniform float uT, uTime;
${CAUSTIC}
void main(){
  float ar = uRes.x/uRes.y; vec2 s = vec2(v.x, 1.-v.y), q = vec2(s.x*ar, s.y), c = vec2(uO.x*ar, uO.y), n = q-c; float d = length(n), a = atan(n.y,n.x); n = normalize(n+1e-5);
  float R = uT*(length(max(c, vec2(ar,1.)-c))+.55) - .06, live = step(.0005,uT)*step(uT,.9995);
  float e = d + (sin(a*3.+uTime*1.2)*.024 + sin(a*7.-uTime*1.7)*.009)*smoothstep(.05,.8,R) - R;
  float crest = exp(-e*e/.0030)*live, tail = sin(e*52.)*exp(min(e,0.)*5.5)*step(e,.02)*live*(1.-uT*.6);
  vec2 off = n*(crest*.055 + tail*.013) / vec2(ar,1.);
  vec3 A = texture(uA, uVA.xy + (s-.5+off)*uVA.zw).rgb, B = texture(uB, uVB.xy + (s-.5-off)*uVB.zw).rgb;
  float in_ = smoothstep(.010,-.014,e), wet = (crest*.9 + exp(min(e,0.)*7.)*step(e,0.)*.35)*live;
  float ca = wet > .01 ? caustic(q*7.+off*30., uTime*.6) : 0.;
  o = vec4(mix(A,B,in_*step(.0005,uT)) + wet*ca*vec3(.45,.85,.95)*.55 + crest*vec3(.45,.80,.92)*.30 + max(0.,tail)*vec3(.5,.8,.9)*.10, 1.);
}`;
export function stories(canvas, shots, { reduced = false } = {}) {
  const s = setup(canvas, { powerPreference: 'high-performance' }); if (!s) return null; const { gl, prog, size } = s; let P; try { P = prog(TALE); } catch (e) { console.warn('water', e); return null; }
  const small = innerWidth < 760, tx = shots.map(() => null); let p = 0, to = 0, last = 0, raf = 0, vis = false, dead = false;
  const load = (i) => {
    if (!shots[i] || tx[i]) return; const k = tx[i] = { t: null }, im = new Image(); im.crossOrigin = 'anonymous'; im.src = small ? shots[i].s : shots[i].l;
    im.decode().then(() => { if (dead || tx[i] !== k) return; k.r = im.naturalWidth / im.naturalHeight; k.t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, k.t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB8, gl.RGB, gl.UNSIGNED_BYTE, im);
      for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); canvas.classList.add('on'); kick(); }).catch(() => { if (tx[i] === k) setTimeout(() => { tx[i] = null; }, 3000); });
  };
  const view = (i, l) => { // the part of the photo on screen: middle x and y, then width and height
    const h = shots[i], r = tx[i].r, ra = canvas.width / canvas.height, z = mix(h.z[0], h.z[1], l), w = Math.min(1, ra / r) / z, t = Math.min(1, r / ra) / z;
    return [lim(mix(h.f[0], h.f[2], l), w / 2, 1 - w / 2), lim(mix(h.f[1], h.f[3], l), t / 2, 1 - t / 2), w, t];
  };
  function frame(now) {
    raf = 0; if (!vis || dead) return; size(1.6); const dt = Math.min(.1, (now - last) / 1000); last = now; p += (to - p) * (1 - Math.exp(-dt * 9)); if (Math.abs(to - p) < .0004 || Math.abs(to - p) > 2.5) p = to;
    const i = lim(Math.floor(p), 0, shots.length - 1), f = p - i, j = Math.min(i + 1, shots.length - 1); // the photo holds, then the ripple takes the last part of the step
    [i, j, j + 1, i - 1].forEach(load); tx.forEach((t, n) => { if (t?.t && Math.abs(n - i) > 3) { gl.deleteTexture(t.t); tx[n] = null; } });
    let A = tx[i]?.t ? i : -1, B = tx[j]?.t ? j : -1, t = reduced ? 0 : ss(.56, 1, f); if (i === j) t = 0; if (A < 0) { A = B; t = 0; } if (B < 0) { B = A; t = 0; } if (A < 0) { return; }
    const VA = view(A, A === i ? (f + .44) / 1.44 : 0), VB = view(B, B === i ? (f + .44) / 1.44 : lim((f - .56) / 1.44, 0, 1)), o = shots[A].o;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(P.p); const u = P.u; [[A, 'uA'], [B, 'uB']].forEach(([n, k], x) => { gl.activeTexture(gl.TEXTURE0 + x); gl.bindTexture(gl.TEXTURE_2D, tx[n].t); gl.uniform1i(u[k], x); });
    gl.activeTexture(gl.TEXTURE0); gl.uniform4f(u.uVA, ...VA); gl.uniform4f(u.uVB, ...VB); gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform2f(u.uO, lim((o[0] - VA[0]) / VA[2] + .5, .1, .9), lim((o[1] - VA[1]) / VA[3] + .5, .15, .85));
    gl.uniform1f(u.uT, t); gl.uniform1f(u.uTime, now / 1000 % 600); gl.drawArrays(gl.TRIANGLES, 0, 3); if (p !== to || (t > 0 && t < 1)) kick(); // a still photo costs nothing
  }
  const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) kick(); }, { rootMargin: '40% 0px' }).observe(canvas); addEventListener('resize', kick, { passive: true }); load(0); load(1);
  return { set p(v) { to = v; kick(); }, jump(v) { p = to = v; kick(); }, stop() { dead = true; removeEventListener('resize', kick); }, get ready() { return !!tx[Math.floor(p)]?.t; } };
}

// ---- lab(): Pool School. The floor of a pool seen through its water, which can turn green or cloudy.
const LAB = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform vec2 uRes; uniform float uTime, uGreen, uCloud, uPale;
${CAUSTIC}
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<4;i++){ s += a*noise(p); p = p*2.03+7.1; a *= .5; } return s; }
void main(){
  float ar = uRes.x/uRes.y; vec2 q = vec2(v.x*ar, 1.-v.y);
  vec2 w = vec2(sin(q.y*9.+uTime*1.1+sin(q.x*5.+uTime*.6)*1.4), cos(q.x*8.-uTime*.9+sin(q.y*6.-uTime*.5)*1.3))*.006, f = q+w;
  float ca = caustic(q*5.2+w*9., uTime*.5), c2 = caustic(q*8.6-w*6.+3., uTime*.36);
  float peb = noise(f*230.)*.5+noise(f*120.)*.5; vec3 col = mix(vec3(.030,.330,.470), vec3(.120,.560,.680), peb*.55+.22);  // pebble floor
  float ledge = smoothstep(.004,-.004, f.y-.30-.05*sin(f.x*1.3)); col = mix(col, col*1.30+vec3(.05,.08,.07), ledge);        // tanning ledge
  float band = f.y-.30-.05*sin(f.x*1.3); vec2 t = fract(vec2(f.x,band)*26.); float tile = step(.0,band)*step(band,.0769), g = step(.09,t.x)*step(.09,t.y);
  col = mix(col, mix(vec3(.45,.62,.68), vec3(.020,.090,.300)*(1.+.9*hash(floor(vec2(f.x,band)*26.))), g), tile);
  float sh = smoothstep(.0769,.16,band)*step(.0769,band); col *= mix(1., mix(.62,1.,sh), step(.0769,band));
  float murk = max(uGreen, uCloud); col += (ca*.34+c2*.12)*vec3(.55,.95,1.)*(1.-murk*.86);
  col = mix(col, vec3(dot(col,vec3(.33)))*vec3(1.02,1.10,1.12)+.10, uPale*.55);
  float n = fbm(q*2.1+vec2(uTime*.045,-uTime*.03)+fbm(q*3.+uTime*.05)*1.1), m = fbm(q*3.4-vec2(uTime*.05,uTime*.02)+4.);
  col = mix(col, mix(vec3(.55,.69,.72), vec3(.74,.84,.85), m), clamp(uCloud*(.60+.55*n), 0., .94));
  vec3 al = mix(vec3(.045,.150,.045), vec3(.270,.440,.090), n*.9+m*.3);
  col = mix(col, al, clamp(uGreen*1.5-(1.-n)*.75*(1.-uGreen*.5), 0., .96)); col += uGreen*ca*.05*vec3(.6,1.,.3);
  o = vec4(col, 1.);
}`;
export function lab(canvas, { reduced = false } = {}) {
  const s = setup(canvas, { powerPreference: 'low-power' }); if (!s) return null; const { gl, prog, size } = s; let P; try { P = prog(LAB); } catch (e) { console.warn('water', e); return null; }
  const now = { green: 0, cloud: 0, pale: 0 }, to = { ...now }; let raf = 0, vis = false, last = 0;
  function frame(t) {
    raf = 0; if (!vis || !canvas.isConnected) return; size(1.25); const k = reduced ? 1 : 1 - Math.exp(-Math.min(.1, (t - last) / 1000) * 3.2); last = t; for (const n in to) now[n] += (to[n] - now[n]) * k;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(P.p); const u = P.u; gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform1f(u.uTime, reduced ? 2 : t / 1000 % 600); gl.uniform1f(u.uGreen, now.green); gl.uniform1f(u.uCloud, now.cloud); gl.uniform1f(u.uPale, now.pale);
    gl.drawArrays(gl.TRIANGLES, 0, 3); canvas.classList.add('on'); if (!reduced) kick();
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) kick(); }).observe(canvas); addEventListener('resize', kick, { passive: true });
  return { set(v) { Object.assign(to, v); kick(); } };
}

// lights(): the day and night section. One photo is relit in a shader, so nothing jumps: the sun goes down, the pool
// lights come on under the water and the glow travels out, then the palms light from the ground up.
// lights.webp holds the masks. Left half: water, sky, uplighting. Right half: the same water and uplighting, blurred.
const NIGHT = `#version 300 es
precision highp float; in vec2 v; out vec4 o;
uniform sampler2D uImg, uMask; uniform vec2 uRes, uFoc, uPan; uniform float uTime, uK, uSweep; uniform vec3 uA, uB; uniform vec4 uDrop[5];
${CAUSTIC}
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float st(float a, float b){ return smoothstep(a, b, uK); }
vec2 ground(vec2 u){ float z = .30/max(u.y-.40,.03); return vec2((u.x-.52)*z*1.5, z*1.35); } // the photo laid flat, so light and rings lie on the water
void main(){
  vec2 s = vec2(v.x, 1.-v.y); float ra = uRes.x/uRes.y; const float ia = 1.5;
  vec2 sc = ra > ia ? vec2(1., ia/ra) : vec2(ra/ia, 1.); sc *= mix(1., .93, smoothstep(0.,1.,uK));
  vec2 uv = clamp(uFoc, sc*.5, 1.-sc*.5) + (s-.5)*sc + uPan*(1.-sc)*.12; uv = clamp(uv, .001, .999);
  vec3 m = texture(uMask, vec2(uv.x*.5, uv.y)).rgb, h = texture(uMask, vec2(.5+uv.x*.5, uv.y)).rgb; if(uv.x > .996) m = vec3(0.,m.g,0.);

  vec2 gd = ground(uv), rg = vec2(0.); float rl = 0.;
  for(int i=0;i<5;i++){ float t = uTime-uDrop[i].z; if(t < 0. || t > 3.) continue;
    vec2 d = gd-uDrop[i].xy; float r = length(d)+1e-4, x = r-t*.55, k = exp(-x*x*90.)*exp(-t*1.3)*uDrop[i].w, w = sin(x*34.)*k; rg += d/r*w; rl += w; }
  vec2 wob = vec2(sin(gd.y*26.+uTime*1.7+sin(gd.x*9.)), cos(gd.x*22.-uTime*1.3))*.0011 + rg*vec2(.012,.018);
  vec3 c = texture(uImg, uv + wob*m.r).rgb; float L = dot(c, vec3(.30,.59,.11));

  // day: the same yard with the lamps off and the sun up
  float down = st(0.,.36);
  vec3 plain = mix(c, L*vec3(1.0,.95,.88), m.b*.72);
  vec3 day = pow(plain, vec3(.86))*vec3(1.12,1.08,1.0);
  day = mix(day, mix(vec3(.33,.60,.86), vec3(.97,.98,1.), smoothstep(.42,.74,L)) + (1.-uv.y)*vec3(-.05,-.02,.02), m.g*.82);
  float cd = caustic(gd*4.6 + rg*.5, uTime*.5);
  vec3 dw = mix(vec3(.05,.36,.46), vec3(.72,.94,.96), smoothstep(.22,.86,L)) + cd*vec3(.16,.22,.22);
  day = mix(day, dw, m.r);

  // sunset passes over the yard, then night
  float sun = down*(1.-st(.26,.52)), low = smoothstep(.02,.46,uv.y);
  vec3 gold = plain*vec3(1.12,.84,.66); gold = mix(gold, mix(vec3(.30,.24,.46), vec3(1.0,.56,.26), low)*(.45+.75*L), m.g*.9);
  gold = mix(gold, mix(vec3(.10,.17,.28), vec3(1.,.62,.36), smoothstep(.3,.85,L)), m.r*.8);
  float cl = smoothstep(.40,.72,L);
  vec3 nite = pow(plain, vec3(1.35))*vec3(.19,.27,.44);
  vec3 ns = mix(vec3(.012,.034,.092), vec3(.085,.135,.235), low) + smoothstep(.30,.48,uv.y)*vec3(.13,.075,.07) + cl*vec3(.035,.055,.090);
  vec2 sg = uv*vec2(210.,140.), id = floor(sg); float sh = hash(id);
  float star = sh > .965 ? smoothstep(.32,0.,length(fract(sg)-.5-(vec2(hash(id+2.),hash(id+5.))-.5)*.4)) * (.55+.45*sin(uTime*(1.+sh*2.)+sh*90.)) * (.35+(sh-.965)*30.) : 0.;
  ns += star*(1.-low*.85)*(1.-cl*.6)*st(.38,.7)*vec3(.75,.85,1.);
  nite = mix(nite, ns, m.g); nite = mix(nite, vec3(.006,.030,.055)+pow(L,2.2)*vec3(.05,.09,.13), m.r);
  vec3 col = mix(mix(day, gold, st(0.,.24)), nite, st(.20,.44));

  // the pool lights: two lamps under the water. The glow runs out from them as a wave
  float on = smoothstep(.40,.42,uK); on *= mix(step(.45, fract(sin(floor(uTime*24.))*91.7)), 1., smoothstep(.40,.455,uK));
  vec2 l1 = ground(vec2(.55,.615)), l2 = ground(vec2(.80,.82)), ls = ground(vec2(.735,.585));
  float d1 = length(gd-l1), d2 = length(gd-l2), dl = min(d1, d2*1.15);
  float wv = (sin(gd.x*7.+uTime*3.)+sin(gd.y*9.-uTime*2.4))*.045;
  float R = smoothstep(.42,.74,uK)*3.4, lit = smoothstep(R+.05, R-.32, dl+wv)*on, crest = exp(-pow((dl+wv-R)*5.5,2.))*on*(1.-st(.66,.76));
  float sR = uSweep*3.6, sw = smoothstep(sR+.05, sR-.32, dl+wv), sc2 = exp(-pow((dl+wv-sR)*5.5,2.))*step(.001,uSweep)*(1.-smoothstep(.7,1.,uSweep));
  float isSpa = smoothstep(.625,.635,uv.x)*(1.-smoothstep(.602,.612,uv.y)); lit = mix(lit, st(.60,.68)*on, isSpa);
  vec3 lc = mix(uA, uB, sw);
  float c1 = caustic(gd*4.4 + rg*.7, uTime*.55), c2 = caustic(gd*2.3+3. + rg*.4, uTime*.4);
  float body = smoothstep(.24,.80,L), core = exp(-d1*d1*2.2) + exp(-d2*d2*9.)*.9;
  vec3 w = lc*(.42+.70*body*body) + mix(lc, vec3(1.), .42)*(pow(body,3.)*.62 + c1*.46 + c2*.14) + mix(lc, vec3(1.), .55)*core*.24;
  float mx = max(w.r, max(w.g, w.b)); if(mx > .92) w = mix(w/mx*.92, vec3(.95,.97,1.), 1.-exp(-(mx-.92)*.8)); // bright water goes to white, not to another color
  col = mix(col, w, m.r*lit);
  col += m.r*((crest+sc2)*mix(lc, vec3(1.), .5)*(.75+c1) + max(rl,0.)*mix(vec3(.6,.8,.9), lc+.3, lit)*.55);

  // light spilling out of the water onto stone, rock and leaves
  float reach = st(.46,.80)*on, air = exp(-pow(max(0.,length((uv-vec2(.60,.70))*vec2(1.,1.35))-.10)*3.4,2.));
  float shim = .55+.9*caustic(uv*vec2(26.,30.)+vec2(0.,uTime*.12), uTime*.5);
  col += (1.-m.r)*(1.-m.g)*reach*(h.r*1.9*shim + air*.30*shim)*lc*(.16+plain*1.25);
  col += (1.-m.r)*m.g*reach*air*lc*.10 + reach*h.r*lc*.045;

  // palms light from the ground up, nearest the water first
  float turn = .60 + abs(uv.x-.56)*.36, base = uv.x < .30 && uv.y > .66 ? .92 : uv.x < .13 ? .72 : .57;
  float climb = smoothstep(turn, turn+.17, uK)*1.25, up = smoothstep(climb, climb-.28, (base-uv.y)*1.75+.02)*step(.001,climb);
  vec3 warm = pow(c, vec3(1.12))*vec3(1.40,1.12,.82);
  col = mix(col, warm, m.b*up*.96); col += h.g*up*(1.-m.g)*(1.-m.r)*vec3(1.,.55,.22)*(.04+plain*.85) + h.g*up*vec3(1.,.5,.2)*.035;

  // fireflies over the beds
  for(int i=0;i<9;i++){ float f = float(i); vec2 q = vec2(.04+.92*hash(vec2(f,1.)), .52+.30*hash(vec2(f,2.))) + vec2(sin(uTime*.31+f*2.1), cos(uTime*.43+f*1.3))*vec2(.035,.028);
    float dd = length((uv-q)*vec2(ia,1.)); col += st(.85,1.)*exp(-dd*dd*60000.)*(.5+.5*sin(uTime*1.6+f*4.))*vec3(1.,.86,.42)*1.1*(1.-m.r); }
  col = mix(col, col*vec3(1.05,.95,.88)+vec3(.05,.02,.0), sun*.35);
  o = vec4(col + (hash(v*uRes+fract(uTime))-.5)*.012, 1.);
}`;
export function lights(canvas, { src, mask, color = [.10, .30, 1], reduced = false, onready, onfail }) {
  const s = setup(canvas, {}); if (!s) return null; const { gl, prog, size } = s;
  let pr; try { pr = prog(NIGHT); } catch (e) { console.warn('lights', e); return null; }
  const st = { k: 0, to: 0, vis: false, a: color, b: color, sweep: 0, x: 0, y: 0, px: 0, py: 0, hold: null, drops: [], show: false }; let tx = null, raf = 0, last = 0, t0 = performance.now(), hue = 0;
  const load = (u) => new Promise((ok, no) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, i);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR); ok(t); }; i.onerror = no; i.src = u; });
  Promise.all([load(src), load(mask)]).then((t) => { tx = t; onready?.(); kick(); }).catch(() => onfail?.());
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); }, foc = () => canvas.width / canvas.height < 1 ? [.62, .5] : [.5, .56];
  const cam = () => { const ra = canvas.width / canvas.height, z = mix(1, .93, ss(0, 1, st.k)), c = ra > 1.5 ? [z, 1.5 / ra * z] : [ra / 1.5 * z, z], f = foc(); return { c, o: [0, 1].map((i) => lim(f[i], c[i] / 2, 1 - c[i] / 2)) }; };
  function frame(now) {
    raf = 0; if (!tx || !st.vis || !canvas.isConnected) { last = 0; return; } size(1.5);
    const dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; const t = st.hold?.t ?? (now - t0) / 1000;
    if (st.hold) { st.k = st.hold.k; st.sweep = st.hold.sweep || 0; } else if (reduced) st.k = st.to; else { st.k = st.to > st.k ? Math.min(st.to, st.k + dt / 6.2) : Math.max(st.to, st.k - dt / 2.6); }
    if (st.show && st.k > .9 && st.sweep <= 0) next();
    if (st.sweep > 0 && !st.hold) { st.sweep += dt / 1.7; if (reduced || st.sweep >= 1.05) { st.a = st.b; st.sweep = 0; } }
    st.x += (st.px - st.x) * .05; st.y += (st.py - st.y) * .05;
    gl.viewport(0, 0, canvas.width, canvas.height); gl.useProgram(pr.p); const u = pr.u;
    tx.forEach((x, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, x); gl.uniform1i(u[i ? 'uMask' : 'uImg'], i); });
    gl.uniform2f(u.uRes, canvas.width, canvas.height); gl.uniform2f(u.uFoc, ...foc()); gl.uniform2f(u.uPan, st.x, st.y); gl.uniform1f(u.uTime, t); gl.uniform1f(u.uK, st.k); gl.uniform1f(u.uSweep, st.sweep); gl.uniform3f(u.uA, ...st.a); gl.uniform3f(u.uB, ...(st.sweep > 0 ? st.b : st.a));
    gl.uniform4fv(u['uDrop[0]'], Float32Array.from({ length: 20 }, (_, i) => st.drops[i >> 2]?.[i & 3] ?? (i % 4 === 2 ? -99 : 0)));
    gl.drawArrays(gl.TRIANGLES, 0, 3); if (!reduced && !st.hold) kick();
  }
  const HUES = [[1, .16, .50], [.42, .20, 1], [.06, .85, .52], [.10, .30, 1]]; const next = () => { st.b = HUES[hue++ % HUES.length]; st.sweep = .001; };
  const move = (e) => { const b = canvas.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, n = performance.now(); if (e.pointerType === 'mouse') { st.px = x * 2 - 1; st.py = y * 2 - 1; } if (n - (move.n || 0) < (e.type === 'pointerdown' ? 0 : 130)) return; move.n = n;
    const { c, o } = cam(), ux = o[0] + (x - .5) * c[0], uy = o[1] + (y - .5) * c[1], z = .30 / Math.max(uy - .40, .03); if (uy < .5) return; st.drops.unshift([(ux - .52) * z * 1.5, z * 1.35, (n - t0) / 1000, e.type === 'pointerdown' ? 1 : .35]); st.drops.length = Math.min(5, st.drops.length); };
  const host = canvas.parentElement; if (!reduced) { host.addEventListener('pointermove', move, { passive: true }); host.addEventListener('pointerdown', move, { passive: true }); }
  new IntersectionObserver(([e]) => { st.vis = e.isIntersecting; if (st.vis) { last = 0; kick(); } }).observe(canvas); addEventListener('resize', kick, { passive: true });
  return { set on(v) { st.to = v ? 1 : 0; kick(); }, color(c) { if (st.sweep > 0) st.a = st.b; st.show = !c; if (c) { st.b = c; st.sweep = .001; } else next(); kick(); }, hold(h) { st.hold = h; kick(); }, get k() { return st.k; } };
}
