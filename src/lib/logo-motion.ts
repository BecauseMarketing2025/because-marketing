// Our animated logo, drawn on a canvas: one ember glows in the ashes, grows into a fire from the ground, the letters and flame
// form inside it, and the phoenix rises out. At the end it burns back down to the ember, so it loops.
// Brandon's idea (Dec 30 2026): a phoenix from the ashes, and small businesses growing. No comet, nothing falling from above.
// draw() depends only on the time it is given, so the page and the exported videos show exactly the same animation.
// No blur filters or masks (Safari). Used by components/LogoMotion.astro.
export type LogoArt = { pieces: string[]; letters: { d: string; fire?: boolean }[] };
export const LOOP = 11; // seconds; the logo is complete from 5.6 to 9.2
export const REST = 7.6; // a finished frame, for reduced motion

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const at = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
const ease = (p: number) => p * p * (3 - 2 * p);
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

  const GX = 415, GY = 1262; // the spot on the ground where the ember lies
  // Wings rise out of the fire: they start low and folded, lift, and open.
  const wing = (i: 0 | 2, t: number, a: number) => {
    const p = at(t, 3.05, 4.35); if (p <= 0) return;
    const left = i === 0, k = back(ease(p), 1.1), beat = Math.sin(at(t, 4.4, 5.2) * Math.PI) * 0.07 + Math.sin(t * 1.7) * 0.006 * at(t, 5.2, 5.8);
    c.save(); c.globalAlpha = a * ease(clamp(p * 2.6));
    const x = left ? 330 : 500, y = 690;
    c.translate(x, y + (1 - out(p)) * 330); c.rotate((left ? 1 : -1) * ((1 - k) * 1.15 + beat)); c.scale(0.4 + 0.6 * k, 0.4 + 0.6 * k); c.translate(-x, -y);
    c.fillStyle = fire; c.fill(P[i]);
    if (left) { c.globalAlpha = a * at(t, 4.4, 4.7); c.fill(P[1]); }
    c.restore();
  };
  // How strong the fire burns: nothing, a flicker, a blaze while the logo forms, then out; it flares once more at the end.
  const heat = (t: number) => 0.13 * at(t, 1.0, 1.5) + 0.87 * ease(at(t, 1.5, 3.1)) - ease(at(t, 3.7, 5.2)) + 0.3 * ease(at(t, 8.7, 9.2)) - 0.3 * ease(at(t, 9.3, 9.8));
  // Fire made of many small lights that rise, wander and shrink. Low fires are small and narrow, big ones tall and wide.
  const flames = (t: number, n: number, from: number, strength: number, dim: number) => {
    for (let i = from; i < from + n; i++) {
      const life = 0.55 + rnd(i, 20) * 0.6, q = t / life + rnd(i, 21), p = q - Math.floor(q), born = t - p * life, h = heat(born);
      if (born < 0.95 || h < 0.02) continue;
      const k = i * 7 + Math.floor(q) * 13, side = rnd(k, 22) + rnd(k, 23) - 1, reach = (150 + 1000 * h) * (0.45 + 0.55 * rnd(k, 24)) * (1 - 0.55 * Math.abs(side));
      const wide2 = 24 + 440 * h, x = GX + 12 * h + side * wide2 * (1 - 0.6 * p) + Math.sin(p * 5 + k + t * 2) * (10 + 40 * h) * p, y = GY - out(p) * reach;
      const r = (30 + 120 * Math.sqrt(h)) * (1 - 0.72 * p) * (0.7 + 0.5 * rnd(k, 25));
      const a2 = Math.min(1, p * 9) * (1 - p) ** 1.3 * strength * dim; if (a2 < 0.01) continue;
      c.globalAlpha = Math.min(1, a2); c.drawImage(dot, x - r * 0.62, y - r * 1.5, r * 1.24, r * 2.7);
    }
  };
  // The bed of ash with the ember in it.
  const ash = (t: number, a: number) => {
    if (a <= 0.01) return;
    c.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 260; i++) {
      const s1 = (rnd(i, 30) + rnd(i, 31) + rnd(i, 39)) / 1.5 - 1, x = GX + s1 * 330, mound = Math.max(0, 1 - Math.abs(s1) * 1.5) ** 1.5;
      const y = GY + 16 - mound * 40 * rnd(i, 32) + 9 * rnd(i, 33), warm = Math.max(0, 1 - Math.hypot(x - GX, (y - GY) * 2) / 105), v = 20 + 40 * rnd(i, 34) * (1 - Math.abs(s1) * 0.7);
      c.globalAlpha = a * (0.5 + 0.5 * rnd(i, 35)) * (1 - Math.abs(s1) * 0.75); c.fillStyle = `rgb(${(v + 120 * warm) | 0},${(v * 0.92 + 30 * warm) | 0},${(v * 0.9) | 0})`;
      c.beginPath(); c.ellipse(x, y, 3 + 11 * rnd(i, 36), 2 + 4 * rnd(i, 37), (rnd(i, 38) - 0.5) * 0.7, 0, 7); c.fill();
    }
    // The coal: a dark crust, hot inside. It breathes, and brightens just before it catches.
    const breath = 0.6 + 0.2 * Math.sin(t * 4.2 - 1.2) + 0.45 * at(t, 0.55, 1.15);
    c.save(); c.translate(GX, GY - 20); c.globalAlpha = a;
    const rock = (r: number) => { c.beginPath(); for (let i = 0; i < 9; i++) { const g = (i / 9) * Math.PI * 2, q = r * (0.8 + 0.34 * rnd(i, 40)); c.lineTo(Math.cos(g) * q * 1.35, Math.sin(g) * q * 0.86); } c.closePath(); };
    c.fillStyle = '#2a1411'; rock(31); c.fill();
    c.globalAlpha = a * Math.min(1, breath); c.fillStyle = '#ff4a16'; rock(25); c.fill();
    c.globalAlpha = a * Math.min(1, breath * 0.9); c.fillStyle = '#ffb648'; c.translate(3, 3); rock(14); c.fill();
    c.globalAlpha = a * 0.75; c.strokeStyle = '#4a1710'; c.lineWidth = 3.4; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(-33, -4); c.lineTo(-15, 2); c.lineTo(-7, -13); c.moveTo(-15, 2); c.lineTo(-5, 15); c.moveTo(12, -17); c.lineTo(17, -3); c.lineTo(33, 1); c.moveTo(17, -3); c.lineTo(11, 15); c.stroke();
    c.restore();
    c.globalCompositeOperation = 'lighter';
    glow(GX, GY - 20, 105, a * 0.5 * breath); haze(GX, GY - 20, 330, a * 0.34 * breath);
    for (let i = 0; i < 12; i++) glow(GX + (rnd(i, 41) - 0.5) * 210, GY + 6 - 16 * rnd(i, 42), 9 + 8 * rnd(i, 43), a * (0.35 + 0.35 * Math.sin(t * (2 + 3 * rnd(i, 44)) + i * 2)));
  };

  // The theater screen: its outline (the top edge bows) and its fire, a photo stretched slowly upward in two overlapping passes so the flames keep moving.
  const EDGE = [[18, 7], [90, 17], [170, 26], [250, 33], [330, 39], [450, 46], [650, 53], [900, 57], [1130, 55], [1278, 47], [1288, 532], [6, 532]].map(([x, y]) => [x / 1294, y / 540]);
  const theater = (t: number, W: number, H: number, fire: HTMLImageElement) => {
    c.clearRect(0, 0, W, H);
    c.beginPath(); EDGE.forEach(([x, y]) => c.lineTo(x * W, y * H)); c.closePath(); c.clip();
    c.fillStyle = '#060506'; c.fillRect(0, 0, W, H);
    const up = ease(at(t, 2.2, 4.4)) * (1 - ease(at(t, 9.2, 10.6))); if (up <= 0 || !fire.complete || !fire.naturalWidth) return;
    const bottom = H * 0.988, rise = (p: number, a: number) => { const k = 1 + 0.07 * p; c.globalAlpha = a; c.drawImage(fire, 0, bottom - bottom * k, W, H * k); };
    const p = (t / 2.75) % 1, q = (p + 0.5) % 1;
    rise(p, 1); rise(q, 1 - Math.abs(2 * q - 1));
    c.globalCompositeOperation = 'lighter'; rise(q, 0.1 + 0.09 * Math.sin(t * 9.1) * Math.sin(t * 5.3)); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    if (up < 1) { const y = H * (1.25 - 1.6 * up), g = c.createLinearGradient(0, y - H * 0.1, 0, y + H * 0.35); g.addColorStop(0, 'rgba(6,5,6,1)'); g.addColorStop(1, 'rgba(6,5,6,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  };

  return function draw(time: number, w: number, h: number, dpr = 1, fireWall?: HTMLImageElement) {
    const t = ((time % LOOP) + LOOP) % LOOP, wide = w / h > 2;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    c.save();
    if (fireWall) theater(t, canvas.width, canvas.height, fireWall); else { c.fillStyle = '#0b0a0c'; c.fillRect(0, 0, canvas.width, canvas.height); }
    // Fit: the stacked logo, or the official horizontal logo (BECAUSE above MARKETING, right of the mark) on very wide screens.
    const bw = wide ? 3063 : 853, bh = wide ? 1266 : 1352;
    const s = fireWall ? (w * 0.5634 * dpr) / bw : Math.min((w * (wide ? 0.88 : 0.8)) / bw, (h * (wide ? 0.82 : 0.74)) / bh) * dpr;
    // The camera starts close to the ember, pulls back as the fire grows, and returns at the end.
    const near = 1 - ease(at(t, 1.0, 3.3)) + ease(at(t, 9.7, LOOP)), z = s * (1 + 1.5 * near + 0.03 * at(t, 3.3, 9.2));
    const fx = bw / 2 + (GX - bw / 2) * near, fy = bh / 2 + (GY - 90 - bh / 2) * near;
    c.setTransform(z, 0, 0, z, (w * dpr) / 2 - fx * z, (h * dpr) / 2 - fy * z);
    const gone = ease(at(t, 9.2, 10.1)), live = 1 - gone, f = heat(t), flick = 0.88 + 0.12 * Math.sin(t * 17) * Math.sin(t * 11.3);

    c.globalCompositeOperation = 'lighter';
    haze(GX, 1000, 1500, 0.42 * f * flick);
    haze(427, 760, 1250, 0.24 * at(t, 2.6, 4) * live);
    if (wide) haze(2030, 950, 1500, 0.1 * at(t, 4, 5) * live);
    ash(t, 1 - ease(at(t, 2.2, 3.4)) + ease(at(t, 9.7, 10.6)));

    // Big fire behind the logo.
    flames(t, 150, 0, 0.5, 1);
    c.globalCompositeOperation = 'source-over';

    // Wings, with fading echoes behind them while they move.
    if (t > 3.05 && t < 4.35) for (let g = 4; g > 0; g--) { wing(0, t - g * 0.05, 0.07); wing(2, t - g * 0.05, 0.07); }
    wing(0, t, live); wing(2, t, live);

    // The letters and the flame form inside the fire, from the ground up, along an edge shaped like flames.
    const rise = ease(at(t, 1.75, 3.35));
    if (rise > 0) {
      const top = GY + 60 - rise * 1060, tongue = 64 * Math.sin(rise * Math.PI) + 12;
      const edge = (x: number) => { const u = x / 64; return top + Math.abs(x - GX) * 1.5 * (1 - rise) + tongue * (0.6 * Math.sin(u * 1.1 + t * 3.1) + 0.4 * Math.abs(Math.sin(u * 1.9 - t * 4.3))); };
      c.save();
      if (rise < 1) {
        c.beginPath(); c.moveTo(-60, 1300);
        for (let x = -60; x <= 920; x += 14) c.lineTo(x, edge(x));
        c.lineTo(920, 1300); c.closePath(); c.clip();
      }
      c.globalAlpha = live; c.fillStyle = fire; c.fill(P[3]); c.fill(bee, 'evenodd');
      const hot = 1 - at(t, 3.1, 4.3); // still glowing from the fire, then cooling to its own colors
      if (hot > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.42 * hot * live * flick; c.fillStyle = '#ff8a2a'; c.fill(P[3]); c.fill(bee, 'evenodd'); }
      c.restore();
      // Fire runs along the forming edge, so nothing looks cut.
      if (rise < 1) {
        c.globalCompositeOperation = 'lighter';
        const a = Math.min(1, rise * 6, (1 - rise) * 7);
        for (let i = 0; i < 66; i++) {
          const x = -10 + (i / 65) * 880, y = edge(x); if (y > GY + 20 || y < (x > 385 && x < 505 ? 400 : x > 270 && x < 590 ? 680 : 940)) continue; // only where there is logo to form
          const j = Math.sin(t * 23 + i * 2.4), r = (64 + 22 * j) * (0.75 + 0.5 * rnd(i, 50));
          c.globalAlpha = a * (0.36 + 0.12 * j); c.drawImage(dot, x - r * 0.7, y - r * (1.3 + 0.7 * rnd(i, 51)), r * 1.4, r * 2.6);
        }
      }
    }
    // A thinner fire in front, so the shapes sit inside the flames.
    c.globalCompositeOperation = 'lighter';
    flames(t, 70, 400, 0.42, 1 - 0.6 * at(t, 2.8, 3.8));
    c.globalCompositeOperation = 'source-over';

    // The name, letter by letter.
    L.forEach((l, i) => {
      const from = (wide ? 3.6 : 4.3) + i * 0.05, p = at(t, from, from + 0.55); if (p <= 0) return;
      c.save(); c.globalAlpha = live * clamp(p * 1.6);
      if (wide) { const top = i < 7, k = top ? 5.716 : 4.466; c.translate(1003, top ? 945 : 1262); c.scale(k, k); c.translate(top ? 0 : -389.75, -1352.2); } else { c.translate(6, 5.5); c.scale(0.9895, 0.9895); }
      c.translate(0, (1 - out(p)) * (wide ? 24 : 60)); c.fillStyle = l.fire ? word : '#F6F2EC'; c.fill(l.p); c.restore();
    });

    // A bar of light crosses the finished mark.
    const sw = at(t, 5.2, 6.1);
    if (sw > 0 && sw < 1) {
      c.save(); c.clip(mark, 'evenodd'); c.globalCompositeOperation = 'lighter';
      const x = -500 + sw * 1900, r = c.createLinearGradient(x - 170, 0, x + 170, 90);
      r.addColorStop(0, 'rgba(255,240,200,0)'); r.addColorStop(0.5, 'rgba(255,240,200,.6)'); r.addColorStop(1, 'rgba(255,240,200,0)');
      c.fillStyle = r; c.fillRect(-20, -20, 900, 1300); c.restore();
    }

    c.globalCompositeOperation = 'lighter';
    const eye = at(t, 4.4, 5.2); if (eye > 0 && eye < 1) glow(307, 541, 60 + 170 * out(eye), (1 - eye) * 0.9); // the eye catches
    // Sparks: one or two from the ember, many from the blaze, a few that keep rising.
    for (let i = 0; i < 90; i++) {
      const life = 1.3 + rnd(i, 5) * 1.5, born = i < 6 ? 0.25 + i * 0.16 : 1.3 + rnd(i, 6) ** (i < 60 ? 1.5 : 1) * (i < 60 ? 2.8 : 7), p = (t - born) / life; if (p <= 0 || p >= 1) continue;
      const g = i < 6 ? 0.22 : 0.35 + 0.65 * heat(born), x = GX + (rnd(i, 7) - 0.5) * 900 * g * (0.35 + p) + Math.sin(p * 7 + i) * 50 * g;
      glow(x, GY - 20 - out(p) * (500 + 1100 * rnd(i, 8)) * g, (8 + 17 * rnd(i, 9)) * (0.5 + 0.5 * g), Math.sin(Math.min(1, p * 1.15) * Math.PI) * (0.65 + 0.3 * Math.sin(t * 13 + i)));
    }
    // The end: the logo comes apart as sparks that sink back to the ashes.
    if (t > 9.2) for (let i = 0; i < 80; i++) {
      const q = clamp(at(t, 9.2, 10.6) * 1.4 - rnd(i, 10) * 0.4); if (q <= 0 || q >= 1) continue;
      const x = rnd(i, 11) * 853, y = 1266 * rnd(i, 13), e = q * q;
      glow(x + (GX - x) * e * 0.8 + Math.sin(q * 6 + i) * 30, y + (GY - y) * e, 10 + 20 * rnd(i, 14), Math.sin(q * Math.PI) * 0.8);
    }
    c.restore(); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
  };
}
