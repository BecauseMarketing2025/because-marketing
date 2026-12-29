// Pictures used by the email signatures people make at /email-signature-designer: white and dark social icons, and the
// moving color lines (GIFs that loop with no seam). Writes public/email/sig/. Signatures already sent load these files,
// so never delete or rename one; changing a file changes it in everybody's signature.
// Run: node scripts/make-signature-assets.mjs
import { mkdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';

const OUT = 'public/email/sig';
mkdirSync(OUT, { recursive: true });

const src = readFileSync('src/components/Icon.astro', 'utf8');
const glyph = (name) => src.match(new RegExp(`\\b${name}: ?['"\`](.*?)['"\`],?\\n`))?.[1] ?? (() => { throw new Error(`No icon ${name}`); })();
const ICONS = Object.fromEntries(['linkedin', 'facebook', 'instagram', 'tiktok', 'youtube', 'google'].map((n) => [n, glyph(n)]));
ICONS.x = '<path d="M4 3.5h4.3l4 5.6 4.9-5.6h2.2l-6.1 7 6.7 9.9h-4.300l-4.400-6.200-5.400 6.200H3.700l6.600-7.600zM7.300 5.200l9.400 13.500h1.100L8.400 5.200z" fill="currentColor" stroke="none"/>';
for (const [name, body] of Object.entries(ICONS)) for (const [tone, color] of [['w', '#fff'], ['d', '#17130f']]) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -5 34 34" width="78" height="78" color="${color}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${body.replaceAll('currentColor', color)}</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(`${OUT}/${name}-${tone}.png`);
}

// First and last color match, so the loop has no seam. Keys match LINES in src/data/signature.ts.
const LINES = {
  fire: ['#ff3b1f', '#ff6a13', '#ffae2b', '#ff6a13', '#ff3b1f'],
  ocean: ['#0b4f9e', '#1296db', '#2fd3c9', '#1296db', '#0b4f9e'],
  forest: ['#14532d', '#2f9e44', '#a3d65c', '#2f9e44', '#14532d'],
  royal: ['#4c1d95', '#7c3aed', '#e879f9', '#7c3aed', '#4c1d95'],
  rose: ['#9f1239', '#f43f5e', '#fdba9a', '#f43f5e', '#9f1239'],
  gold: ['#7a5410', '#c8952b', '#f5dd92', '#c8952b', '#7a5410'],
  steel: ['#1f2933', '#64748b', '#cbd5e1', '#64748b', '#1f2933'],
  neon: ['#ff2d95', '#ffb300', '#00d3a7', '#3b82f6', '#ff2d95'],
};
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const at = (stops, t) => { const p = (t % 1) * (stops.length - 1), i = Math.floor(p), a = rgb(stops[i]), b = rgb(stops[i + 1]); return a.map((v, k) => Math.round(v + (b[k] - v) * (p - i))); };
const FRAMES = 24;
for (const [name, stops] of Object.entries(LINES)) for (const [tag, w, h] of [['h', 480, 6], ['v', 6, 240]]) {
  const len = Math.max(w, h), raw = Buffer.alloc(w * h * 3 * FRAMES);
  for (let f = 0, o = 0; f < FRAMES; f++) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++, o += 3) raw.set(at(stops, ((tag === 'h' ? x : y) / len + 1 - f / FRAMES) % 1), o);
  await sharp(raw, { raw: { width: w, height: h * FRAMES, channels: 3, pageHeight: h } }).gif({ delay: Array(FRAMES).fill(160), loop: 0, colours: 128, dither: 0, effort: 10 }).toFile(`${OUT}/line-${name}-${tag}.gif`);
}
