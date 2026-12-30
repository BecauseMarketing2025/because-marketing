// Builds src/data/logo-draw.json for src/components/art/LogoDraw.astro from the vector logo:
// outlines, pen points, the true circles behind the curves, and a loose pencil version.
import fs from 'node:fs';
const mark = fs.readFileSync('scripts/logo-mark.txt', 'utf8').trim();
const type = fs.readFileSync('scripts/logo-type.txt', 'utf8').trim().split('\n');
const r1 = (n) => Math.round(n * 10) / 10;
let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
const at = (s, u) => [0, 1].map((i) => (1 - u) ** 3 * s[0][i] + 3 * u * (1 - u) ** 2 * s[1][i] + 3 * u * u * (1 - u) * s[2][i] + u ** 3 * s[3][i]);
const len = (Q) => Q.slice(1).reduce((l, q, i) => l + Math.hypot(q[0] - Q[i][0], q[1] - Q[i][1]), 0);
const smooth = (Q) => { let d = `M${Q[0].map(r1)}`; for (let i = 1; i < Q.length - 1; i++) d += `Q${Q[i].map(r1)} ${r1((Q[i][0] + Q[i + 1][0]) / 2)} ${r1((Q[i][1] + Q[i + 1][1]) / 2)}`; return d + `L${Q.at(-1).map(r1)}`; };
const pieces = mark.split('M').filter((s) => s.trim()).map((p) => 'M' + p.trim());
const order = [1, 3, 0, 2, 4, 5, 6]; // left wing, eye, right wing, flame and M, B and its two openings
const out = { mark, pieces: [], points: [], circles: [], sketch: [], letters: [] };
order.forEach((n, k) => {
  let c; const segs = [];
  for (const [, op, a] of pieces[n].matchAll(/([MLCZ])([^MLCZ]*)/g)) {
    const v = (a.match(/-?[\d.]+/g) || []).map(Number);
    if (op === 'M') c = v;
    const step = op === 'C' ? 6 : 2;
    if (op === 'L' || op === 'C') for (let i = 0; i < v.length; i += step) { const e = [v[i + step - 2], v[i + step - 1]]; segs.push(op === 'L' ? [c, c.map((x, j) => x + (e[j] - x) / 3), c.map((x, j) => x + ((e[j] - x) * 2) / 3), e] : [c, [v[i], v[i + 1]], [v[i + 2], v[i + 3]], e]); c = e; }
  }
  const poly = segs.map((s) => Array.from({ length: 21 }, (_, i) => at(s, i / 20)));
  const total = poly.reduce((l, q) => l + len(q), 0);
  const ang = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
  const runs = []; let done = 0, since = 0;
  poly.forEach((q, i) => {
    const p = poly[(i + poly.length - 1) % poly.length], a = ang(p[19], p[20]), b = ang(q[0], q[1]);
    const corner = Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) > 0.4;
    if (corner || !runs.length) runs.push([q[0]]);
    if (corner || since > 170) { out.points.push(corner ? [k, r1(done / total * 1000) / 1000, r1(q[0][0]), r1(q[0][1])] : [k, r1(done / total * 1000) / 1000, r1(q[0][0]), r1(q[0][1]), r1(b * 57.2958)]); since = 0; }
    runs.at(-1).push(...q.slice(1)); const l = len(q); done += l; since += l;
  });
  out.pieces.push({ d: pieces[n], len: Math.round(total) });
  runs.forEach((Q) => {
    const L = len(Q);
    // circle hiding in this curve (least squares), kept only when the curve really follows it
    if (L > 160) {
      const m = Q.length, mx = Q.reduce((s, q) => s + q[0], 0) / m, my = Q.reduce((s, q) => s + q[1], 0) / m;
      let a = 0, b = 0, c2 = 0, d = 0, e = 0;
      Q.forEach(([X, Y]) => { const x = X - mx, y = Y - my, z = x * x + y * y; a += x * x; b += x * y; c2 += y * y; d += (x * z) / 2; e += (y * z) / 2; });
      const D = a * c2 - b * b, x = (d * c2 - e * b) / D, y = (a * e - b * d) / D, R = Math.sqrt(x * x + y * y + (a + c2) / m);
      const err = Math.max(...Q.map((q) => Math.abs(Math.hypot(q[0] - mx - x, q[1] - my - y) - R)));
      if (err < 4.2 && R > 80 && R < 290) out.circles.push([r1(mx + x), r1(my + y), r1(R)]);
    }
    if (L < 24) return;
    for (let pass = 0; pass < (L > 150 ? 2 : 1); pass++) {
      const m = Math.max(3, Math.round(L / 42)), amp = pass ? 9 : 5, S = [];
      let l = 0, j = 0; const cum = [0]; for (let i = 1; i < Q.length; i++) cum.push(cum[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
      for (let i = 0; i <= m; i++) { l = (L * i) / m; while (j < Q.length - 2 && cum[j + 1] < l) j++; const u = (l - cum[j]) / (cum[j + 1] - cum[j] || 1); S.push([Q[j][0] + (Q[j + 1][0] - Q[j][0]) * u + rnd() * amp, Q[j][1] + (Q[j + 1][1] - Q[j][1]) * u + rnd() * amp]); }
      const ext = (p, q) => { const h = Math.hypot(p[0] - q[0], p[1] - q[1]) || 1, o = 14 + 10 * Math.abs(rnd()); return [p[0] + ((p[0] - q[0]) / h) * o, p[1] + ((p[1] - q[1]) / h) * o]; };
      out.sketch.push({ d: smooth([ext(S[0], S[1]), ...S, ext(S.at(-1), S.at(-2))]), len: Math.round(L), pass });
    }
  });
});
// letters: group sub-shapes whose left edge falls inside the letter before (openings in B, A, R)
const L = [];
type.forEach((d, fire) => d.split('M').filter((s) => s.trim()).forEach((s) => {
  const body = 'M' + s.trim(); let x = 0, y = 0; const X = [];
  for (const [, op, a] of body.matchAll(/([MLCQHVZ])([^MLCQHVZ]*)/g)) { const v = (a.match(/-?[\d.]+/g) || []).map(Number); if (op === 'H') { x = v[0]; X.push(x); } else if (op !== 'V' && op !== 'Z') for (let i = 0; i < v.length; i += 2) X.push(v[i]); }
  L.push({ d: body, a: Math.min(...X), b: Math.max(...X), fire });
}));
L.sort((p, q) => p.a - q.a || q.b - p.b);
L.forEach((g) => { const p = out.letters.at(-1); if (p && g.b <= p.b && g.fire === p.fire) p.d += g.d; else out.letters.push({ ...g }); });
out.letters = out.letters.map(({ d, fire }) => ({ d, fire }));
fs.writeFileSync('src/data/logo-draw.json', JSON.stringify(out));
console.log(out.pieces.map((p) => p.len), 'points', out.points.length, 'circles', out.circles, 'sketch', out.sketch.length, 'letters', out.letters.length);
