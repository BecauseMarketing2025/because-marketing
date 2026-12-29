// Quotes: the math, the service list and the quote itself, shared by the client page (/quote), the
// send page (/quote-desk) and the Quotes tab of Brandon's private command center. Change it here, then
// copy the folder's files to the command center too.
(() => {
const SITE = 'https://www.becausemarketing.net';
const APP = 'https://script.google.com/macros/s/AKfycbzMBXNmfBXpiHGrgygEZfaaIUDGdD6QzT1gNIICfLbRBy6zYol6D9GZ_9gx-VZfhi2V/exec';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = (v) => { const n = parseFloat(String(v ?? '').replace(/[$,\s]/g, '')); return isFinite(n) ? n : 0; };
const pos = (v) => Math.max(0, num(v));
const cents = (v) => Math.round((num(v) + Number.EPSILON) * 100);
const money = (c) => (c < 0 ? '−' : '') + '$' + (Math.abs(c) / 100).toLocaleString('en-US', { minimumFractionDigits: c % 100 ? 2 : 0, maximumFractionDigits: 2 });
const day = (s, o = { month: 'long', day: 'numeric', year: 'numeric' }) => { const m = /^(\d{4})-(\d\d)-(\d\d)/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]).toLocaleDateString('en-US', o) : ''; };
const todayCT = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Chicago' });
const addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };

// [name, description, how it's billed, its page on our site, its icon]. The 16 site services plus the add-ons Brandon quotes most.
const SERVICES = {
  Build: [
    ['Website Design', 'A fast, custom website built to rank and built to sell. Includes design, page layouts, mobile version, contact forms, basic on-page SEO and launch.', 'once', '/websites', 'browser'],
    ['Landing Page', 'One focused page for a single offer or campaign, with a clear call to action and a form that sends leads straight to you.', 'once', '/services/lead-generation', 'page'],
    ['E-commerce Store', 'An online store with product pages, cart, checkout and payments set up and ready to take orders.', 'once', '/websites', 'bag'],
    ['Website Care', 'Updates, backups, fixes and small content changes, so your site stays fast, secure and current.', 'month', '/websites', 'shield'],
    ['Brand & Logo Design', 'Logo design or refresh, colors, type and brand standards, delivered with every file you need for print and web.', 'once', '/brand', 'flame'],
    ['App Development', 'A custom web app, member portal or dashboard, designed and built in-house around the way you work.', 'once', '/services/app-development', 'code'],
    ['Video, 3D & Graphic Design', 'Video production, 3D product renderings and graphics made to stop the scroll.', 'once', '/services/video-production', 'play'],
    ['Explainer Video', 'An animated video that shows how your product, program or process works, in the style that fits your brand. Includes script, design, animation and sound.', 'once', '/services/explainer-videos', 'film'],
  ],
  'Get found': [
    ['SEO Services', 'Ongoing search engine optimization: keyword research, on-page work, technical fixes, new content and monthly reporting.', 'month', '/services/seo', 'search'],
    ['Local SEO & Google Business Profile', 'Set up and ongoing care of your Google Business Profile, local listings and reviews, so nearby customers find you in Maps.', 'month', '/services/seo', 'pin'],
    ['AI Search Optimization', 'Content and site changes that help ChatGPT, Google AI Overviews and Perplexity quote and recommend you.', 'month', '/services/ai-search-optimization', 'ai'],
    ['Social Media Marketing', 'Consistent, on-brand content: planning, design, captions, posting and monthly reporting on the channels that suit your business.', 'month', '/services/social-media-marketing', 'chat'],
    ['Content Marketing', 'Articles, pages and video planned around what your customers search for, written and published for you.', 'month', '/services/content-marketing', 'book'],
  ],
  'Get leads': [
    ['Lead Generation', 'A measurable online lead system: landing pages, offers, forms, call tracking and follow-up built to make the phone ring.', 'month', '/services/lead-generation', 'magnet'],
    ['Paid Ads & PPC', 'Google Ads, Local Services Ads and Meta campaigns: setup, creative, weekly tuning and reporting tracked to the sale. Ad spend is paid directly to the ad platform and is not included.', 'month', '/services/paid-advertising', 'target'],
    ['Email Marketing', 'Newsletters and automated emails that turn your list into repeat sales, written, designed and sent for you.', 'month', '/services/email-marketing', 'mail'],
    ['Marketing Automation', 'Email drips, CRM flows and reporting that follow up with every lead on autopilot.', 'month', '/services/marketing-automation', 'bolt'],
    ['CRM Setup', 'Your CRM set up with pipelines, contact fields, lead capture and automations, plus training for your team.', 'once', '/services/marketing-automation', 'team'],
  ],
  Sell: [
    ['Pitch Decks & Sales Materials', 'Investor decks, brochures and sales collateral, written and designed to win the room.', 'once', '/services/pitch-decks-sales-materials', 'rocket'],
    ['Sales Training', 'Scripts, process and coaching that help your team turn more leads into closed deals.', 'once', '/services/sales-training', 'handshake'],
    ['Marketing Consulting', 'Audits, 90-day plans and fractional CMO leadership before you spend another dollar.', 'month', '/services/marketing-consulting', 'chart'],
    ['Influencer Marketing', 'A creator program built and run for you: outreach, contracts, content and reports.', 'month', '/services/influencer-marketing', 'star'],
  ],
};
// Line icons in a 24 by 24 box, the same set as the website's Icon.astro. Plain paths, so the PDF can draw them too.
const box = (x, y, w, h, c) => `M${x + c} ${y}h${w - 2 * c}a${c} ${c} 0 0 1 ${c} ${c}v${h - 2 * c}a${c} ${c} 0 0 1-${c} ${c}h-${w - 2 * c}a${c} ${c} 0 0 1-${c}-${c}v-${h - 2 * c}a${c} ${c} 0 0 1 ${c}-${c}Z`;
const dot = (x, y, c) => `M${x - c} ${y}a${c} ${c} 0 1 0 ${2 * c} 0a${c} ${c} 0 1 0-${2 * c} 0Z`;
const ICONS = {
  browser: ['Website', box(3, 4, 18, 16, 3) + 'M3 9h18M7 6.5h.01M10 6.5h.01'],
  page: ['Page', 'M6 3h8l5 5v13H6ZM14 3v5h5M9 13h6M9 17h6'],
  bag: ['Shopping bag', 'M5 8h14l1 13H4L5 8ZM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5'],
  shield: ['Shield', 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3ZM8.5 12l2.5 2.5 4.5-5'],
  flame: ['Flame', 'M12 22c4 0 7-2.8 7-7 0-3.5-2.2-5.7-3.6-7.6-.4 1.9-1.3 3.1-2.6 3.6.4-3.8-1.4-6.8-4.3-9 .3 3.4-1.3 5.4-2.8 7.4C4.6 11.2 5 12.4 5 15c0 4.2 3 7 7 7ZM12 22c-1.7 0-3-1.3-3-3 0-1.9 1.6-2.9 2-4.6 1.6 1.1 4 2.6 4 4.6 0 1.7-1.3 3-3 3Z'],
  code: ['Code', box(3, 4, 18, 16, 3) + 'M9 10l-2.5 2.5L9 15M15 10l2.5 2.5L15 15M13 9l-2 7'],
  play: ['Play', box(3, 5, 18, 14, 3) + 'M10 9l5 3-5 3V9Z'],
  film: ['Film', box(3, 5, 18, 14, 2) + 'M8 5v14M16 5v14M3 12h18'],
  search: ['Search', dot(11, 11, 7) + 'M20 20l-4-4'],
  pin: ['Map pin', 'M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z' + dot(12, 9, 2.5)],
  ai: ['AI sparkle', 'M10 3.5 11.6 8a3 3 0 0 0 1.9 1.9L18 11.5l-4.5 1.6a3 3 0 0 0-1.9 1.9L10 19.5 8.4 15a3 3 0 0 0-1.9-1.9L2 11.5l4.5-1.6A3 3 0 0 0 8.4 8ZM18.5 2.5v4M16.5 4.5h4M19 16v3M17.5 17.5h3'],
  chat: ['Chat', 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12ZM8.5 11h.01M12 11h.01M15.5 11h.01'],
  book: ['Book', 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4V4ZM20 4h-4a2 2 0 0 0-2 2M20 4v14h-6'],
  magnet: ['Magnet', 'M6 3v8a6 6 0 0 0 12 0V3M6 7h4M14 7h4M10 3v8a2 2 0 0 0 4 0V3'],
  target: ['Target', dot(12, 12, 9) + dot(12, 12, 5) + dot(12, 12, 1.2)],
  mail: ['Mail', box(3, 5, 18, 14, 3) + 'M4 7l8 6 8-6'],
  bolt: ['Lightning', 'M13 2 4 14h7l-1 8 9-12h-7l1-8Z'],
  team: ['People', dot(9, 8, 3.2) + 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6' + dot(17, 9, 2.4) + 'M16 14.2c2.9.3 5 2.6 5 5.8'],
  rocket: ['Rocket', 'M5 15c-1.5 1.3-2 4-2 6 2 0 4.7-.5 6-2M9 15l6-6M9 15l-3-3c2-5.5 6.5-9 13-9 0 6.5-3.5 11-9 13l-1-1Z' + dot(15, 9, 1.5)],
  handshake: ['Handshake', 'M11 17l2 2a1.4 1.4 0 0 0 2-2M14 14l2.5 2.5a1.4 1.4 0 0 0 2-2l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1.4 1.4 0 0 1-2-2l2.8-2.8a5.1 5.1 0 0 1 6.5-.6l.5.3a3 3 0 0 0 2.1.4L21 6M21 3l1 11h-2M3 3 2 14l6.5 6.5a1.4 1.4 0 0 0 2-2M3 4h8'],
  chart: ['Chart', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
  star: ['Star', 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z'],
  spark: ['Spark', 'M12 2v6M12 16v6M2 12h6M16 12h6M5 5l3.5 3.5M15.5 15.5 19 19M5 19l3.5-3.5M15.5 8.5 19 5'],
};
const icon = (k) => (ICONS[k] ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[k][1]}"/></svg>` : '');
// What Brandon types ("becausemarketing.net/brand") as a safe https address, or '' if it isn't one.
const safeUrl = (s) => { const t = String(s || '').trim(); if (!t || /[\s"'<>\\]/.test(t)) return ''; try { const u = new URL(/^[a-z][a-z0-9+.-]*:/i.test(t) && !/^[^/]*\.[^/]*:\d/.test(t) ? t : 'https://' + t.replace(/^\/+/, '')); return /^https?:$/.test(u.protocol) && /\.[a-z]{2,}$/i.test(u.hostname) && !u.username ? u.href.replace(/^http:/, 'https:') : ''; } catch (e) { return ''; } };
/** A line's link and icon. Lines saved before these existed get their service's own. */
function extras(i) {
  const s = Object.values(SERVICES).flat().find((x) => x[0] === i.name);
  return { url: i.url ?? (s ? SITE + s[3] : ''), icon: i.icon ?? (s ? s[4] : 'spark') };
}
const showUrl = (u) => u.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
const FREQ = { once: 'One-time', month: 'Monthly', year: 'Yearly' };
const PER = { once: '', month: '/mo', year: '/yr' };
// `split` divides the one-time total into payments: [share, label].
const TERMS = {
  half: { name: '50% deposit, 50% on delivery', split: [[.5, 'Deposit to get started'], [.5, 'On delivery']] },
  full: { name: 'Paid in full up front', split: [[1, 'Due when you accept']] },
  thirds: { name: 'Three payments (start, midpoint, delivery)', split: [[1 / 3, 'To get started'], [1 / 3, 'At the midpoint'], [1 / 3, 'On delivery']] },
  twelve: { name: '12 monthly payments, 0% interest', months: 12 },
  receipt: { name: 'Due on receipt of invoice', split: [[1, 'Due on receipt of invoice']] },
  net15: { name: 'Net 15', split: [[1, 'Due 15 days after invoice']] },
  net30: { name: 'Net 30', split: [[1, 'Due 30 days after invoice']] },
  custom: { name: 'Custom terms' },
};
const DISC = { none: 'No discount', pct: '% off everything', once: '$ off one-time total', month: '$ off each month' };

const PLANS = [3, 6, 12, 18];
/** Equal monthly payments on what is left after the down payment. The last one takes up the rounding.
    'apr' = yearly rate on the balance, first payment one month in. 'flat' = one fee on the amount financed. */
function finance(total, f) {
  const n = PLANS.includes(num(f?.months)) ? num(f.months) : 0; if (!n || total <= 0) return null;
  const down = Math.min(total, cents(pos(f.down))), P = total - down, flat = f.kind === 'flat', rate = Math.min(100, pos(f.rate)); if (!P) return null;
  let each, last;
  if (flat) { const T = P + Math.round(P * rate / 100); each = Math.round(T / n); last = T - each * (n - 1); }
  else { const i = rate / 1200; each = i ? Math.round(P * i / (1 - (1 + i) ** -n)) : Math.round(P / n); let b = P; for (let k = 1; k < n; k++) b += Math.round(b * i) - each; last = b + Math.round(b * i); }
  const paid = each * (n - 1) + last;
  // The yearly rate a flat fee works out to, so the two can be compared.
  let lo = 0, hi = 20; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2, i = m / 12; let v = 0; for (let j = 1; j <= n; j++) v += (j < n ? each : last) / (1 + i) ** j; if (v > P) lo = m; else hi = m; }
  return { n, down, P, flat, rate, each, last, interest: paid - P, total: down + paid, apr: flat ? Math.round(lo * 1000) / 10 : rate };
}
const finRate = (f) => (f.flat ? `${f.rate}% flat fee` : `${f.rate}% ${f.rate ? 'yearly ' : ''}interest`);

/** Everything in cents. Line discount first, then the quote discount, then tax.
    q.once (or financing) prices monthly and yearly services as one amount for the whole term. */
function calc(q) {
  const sub = { once: 0, month: 0, year: 0 }, save = { once: 0, month: 0, year: 0 };
  const months = Math.min(120, Math.round(pos(q.months))), one = !!q.once || PLANS.includes(num(q.fin?.months));
  const times = { once: 1, month: one ? months || 1 : 1, year: one ? Math.max(1, Math.ceil(months / 12)) : 1 };
  const items = (q.items || []).map((i) => {
    const was = FREQ[i.freq] ? i.freq : 'once', f = one ? 'once' : was, x = times[was], unit = Math.round(pos(i.qty) * cents(pos(i.price))), gross = unit * x;
    const off = Math.min(gross, i.dt === '$' ? cents(pos(i.dv)) * x : Math.round(gross * Math.min(100, pos(i.dv)) / 100));
    sub[f] += gross - off; save[f] += off;
    return { gross, off, net: gross - off, freq: f, span: f !== was ? `${x} ${was}${x > 1 ? 's' : ''}` : '', rate: f !== was ? money(unit) + PER[was] : '' };
  });
  const d = q.discount || {}, off = { once: 0, month: 0, year: 0 }, tax = {}, total = {};
  for (const f in sub) {
    if (d.kind === 'pct') off[f] = Math.round(sub[f] * Math.min(100, pos(d.value)) / 100);
    else if (d.kind === f || (one && f === 'once' && d.kind === 'month')) off[f] = Math.min(sub[f], cents(pos(d.value)) * (d.kind === f ? 1 : times.month));
    tax[f] = Math.round((sub[f] - off[f]) * Math.min(100, pos(q.tax)) / 100);
    total[f] = sub[f] - off[f] + tax[f];
  }
  const has = { once: !items.length || items.some((i) => i.freq === 'once'), month: items.some((i) => i.freq === 'month'), year: items.some((i) => i.freq === 'year') };
  const commit = has.month && months ? total.once + total.month * months + total.year * Math.max(1, Math.ceil(months / 12)) : null;
  const saved = save.once + off.once + (save.month + off.month) * (months || 1) + save.year + off.year;
  return { items, sub, off, tax, total, has, months, commit, saved, one, fin: finance(total.once, q.fin) };
}

function schedule(q, c = calc(q)) {
  const t = TERMS[q.terms?.id] || TERMS.half, out = [], n = c.fin;
  if (n) {
    if (n.down) out.push(['Down payment when you accept', money(n.down)]);
    if (n.last === n.each) out.push([`${n.n} monthly payments`, money(n.each) + ' each']);
    else out.push([`First ${n.n - 1} monthly payments`, money(n.each) + ' each'], ['Last payment', money(n.last)]);
    return out;
  }
  if (c.total.once) {
    if (t.split) { let left = c.total.once; t.split.forEach(([p, l], i) => { const a = i === t.split.length - 1 ? left : Math.round(c.total.once * p); left -= a; out.push([l, money(a)]); }); }
    else if (t.months) {
      const each = Math.floor(c.total.once / t.months), first = c.total.once - each * (t.months - 1);
      if (first === each) out.push([`${t.months} monthly payments`, money(each) + ' each']);
      else out.push(['First payment', money(first)], [`Then ${t.months - 1} monthly payments`, money(each) + ' each']);
    }
  }
  if (c.total.month) out.push(['Monthly services' + (c.months ? `, ${c.months} month${c.months > 1 ? 's' : ''}` : ''), money(c.total.month) + '/mo']);
  if (c.total.year) out.push(['Yearly services', money(c.total.year) + '/yr']);
  return out;
}

/** The big number(s): what a client looks for first. */
function headline(c, short) {
  if (c.fin) return `${c.fin.down ? money(c.fin.down) + ' down + ' : ''}${money(c.fin.each)}/mo${short ? '' : ` for ${c.fin.n} months`}`;
  const p = ['once', 'month', 'year'].filter((f) => c.total[f] || (c.has[f] && f !== 'once'));
  return (p.length ? p : ['once']).map((f) => money(c.total[f]) + PER[f]).join(' + ');
}

const bigLabel = (c) => (c.fin ? `${c.fin.down ? 'Down payment plus ' : ''}${c.fin.n} monthly payments` : c.has.month && c.has.once && c.total.once ? 'One-time plus monthly' : c.has.month && !c.total.once ? 'Each month' : 'Total');
const billed = (r) => (r.span ? `One price for ${r.span}` : r.freq === 'once' ? 'One-time' : r.freq === 'month' ? 'Billed monthly' : 'Billed yearly');
const termsName = (q, c = calc(q)) => (c.fin ? `Financed over ${c.fin.n} months, ${finRate(c.fin)}` : q.terms?.id === 'custom' ? q.terms.custom || 'To be agreed' : c.total.once || !c.has.month ? (TERMS[q.terms?.id] || TERMS.half).name : 'Billed monthly');

/** Standard wording, from the Happiness Guarantee page. It follows the payment terms until Brandon edits it. */
function stdNotes(q) {
  const c = calc(q), o = ['Prices are in US dollars and are good until the expiration date above.'];
  if (c.fin) o.push(`Monthly payments start one month after you accept${c.fin.rate ? (c.fin.flat ? `. The financing fee is ${c.fin.rate}% of the amount financed` : `. Interest is ${c.fin.rate}% a year on the balance`) : ' and carry 0% interest'}.`, 'Financed payments are owed in full, so the walk-away option does not apply.');
  if (!c.fin && c.has.once && q.terms?.id === 'half') o.push('Happiness Guarantee: on websites and projects started with a 50% deposit, you can walk away after the concept stage and owe nothing more.');
  if (!c.fin && c.has.once && q.terms?.id === 'twelve') o.push('Installment payments carry 0% interest and are owed in full, so the walk-away option does not apply.');
  if (c.has.month) o.push('Need out of a monthly contract early? Pay 50% of what is left on the term. We hold that payment for 12 months as a credit toward another 12-month service.');
  o.push(`Full guarantee terms: becausemarketing.net/happiness-guarantee`);
  return o.join('\n');
}

const safeLogo = (s) => (/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(s || '') ? s : '');
const nl = (s) => esc(s).replace(/\n/g, '<br>');

const saveLabel = (t, c) => (c.months > 1 && (c.off.month || c.items.some((i) => i.off && i.freq === 'month')) ? `${t} over ${c.months} months` : t);

/** The rows under the line items: [label, amount, 'sub'|'off'|'tot'|'']. */
function sumRows(q, c = calc(q)) {
  const rows = [], names = { once: 'One-time', month: 'Monthly', year: 'Yearly' };
  const live = ['once', 'month', 'year'].filter((f) => c.has[f] && (f !== 'once' || c.sub.once || !(c.has.month || c.has.year)));
  for (const f of live) {
    const detail = c.off[f] || c.tax[f];
    if (detail) rows.push([live.length > 1 ? `${names[f]} subtotal` : 'Subtotal', money(c.sub[f]) + PER[f], '']);
    if (c.off[f]) rows.push([(q.discount.label || 'Discount') + (q.discount.kind === 'pct' ? ` (${pos(q.discount.value)}%)` : ''), money(-c.off[f]) + PER[f], 'off']);
    if (c.tax[f]) rows.push([`Sales tax (${pos(q.tax)}%)`, money(c.tax[f]) + PER[f], '']);
    rows.push([live.length > 1 ? `${names[f]} total` : f === 'once' ? 'Total' : `${names[f]} total`, money(c.total[f]) + PER[f], 'tot']);
  }
  const n = c.fin;
  if (n) {
    if (n.down) rows.push(['Down payment', money(-n.down), ''], ['Amount financed', money(n.P), '']);
    rows.push([n.flat ? `Financing fee (${n.rate}%)` : `Interest (${n.rate}%${n.rate ? ' a year' : ''})`, money(n.interest), ''], ['Total with financing', money(n.total), 'sub'], [`Monthly payment, ${n.n} months`, money(n.each) + '/mo', 'tot']);
  }
  return rows;
}

/** The amounts that go in emails. */
const mailRows = (q, c = calc(q)) => sumRows(q, c).filter((r) => r[2] === 'tot' || r[2] === 'sub').map((r) => [r[0], r[1]]).concat(c.commit !== null && c.commit !== c.total.month ? [[`Full ${c.months}-month value`, money(c.commit)]] : []);

/** The quote as HTML. Everything typed is escaped here. `o.logo` = our own logo's address. */
function view(q, o = {}) {
  const c = calc(q), cl = q.client || {}, logo = safeLogo(q.logo), sch = schedule(q, c);
  return `<div class="qv"><header><img class="us" src="${esc(o.logo || SITE + '/quote-kit/logo.png')}" alt="Because Marketing">
  <div class="hd"><p class="no">Quote ${esc(q.number)}</p><h1>${esc(q.title || 'Your quote')}</h1>
  <p class="for">Prepared for ${esc([cl.name, cl.company].filter(Boolean).join(', ') || 'your business')}</p></div>
  ${logo ? `<div class="them"><img src="${logo}" alt="${esc(cl.company || 'Client')} logo"></div>` : ''}</header>
  <div class="key"><div class="big"><span>${bigLabel(c)}</span><b>${esc(headline(c, true))}</b></div>
  <div><span>Date</span><b>${esc(day(q.issued))}</b></div><div><span>Good until</span><b>${esc(day(q.expires) || 'No end date')}</b></div></div>
  ${q.intro ? `<p class="intro">${nl(q.intro)}</p>` : ''}
  <h2>What’s included</h2>
  <div class="its">${(q.items || []).map((i, k) => { const r = c.items[k], qty = pos(i.qty), x = extras(i), u = safeUrl(x.url); return `<div class="it">${ICONS[x.icon] ? `<div class="ic">${icon(x.icon)}</div>` : ''}<div class="tx"><h3>${esc(i.name || 'Service')}</h3>${i.desc ? `<p>${nl(i.desc)}</p>` : ''}${qty !== 1 ? `<p class="m">${esc(qty)} × ${money(cents(pos(i.price)))}</p>` : ''}${r.span ? `<p class="m">${esc(r.rate)} for ${esc(r.span)}</p>` : ''}${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">See ${esc(i.name || 'this service')}</a>` : ''}</div>
  <div class="am">${r.off ? `<s>${money(r.gross)}</s>` : ''}<b>${money(r.net)}${PER[r.freq]}</b><span>${billed(r)}</span></div></div>`; }).join('') || '<p class="m">No services added yet.</p>'}</div>
  <dl class="sum">${sumRows(q, c).map(([l, v, k]) => `<div class="${k}"><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}${c.commit !== null && c.commit !== c.total.month ? `<div><dt>Full ${c.months}-month value</dt><dd>${money(c.commit)}</dd></div>` : ''}${c.saved ? `<div class="off"><dt>${saveLabel('You save', c)}</dt><dd>${money(c.saved)}</dd></div>` : ''}</dl>
  <h2>Payment terms</h2><p class="tn">${nl(termsName(q, c))}</p>
  ${sch.length ? `<ul class="sch">${sch.map(([l, v]) => `<li><span>${esc(l)}</span><b>${esc(v)}</b></li>`).join('')}</ul>` : ''}
  ${q.notes ? `<h2>The fine print</h2><p class="notes">${nl(q.notes)}</p>` : ''}</div>`;
}

const css = `.qv{--l:rgba(246,242,236,.14);background:#0b0a0c;color:#f6f2ec;font:16px/1.6 Inter,"Inter Fallback",system-ui,sans-serif;container-type:inline-size;overflow-wrap:anywhere}
.qv *{box-sizing:border-box;min-width:0}.qv h1,.qv h2,.qv h3,.qv .key b,.qv .sum .tot dd{font-family:Archivo,"Archivo Fallback",Arial,sans-serif;font-weight:900;line-height:1.05;margin:0;color:#f6f2ec}
.qv p{margin:0}.qv header{position:static;display:flex;gap:28px;align-items:center;padding:36px;background:#141116;border:0;border-top:6px solid #ff6a13;border-image:linear-gradient(100deg,#ff3b1f,#ff6a13 40%,#ffae2b 80%,#ffe08a) 1;backdrop-filter:none}
.qv .us{width:84px;height:auto;flex:none}.qv .hd{flex:1}.qv h1{font-size:40px;text-wrap:balance}.qv .no{color:#ffae2b;font-weight:700;margin-bottom:8px}.qv .for{color:#c9c2b9;margin-top:10px}
.qv .them{background:#fff;border-radius:16px;padding:14px;flex:none;width:170px;height:110px;display:grid;place-items:center}.qv .them img{max-width:100%;max-height:82px;display:block}
.qv .key{display:grid;grid-template-columns:2fr 1fr 1fr;background:linear-gradient(100deg,#ff3b1f,#ff6a13 40%,#ffae2b 80%,#ffe08a);color:#1a0b04;padding:22px 36px;gap:12px 28px;align-items:end}
.qv .key span{display:block;font-size:14px;font-weight:600}.qv .key b{display:block;color:#1a0b04;font-size:18px;margin-top:5px}.qv .key .big b{font-size:36px}
.qv .intro{padding:30px 36px 0;font-size:18px;color:#e6e0d8;max-width:46em}.qv h2{font-size:24px;padding:36px 36px 12px}
.qv .its{padding:0 36px}.qv .it{display:flex;gap:24px;justify-content:space-between;padding:20px 0;border-top:1px solid var(--l)}.qv .it .tx{flex:1}.qv .ic{flex:none;width:48px;height:48px;border-radius:14px;background:#1d1920;color:#ffae2b;display:grid;place-items:center}.qv .ic svg{width:26px;height:26px;display:block}.qv .it a{display:inline-block;color:#ffae2b;font-weight:600;font-size:15px;padding:8px 0;text-underline-offset:3px}.qv h3{font-size:19px;font-weight:800;margin-bottom:6px}
.qv .it p{color:#c9c2b9;max-width:58ch}.qv .it .m,.qv p.m{color:#a29a90;font-size:14px;margin-top:6px}.qv .am{text-align:right;flex:none;max-width:45%}.qv .am b{display:block;font-size:19px;font-variant-numeric:tabular-nums}.qv .am span{color:#a29a90;font-size:14px}.qv .am s{color:#a29a90;font-size:15px}
.qv .sum{margin:0 36px;border-top:2px solid #ff6a13;padding:14px 0 0 0}.qv .sum div{display:flex;justify-content:space-between;gap:20px;padding:7px 0}.qv .sum dt{color:#c9c2b9}.qv .sum dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums;text-align:right}
.qv .sum .off dd,.qv .sum .off dt{color:#ffae2b}.qv .sum .sub dt,.qv .sum .sub dd{color:#f6f2ec;font-weight:700}.qv .sum .tot dt{color:#f6f2ec;font-weight:700;align-self:center}.qv .sum .tot dd{font-size:28px;white-space:nowrap;flex:none}
.qv .tn{padding:0 36px;font-size:17px}.qv .sch{list-style:none;margin:14px 36px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:2px}.qv .sch li{background:#1d1920;padding:16px 18px}.qv .sch span{display:block;color:#c9c2b9;font-size:14px}.qv .sch b{font-size:20px}
.qv .notes{padding:0 36px;color:#c9c2b9;font-size:15px;max-width:52em}.qv>:last-child{padding-bottom:40px}
@container (max-width:640px){.qv header{flex-wrap:wrap;padding:26px 20px;gap:18px}.qv .us{width:58px}.qv .hd{flex:1 1 200px}.qv h1{font-size:30px}.qv .them{width:130px;height:84px;padding:10px}.qv .them img{max-height:62px}.qv .key{grid-template-columns:1fr 1fr;padding:18px 20px}.qv .key .big{grid-column:1/-1}.qv .key .big b{font-size:30px}.qv h2{padding:30px 20px 10px}.qv .its{padding:0 20px}.qv .intro,.qv .tn,.qv .notes{padding-left:20px;padding-right:20px}.qv .sum .tot dd{font-size:24px}.qv .sum,.qv .sch{margin-left:20px;margin-right:20px}.qv .it{display:grid;grid-template-columns:44px minmax(0,1fr);gap:8px 14px}.qv .ic{width:44px;height:44px;border-radius:12px}.qv .it .tx,.qv .am{grid-column:2}.qv .it .tx:first-child,.qv .it .tx:first-child+.am{grid-column:1/-1}.qv .am{text-align:left;max-width:none}.qv .am b{display:inline;margin-right:8px}.qv .am s{margin-right:8px}}`;

// A signed envelope is how the command center tells the website's quote service to do something. The page
// can't call out itself, so it hands the envelope over in a link (after the #, which never reaches a server).
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const pipe = async (u8, st) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(st)).arrayBuffer());
async function sign(json, key) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(json)))].map((x) => x.toString(16).padStart(2, '0')).join('');
}
const pack = async (json, sig) => sig + '.' + b64(await pipe(new TextEncoder().encode(json), new CompressionStream('deflate-raw')));
const unpack = async (s) => ({ sig: s.slice(0, 64), json: new TextDecoder().decode(await pipe(unb64(s.slice(65)), new DecompressionStream('deflate-raw'))) });
const newId = () => b64(crypto.getRandomValues(new Uint8Array(16)));
const link = (id) => `${SITE}/quote?q=${id}`;

window.QK = { ICONS, PLANS, icon, safeUrl, showUrl, extras, bigLabel, billed, termsName, mailRows, saveLabel, SITE, APP, SERVICES, FREQ, PER, TERMS, DISC, esc, num, pos, cents, money, day, todayCT, addDays, calc, schedule, headline, sumRows, stdNotes, safeLogo, view, css, sign, pack, unpack, newId, link };
})();
