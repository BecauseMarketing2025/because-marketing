// QR codes: what goes in them and how they're drawn. Used by /qr-code-generator and the hub's "My QR codes".
// Everything here runs in the visitor's browser. A plain code holds the address, number or Wi-Fi login itself, so it never expires.
// A trackable code holds <our site>/q?<id> instead; pages/q.astro looks up where that goes and counts the scan.
import qrcode from 'qrcode-generator';
import { SITE } from './site';
import { webUrl } from './signature';

qrcode.stringToBytes = (s: string) => [...new TextEncoder().encode(s)]; // accents, emoji and other alphabets

export const QR_TOOL = '/qr-code-generator';
export const scanUrl = (id: string) => `${SITE.canonical}/q?${id}`;

// ---- What it opens ----
export const KINDS = [['web', 'Website'], ['phone', 'Phone call'], ['sms', 'Text message'], ['email', 'Email'], ['wifi', 'Wi-Fi'], ['card', 'Contact card'], ['text', 'Plain text']] as const;
export type Kind = (typeof KINDS)[number][0];
export type Values = Record<string, string>;
export type Made = { text: string } | { error: string; field: string };

/** "(713) 555-0143" becomes +17135550143. Numbers from elsewhere keep the country code typed after a plus sign. */
export function dial(s: string): string {
  const d = s.replace(/\D/g, '');
  if (s.trim().startsWith('+')) return d.length >= 7 && d.length <= 15 ? `+${d}` : '';
  if (d.length === 10) return `+1${d}`;
  return d.length === 11 && d[0] === '1' ? `+${d}` : '';
}
const mail = (s: string) => (/^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/.test(s.trim()) ? s.trim() : '');
const wifi = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');
const card = (s: string) => s.trim().replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n');
const PHONE = 'Use a 10-digit number, or start with + and the country code.';

/** The text a phone's camera reads. An empty box comes back as an error with no message, so nothing scolds before it's filled in. */
export function encode(kind: Kind, v: Values): Made {
  const need = (field: string, error: string) => ({ field, error: v[field]?.trim() ? error : '' });
  if (kind === 'web') { const text = webUrl(v.url ?? ''); return text ? { text } : need('url', 'That doesn’t look like a web address.'); }
  if (kind === 'phone') { const n = dial(v.phone ?? ''); return n ? { text: `tel:${n}` } : need('phone', PHONE); }
  if (kind === 'sms') { const n = dial(v.sms ?? ''); return n ? { text: `SMSTO:${n}:${(v.message ?? '').trim()}` } : need('sms', PHONE); }
  if (kind === 'email') {
    const to = mail(v.email ?? '');
    if (!to) return need('email', 'That email address doesn’t look right.');
    const q = [['subject', v.subject], ['body', v.body]].filter(([, x]) => x?.trim()).map(([k, x]) => `${k}=${encodeURIComponent(x!.trim())}`).join('&');
    return { text: `mailto:${to}${q && `?${q}`}` };
  }
  if (kind === 'wifi') {
    if (!v.ssid) return { field: 'ssid', error: '' };
    const open = v.security === 'nopass';
    if (!open && !v.password) return { field: 'password', error: '' };
    if (!open && v.password.length < 8) return { field: 'password', error: 'Wi-Fi passwords have at least 8 characters.' };
    return { text: `WIFI:T:${open ? 'nopass' : 'WPA'};S:${wifi(v.ssid)};${open ? '' : `P:${wifi(v.password)};`}${v.hidden ? 'H:true;' : ''};` };
  }
  if (kind === 'card') {
    const first = v.first?.trim() ?? '', last = v.last?.trim() ?? '', org = v.org?.trim() ?? '';
    if (!first && !last && !org) return { field: 'first', error: '' };
    const tel = v.cphone?.trim() ? dial(v.cphone) : '', em = v.cemail?.trim() ? mail(v.cemail) : '', web = v.cweb?.trim() ? webUrl(v.cweb) : '';
    if (v.cphone?.trim() && !tel) return { field: 'cphone', error: PHONE };
    if (v.cemail?.trim() && !em) return { field: 'cemail', error: 'That email address doesn’t look right.' };
    if (v.cweb?.trim() && !web) return { field: 'cweb', error: 'That doesn’t look like a web address.' };
    return { text: ['BEGIN:VCARD', 'VERSION:3.0', `N:${card(last)};${card(first)};;;`, `FN:${card([first, last].filter(Boolean).join(' ') || org)}`, org && `ORG:${card(org)}`, v.title?.trim() && `TITLE:${card(v.title)}`, tel && `TEL;TYPE=WORK,VOICE:${tel}`, em && `EMAIL:${em}`, web && `URL:${web}`, 'END:VCARD'].filter(Boolean).join('\n') };
  }
  const text = v.text?.trim() ?? '';
  return text ? { text } : { field: 'text', error: '' };
}

// ---- How it looks ----
export const SHAPES = [['square', 'Classic'], ['round', 'Rounded'], ['dots', 'Dots']] as const;
export type Look = { fg: string; eye: string; bg: string; shape: (typeof SHAPES)[number][0]; logo: string };
export const LOOK: Look = { fg: '#000000', eye: '#000000', bg: '#ffffff', shape: 'square', logo: '' };
/** Saved looks come back from the member's account, so only known-safe values get through to the page. */
export function readLook(x: any): Look {
  const hex = (v: unknown, or: string) => (/^#[0-9a-f]{6}$/i.test(String(v)) ? String(v) : or);
  return {
    fg: hex(x?.fg, LOOK.fg), eye: hex(x?.eye, LOOK.eye), bg: hex(x?.bg, LOOK.bg),
    shape: SHAPES.find(([k]) => k === x?.shape)?.[0] ?? LOOK.shape,
    logo: /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/]+=*$/.test(x?.logo ?? '') ? x.logo : '',
  };
}
const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(hex.slice(i, i + 2), 16) / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** Phones need dark marks on a light background. Says what's wrong, or nothing. */
export function hardToScan({ fg, eye, bg }: Look): string {
  const b = light(bg), marks = [light(fg), light(eye)];
  if (marks.some((m) => m >= b)) return 'Some phones can’t read a light code on a dark background. Make the background the lighter color.';
  return marks.some((m) => (b + 0.05) / (m + 0.05) < 4) ? 'These colors are too close together to scan well. Try a darker code or a lighter background.' : '';
}

const EDGE = 4; // the quiet border phones look for
type Art = { size: number; marks: string; eyes: string; logo: { at: number; size: number } | null };
/** The code as two drawings, the pattern and the three corners, in squares. Null when the text is too long for a code. */
export function draw(text: string, look: Look): Art | null {
  let q;
  try { q = qrcode(0, look.logo ? 'H' : 'M'); q.addData(text); q.make(); } catch { return null; } // H still reads with the middle covered
  const n = q.getModuleCount(), r = (v: number) => +v.toFixed(3);
  // A cleared square in the middle for the logo, under a quarter of the width.
  let hole = look.logo ? Math.floor(n * 0.24) : 0;
  if (hole && (n - hole) % 2) hole--;
  const from = (n - hole) / 2, inHole = (x: number, y: number) => !!hole && x >= from && x < from + hole && y >= from && y < from + hole;
  const corner = (x: number, y: number) => (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < n && y < n && q.isDark(y, x) && !corner(x, y) && !inHole(x, y);
  // Phones line the code up by the small square near the bottom right, so that one is always solid.
  const anchor = (x: number, y: number) => n > 21 && x >= n - 9 && x <= n - 5 && y >= n - 9 && y <= n - 5;
  let marks = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (!on(x, y)) continue;
    const X = x + EDGE, Y = y + EDGE;
    if (look.shape === 'square') { let w = 1; while (on(x + w, y)) w++; marks += `M${X} ${Y}h${w}v1h-${w}z`; x += w - 1; continue; }
    if (look.shape === 'dots' && anchor(x, y)) { marks += `M${X} ${Y}h1v1h-1z`; continue; }
    if (look.shape === 'dots') { marks += `M${r(X + 0.04)} ${Y + 0.5}a.46 .46 0 1 0 .92 0a.46 .46 0 1 0 -.92 0z`; continue; }
    // Rounded: a corner is round only where nothing touches it, so neighbors flow together.
    const up = on(x, y - 1), down = on(x, y + 1), left = on(x - 1, y), right = on(x + 1, y), a = 0.5;
    const tl = up || left ? 0 : a, tr = up || right ? 0 : a, br = down || right ? 0 : a, bl = down || left ? 0 : a;
    marks += `M${r(X + tl)} ${Y}H${r(X + 1 - tr)}${tr ? `a${a} ${a} 0 0 1 ${a} ${a}` : ''}V${r(Y + 1 - br)}${br ? `a${a} ${a} 0 0 1 -${a} ${a}` : ''}H${r(X + bl)}${bl ? `a${a} ${a} 0 0 1 -${a} -${a}` : ''}V${r(Y + tl)}${tl ? `a${a} ${a} 0 0 1 ${a} -${a}` : ''}z`;
  }
  const box = (x: number, y: number, s: number, c: number) => (c ? `M${r(x + c)} ${y}h${r(s - 2 * c)}a${c} ${c} 0 0 1 ${c} ${c}v${r(s - 2 * c)}a${c} ${c} 0 0 1 -${c} ${c}h-${r(s - 2 * c)}a${c} ${c} 0 0 1 -${c} -${c}v-${r(s - 2 * c)}a${c} ${c} 0 0 1 ${c} -${c}z` : `M${x} ${y}h${s}v${s}h-${s}z`);
  const c = look.shape === 'square' ? [0, 0, 0] : [2.2, 1.4, 1];
  const eyes = [[0, 0], [n - 7, 0], [0, n - 7]].map(([x, y]) => box(x + EDGE, y + EDGE, 7, c[0]) + box(x + EDGE + 1, y + EDGE + 1, 5, c[1]) + box(x + EDGE + 2, y + EDGE + 2, 3, c[2])).join('');
  return { size: n + EDGE * 2, marks, eyes, logo: hole ? { at: from + EDGE + 0.5, size: hole - 1 } : null };
}
/** One sharp drawing at any print size. */
export function svg(text: string, look: Look): string {
  const a = draw(text, look);
  if (!a) return '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a.size} ${a.size}"${look.shape === 'square' ? ' shape-rendering="crispEdges"' : ''}><path fill="${look.bg}" d="M0 0h${a.size}v${a.size}H0z"/><path fill="${look.fg}" d="${a.marks}"/><path fill="${look.eye}" fill-rule="evenodd" d="${a.eyes}"/>${a.logo ? `<image href="${look.logo}" x="${a.logo.at}" y="${a.logo.at}" width="${a.logo.size}" height="${a.logo.size}"/>` : ''}</svg>`;
}
export async function png(text: string, look: Look, width = 2000): Promise<Blob | null> {
  const a = draw(text, look);
  if (!a) return null;
  const cell = Math.ceil(width / a.size), c = document.createElement('canvas'), g = c.getContext('2d')!;
  c.width = c.height = a.size * cell;
  g.fillStyle = look.bg; g.fillRect(0, 0, c.width, c.height);
  g.scale(cell, cell);
  g.fillStyle = look.fg; g.fill(new Path2D(a.marks));
  g.fillStyle = look.eye; g.fill(new Path2D(a.eyes), 'evenodd');
  if (a.logo) { const i = new Image(); i.src = look.logo; await i.decode(); g.drawImage(i, a.logo.at, a.logo.at, a.logo.size, a.logo.size); }
  return new Promise((done) => c.toBlob(done, 'image/png'));
}
/** Fits a picked picture into a square and shrinks it, so it can be saved with the code. It never leaves the browser until then. */
export async function readLogo(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const i = new Image(); i.src = url; await i.decode();
    const w = i.naturalWidth || 256, h = i.naturalHeight || 256, s = 256 / Math.max(w, h), c = document.createElement('canvas'), g = c.getContext('2d')!;
    c.width = c.height = 256;
    g.drawImage(i, (256 - w * s) / 2, (256 - h * s) / 2, w * s, h * s);
    const out = c.toDataURL('image/png');
    return out.length < 120000 ? out : c.toDataURL('image/webp', 0.85);
  } finally { URL.revokeObjectURL(url); }
}
export function download(blob: Blob, name: string) {
  const href = URL.createObjectURL(blob);
  Object.assign(document.createElement('a'), { href, download: name }).click();
  setTimeout(() => URL.revokeObjectURL(href), 10000);
}
export const fileName = (s: string) => `${s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'code'}-qr`;

/** Members' trackable codes, as the hub keeps them. Scan counts are totals only; nothing about who scanned. */
export type QrCode = { id: string; name: string; to: string; look: Look; scans: number; last: string; days: Record<string, number>; hours: Record<string, number>; devices: Record<string, number>; places: Record<string, number> };
