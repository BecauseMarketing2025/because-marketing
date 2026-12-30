/* The brand guide flip book. Each wide page of the guide is one open spread, so a turning leaf shows the right half of one
   spread on its front and the left half of the next on its back. The leaf is drawn as thin strips along a bending curve on a
   2D canvas: every browser draws it the same way, which 3D CSS pages did not on iPhones. The stack of pages on each side is
   drawn from how many leaves lie there, so the left side grows as you read and the right side shrinks. */
type Turn = { a: number; b: number; t: number; from: number; to: number; at: number; ms: number; tilt: number; hold?: boolean; peek?: boolean };
type Spot = [number, number, number, number, number, { go?: number; copy?: string; href?: string }, string];

const FIRST = 2; // guide page on the first spread (its page 1 is the cover)
const PAD_X = 0.08, PAD_Y = 0.16; // the canvas is larger than the stage by this much on each side (see BrandBook.astro)
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x: number) => { x = clamp(x); return x * x * (3 - 2 * x); };
const inOut = (x: number) => (1 - Math.cos(Math.PI * x)) / 2;
const out = (x: number) => 1 - (1 - x) ** 3;

export function brandBook(root: HTMLElement) {
  const q = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const stage = q('[data-stage]'), canvas = q<HTMLCanvasElement>('[data-canvas]'), layer = q('[data-spots-layer]');
  const prev = q<HTMLButtonElement>('[data-prev]'), next = q<HTMLButtonElement>('[data-next]'), range = q<HTMLInputElement>('[data-range]');
  const cap = q('[data-cap]'), live = q('[data-live]'), full = q<HTMLButtonElement>('[data-full]');
  const home = root.parentElement!, dlg = document.querySelector<HTMLDialogElement>('[data-dlg]')!;
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-go]')];
  const titles: string[] = JSON.parse(root.dataset.titles!), spots: Spot[] = JSON.parse(root.dataset.spots!);
  const base = root.dataset.base!, v = `?v=${root.dataset.v}`;
  const N = titles.length, LEAVES = N + 1; // leaf 0 is the front cover, the last leaf is the back cover
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const ctx = canvas.getContext('2d')!;
  let texts: string[] = [];

  /* ---------- pictures ---------- */
  const pics = new Map<string, HTMLImageElement>();
  const pic = (name: string) => {
    let i = pics.get(name);
    if (!i) {
      i = new Image();
      i.decoding = 'async';
      i.onload = () => { for (const k of faces.keys()) if (name === 'small.webp' || !/\d/.test(name) || Number(k.split('-')[0]) === Number(name.slice(2, 4)) - FIRST + 1) faces.delete(k); draw(); };
      i.src = base + name + v;
      pics.set(name, i);
    }
    return i.complete && i.naturalWidth ? i : null;
  };
  let size = 'm';
  const file = (s: number, z = size) => `${z}/${String(s + FIRST - 1).padStart(2, '0')}.webp`;
  const near = () => { const n = goal; [n, n + 1, n - 1, n + 2].forEach((s) => { if (s >= 1 && s <= N) pic(file(s)); }); };

  /* ---------- state ---------- */
  let left = 0; // leaves lying on the left
  let turns: Turn[] = []; // leaves in the air, in book order, starting at leaf `left`
  let goal = 0; // where the book is heading
  let W = 0, H = 0, ox = 0, oy = 0, u = 1; // half-spread size, spine position, one CSS pixel
  let frame = 0;

  /* ---------- the bend ---------- */
  const STEPS = 100;
  const angle = (s: number, t: number, stiff: boolean) => {
    if (stiff) return Math.PI * t;
    const k = 0.55; // the free edge leads, the part by the spine follows
    return Math.PI * smooth(t * (1 + k) - k * (1 - s));
  };
  const curve = (t: number, stiff: boolean) => {
    const x = [0], z = [0];
    for (let i = 0; i < STEPS; i++) {
      const a = angle((i + 0.5) / STEPS, t, stiff);
      x.push(x[i] + Math.cos(a) / STEPS); z.push(z[i] + Math.sin(a) / STEPS);
    }
    return { x, z };
  };
  const EYE = 3.6; // camera height, in page widths
  const persp = (z: number) => EYE / (EYE - z);
  const stiffLeaf = (l: number) => l === 0 || l === LEAVES - 1;
  const shiftAt = (first: number, last: number) => (-0.5 + 0.5 * smooth(first) + 0.5 * smooth(last)) * W; // a closed book sits in the middle
  const edgeAt = (t: number, leaf: number) => {
    const c = curve(t, stiffLeaf(leaf)), e = STEPS;
    return shiftAt(leaf === 0 ? t : 1, leaf === LEAVES - 1 ? t : 0) + c.x[e] * persp(c.z[e]) * W;
  };
  const solve = (x: number, leaf: number) => { // how far the leaf has turned when its free edge is at x
    let a = 0, b = 1;
    for (let i = 0; i < 22; i++) { const m = (a + b) / 2; if (edgeAt(m, leaf) > x) a = m; else b = m; }
    return (a + b) / 2;
  };

  /* ---------- drawing ---------- */
  type G = CanvasRenderingContext2D;
  // One half of a spread (side 0 = left, 1 = right), or a cover, into the box x, y, W, H
  const half = (g: G, s: number, side: number, x: number, y: number) => {
    if (s < 1 || s > N) {
      const i = pic(s < 1 ? 'front.webp' : 'back.webp');
      g.fillStyle = '#0b0a0c'; g.fillRect(x, y, W, H);
      if (i) g.drawImage(i, x, y, W, H);
      return;
    }
    // Pages rushing past in a riffle only need the smaller picture
    const rush = turns.length > 2 && Math.abs(s - goal) > 1 && !pics.has(file(s));
    const i = pic(file(s, rush ? 'm' : size)) || (pics.has(file(s, 'm')) ? pic(file(s, 'm')) : null);
    if (i) { const w = i.naturalWidth / 2; g.drawImage(i, side * w, 0, w, i.naturalHeight, x, y, W, H); return; }
    const t = pic('small.webp');
    g.fillStyle = '#141116'; g.fillRect(x, y, W, H);
    if (t) g.drawImage(t, ((s - 1) % 8) * 192 + side * 96, Math.floor((s - 1) / 8) * 108, 96, 108, x, y, W, H);
  };
  const gutter = (g: G, side: number, x: number, y: number) => { // the soft dip where the pages meet
    const sp = side ? x : x + W, d = side ? 1 : -1, grad = g.createLinearGradient(sp, 0, sp + d * W * 0.07, 0);
    grad.addColorStop(0, 'rgba(0,0,0,.27)'); grad.addColorStop(0.1, 'rgba(0,0,0,.11)'); grad.addColorStop(0.4, 'rgba(0,0,0,.04)'); grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad; g.fillRect(side ? sp : sp - W * 0.07, y, W * 0.07, H);
    const hi = g.createLinearGradient(sp + d * W * 0.03, 0, sp + d * W * 0.2, 0);
    hi.addColorStop(0, 'rgba(255,255,255,0)'); hi.addColorStop(0.35, 'rgba(255,255,255,.045)'); hi.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = hi; g.fillRect(side ? sp : sp - W * 0.2, y, W * 0.2, H);
  };
  // Flat faces of leaves in the air, kept so a moving leaf doesn't rescale its picture on every strip
  const faces = new Map<string, HTMLCanvasElement>();
  const clearFaces = () => faces.clear();
  const face = (s: number, side: number, cover: boolean, q = 1) => {
    const k = `${s}-${side}-${cover}-${q}`;
    let c = faces.get(k);
    if (!c) {
      c = document.createElement('canvas'); c.width = Math.round(W * q); c.height = Math.round(H * q);
      const g = c.getContext('2d')!;
      g.scale(c.width / W, c.height / H);
      half(g, s, side, 0, 0);
      if (!cover) gutter(g, side, 0, 0);
      if (faces.size > 26) faces.delete(faces.keys().next().value!);
      faces.set(k, c);
    }
    return c;
  };
  const lit = document.createElement('canvas');
  const shade = (src: HTMLCanvasElement, back: boolean, t: number, stiff: boolean) => { // light and shadow follow the bend
    if (lit.width !== src.width || lit.height !== src.height) { lit.width = src.width; lit.height = src.height; }
    const g = lit.getContext('2d')!, w = src.width, dark = g.createLinearGradient(0, 0, w, 0), glow = g.createLinearGradient(0, 0, w, 0);
    g.drawImage(src, 0, 0);
    for (let i = 0; i <= 20; i++) {
      const p = i / 20, a = angle(back ? 1 - p : p, t, stiff), up = Math.sin(a);
      dark.addColorStop(p, `rgba(0,0,0,${(up * (back ? 0.3 : 0.42)).toFixed(3)})`);
      const at = back ? Math.PI * 0.76 : Math.PI * 0.24;
      glow.addColorStop(p, `rgba(255,236,214,${(0.2 * Math.exp(-(((a - at) / 0.42) ** 2)) * Math.min(1, up * 3)).toFixed(3)})`);
    }
    g.fillStyle = dark; g.fillRect(0, 0, w, src.height);
    g.fillStyle = glow; g.fillRect(0, 0, w, src.height);
    return lit;
  };
  const drawTurn = (n: Turn, sx: number) => {
    const stiff = stiffLeaf(n.a) || stiffLeaf(n.b);
    const lean = stiff ? 0 : n.tilt * Math.sin(Math.PI * n.t) * 0.05; // one corner leads a little, as it does in the hand
    const q = turns.length > 2 ? 0.5 : 1, jump = turns.length > 2 ? 2 : 1; // many leaves at once: draw them lighter
    const T = curve(clamp(n.t + lean), stiff), B = curve(clamp(n.t - lean), stiff), mid = oy + H / 2;
    const big = stiff ? 1.012 : 1; // covers are a touch larger than the pages
    const at = (c: typeof T, i: number, top: boolean) => { const p = persp(c.z[i]); return [sx + c.x[i] * p * W * big, mid + (top ? -0.5 : 0.5) * H * big * p]; };
    let src: HTMLCanvasElement | null = null, was: boolean | null = null;
    for (let i = 0; i < STEPS; i += jump) {
      const back = (T.x[i + jump] - T.x[i]) + (B.x[i + jump] - B.x[i]) < 0;
      if (back !== was) { src = shade(back ? face(n.b + 1, 0, n.b === LEAVES - 1, q) : face(n.a, 1, n.a === 0, q), back, n.t, stiff); was = back; }
      const [x0, y0] = at(T, i, true), [x1, y1] = at(T, i + jump, true), [x2, y2] = at(B, i, false), [x3, y3] = at(B, i + jump, false);
      const sw = (src!.width / STEPS) * jump, sh = src!.height;
      // left and right ends of the strip on the screen, so the picture is never mirrored
      const lx = back ? [x1, y1, x3, y3] : [x0, y0, x2, y2], rx = back ? [x0, y0, x2, y2] : [x1, y1, x3, y3];
      const px = back ? src!.width - (i / jump + 1) * sw : (i / jump) * sw;
      const wt = rx[0] - lx[0], wb = rx[2] - lx[2], wide = (wt + wb) / 2;
      if (wt <= 0 && wb <= 0) continue;
      // Cut the strip out with a slightly wider shape than it needs; the next strip covers the extra, so no gaps show.
      const over = i < STEPS - jump ? 1.2 : 0, el = back ? over : 0, er = back ? 0 : over;
      ctx.save();
      ctx.beginPath(); ctx.moveTo(lx[0] - el, lx[1]); ctx.lineTo(rx[0] + er, rx[1]); ctx.lineTo(rx[2] + er, rx[3]); ctx.lineTo(lx[2] - el, lx[3]); ctx.closePath(); ctx.clip();
      const k = Math.max(wide, 0.2) / sw, more = Math.min(sw * 6, (Math.abs(wt - wb) + 3) / k), a = Math.max(0, px - more), z = Math.min(src!.width, px + sw + more);
      ctx.setTransform(k, (rx[1] - lx[1]) / sw, (lx[2] - lx[0]) / sh, (lx[3] - lx[1]) / sh, lx[0], lx[1]);
      ctx.drawImage(src!, a, 0, z - a, sh, a - px, -1, z - a, sh + 2);
      ctx.restore();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };
  const block = (dir: 1 | -1, sx: number, share: number) => { // the edges of the pages lying on one side
    const n = share * W * 0.036, step = Math.max(1, u * 1.15);
    for (let d = n; d > 0; d -= step) {
      const k = Math.round(d / step) % 3;
      ctx.fillStyle = k === 0 ? '#8d857b' : k === 1 ? '#e9e1d6' : '#bdb4a8';
      const x = sx + dir * (W + d), y = d * 0.42;
      ctx.fillRect(dir > 0 ? sx : x, oy + y, Math.abs(x - sx), H);
    }
    return n;
  };
  const board = (dir: 1 | -1, sx: number, n: number) => { // the cover under the pages
    const o = W * 0.012, x = sx + dir * (W + n + o), y = oy - o * 0.6, h = H + n * 0.42 + o * 1.6;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,.75)'; ctx.shadowBlur = 46 * u; ctx.shadowOffsetY = 24 * u;
    ctx.fillStyle = '#1a1210'; ctx.beginPath(); ctx.rect(Math.min(sx, x), y, Math.abs(x - sx), h); ctx.fill();
    ctx.restore();
    const g = ctx.createLinearGradient(sx, 0, x, 0);
    g.addColorStop(0, '#120d0c'); g.addColorStop(0.9, '#2a1710'); g.addColorStop(1, '#6b2c0c');
    ctx.fillStyle = g; ctx.fillRect(Math.min(sx, x), y, Math.abs(x - sx), h);
  };
  const paint = () => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!W) return;
    const air = turns.reduce((n, x) => n + x.b - x.a + 1, 0), right = left + air; // first leaf still lying on the right
    const done = (l: number) => (l < left ? 1 : l >= right ? 0 : turns.find((x) => x.a <= l && l <= x.b)!.t);
    const first = done(0), last = done(LEAVES - 1), sx = ox + shiftAt(first, last);
    const onLeft = left + turns.reduce((n, x) => n + smooth((x.t - 0.35) / 0.65) * (x.b - x.a + 1), 0);
    const lShare = clamp((onLeft - 1) / (LEAVES - 2)) * (first > 0.5 ? 1 : 0);
    const nl = lShare * W * 0.036, nr = (1 - clamp((onLeft - 1) / (LEAVES - 2))) * W * 0.036;
    if (left > 0) board(-1, sx, nl); // both covers first, so neither one's shadow falls on a page
    if (right < LEAVES) board(1, sx, nr);
    if (left > 0) {
      block(-1, sx, lShare);
      ctx.drawImage(face(left, 0, left === LEAVES), sx - W, oy, W, H);
    }
    if (right < LEAVES) {
      block(1, sx, nr / (W * 0.036));
      ctx.drawImage(face(right, 1, right === 0), sx, oy, W, H);
      if (right === 0) coverSpine(sx);
    }
    // the leaf's shadow on the pages below
    for (const x of turns) {
      const stiff = stiffLeaf(x.a) || stiffLeaf(x.b), lean = stiff ? 0 : x.tilt * Math.sin(Math.PI * x.t) * 0.05;
      const reach = (t: number) => { const c = curve(clamp(t), stiff), xs = c.x.map((v, i) => v * persp(c.z[i]) * W); return { hi: Math.max(...xs), lo: Math.min(...xs), up: Math.max(...c.z) }; };
      const T = reach(x.t + lean), B = reach(x.t - lean), up = (T.up + B.up) / 2;
      if (up < 0.01) continue;
      const cast = (dir: 1 | -1, top: number, foot: number, len: number, a: number) => { // follows the slant of the leaf
        ctx.save();
        ctx.beginPath(); ctx.rect(dir > 0 ? sx : sx - W, oy, W, H); ctx.clip();
        ctx.transform(1, 0, (foot - top) / H, 1, sx + top - ((foot - top) / H) * oy, 0);
        const g = ctx.createLinearGradient(-dir * len * 0.25, 0, dir * len, 0);
        g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(0.2, `rgba(0,0,0,${a * 0.8})`); g.addColorStop(0.5, `rgba(0,0,0,${a * 0.3})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(-3 * W, oy - H * 0.2, 6 * W, H * 1.4);
        ctx.restore();
      };
      if (right < LEAVES) cast(1, T.hi, B.hi, W * (0.1 + 0.34 * up), 0.5 * Math.min(1, up * 2.4));
      if (left > 0) cast(-1, T.lo, B.lo, W * (0.08 + 0.3 * up), 0.42 * Math.min(1, up * 2.4) * smooth(x.t * 1.8 - 0.1));
    }
    // leaves in the air: the ones still on the right stack downwards, the ones past the middle stack upwards
    const lifted = turns.filter((x) => x.t > 0.0005 || x.hold);
    [...turns].reverse().filter((x) => x.t < 0.5).forEach((x) => drawTurn(x, sx));
    lifted.filter((x) => x.t >= 0.5).forEach((x) => drawTurn(x, sx));
  };
  const coverSpine = (sx: number) => { // the groove a hard cover opens on
    const g = ctx.createLinearGradient(sx, 0, sx + W * 0.06, 0);
    g.addColorStop(0, 'rgba(255,255,255,.1)'); g.addColorStop(0.35, 'rgba(255,255,255,.02)'); g.addColorStop(0.6, 'rgba(0,0,0,.5)'); g.addColorStop(0.75, 'rgba(255,255,255,.07)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(sx, oy, W * 0.06, H);
  };

  /* ---------- time ---------- */
  const tick = (now: number) => {
    frame = 0;
    for (const x of turns) {
      if (x.hold) continue;
      const p = x.ms ? clamp((now - x.at) / x.ms) : 1;
      x.t = x.from + (x.to - x.from) * (x.peek || x.from > 0.02 && x.from < 0.98 ? out(p) : inOut(p));
      if (p === 1) x.t = x.to;
    }
    while (turns.length && !turns[0].hold && turns[0].t === 1 && turns[0].to === 1) left = turns.shift()!.b + 1;
    while (turns.length && !turns[turns.length - 1].hold && turns[turns.length - 1].t === 0 && turns[turns.length - 1].to === 0) turns.pop();
    paint();
    if (turns.some((x) => !x.hold && x.t !== x.to)) frame ||= requestAnimationFrame(tick);
    else if (!turns.length) settled();
  };
  const draw = () => { frame ||= requestAnimationFrame(tick); };
  const clock = () => performance.now();
  const aim = (x: Turn, to: number, ms: number, wait = 0) => { x.from = x.t; x.to = to; x.at = clock() + wait; x.ms = ms; x.hold = false; };

  const FLIP = 950;
  const finish = () => { // put every leaf in the air down at once
    const n = goal;
    turns = []; left = n;
  };
  const go = (n: number) => {
    n = clamp(n, 0, LEAVES);
    const dropPeek = turns.length === 1 && turns[0].peek ? turns[0] : null;
    if (dropPeek) {
      const x = dropPeek, forward = x.to < 0.5;
      x.peek = false;
      if (n === goal) { aim(x, forward ? 0 : 1, 300); return draw(); }
      if (forward ? n === goal + 1 : n === goal - 1) { goal = n; aim(x, forward ? 1 : 0, FLIP); label(); near(); return draw(); }
      turns = []; left = goal;
    }
    if (n === goal) return;
    const step = n - goal, dir = Math.sign(step);
    if (calm.matches) { turns = []; left = goal = n; label(); near(); return draw(); }
    if (turns.length) {
      const leaf = dir > 0 ? goal : goal - 1, same = turns.find((x) => x.a <= leaf && leaf <= x.b);
      if (Math.abs(step) !== 1 || (same ? same.a !== same.b : turns.length > 5)) finish();
      else if (same) { goal = n; aim(same, dir > 0 ? 1 : 0, FLIP * 0.8); label(); near(); return draw(); } // turned back while still in the air
    }
    // One leaf, or a riffle: up to seven leaves you can see, each carrying its share of the pages
    const count = Math.abs(n - goal), seen = Math.min(count, 7), start = dir > 0 ? goal : n, fresh: Turn[] = [];
    for (let i = 0; i < seen; i++) {
      const a = start + Math.round((i * count) / seen), b = start + Math.round(((i + 1) * count) / seen) - 1;
      const x: Turn = { a, b, t: dir > 0 ? 0 : 1, from: 0, to: 0, at: 0, ms: 0, tilt: 1 };
      aim(x, dir > 0 ? 1 : 0, FLIP, (dir > 0 ? i : seen - 1 - i) * 95);
      fresh.push(x);
    }
    if (dir > 0) turns.push(...fresh);
    else { left = n; turns.unshift(...fresh); }
    goal = n; label(); near(); draw();
  };

  /* ---------- words and controls ---------- */
  const name = (n: number) => (n === 0 ? 'Cover' : n === LEAVES ? 'Back cover' : titles[n - 1]);
  let first = true;
  const label = () => {
    const p = goal + FIRST - 1, on = goal > 0 && goal < LEAVES;
    cap.textContent = on ? `${p} / ${N + FIRST - 1}  ${name(goal)}` : name(goal);
    range.value = String(goal); range.style.setProperty('--p', `${(goal / LEAVES) * 100}%`);
    range.setAttribute('aria-valuetext', on ? `Page ${p}, ${name(goal)}` : name(goal));
    prev.disabled = goal === 0; next.disabled = goal === LEAVES;
    let c = -1;
    if (on) chips.forEach((x, i) => { if (Number(x.dataset.go) <= p) c = i; });
    chips.forEach((x, i) => x.setAttribute('aria-pressed', String(i === c)));
    root.querySelector<HTMLSelectElement>('select.drop') && chips[0].parentElement!.dispatchEvent(new Event('change'));
    layer.replaceChildren();
    if (!first) live.textContent = on ? `Page ${p}. ${texts[goal - 1] || name(goal)}` : name(goal);
    first = false;
  };
  const say = (t: string) => { const was = cap.textContent; cap.textContent = t; setTimeout(() => { if (cap.textContent === t) cap.textContent = was; }, 1500); };
  const settled = () => {
    if (layer.childElementCount) return;
    for (const [p, x, y, w, h, what, label] of spots) {
      if (p !== goal + FIRST - 1 || goal < 1 || goal > N) continue;
      const el = document.createElement(what.href ? 'a' : 'button');
      if (el instanceof HTMLAnchorElement) el.href = what.href!;
      else el.type = 'button';
      el.setAttribute('aria-label', label); el.title = label;
      el.style.cssText = `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
      el.addEventListener('click', () => {
        if (what.go) go(what.go - FIRST + 1);
        if (what.copy) navigator.clipboard?.writeText(what.copy).then(() => say(`Copied ${what.copy}`), () => say(what.copy!));
      });
      layer.append(el);
    }
  };
  prev.addEventListener('click', () => go(goal - 1));
  next.addEventListener('click', () => go(goal + 1));
  range.addEventListener('input', () => go(Number(range.value)));
  chips.forEach((c) => c.addEventListener('click', () => go(Number(c.dataset.go) - FIRST + 1)));
  root.addEventListener('keydown', (e) => {
    if (e.target === range || e.target instanceof HTMLSelectElement || e.altKey || e.ctrlKey || e.metaKey) return;
    const to = { ArrowRight: goal + 1, PageDown: goal + 1, ArrowLeft: goal - 1, PageUp: goal - 1, Home: 0, End: LEAVES }[e.key];
    if (to === undefined) return;
    e.preventDefault(); go(to);
  });

  /* ---------- hand on the page ---------- */
  const spot = (e: PointerEvent) => { // pointer position on the spread, from -1 (left edge) to 1, and 0 to 1 downwards
    const r = stage.getBoundingClientRect();
    return root.classList.contains('is-side')
      ? { x: ((e.clientY - r.top) / r.height) * 2 - 1, y: 1 - (e.clientX - r.left) / r.width }
      : { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: (e.clientY - r.top) / r.height };
  };
  let held: { turn: Turn | null; dir: number; x0: number; y0: number; last: number; at: number; speed: number; moved: boolean; id: number; grab: number } | null = null;
  const side = (x: number) => (goal === 0 ? 1 : goal === LEAVES ? -1 : x < 0 ? -1 : 1);
  const lift = (dir: number): Turn | null => { // take the top leaf of one side in hand
    const p = turns.length === 1 && turns[0].peek ? turns[0] : null;
    if (p) {
      if ((p.to < 0.5) === dir > 0) { p.peek = false; p.hold = true; return p; }
      turns = []; left = goal;
    }
    if (turns.length || (dir > 0 ? goal >= LEAVES : goal <= 0)) return null;
    const l = dir > 0 ? goal : goal - 1;
    if (dir < 0) left = l;
    const x: Turn = { a: l, b: l, t: dir > 0 ? 0 : 1, from: 0, to: 0, at: 0, ms: 0, tilt: 1, hold: true };
    turns = [x];
    return x;
  };
  stage.addEventListener('pointerdown', (e) => {
    if (e.button || !e.isPrimary || (e.target as Element).closest('.bb__spots > *')) return;
    const p = spot(e);
    held = { turn: null, dir: side(p.x), x0: p.x, y0: p.y, last: p.x, at: clock(), speed: 0, moved: false, id: e.pointerId, grab: 0 };
  });
  stage.addEventListener('pointermove', (e) => {
    const p = spot(e);
    if (!held) { if (e.pointerType === 'mouse') peek(p.x); return; }
    if (e.pointerId !== held.id) return;
    if (!held.moved) {
      if (Math.abs(p.x - held.x0) < 0.02) return;
      held.moved = true;
      if (e.pointerType !== 'mouse') held.dir = p.x < held.x0 ? 1 : -1; // a swipe turns the page the way it moves
      if (calm.matches) return;
      held.turn = lift(held.dir);
      if (!held.turn) return;
      try { stage.setPointerCapture(e.pointerId); } catch { /* the finger is already gone */ }
      stage.classList.add('is-drag'); layer.replaceChildren();
      held.grab = edgeAt(held.dir > 0 ? 0 : 1, held.turn.a) / W - held.x0;
    }
    const now = clock();
    held.speed = 0.6 * held.speed + 0.4 * ((p.x - held.last) / Math.max(1, now - held.at)); held.last = p.x; held.at = now;
    if (held.turn) {
      const free = clamp(Math.abs(p.x - held.x0) / 0.5); // the edge eases over to the finger
      held.turn.t = clamp(solve((p.x + held.grab * (1 - free)) * W, held.turn.a), 0.001, 0.999);
      held.turn.tilt = clamp((0.5 - p.y) * 2.4, -1, 1);
      draw();
    }
  });
  const drop = (e: PointerEvent, cancel = false) => {
    if (!held || e.pointerId !== held.id) return;
    const h = held; held = null;
    stage.classList.remove('is-drag');
    if (!h.moved) { if (!cancel) go(goal + h.dir); return; }
    if (!h.turn) { if (calm.matches && !cancel) go(goal + h.dir); return; }
    const flick = Math.abs(h.speed) > 0.0009 ? -Math.sign(h.speed) : 0;
    const on = cancel ? h.dir < 0 : flick ? flick > 0 : h.turn.t > 0.5; // does it end up on the left?
    const from = h.turn.t;
    goal = on ? h.turn.b + 1 : h.turn.a;
    aim(h.turn, on ? 1 : 0, 260 + 520 * Math.abs((on ? 1 : 0) - from));
    label(); near(); draw();
  };
  stage.addEventListener('pointerup', (e) => drop(e));
  stage.addEventListener('pointercancel', (e) => drop(e, true));
  // The page under the mouse lifts a little at its edge, so it looks like something you can turn
  const peek = (x: number) => {
    if (calm.matches || held) return;
    const cur = turns.length === 1 && turns[0].peek ? turns[0] : null;
    if (turns.length && !cur) return;
    const want = Math.abs(x) > 0.72 || goal === 0 || goal === LEAVES ? side(x) : 0;
    const is = cur ? (cur.to < 0.5 ? 1 : -1) : 0;
    if (want === is && !(cur && (cur.to === 0 || cur.to === 1))) return;
    if (cur) { if (want === is) aim(cur, want > 0 ? 0.1 : 0.9, 320); else if (cur.to !== 0 && cur.to !== 1) aim(cur, is > 0 ? 0 : 1, 320); return draw(); }
    const t = want ? lift(want) : null;
    if (t) { t.peek = true; t.tilt = 1; aim(t, want > 0 ? 0.1 : 0.9, 320); draw(); }
  };
  stage.addEventListener('pointerleave', (e) => { if (!held && e.pointerType === 'mouse') { const c = turns[0]; if (turns.length === 1 && c.peek) { aim(c, c.to < 0.5 ? 0 : 1, 320); draw(); } } });

  /* ---------- size and full screen ---------- */
  const fit = () => {
    const w = stage.offsetWidth, h = stage.offsetHeight;
    if (!w) return;
    u = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * (1 + 2 * PAD_X) * u); canvas.height = Math.round(h * (1 + 2 * PAD_Y) * u);
    W = Math.round((w * u) / 2); H = Math.round(h * u); ox = Math.round(w * PAD_X * u) + W; oy = Math.round(h * PAD_Y * u);
    size = W * 2 > 1300 ? 'l' : 'm';
    clearFaces(); near(); draw();
  };
  const upright = matchMedia('(orientation: portrait) and (max-width: 640px)');
  const lay = () => {
    const open = dlg.open;
    root.classList.toggle('is-side', open && upright.matches);
    root.classList.toggle('is-short', open && innerHeight < 480);
  };
  const show = (open: boolean) => {
    if (open === dlg.open) return;
    if (open) { home.style.height = `${home.offsetHeight}px`; dlg.append(root); dlg.showModal(); document.documentElement.style.overflow = 'hidden'; }
    else { dlg.close(); home.append(root); home.style.height = ''; document.documentElement.style.overflow = ''; }
    root.classList.toggle('is-full', open);
    full.setAttribute('aria-pressed', String(open)); full.setAttribute('aria-label', open ? 'Close full screen' : 'Full screen');
    lay(); fit(); (open ? stage : full).focus({ preventScroll: true });
  };
  full.addEventListener('click', () => show(!dlg.open));
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); show(false); });
  upright.addEventListener('change', lay); addEventListener('resize', lay);
  new ResizeObserver(fit).observe(stage);

  /* ---------- start ---------- */
  label(); fit();
  pic('small.webp');
  fetch(base + 'text.json' + v).then((r) => r.json()).then((t) => { texts = t; }).catch(() => {});
  const cover = new Image();
  cover.onload = () => { stage.classList.add('is-on'); draw(); };
  cover.src = `${base}front.webp${v}`;
}
