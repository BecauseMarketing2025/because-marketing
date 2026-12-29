// Email signature designer: the designs and the HTML they turn into. Used by /email-signature-designer and /hub.
// Email rules this follows: tables and inline styles only, hosted pictures only, no SVG, and under Gmail's
// 10,000-character limit. Everything a visitor types is escaped, and links are limited to web, email and phone addresses.
export const DESIGNS = [
  { id: 'headliner', name: 'Headliner', blurb: 'Photo, moving line, all the details' },
  { id: 'nameplate', name: 'Nameplate', blurb: 'A dark card that stands out' },
  { id: 'clean', name: 'Clean', blurb: 'Text only, one moving line' },
  { id: 'ticket', name: 'Ticket', blurb: 'A block of your color on the left' },
  { id: 'stacked', name: 'Stacked', blurb: 'Centered, reads well on phones' },
  { id: 'marquee', name: 'Marquee', blurb: 'Your name in big letters' },
] as const;
export type DesignId = (typeof DESIGNS)[number]['id'];

/** The moving color lines. The GIFs come from scripts/make-signature-assets.mjs. `accent` is the color that goes with each. */
export const LINES = [
  { id: 'fire', name: 'Fire', accent: '#d9400f', css: '#ff3b1f,#ff6a13,#ffae2b' },
  { id: 'ocean', name: 'Ocean', accent: '#0b5fae', css: '#0b4f9e,#1296db,#2fd3c9' },
  { id: 'forest', name: 'Forest', accent: '#1f7a37', css: '#14532d,#2f9e44,#a3d65c' },
  { id: 'royal', name: 'Royal', accent: '#6d28d9', css: '#4c1d95,#7c3aed,#e879f9' },
  { id: 'rose', name: 'Rose', accent: '#be123c', css: '#9f1239,#f43f5e,#fdba9a' },
  { id: 'gold', name: 'Gold', accent: '#8a6012', css: '#7a5410,#c8952b,#f5dd92' },
  { id: 'steel', name: 'Steel', accent: '#334155', css: '#1f2933,#64748b,#cbd5e1' },
  { id: 'neon', name: 'Neon', accent: '#c81e78', css: '#ff2d95,#ffb300,#00d3a7,#3b82f6' },
] as const;

export const SOCIALS = [
  { id: 'linkedin', name: 'LinkedIn', ph: 'linkedin.com/in/you' },
  { id: 'facebook', name: 'Facebook', ph: 'facebook.com/yourpage' },
  { id: 'instagram', name: 'Instagram', ph: 'instagram.com/you' },
  { id: 'youtube', name: 'YouTube', ph: 'youtube.com/@you' },
  { id: 'tiktok', name: 'TikTok', ph: 'tiktok.com/@you' },
  { id: 'x', name: 'X', ph: 'x.com/you' },
  { id: 'google', name: 'Google reviews', ph: 'Your Google review link' },
] as const;

export type Signature = {
  design: DesignId; line: string; accent: string; shape: 'circle' | 'rounded' | 'square';
  name: string; title: string; company: string; phone: string; email: string; website: string; address: string; note: string; image: string;
  linkedin: string; facebook: string; instagram: string; youtube: string; tiktok: string; x: string; google: string;
  button: string; buttonUrl: string;
  promo: string; promoText: string; promoUrl: string;
  /** "Made with Because Marketing" under the signature. Always the visitor's choice. */
  credit: boolean;
};
export const BLANK: Signature = {
  design: 'headliner', line: 'fire', accent: '#d9400f', shape: 'circle',
  name: '', title: '', company: '', phone: '', email: '', website: '', address: '', note: '', image: '',
  linkedin: '', facebook: '', instagram: '', youtube: '', tiktok: '', x: '', google: '',
  button: '', buttonUrl: '', promo: '', promoText: '', promoUrl: '', credit: true,
};
export const STYLE_KEYS = ['design', 'line', 'accent', 'shape', 'credit'] as const;

/** Made-up people shown until the visitor types something. 555-01xx numbers and example.com are reserved for examples. */
const SOCIAL_ALL = { linkedin: 'example.com', facebook: 'example.com', instagram: 'example.com' };
export const SAMPLES: { id: string; label: string; data: Partial<Signature> }[] = [
  { id: 'owner', label: 'Business owner', data: { design: 'headliner', line: 'fire', name: 'Jordan Avery', title: 'Owner', company: 'Avery & Co.', phone: '713-555-0142', email: 'jordan@example.com', website: 'example.com', ...SOCIAL_ALL, button: 'Book a call', buttonUrl: 'example.com' } },
  { id: 'realtor', label: 'Realtor', data: { design: 'ticket', line: 'gold', name: 'Taylor Brooks', title: 'Realtor', company: 'Brooks Home Group', phone: '713-555-0168', email: 'taylor@example.com', website: 'example.com', ...SOCIAL_ALL, button: 'See my listings', buttonUrl: 'example.com', promo: 'What is your home worth?', promoText: 'Get a free estimate this week', promoUrl: 'example.com', note: 'License no. 000000' } },
  { id: 'contractor', label: 'Contractor', data: { design: 'marquee', line: 'ocean', name: 'Casey Dalton', title: 'Project Manager', company: 'Dalton Roofing', phone: '713-555-0117', email: 'casey@example.com', website: 'example.com', facebook: 'example.com', google: 'example.com', button: 'Get a free estimate', buttonUrl: 'example.com' } },
  { id: 'attorney', label: 'Attorney', data: { design: 'clean', line: 'steel', name: 'Morgan Ellis', title: 'Attorney', company: 'Ellis Law', phone: '713-555-0125', email: 'morgan@example.com', website: 'example.com', address: '100 Main St, Houston, TX', linkedin: 'example.com', note: 'This email may be confidential. If it reached you by mistake, please delete it and tell me.' } },
  { id: 'church', label: 'Church staff', data: { design: 'stacked', line: 'royal', name: 'Riley Carter', title: 'Family Pastor', company: 'Grace Hill Church', phone: '713-555-0156', email: 'riley@example.com', website: 'example.com', facebook: 'example.com', instagram: 'example.com', youtube: 'example.com', button: 'Plan your visit', buttonUrl: 'example.com' } },
  { id: 'consultant', label: 'Consultant', data: { design: 'nameplate', line: 'neon', name: 'Quinn Parker', title: 'Business Consultant', company: 'Parker Advisory', phone: '713-555-0134', email: 'quinn@example.com', website: 'example.com', linkedin: 'example.com', youtube: 'example.com', button: 'Book a call', buttonUrl: 'example.com' } },
];

export const HOST = 'https://www.becausemarketing.net';
const ASSETS = '/email/sig';
const MADE = `${HOST}/email-signature-designer`;
export const GMAIL_LIMIT = 10000;

const esc = (s: string) => s.trim().replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** A safe web address, or '' when it isn't one. "example.com" becomes "https://example.com". */
export function webUrl(s: string): string {
  const t = s.trim();
  if (!t || /\s/.test(t)) return '';
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(t) && !/^[\w.-]+:\d/.test(t) ? t : `https://${t}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes('.') && !url.username ? url.href : '';
  } catch { return ''; }
}
const bare = (s: string) => s.trim().replace(/^https?:\/\//i, '').replace(/\/+$/, '');
const hex = (s: string) => (/^#[\da-f]{6}$/i.test(s) ? s : BLANK.accent);
/** True when dark letters read better on this color. */
export function isLight(color: string) {
  const [r, g, b] = [1, 3, 5].map((i) => { const v = parseInt(hex(color).slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.32;
}
const initials = (s: string) => s.trim().split(/\s+/).filter((w) => /^[\p{L}\d]/u.test(w)).map((w) => [...w][0]).filter((_, i, a) => i === 0 || i === a.length - 1).join('').toUpperCase();

const FONT = 'font-family:Arial,Helvetica,sans-serif';
const table = (inner: string, style = '', attrs = '') => `<table cellpadding="0" cellspacing="0" border="0" role="presentation"${attrs} style="border-collapse:collapse;${style}">${inner}</table>`;

/** Turns a signature into the HTML that gets pasted. `host` is where its pictures load from: always the live site when copying. */
export function buildSignature(input: Partial<Signature>, host = HOST): string {
  const s = { ...BLANK, ...input };
  const accent = hex(s.accent);
  const on = isLight(accent) ? '#17130f' : '#ffffff';
  const line = LINES.find((l) => l.id === s.line);
  const pic = (f: string) => `${host}${ASSETS}/${f}`;
  const INK = '#1b1715', SOFT = '#5d5550';
  const text = (v: string, size: number, color: string, more = '') => (v.trim() ? `<div style="font-size:${size}px;line-height:${Math.round(size * 1.4)}px;color:${color};${more}">${esc(v)}</div>` : '');
  const link = (href: string, label: string, color: string) => `<a href="${esc(href)}" target="_blank" style="color:${color};text-decoration:none">${label}</a>`;

  const rule = (w: number, h = 4) => (line
    ? `<img src="${pic(`line-${line.id}-h.gif`)}" width="${w}" height="${h}" alt="" style="display:block;border:0;width:${w}px;height:${h}px">`
    : `<div style="width:${w}px;height:${h}px;line-height:${h}px;font-size:1px;background:${accent}">&nbsp;</div>`);
  const post = (h: number) => (line
    ? `<img src="${pic(`line-${line.id}-v.gif`)}" width="5" height="${h}" alt="" style="display:block;border:0;width:5px;height:${h}px">`
    : `<div style="width:5px;height:${h}px;font-size:1px;background:${accent}">&nbsp;</div>`);

  const radius = (n: number) => ({ circle: `${Math.round(n / 2)}px`, rounded: '14px', square: '0' })[s.shape] ?? '14px';
  const web = webUrl(s.website);
  const photo = (n: number, bg = accent, fg = on) => {
    const src = webUrl(s.image);
    if (src) {
      const img = `<img src="${esc(src)}" width="${n}"${s.shape === 'circle' ? ` height="${n}"` : ''} alt="${esc(s.company || s.name)}" style="display:block;border:0;width:${n}px;${s.shape === 'circle' ? `height:${n}px;object-fit:cover;` : 'height:auto;'}border-radius:${radius(n)}">`;
      return web ? `<a href="${esc(web)}" target="_blank">${img}</a>` : img;
    }
    const who = initials(s.name || s.company);
    return who ? table(`<tr><td width="${n}" height="${n}" align="center" valign="middle" bgcolor="${bg}" style="width:${n}px;height:${n}px;background:${bg};border-radius:${radius(n)};${FONT};font-size:${Math.round(n * 0.4)}px;font-weight:bold;color:${fg}">${esc(who)}</td></tr>`) : '';
  };

  // Contact details, as separate links so each one opens the right thing.
  const contact = (color: string): string[] => {
    const out: string[] = [];
    const digits = s.phone.replace(/[^\d+]/g, '');
    if (s.phone.trim()) out.push(digits.length > 6 ? link(`tel:${digits}`, esc(s.phone), color) : esc(s.phone));
    if (s.email.trim()) out.push(/^[^\s@"<>]+@[^\s@"<>]+$/.test(s.email.trim()) ? link(`mailto:${s.email.trim()}`, esc(s.email), color) : esc(s.email));
    if (web) out.push(link(web, esc(bare(s.website)), color));
    return out;
  };
  const lines = (color: string, soft: string) => contact(color).map((c) => `<div style="font-size:13px;line-height:20px;color:${color}">${c}</div>`).join('') + text(s.address, 13, soft);

  const icons = (align = '', bg = accent, tone = isLight(accent) ? 'd' : 'w') => {
    const cells = SOCIALS.map((o) => [o, webUrl(s[o.id])] as const).filter(([, href]) => href)
      .map(([o, href]) => `<td style="padding:0 6px 0 0"><a href="${esc(href)}" target="_blank"><img src="${pic(`${o.id}-${tone}.png`)}" width="26" height="26" alt="${o.name}" bgcolor="${bg}" style="display:block;border:0;width:26px;height:26px;background:${bg};border-radius:7px"></a></td>`);
    return cells.length ? table(`<tr>${cells.join('')}</tr>`, 'margin-top:10px', align) : '';
  };
  const button = (align = '', bg = accent, fg = on) => {
    const href = webUrl(s.buttonUrl);
    return s.button.trim() && href ? table(`<tr><td bgcolor="${bg}" style="background:${bg};border-radius:18px;padding:8px 17px;${FONT};font-size:13px;line-height:17px"><a href="${esc(href)}" target="_blank" style="color:${fg};font-weight:bold;text-decoration:none">${esc(s.button)}</a></td></tr>`, 'margin-top:11px', align) : '';
  };
  const role = [s.title, s.company].map((v) => v.trim()).filter(Boolean);
  const C = ' align="center"';

  let main = '';
  if (s.design === 'nameplate') {
    const pale = '#d6cfc8', glow = isLight(accent) ? accent : '#ffffff', p = photo(84, accent, on);
    main = table(`<tr><td colspan="2" style="font-size:0;line-height:0">${rule(440, 5)}</td></tr><tr><td bgcolor="#151215" style="background:#151215;padding:20px 22px;${FONT}">${text(s.name, 24, '#ffffff', 'font-weight:bold;')}${text(role.join(', '), 13, pale, 'padding-bottom:8px;')}${lines('#ffffff', pale)}${icons('', '#2c272d', 'w')}${button('', glow, '#17130f')}</td><td align="right" valign="top" bgcolor="#151215" style="background:#151215;padding:20px 22px 20px 0">${p}</td></tr>`, 'width:440px', ' width="440" bgcolor="#151215"');
  } else if (s.design === 'clean') {
    const c = contact(INK).join(`<span style="color:${accent}"> &nbsp;|&nbsp; </span>`);
    main = `<div style="${FONT}">${text(s.name, 19, INK, 'font-weight:bold;')}${text(role.join(', '), 13, SOFT)}<div style="padding:8px 0">${rule(180, 3)}</div>${c ? `<div style="font-size:13px;line-height:20px;color:${INK}">${c}</div>` : ''}${text(s.address, 13, SOFT)}${icons()}${button()}</div>`;
  } else if (s.design === 'ticket') {
    main = table(`<tr><td width="136" align="center" valign="middle" bgcolor="${accent}" style="width:136px;background:${accent};padding:20px 14px;${FONT};border-radius:14px 0 0 14px">${table(`<tr><td>${photo(92, on, accent)}</td></tr>`, '', C)}${text(s.company, 14, on, 'font-weight:bold;padding-top:10px;')}</td><td valign="middle" bgcolor="#f6f2ec" style="background:#f6f2ec;padding:18px 24px;${FONT};border-radius:0 14px 14px 0">${text(s.name, 21, INK, 'font-weight:bold;')}${text(s.title, 13, SOFT)}<div style="padding:8px 0">${rule(170, 4)}</div>${lines(INK, SOFT)}${icons()}${button()}</td></tr>`);
  } else if (s.design === 'stacked') {
    main = table(`<tr><td align="center" style="${FONT}">${table(`<tr><td>${photo(92)}</td></tr>`, '', C)}${text(s.name, 21, INK, 'font-weight:bold;padding-top:10px;')}${text(role.join(', '), 13, SOFT)}${table(`<tr><td style="padding:9px 0">${rule(220, 4)}</td></tr>`, '', C)}${lines(INK, SOFT)}${icons(C)}${button(C)}</td></tr>`, 'width:320px', ' width="320"');
  } else if (s.design === 'marquee') {
    main = `<div style="${FONT}">${text(s.name.toUpperCase(), 32, accent, 'line-height:36px;font-weight:bold;letter-spacing:-.5px;')}${text(role.join(', '), 14, INK, 'font-weight:bold;')}<div style="padding:9px 0 11px">${rule(420, 5)}</div>${table(`<tr>${webUrl(s.image) ? `<td valign="top" style="padding:0 18px 0 0">${photo(76)}</td>` : ''}<td valign="top" style="${FONT};padding:0 30px 0 0">${lines(INK, SOFT)}</td><td valign="top">${icons().replace('margin-top:10px', '')}${button()}</td></tr>`)}</div>`;
  } else {
    const p = photo(104);
    // The bar is as tall as the text beside it.
    const rows = [s.name && 29, s.title && 18, s.company && 20, 20 * contact(INK).length, s.address && 20, SOCIALS.some((o) => webUrl(s[o.id])) && 36, s.button.trim() && webUrl(s.buttonUrl) && 44].reduce<number>((n, v) => n + (Number(v) || 0), 0);
    main = table(`<tr>${p ? `<td valign="middle" style="padding:0 18px 0 0">${p}</td>` : ''}<td valign="middle" style="padding:0 18px 0 0">${post(Math.max(90, Math.min(240, rows)))}</td><td valign="middle" style="${FONT}">${text(s.name, 21, INK, 'font-weight:bold;')}${text(s.title, 13, SOFT)}${text(s.company, 14, accent, 'font-weight:bold;')}${lines(INK, SOFT)}${icons()}${button()}</td></tr>`);
  }

  const promoUrl = webUrl(s.promoUrl);
  const words = `${text(s.promo, 18, on, 'line-height:22px;font-weight:bold;')}${text(s.promoText, 13, on)}`;
  const promo = s.promo.trim()
    ? table(`<tr><td style="padding-top:16px;font-size:0;line-height:0">${rule(440, 5)}</td></tr><tr><td bgcolor="${accent}" style="background:${accent};padding:15px 20px;${FONT}">${promoUrl ? `<a href="${esc(promoUrl)}" target="_blank" style="color:${on};text-decoration:none">${words}</a>` : words}</td></tr>`, 'width:440px', ' width="440"')
    : '';
  const note = s.note.trim() ? `<div style="${FONT};max-width:440px;padding-top:12px;font-size:11px;line-height:16px;color:#6b625c">${esc(s.note)}</div>` : '';
  const credit = s.credit ? `<div style="${FONT};padding-top:10px;font-size:11px;line-height:16px;color:#6b625c">Signature by <a href="${MADE}" target="_blank" style="color:#6b625c">Because Marketing</a></div>` : '';
  return main + promo + note + credit;
}

/** The short version for replies: no pictures. */
export function buildReply(input: Partial<Signature>): string {
  const s = { ...BLANK, ...input }, accent = hex(s.accent), href = webUrl(s.buttonUrl);
  const dark = isLight(accent) ? '#1b1715' : accent; // light colors are hard to read as text on white
  const digits = s.phone.replace(/[^\d+]/g, '');
  const row = [
    s.phone.trim() && (digits.length > 6 ? `<a href="tel:${digits}" style="color:#1b1715;text-decoration:none">${esc(s.phone)}</a>` : esc(s.phone)),
    s.button.trim() && href && `<a href="${esc(href)}" target="_blank" style="color:${dark};font-weight:bold;text-decoration:none">${esc(s.button)}</a>`,
  ].filter(Boolean).join(' &nbsp;|&nbsp; ');
  return `<div style="${FONT};font-size:13px;line-height:19px;color:#5d5550">${[s.name.trim() && `<b style="font-size:15px;color:#1b1715">${esc(s.name)}</b>`, [s.title, s.company].filter((v) => v.trim()).map(esc).join(', '), row].filter(Boolean).join('<br>')}</div>`;
}

/** Reads a saved or shared design back, ignoring anything that isn't a known setting. */
export function readSignature(raw: unknown): Signature {
  const out = { ...BLANK } as Record<string, unknown>;
  if (raw && typeof raw === 'object') for (const [k, v] of Object.entries(BLANK)) {
    const got = (raw as Record<string, unknown>)[k];
    if (typeof got === typeof v) out[k] = typeof got === 'string' ? got.slice(0, 600) : got;
  }
  if (!DESIGNS.some((d) => d.id === out.design)) out.design = BLANK.design;
  if (out.line !== '' && !LINES.some((l) => l.id === out.line)) out.line = BLANK.line;
  if (!['circle', 'rounded', 'square'].includes(out.shape as string)) out.shape = BLANK.shape;
  out.accent = hex(out.accent as string);
  return out as Signature;
}
/** True once the visitor has typed anything of their own. */
export const started = (s: Signature) => Object.keys(BLANK).some((k) => !(STYLE_KEYS as readonly string[]).includes(k) && String(s[k as keyof Signature]).trim() !== '');
/** The made-up person, in the visitor's chosen style. */
export const sample = (id: string, style: Signature): Signature => {
  const d = (SAMPLES.find((x) => x.id === id) ?? SAMPLES[0]).data;
  return { ...BLANK, ...d, ...Object.fromEntries(STYLE_KEYS.map((k) => [k, style[k]])) } as Signature;
};
