// Our animated logo, drawn on a canvas: a spark lands, the flame grows, the wings open, the name rises.
// draw() depends only on the time it is given, so the page and the exported videos show exactly the same animation.
// No blur filters or masks (Safari). Used by components/LogoMotion.astro.
export type LogoArt = { pieces: string[]; letters: { d: string; fire?: boolean }[] };
export const LOOP = 8; // seconds; the logo is complete from 3.9 to 7.3
export const REST = 5.6; // a finished frame, for reduced motion

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const at = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const out = (p: number) => 1 - (1 - p) ** 3;
const back = (p: number, k = 1.5) => 1 + (k + 1) * (p - 1) ** 3 + k * (p - 1) ** 2;
const rnd = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const STOPS: [number, string][] = [[0, '#FF431D'], [0.167, '#FF5419'], [0.333, '#FF6614'], [0.5, '#FF7E1A'], [0.75, '#FFA628'], [0.833, '#FFB539'], [0.917, '#FFC95E'], [1, '#FFDA7E']];

export function logoMotion(canvas: HTMLCanvasElement, art: LogoArt) {
  const c = canvas.getContext('2d')!;
  const P = art.pieces.map((d) => new Path2D(d));
  const bee = new Path2D([4, 5, 6].map((i) => art.pieces[i]).join('')); // the B with its two holes
  const mark = new Path2D(art.pieces.join(''));
  const L = art.letters.map((l) => ({ p: new Path2D(l.d), fire: l.fire }));
  const fire = c.createLinearGradient(0, 0, 1028, 181), word = c.createLinearGradient(103, 0, 363, 0);
  STOPS.forEach(([o, k]) => fire.addColorStop(o, k));
  word.addColorStop(0, '#FF5419'); word.addColorStop(1, '#FF8A1E');
  // A soft round light, reused for every ember and glow.
  const dot = document.createElement('canvas'); dot.width = dot.height = 128;
  { const g = dot.getContext('2d')!, r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, 'rgba(255,236,190,1)'); r.addColorStop(0.18, 'rgba(255,170,60,.8)'); r.addColorStop(0.5, 'rgba(255,90,20,.22)'); r.addColorStop(1, 'rgba(255,70,10,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); }
  const glow = (x: number, y: number, r: number, a: number) => { if (a <= 0.004) return; c.globalAlpha = Math.min(1, a); c.drawImage(dot, x - r, y - r, r * 2, r * 2); };

  // The wide, faint light behind everything: one color, so it stays warm at low strength.
  const haze = (x: number, y: number, r: number, a: number) => { if (a <= 0.004) return; const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(255,96,20,${a})`); g.addColorStop(0.4, `rgba(255,84,18,${a * 0.42})`); g.addColorStop(1, 'rgba(255,80,16,0)'); c.globalAlpha = 1; c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };

  const wing = (i: 0 | 2, t: number, a: number) => {
    const p = at(t, 1.35, 2.3); if (p <= 0) return;
    const left = i === 0, k = back(p, 1.9), beat = Math.sin(at(t, 2.45, 3.15) * Math.PI) * 0.075 + Math.sin(t * 1.7) * 0.006 * at(t, 3.4, 4);
    c.save(); c.globalAlpha = a * clamp(p * 5);
    const x = left ? 330 : 500, y = 690;
    c.translate(x, y); c.rotate((left ? 1 : -1) * ((1 - k) * 1.35 + beat)); c.scale(0.25 + 0.75 * k, 0.25 + 0.75 * k); c.translate(-x, -y);
    c.fillStyle = fire; c.fill(P[i]);
    if (left && i === 0) { c.globalAlpha = a * at(t, 2.4, 2.6); c.fill(P[1]); }
    c.restore();
  };

  return function draw(time: number, w: number, h: number, dpr = 1) {
    const t = ((time % LOOP) + LOOP) % LOOP;
    const wide = w / h > 2;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    c.fillStyle = '#0b0a0c'; c.fillRect(0, 0, canvas.width, canvas.height);
    // Fit: the stacked logo, or the mark with the name beside it on very wide screens.
    const bw = wide ? 2700 : 853, bh = wide ? 1266 : 1352;
    const s = Math.min((w * 0.8) / bw, (h * (wide ? 0.76 : 0.74)) / bh) * dpr;
    const gone = at(t, 7.3, 7.85), kick = Math.sin(at(t, 0.68, 0.95) * Math.PI * 4) * (1 - at(t, 0.68, 0.95)) * 9;
    const zoom = 1 + 0.035 * at(t, 0, 7.3) + gone * 0.05;
    c.setTransform(s * zoom, 0, 0, s * zoom, (w * dpr) / 2 - (bw / 2) * s * zoom, (h * dpr) / 2 - (bh / 2) * s * zoom + kick * s);
    const live = 1 - gone, lit = at(t, 0.68, 2.4) * live;

    c.globalCompositeOperation = 'lighter';
    haze(427, 760, 1250, 0.27 * lit * (0.9 + 0.1 * Math.sin(t * 5.1) * Math.sin(t * 3.3)));
    if (wide) haze(1800, 700, 1500, 0.1 * lit);

    // The spark falls in on a curve and lands where the flame starts.
    if (t < 0.72) for (let i = 0; i < 26; i++) {
      const p = clamp(t / 0.7 - i * 0.014); if (p <= 0) continue;
      const e = p * p, x = 1250 - 835 * (0.35 * p + 0.65 * e), y = -420 + 1556 * e;
      glow(x, y, 120 - i * 3.6, (1 - i / 26) * 0.85 * clamp(p * 6));
    }
    const hit = at(t, 0.68, 1.35);
    if (hit > 0 && hit < 1) {
      glow(415, 1136, 300 + 1100 * out(hit), (1 - hit) ** 2 * 1.3);
      c.globalAlpha = (1 - hit) ** 2 * 0.8; c.strokeStyle = '#FFB539'; c.lineWidth = 26 * (1 - hit) + 1;
      c.beginPath(); c.ellipse(415, 1136, 90 + 760 * out(hit), 34 + 230 * out(hit), 0, 0, 7); c.stroke();
    }
    c.globalCompositeOperation = 'source-over';

    // Wings, with fading echoes behind them while they move.
    const swing = t > 1.35 && t < 2.3;
    if (swing) for (let g = 4; g > 0; g--) { wing(0, t - g * 0.045, 0.09); wing(2, t - g * 0.045, 0.09); }
    wing(0, t, live); wing(2, t, live);

    // The flame and the C and M grow out of the ground, swaying less as they settle.
    const g = at(t, 0.7, 1.55);
    if (g > 0) {
      c.save(); c.globalAlpha = live * clamp(g * 6);
      const k = back(g, 1.7), sway = Math.sin(g * 11) * (1 - g) * 0.2;
      c.translate(415, 1266); c.transform(0.5 + 0.5 * out(g), 0, sway, Math.max(0.01, k), 0, 0); c.translate(-415, -1266);
      c.fillStyle = fire; c.fill(P[3]); c.restore();
    }
    const b = at(t, 1.0, 1.5);
    if (b > 0) { c.save(); c.globalAlpha = live * clamp(b * 4); c.translate(-260 * (1 - back(b, 1.4)), 0); c.fillStyle = fire; c.fill(bee, 'evenodd'); c.restore(); }

    // The name, letter by letter.
    L.forEach((l, i) => {
      const p = at(t, 2.55 + i * 0.045, 3.0 + i * 0.045); if (p <= 0) return;
      c.save(); c.globalAlpha = live * clamp(p * 1.6);
      if (wide) { c.translate(1010, 633); c.scale(1.98, 1.98); c.translate(0, -1326.5); } else { c.translate(6, 5.5); c.scale(0.9895, 0.9895); }
      c.translate(0, (1 - out(p)) * 70); c.fillStyle = l.fire ? word : '#F6F2EC'; c.fill(l.p); c.restore();
    });

    // A bar of light crosses the finished mark.
    const sw = at(t, 3.3, 4.15);
    if (sw > 0 && sw < 1) {
      c.save(); c.clip(mark, 'evenodd'); c.globalCompositeOperation = 'lighter';
      const x = -500 + sw * 1900, r = c.createLinearGradient(x - 170, 0, x + 170, 90);
      r.addColorStop(0, 'rgba(255,240,200,0)'); r.addColorStop(0.5, 'rgba(255,240,200,.7)'); r.addColorStop(1, 'rgba(255,240,200,0)');
      c.fillStyle = r; c.fillRect(-20, -20, 900, 1300); c.restore();
    }

    c.globalCompositeOperation = 'lighter';
    // The eye catches.
    const eye = at(t, 2.4, 3.1); if (eye > 0 && eye < 1) glow(307, 541, 60 + 190 * out(eye), (1 - eye) * 0.95);
    // Burst from the landing, a second puff from the wing beat, then embers that keep rising.
    for (let i = 0; i < 64; i++) {
      const p = at(t, 0.68, 1.5 + rnd(i, 1) * 0.9); if (p <= 0 || p >= 1) continue;
      const a = -Math.PI * (0.06 + 0.88 * rnd(i, 2)), v = 300 + 900 * rnd(i, 3), e = out(p);
      glow(415 + Math.cos(a) * v * e, 1136 + Math.sin(a) * v * e + 420 * p * p, 13 + 24 * rnd(i, 4), (1 - p) * 0.95);
    }
    for (let i = 0; i < 46; i++) {
      const life = 1.7 + rnd(i, 5) * 1.6, born = 1.1 + rnd(i, 6) * (LOOP - 1.6), p = (t - born) / life; if (p <= 0 || p >= 1) continue;
      const span = wide ? 2500 : 1100, x = (wide ? 1350 : 427) + (rnd(i, 7) - 0.5) * span + Math.sin(p * 6 + i) * 46;
      glow(x, 1330 - p * (900 + 700 * rnd(i, 8)), 9 + 19 * rnd(i, 9), Math.sin(p * Math.PI) * (0.55 + 0.4 * Math.sin(t * 13 + i)) * 0.9);
    }
    // The end: the logo lifts off as sparks, which is where the next loop's spark comes from.
    if (gone > 0) for (let i = 0; i < 70; i++) {
      const q = clamp(gone * 1.5 - rnd(i, 10) * 0.5); if (q <= 0 || q >= 1) continue;
      glow(rnd(i, 11) * 853 + (rnd(i, 12) - 0.5) * 240 * q, 1266 * rnd(i, 13) - 330 * q, 12 + 26 * rnd(i, 14), (1 - q) * 0.9);
    }
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  };
}
