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
    rows.push([n.flat ? `Financing fee (${n.rate}%)` : `Interest (${n.rate}%${n.rate ? ' a year' : ''})`, money(n.interest), ''], ['Total with financing', money(n.total), 'sub'], [`${n.n} monthly payments`, money(n.each) + '/mo', 'tot']);
  }
  return rows;
}

/** The amounts that go in emails. */
const mailRows = (q, c = calc(q)) => sumRows(q, c).filter((r) => r[2] === 'tot' || r[2] === 'sub').map((r) => [r[0], r[1]]).concat(c.commit !== null && c.commit !== c.total.month ? [[`Full ${c.months}-month value`, money(c.commit)]] : []);

/* ---------- pictures ---------- */
// The library in quote-kit/pics: Brandon's own work. [file, name shown in the picker].
const PICS = { websites: 'Rental website', 'elvae-site': 'Elvaé website', 'lakeside-site': 'Lakeside website', 'plumbing-site': 'Plumbing website', store: 'Tumble store', 'landing-page': 'Landing page', app: 'App dashboard', 'pool-designer': 'Pool designer', brand: 'Hat and logo', 'sign-3d': '3D sign', 'mattress-3d': '3D product', showroom: '3D showroom', explainers: 'Explainers', studio: 'Studio photo', 'local-seo': 'Google profile', 'seo-growth': 'SEO growth', 'seo-reports': 'SEO reports', reviews: 'Reviews', social: 'Social post', 'facebook-ads': 'Facebook ad', creators: 'Creators', leads: 'New leads', 'lead-email': 'Lead email', automation: 'Automation', guide: 'Strategy guide', 'buyer-guide': 'Buyer guide', 'sales-guide': 'Sales guide', 'pitch-deck': 'Sales book', brochure: 'Brochure', embers: 'Embers' };
const PIC_FOR = { 'Website Design': 'websites', 'Landing Page': 'landing-page', 'E-commerce Store': 'store', 'Website Care': 'elvae-site', 'Brand & Logo Design': 'brand', 'App Development': 'app', 'Video, 3D & Graphic Design': 'sign-3d', 'Explainer Video': 'explainers', 'SEO Services': 'seo-growth', 'Local SEO & Google Business Profile': 'local-seo', 'AI Search Optimization': 'seo-reports', 'Social Media Marketing': 'social', 'Content Marketing': 'guide', 'Lead Generation': 'leads', 'Paid Ads & PPC': 'facebook-ads', 'Email Marketing': 'lead-email', 'Marketing Automation': 'automation', 'CRM Setup': 'reviews', 'Pitch Decks & Sales Materials': 'pitch-deck', 'Sales Training': 'sales-guide', 'Marketing Consulting': 'buyer-guide', 'Influencer Marketing': 'creators' };
/** A line's picture: 'p:name' from the library, 'u:hash' one Brandon uploaded, or 'none'. */
const picOf = (i) => (/^(p:[\w-]+|u:[0-9a-f]{32}|none)$/.test(i.img || '') ? i.img : 'p:' + (PIC_FOR[i.name] || 'embers'));
const picSrc = (i, o) => { const p = picOf(i); return p === 'none' ? '' : p[0] === 'u' ? safeLogo((o.pics || {})[p.slice(2)]) || base(o) + 'pics/embers.webp' : base(o) + `pics/${p.slice(2) in PICS ? p.slice(2) : 'embers'}.webp`; };
const base = (o) => o.base || SITE + '/quote-kit/';
const spot = (i) => { const c = (v, d, a, b) => Math.min(b, Math.max(a, v === undefined || v === '' ? d : num(v))), p = i.pos || {}; return { x: c(p.x, 50, 0, 100), y: c(p.y, 50, 0, 100), z: c(p.z, 1, 1, 3) }; };
const picHTML = (i, o) => { const s = picSrc(i, o), p = spot(i); return s ? `<span class="pic"><img src="${esc(s)}" alt="" style="object-position:${p.x}% ${p.y}%;transform-origin:${p.x}% ${p.y}%;transform:scale(${p.z})"></span>` : '<span class="pic no"></span>'; };
/** The pictures Brandon uploaded that this quote uses. */
const upPics = (q) => [...new Set((q.items || []).map(picOf).filter((p) => p[0] === 'u').map((p) => p.slice(2)))];
/* ---------- roadmap calendar ---------- */
// Each line can hold a few sets of dates: { kind, start, end, days: [0-6, Sunday first], every: 1 or 2 weeks, label }.
const CAL = { daily: 'Every day', weekly: 'Weekly', monthly: 'Monthly', once: 'One day' };
const CALC = ['#ff8a3d', '#6cc4ff', '#ffd45e', '#7fe0a0', '#ff8fb3', '#b9a2ff', '#4fd8cc', '#ff7467', '#c8e86a', '#e8c9a8'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
// Days as whole numbers since 1970, so no time zone or clock change can move one.
const dayN = (s) => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''), t = m && Date.UTC(+m[1], m[2] - 1, +m[3]); return m && new Date(t).toISOString().slice(0, 10) === s ? t / 864e5 : null; };
const isoN = (n) => new Date(n * 864e5).toISOString().slice(0, 10);
const dow = (n) => (n + 4) % 7;
const monthsOn = (s, k) => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1 + k, Math.min(d, new Date(Date.UTC(y, m + k, 0)).getUTCDate()))).toISOString().slice(0, 10); };
const and = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
/** What is wrong with a set of dates, in words, or ''. */
function calBad(e) {
  const a = dayN(e.start), z = dayN(e.end);
  if (a === null) return e.kind === 'once' ? 'Pick a day.' : 'Pick a start date.';
  if (e.kind === 'once') return '';
  if (z === null) return 'Pick an end date.';
  if (z < a) return 'The end date is before the start date.';
  if (z - a > 1096) return 'Three years is the longest a set of dates can run.';
  if (e.kind === 'weekly' && !(e.days || []).length) return 'Pick at least one weekday.';
  return calDays(e).length ? '' : 'None of those weekdays fall between these dates.';
}
function calDays(e) {
  const a = dayN(e.start), z = e.kind === 'once' ? a : dayN(e.end), o = [], days = (e.days || []).map(Number); if (a === null || z === null || z - a > 1096) return o;
  let base = null; const D = +e.start.slice(8);
  for (let n = a; n <= z; n++) {
    if (e.kind === 'weekly') { if (!days.includes(dow(n))) continue; if (base === null) base = n - dow(n); if (+e.every === 2 && Math.floor((n - base) / 7) % 2) continue; }
    else if (e.kind === 'monthly') { const t = new Date(n * 864e5); if (t.getUTCDate() !== Math.min(D, new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate())) continue; }
    o.push(n);
  }
  return o;
}
const nth = (n) => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
/** "Every Tuesday, Jan 5 to Mar 30, 2027" */
function calWords(e) {
  const md = { month: 'short', day: 'numeric' }, full = { ...md, year: 'numeric' }; if (e.kind === 'once') return day(e.start, { weekday: 'long', ...full });
  const days = [...new Set((e.days || []).map(Number))].sort(), two = +e.every === 2, names = and(days.map((d) => WD[d]));
  const what = e.kind === 'weekly' ? (days.join('') === '12345' && !two ? 'Every weekday' : `Every ${two ? 'other week on ' : ''}${names}`) : e.kind === 'monthly' ? `Every month on the ${nth(+e.start.slice(8))}` : 'Every day';
  return `${what}, ${day(e.start, e.start.slice(0, 4) === e.end.slice(0, 4) ? md : full)} to ${day(e.end, full)}`;
}
/** Everything on the calendar, or null when no line has dates. Lines saved with unfinished dates are left out. */
function roadmap(q) {
  const list = [];
  (q.items || []).forEach((i) => (Array.isArray(i.cal) ? i.cal : []).forEach((e) => { if (!CAL[e.kind] || calBad(e)) return; const on = calDays(e), name = i.name || 'Service', label = String(e.label || '').trim(); list.push({ no: list.length + 1, color: CALC[list.length % CALC.length], bar: e.kind === 'daily', name: label || name, of: label && label !== name ? name : '', words: calWords(e), on: new Set(on), a: on[0], z: on[on.length - 1] }); }));
  if (!list.length) return null;
  const a = isoN(Math.min(...list.map((e) => e.a))), z = isoN(Math.max(...list.map((e) => e.z))), months = [];
  for (let y = +a.slice(0, 4), m = +a.slice(5, 7) - 1; months.length < 60 && (y < +z.slice(0, 4) || (y === +z.slice(0, 4) && m < +z.slice(5, 7))); m === 11 ? (y++, m = 0) : m++) {
    const f = Date.UTC(y, m, 1) / 864e5, l = Date.UTC(y, m + 1, 0) / 864e5, weeks = [];
    for (let w = f - dow(f); w <= l; w += 7) { const ds = Array.from({ length: 7 }, (_, k) => (w + k >= f && w + k <= l ? w + k : null)), bars = list.filter((e) => e.bar && ds.some((n) => e.on.has(n)));
      weeks.push(ds.map((n, k) => (n === null ? null : { d: n - f + 1, bars: bars.map((e) => (e.on.has(n) ? { e, s: n === e.a, z: n === e.z, x: n === l, no: n === e.a || !k || n === f } : null)), dots: list.filter((e) => !e.bar && e.on.has(n)) }))); }
    months.push({ name: new Date(f * 864e5).toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', year: 'numeric' }), weeks, any: list.some((e) => [...e.on].some((n) => n >= f && n <= l)) });
  }
  const [p, r] = [months[0].name, months[months.length - 1].name], span = p === r ? p : p.slice(-4) === r.slice(-4) ? `${p.slice(0, -5)} to ${r}` : `${p} to ${r}`;
  return { list, months, span };
}
const calNote = (done) => (done ? 'These are the planned dates. We’ll tell you if any need to move.' : 'These are proposed dates. We’ll confirm them with you once you accept.');
function calView(q, done) {
  const r = look(q).cal === 'off' ? null : roadmap(q); if (!r) return '';
  const mo = (m) => `<div class="cm"><h3>${m.name}</h3><div class="wk dn">${WD.map((d) => `<span>${d.slice(0, 3)}</span>`).join('')}</div>${m.weeks.map((w) => `<div class="wk">${w.map((c) => (c ? `<div class="dy"><span>${c.d}</span>${c.bars.map((b) => (b ? `<i class="br${b.s ? ' s' : ''}${b.z ? ' z' : b.x ? ' x' : ''}" data-n="${b.e.no}" style="--k:${b.e.color}">${b.no ? b.e.no : ''}</i>` : '<i class="br o"></i>')).join('')}${c.dots.length ? `<div class="ds">${c.dots.map((e) => `<i data-n="${e.no}" style="--k:${e.color}">${e.no}</i>`).join('')}</div>` : ''}</div>` : '<div class="dy x"></div>')).join('')}</div>`).join('')}</div>`;
  const M = r.months, n = M.length > 5 ? 4 : M.length;
  return `<section class="cal"><div class="w"><details data-cal${look(q).cal === 'closed' ? '' : ' open'}><summary><span><span class="h">Your roadmap.</span><span class="sm">${esc(r.span)}</span></span><span class="tg"><u class="a">Show</u><u class="z">Hide</u><i class="a">+</i><i class="z">−</i></span></summary>
  <p class="cn">${calNote(done)}${r.list.length > 1 ? ' Tap a service to see just its days.' : ''}</p>
  <ul class="key">${r.list.map((e) => `<li><button type="button" data-hl="${e.no}" aria-pressed="false"><i style="--k:${e.color}">${e.no}</i><span><b>${esc(e.name)}</b>${e.of ? `<em>${esc(e.of)}</em>` : ''}<em>${esc(e.words)}</em></span></button></li>`).join('')}</ul>
  <div class="mos" aria-hidden="true">${M.slice(0, n).map(mo).join('')}</div>${M.length > n ? `<details class="mr"><summary><span class="a">Show ${M.length - n} more months</span><span class="z">Show fewer months</span></summary><div class="mos" aria-hidden="true">${M.slice(n).map(mo).join('')}</div></details>` : ''}</details></div></section>`;
}

const LOOK = { svc: 'none', lines: 'open', big: true, cal: 'open' };
const look = (q) => ({ ...LOOK, ...(q.look || {}) });

const first = (q) => String(q.client?.name || '').trim().split(/\s+/)[0] || '';
const heroText = (q) => String(q.hero || '').trim() || (String(q.client?.company || '').trim() ? `Let’s light up ${q.client.company.trim()}.` : q.title || 'Your quote is ready.');
const NOTE = 'That’s the whole plan. Call or email me with any question, big or small.';
function payHead(q, c) {
  const n = c.fin?.n || (c.total.once ? TERMS[q.terms?.id]?.months : 0);
  if (n) return `${n} monthly payments.`;
  if (!c.total.once) return c.total.month && !c.total.year ? 'One simple monthly payment.' : 'How you pay.';
  return { half: 'Half to start, half on delivery.', thirds: 'Three payments along the way.', full: 'One payment, and we’re off.' }[q.terms?.id || 'half'] || 'How you pay.';
}
/** The big numbers: [label, amount, note]. The first one is the largest. */
function prices(c) {
  const F = c.fin, o = [];
  if (F) { o.push([`${F.n} monthly payments`, `${money(F.each)}/mo`, finRate(F)]); o.push(F.down ? ['Down payment', money(F.down), 'when you accept'] : ['Total with financing', money(F.total), '']); return o; }
  if (c.total.once || !(c.has.month || c.has.year)) o.push([c.has.month || c.has.year ? 'One-time total' : 'Your total', money(c.total.once), '']);
  if (c.has.month) o.push(['Every month', money(c.total.month) + (o.length ? '' : '/mo'), c.months ? `for ${c.months} month${c.months > 1 ? 's' : ''}` : 'month to month']);
  if (c.has.year) o.push(['Every year', money(c.total.year) + (o.length ? '' : '/yr'), '']);
  return o;
}
const short = (c) => { const n = c.items.length; return `${n} service${n === 1 ? '' : 's'}, ${headline(c)}`; };
const per = (r) => ({ once: '', month: ' a month', year: ' a year' }[r.freq]);

/** Brandon's line under the big price. Its first line is large, the rest small. */
const vsLines = (q) => { const [a, ...b] = String(q.vs || '').trim().split('\n'); return [a.trim(), b.join('\n').trim()]; };
const vsHTML = (q) => { const [a, b] = vsLines(q); return a ? `<div class="vs"><p class="${a.length > 130 ? 'lg' : ''}">${esc(a)}</p>${b ? `<p class="s2">${nl(b)}</p>` : ''}</div>` : ''; };
/** A ready-made comparison to one hire, for plans that cost less than that. Range: Robert Half, digital marketing manager, US, checked Dec 31 2026. */
const HIRE = [80000, 120000];
function vsHire(q) { const m = calc(q).total.month, y = m * 12; return m && y < HIRE[0] * 100 ? `One full-time digital marketing manager costs about ${money(HIRE[0] * 100)} to ${money(HIRE[1] * 100)} a year, before benefits.\nAt ${money(m)} a month, this plan is ${money(y)} a year. Salary range from Robert Half.` : ''; }

/** The quote as HTML. Everything typed is escaped here.
    o.base = where the kit's files are, o.pics = {hash: data URL} for uploaded pictures, o.act = the sign box, o.done = accepted by. */
function view(q, o = {}) {
  const c = calc(q), cl = q.client || {}, logo = safeLogo(q.logo), sch = schedule(q, c), L = look(q), b = base(o), its = q.items || [], P = prices(c), h = heroText(q), fn = first(q), A = o.done;
  const tight = (t) => (Math.max(...t.split(/\s+/).map((w) => w.length)) > 13 || t.length > 52 ? ' xs' : t.length > 32 ? ' sm' : '');
  const chapter = (i, k) => {
    const r = c.items[k], x = extras(i), u = safeUrl(x.url), ic = ICONS[x.icon] ? `<span class="ic">${icon(x.icon)}</span>` : '', nm = String(i.head || '').trim() || i.name || 'Service', words = String(i.blurb || '').trim() || i.desc;
    return `<details class="s" data-s="${k}"${L.svc === 'all' || (L.svc === 'first' && !k) ? ' open' : ''}><summary><span class="strip">${picHTML(i, o)}<span class="w">${ic}<span class="nm">${esc(nm)}</span><b>${money(r.net)}<small>${per(r)}</small></b><span class="tg"><u>Show</u><i>+</i></span></span></span><span class="tg hide"><u>Hide</u><i>−</i></span></summary>
    <div class="ch">${picHTML(i, o)}<div class="w">${ic}<h2 class="${tight(nm)}">${esc(nm)}</h2>${words ? `<p>${nl(words)}</p>` : ''}<div class="pr">${r.off ? `<s>${money(r.gross)}</s>` : ''}<b>${money(r.net)}<small>${per(r)}</small></b>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(String(i.cta || '').trim() || `See ${i.name || 'this service'}`)}</a>` : ''}</div></div></div></details>`;
  };
  const line = (i, k) => {
    const r = c.items[k], qty = pos(i.qty), x = extras(i), u = safeUrl(x.url);
    return `<div class="it">${ICONS[x.icon] ? `<span class="ic">${icon(x.icon)}</span>` : ''}<div class="tx"><h3>${esc(i.name || 'Service')}</h3>${i.desc ? `<p>${nl(i.desc)}</p>` : ''}${qty !== 1 ? `<p class="m">${esc(qty)} × ${money(cents(pos(i.price)))}</p>` : ''}${r.span ? `<p class="m">${esc(r.rate)} for ${esc(r.span)}</p>` : ''}${u ? `<a href="${esc(u)}" target="_blank" rel="noopener">See ${esc(i.name || 'this service')}</a>` : ''}</div>
    <div class="am">${r.off ? `<s>${money(r.gross)}</s>` : ''}<b>${money(r.net)}${PER[r.freq]}</b><span>${billed(r)}</span></div></div>`;
  };
  return `<div class="qv${A ? ' won' : ''}"><section class="qhero"><img class="bird" src="${b}phoenix.webp" alt=""><div class="w"><div class="top"><img src="${b}logo.png" alt="Because Marketing">${A ? '<span class="qpill">Accepted</span>' : q.expires ? `<span class="qpill">Good through ${esc(day(q.expires))}</span>` : ''}</div>
  <div class="c">${logo ? `<div class="them"><img src="${logo}" alt="${esc(cl.company || 'Client')} logo"></div>` : ''}<h1 class="${tight(A ? 'It’s lit.' : h)}">${A ? `It’s lit${fn ? `, ${esc(fn)}` : ''}.` : esc(h)}</h1>
  <p>${A ? 'Your quote is accepted. Brandon will reach out about next steps.' : `${fn ? esc(fn) + ', here’s' : 'Here’s'} your plan${q.title ? ': ' + esc(q.title.replace(/[.\s]+$/, '')) : ''}.`}</p>
  <div class="qbtn">${A ? `<button type="button" class="go" data-pdf>Download your ${A.manual ? '' : 'signed '}copy</button><button type="button" data-go="lines">See the quote</button>` : `${o.closed ? '' : '<button type="button" class="go" data-go="act">Accept this quote</button>'}<button type="button" data-go="lines">See it line by line</button>`}</div></div></div></section>
  <section class="price"><div class="w"><div class="pg" style="--m:${P.length - 1}">${P.map(([l, v, n], k) => `<div class="${k ? 'mo' : 'one'}"><span>${esc(l)}</span><b style="--c:${v.length}">${esc(v)}</b>${n ? `<em>${esc(n)}</em>` : ''}</div>`).join('')}</div>${c.saved ? `<p class="sv">${saveLabel('You save', c)}: ${money(c.saved)}</p>` : ''}${vsHTML(q)}</div></section>
  ${L.big && its.length ? `<section class="acc">${its.map(chapter).join('')}</section>` : ''}
  <section class="pay"><div class="w"><h2>${esc(payHead(q, c))}</h2>${!c.fin && q.terms?.id === 'custom' && q.terms.custom ? `<p class="cu">${nl(q.terms.custom)}</p>` : ''}${sch.length ? `<ol class="path" style="--n:${sch.length};--c:${Math.max(...sch.map((x) => x[1].length))}">${sch.map(([l, v]) => `<li><span>${esc(l)}</span><b>${esc(v)}</b></li>`).join('')}</ol>` : ''}</div></section>
  <section class="full"><div class="w"><details id="lines" data-lines${L.lines === 'open' || !L.big ? ' open' : ''}><summary><span><span class="h">The full quote, line by line.</span><span class="sm">${esc(short(c))}${q.expires ? `, good until ${esc(day(q.expires))}` : ''}</span></span><span class="tg"><u class="a">Show</u><u class="z">Hide</u><i class="a">+</i><i class="z">−</i></span></summary>
  <div class="sheet"><div class="hd"><img src="${b}logo.png" alt=""><div><b>Quote ${esc(q.number)}</b><span>Prepared for ${esc([cl.name, cl.company].filter(Boolean).join(', ') || 'your business')}</span></div><div><b>${esc(day(q.issued))}</b><span>${q.expires ? `Good until ${esc(day(q.expires))}` : 'No end date'}</span></div><button type="button" class="dk" data-pdf>Download PDF</button></div>
  ${its.map(line).join('') || '<p class="m none">No services added yet.</p>'}
  <div class="bt"><div class="fp"><h3>Payment terms</h3><p>${nl(termsName(q, c))}</p>${sch.length ? `<ul>${sch.map(([l, v]) => `<li>${esc(l)}: <b>${esc(v)}</b></li>`).join('')}</ul>` : ''}${q.notes ? `<h3>The fine print</h3><p>${nl(q.notes)}</p>` : ''}</div>
  <dl>${sumRows(q, c).map(([l, v, k]) => `<div class="${k}"><dt>${esc(l)}</dt><dd${k === 'tot' ? ` style="--c:${v.length}"` : ''}>${esc(v)}</dd></div>`).join('')}${c.commit !== null && c.commit !== c.total.month ? `<div><dt>Full ${c.months}-month value</dt><dd>${money(c.commit)}</dd></div>` : ''}${c.saved ? `<div class="off"><dt>${saveLabel('You save', c)}</dt><dd>${money(c.saved)}</dd></div>` : ''}</dl></div><button type="button" class="go qon" data-go="act" hidden>Continue to sign</button></div></details></div></section>
  ${calView(q, !!A)}<section class="qhi"><div class="w"><img src="${b}brandon.webp" alt="Brandon Bain"><div><p class="say${(q.intro || '').length > 260 ? ' long' : ''}">${nl(q.intro || NOTE)}</p><p class="by"><strong>Brandon Bain</strong><br>Because Marketing, <a href="tel:+12819404104">281.940.4104</a></p></div></div></section>
  <section class="end" id="act"><img src="${b}match.webp" alt=""><div class="w"><div class="r" aria-live="polite">${o.act || '<h2>Ready? Strike the match.</h2><p>Your client types their name here to accept. It works as their signature.</p>'}</div></div></section>
  ${A || o.closed ? '' : `<div class="qdock"><div><b>${esc(headline(c, true))}</b></div><button type="button" class="qln" data-go="lines">See it line by line</button><button type="button" class="go" data-go="act">Accept quote</button></div>`}</div>`;
}

/** Buttons that jump around the quote. Works on the page and inside the command center's preview. */
function wire(root, o = {}) {
  root.addEventListener('click', (e) => {
    const h = e.target.closest('[data-hl]');
    if (h && root.contains(h)) { const box = h.closest('.cal'), on = h.getAttribute('aria-pressed') !== 'true'; box.querySelectorAll('[data-hl]').forEach((x) => x.setAttribute('aria-pressed', x === h && on)); box.classList.toggle('one', on); box.querySelectorAll('[data-n]').forEach((x) => x.classList.toggle('me', on && x.dataset.n === h.dataset.hl)); return; }
    const b = e.target.closest('[data-go]'); if (!b || !root.contains(b)) return;
    const t = root.querySelector(b.dataset.go === 'act' ? '.end .r' : '[data-lines]'); if (!t) return; if (t.tagName === 'DETAILS') t.open = true;
    t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (b.dataset.go === 'act') o.act?.();
  });
}
/** The bar steps aside while the sign box is on screen. */
function watchBar(root) { const bar = root.querySelector('.qdock'), end = root.querySelector('.end'); if (bar && end) new IntersectionObserver((x) => bar.classList.toggle('off', x[0].isIntersecting)).observe(end); }

const css = `.qv{--fire:linear-gradient(100deg,#ff4a12,#ff7a1a 45%,#ffb52e 80%,#ffd15c);--g:40px;position:relative;background:#050303;color:#fff;font:18px/1.6 Inter,"Inter Fallback",system-ui,sans-serif;container-type:inline-size;overflow:clip;overflow-wrap:anywhere;-webkit-font-smoothing:antialiased}
.qv *{box-sizing:border-box;min-width:0}.qv img{max-width:none;display:block}.qv p,.qv h1,.qv h2,.qv h3,.qv ol,.qv ul,.qv dl,.qv dd{margin:0;padding:0}
.qv h1,.qv h2,.qv h3,.qv .nm,.qv .h{font-family:Archivo,"Archivo Fallback",Arial,sans-serif;font-stretch:118%;font-weight:850;line-height:1;letter-spacing:-.02em;color:inherit;text-wrap:balance}.qv b{font-family:Archivo,"Archivo Fallback",Arial,sans-serif;font-stretch:112%;font-weight:850;font-variant-numeric:tabular-nums}
.qv .w{max-width:1280px;margin:0 auto;padding:0 var(--g);width:100%}.qv a{color:inherit;font-weight:600;text-decoration:underline;text-decoration-color:#ff7a1a;text-decoration-thickness:2px;text-underline-offset:5px}.qv :focus-visible{outline:3px solid #ffd15c;outline-offset:3px}.qv .pay :focus-visible,.qv .full :focus-visible{outline-color:#b83200}
.qv button{display:inline-flex;align-items:center;justify-content:center;width:auto;min-height:56px;padding:14px 28px;border-radius:99px;border:1.5px solid #ffffff5e;background:none;color:#fff;font:750 18px/1.2 Archivo,Arial,sans-serif;font-stretch:108%;cursor:pointer}.qv button[hidden]{display:none}.qv button.go{border:0;background:var(--fire);color:#1a0800}.qv button.dk{border:0;background:#170a04;color:#fff;font-size:16px;min-height:48px;padding:12px 24px}
.qv .qhero{position:relative;min-height:min(900px,max(700px,100svh));background:#000;overflow:hidden;display:flex}.qv .qhero>.w{position:relative;display:flex;flex-direction:column;padding-bottom:130px}.qv .bird{position:absolute;right:max(-20px,calc(50% - 740px));top:-60px;width:min(790px,58cqi);-webkit-mask:linear-gradient(90deg,#0000,#000 14%);mask:linear-gradient(90deg,#0000,#000 14%)}
.qv .top{display:flex;gap:22px;align-items:center;padding-top:30px}.qv .top img{height:64px;width:auto}.qv .qpill{font-size:15px;color:#f3e6dc;border:1px solid #ffffff3d;border-radius:99px;padding:8px 18px;background:#000a}
.qv .c{margin:auto 0;padding-top:40px;width:min(700px,56cqi)}.qv .them{display:inline-block;background:#fff;border-radius:16px;padding:12px 20px;margin-bottom:30px}.qv .them img{max-height:62px;max-width:220px}
.qv h1{font-size:min(92px,7.1cqi)}.qv h1.sm{font-size:min(72px,5.8cqi)}.qv h1.xs{font-size:min(54px,4.6cqi)}.qv .qhero p{font-size:21px;color:#e6dbd3;margin:26px 0 32px;max-width:520px}.qv .qbtn{display:flex;gap:14px;flex-wrap:wrap}
.qv .price{position:relative;background:var(--fire);color:#160600;padding:88px 0 76px}.qv .price:before{content:"";position:absolute;inset:-1px 0 auto;height:34px;background:#050303;clip-path:polygon(0 0,100% 0,100% 40%,96% 72%,92% 45%,87% 88%,82% 50%,77% 70%,71% 38%,66% 92%,60% 55%,55% 74%,49% 42%,44% 86%,38% 52%,33% 78%,27% 40%,22% 95%,16% 56%,11% 74%,6% 44%,0 82%)}
.qv .pg{display:flex;align-items:flex-end;gap:44px;justify-content:space-between}.qv .pg span{display:block;font-weight:650;font-size:21px;margin-bottom:18px}.qv .pg b{display:block;letter-spacing:-.045em;line-height:.86;white-space:nowrap}.qv .pg em{display:block;font-style:normal;font-weight:600;margin-top:14px}
.qv .one b{font-size:min(210px,calc((min(100cqi,1280px) - 100px - var(--m)*370px)/(var(--c)*.66)))}.qv .one:only-child b{font-size:min(250px,calc((min(100cqi,1280px) - 80px)/(var(--c)*.66)))}.qv .mo{border-left:3px solid #160600;padding-left:30px;flex:none}.qv .mo b{font-size:min(84px,calc(330px/(var(--c)*.66)))}.qv .sv{margin-top:34px!important;font-weight:600}
.qv .vs{margin-top:44px;padding-top:28px;border-top:3px solid #160600}.qv .vs p{font:800 min(40px,3.6cqi)/1.2 Archivo,Arial,sans-serif;font-stretch:110%;letter-spacing:-.015em;max-width:1000px;text-wrap:balance}.qv .vs p.lg{font-size:min(30px,3cqi)}.qv .vs p.s2{font:600 19px/1.5 Inter,Arial,sans-serif;letter-spacing:0;margin-top:14px}
.qv .qhi{padding:110px 0 40px;background:#000}.qv .qhi .w{display:grid;grid-template-columns:270px 1fr;gap:64px;align-items:center}.qv .qhi img{width:100%;height:auto}.qv .say{font:600 34px/1.32 Archivo,Arial,sans-serif;font-stretch:106%;letter-spacing:-.01em}.qv .say.long{font-size:24px;line-height:1.45}.qv .by{margin-top:24px!important;color:#c9beb7}.qv .by strong{color:#fff}
.qv .ic{flex:none;width:76px;height:76px;border-radius:22px;background:var(--fire);color:#1a0800;display:grid;place-items:center}.qv .ic svg{width:40px;height:40px;display:block}
.qv .pic{position:absolute;inset:0 0 0 32%;overflow:hidden;-webkit-mask:linear-gradient(90deg,#0000,#000 40%);mask:linear-gradient(90deg,#0000,#000 40%)}.qv .pic img{width:100%;height:100%;object-fit:cover}.qv .pic.no{background:radial-gradient(closest-side at 72% 45%,#ff5a1440,#0000)}
.qv summary{list-style:none;cursor:pointer}.qv summary::-webkit-details-marker{display:none}.qv .s{position:relative;border-top:1px solid #ffffff26;background:#050303}.qv .s[open] .strip,.qv .s:not([open]) .hide{display:none}
.qv .tg{display:inline-flex;align-items:center;gap:14px;font-weight:650;font-size:17px;white-space:nowrap;flex:none}.qv .tg u{text-decoration:none}.qv .tg i{width:50px;height:50px;border-radius:50%;background:var(--fire);color:#1a0800;font:600 32px/1 Inter,Arial,sans-serif;display:grid;place-items:center}.qv .hide{position:absolute;z-index:3;top:26px;right:max(var(--g),calc(50% - 600px));background:#0b0706e0;border-radius:99px;padding:6px 6px 6px 22px}
.qv .strip{position:relative;display:block;overflow:hidden}.qv .strip .pic{opacity:.42;left:45%}.qv .strip .w{position:relative;display:flex;align-items:center;gap:26px;min-height:144px;padding-top:18px;padding-bottom:18px}.qv .nm{font-size:min(40px,4.4cqi);flex:1;line-height:1.08}.qv .strip b{font-size:32px;white-space:nowrap;text-shadow:0 0 14px #000}.qv small{font-size:.55em;letter-spacing:0}
.qv .ch{position:relative;min-height:620px;overflow:hidden;display:flex;align-items:flex-end}.qv .ch:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#050303f0 10%,#050303b8 40%,#0000 72%),linear-gradient(0deg,#050303a0,#0000 40%)}.qv .ch .w{position:relative;z-index:2;padding-top:110px;padding-bottom:62px}.qv .ch .ic{margin-bottom:26px}.qv .ch h2{font-size:min(74px,6.4cqi);max-width:640px}.qv .ch h2.sm{font-size:min(56px,5cqi)}.qv .ch h2.xs{font-size:min(46px,4.4cqi)}.qv .ch h2+.pr{margin-top:24px}.qv .ch p{max-width:500px;color:#eee3da;margin:20px 0 26px}
.qv .pr{display:flex;gap:10px 26px;align-items:baseline;flex-wrap:wrap}.qv .pr b{font-size:46px;line-height:1.1;background:var(--fire);-webkit-background-clip:text;background-clip:text;color:#0000}.qv .pr s{color:#c9beb7;font-size:22px;margin-right:-12px}
.qv .pay,.qv .full{background:#fff7ef;color:#170a04}.qv .pay{padding:112px 0 64px}.qv .pay h2{font-size:min(72px,6cqi);max-width:850px}.qv .cu{margin-top:26px!important;max-width:44em;font-size:20px}
.qv .path{list-style:none;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);margin-top:70px;position:relative}.qv .path:before{content:"";position:absolute;left:0;right:0;top:21px;height:8px;border-radius:9px;background:var(--fire)}.qv .path li{position:relative;padding:78px 24px 0 0}.qv .path li:before{content:"";position:absolute;left:4px;top:0;width:50px;height:50px;border-radius:50%;background:#170a04;border:12px solid #fff7ef;box-shadow:0 0 0 4px #ff6a16}.qv .path span{display:block;font-weight:650;font-size:19px;line-height:1.35}.qv .path b{display:block;font-size:min(60px,calc(((min(100cqi,1280px) - 80px)/var(--n) - 24px)/(var(--c)*.66)));margin-top:8px;white-space:nowrap;letter-spacing:-.03em;line-height:1.15}
.qv .full{padding:40px 0 112px}.qv [data-lines]{scroll-margin-top:28px}.qv .full summary{display:flex;justify-content:space-between;align-items:center;gap:20px;border-radius:26px}.qv .h{display:block;font-size:min(54px,4.8cqi)}.qv .sm{color:#5d4a3f}.qv span.sm{display:none;font-weight:550;margin-top:12px}.qv [data-lines]:not([open]) summary{background:#fff;border-top:10px solid #ff5a14;box-shadow:0 30px 80px #6b2a0a26;padding:34px 42px}.qv [data-lines]:not([open]) .h{font-size:min(40px,4.4cqi)}.qv [data-lines]:not([open]) .sm{display:block}.qv [data-lines]:not([open]) .z,.qv [data-lines][open] .a{display:none}
.qv .sheet{background:#fff;border-radius:26px;box-shadow:0 30px 80px #6b2a0a26,0 2px 6px #6b2a0a1a;padding:42px 50px;border-top:10px solid #ff5a14;margin-top:40px}.qv .hd{display:flex;align-items:center;gap:20px 42px;flex-wrap:wrap;padding-bottom:32px;font-size:16px}.qv .hd img{height:84px;width:auto}.qv .hd b{display:block;font-size:21px}.qv .hd span{color:#6a564b}.qv .hd button{margin-left:auto}
.qv .it{display:grid;grid-template-columns:56px 1fr auto;gap:24px;padding:26px 0;border-top:1px solid #eadfd6}.qv .it .ic{width:56px;height:56px;border-radius:16px}.qv .it .ic svg{width:30px;height:30px}.qv .it .tx:first-child{grid-column:1/3}.qv h3{font-size:22px;line-height:1.2;letter-spacing:-.01em}.qv .it p,.qv .fp p,.qv .fp ul{color:#5d4a3f;font-size:17px;margin:6px 0 8px;max-width:640px}.qv .it .m,.qv .none{font-size:15px;color:#6a564b}.qv .it a{font-size:16px;display:inline-block;padding:6px 0}
.qv .am{text-align:right;font-size:15px;color:#6a564b}.qv .am b{display:block;font-size:28px;line-height:1.2;color:#170a04;white-space:nowrap}.qv .am s,.qv .am span{display:block}
.qv .bt{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:56px;border-top:3px solid #170a04;padding-top:28px}.qv .fp h3{font-size:18px}.qv .fp p,.qv .fp ul{font-size:16px}.qv .fp p,.qv .fp ul{margin-bottom:20px}.qv .fp p+ul{margin-top:-14px}.qv .fp ul{list-style:none}.qv .fp li b{font:650 16px Inter,Arial,sans-serif}.qv dl>div{display:flex;justify-content:space-between;align-items:baseline;gap:18px;padding:7px 0}.qv dd{font-weight:650;text-align:right;font-variant-numeric:tabular-nums}.qv dl .off{color:#b83200;font-weight:600}.qv dl .sub,.qv .tot dt{font-weight:700}.qv .tot{border-bottom:1px solid #eadfd6}.qv dl{container-type:inline-size;min-width:0}.qv .tot{flex-wrap:wrap;row-gap:0}.qv .tot dt{flex:1 1 100px}.qv .tot dd{margin-left:auto;font:850 min(36px,max(20px,calc((100cqi - 120px)/(var(--c)*.72))))/1.15 Archivo,Arial,sans-serif;font-stretch:112%;white-space:nowrap}.qv .qon{margin-top:30px}
.qv .cal{background:#050303;padding:112px 0 72px}.qv .cal>.w>details>summary{display:flex;justify-content:space-between;align-items:center;gap:20px}.qv .cal .h{font-size:min(72px,6cqi)}.qv .cal span.sm{display:block;color:#c9beb7;font-size:20px;margin-top:14px}.qv .cal details[open]>summary .a,.qv .cal details:not([open])>summary .z{display:none}.qv .cn{color:#e6dbd3;margin:26px 0 30px!important;max-width:44em}
.qv .key{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,360px),1fr));gap:12px}.qv .key button{display:flex;justify-content:flex-start;align-items:flex-start;gap:16px;width:100%;height:100%;min-height:0;padding:16px 18px;border:1.5px solid #ffffff2b;border-radius:18px;background:#130d0a;text-align:left;font:400 16px/1.45 Inter,Arial,sans-serif;font-stretch:100%}.qv .key button[aria-pressed=true]{border-color:#ffd15c;background:#2a1a10}.qv .key span{flex:1}.qv .key b{display:block;font-size:18px;line-height:1.3}.qv .key em{display:block;font-style:normal;color:#d8ccc3;margin-top:3px}
.qv .cal i[style]{background:var(--k);color:#160600;font:800 14px/1 Inter,Arial,sans-serif;font-style:normal;display:grid;place-items:center}.qv .key i{flex:none;width:34px;height:34px;border-radius:10px;font-size:17px!important}
.qv .mos{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:52px 44px;margin-top:48px}.qv .cm h3{font-size:26px;margin-bottom:18px}.qv .wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin-bottom:5px}.qv .dn span{text-align:center;font-size:14px;color:#c9beb7}.qv .dy{min-height:58px;background:#17100d;border-radius:9px;padding:5px 0 6px}.qv .dy.x{background:none}.qv .dy>span{display:block;padding-left:8px;font-size:14px;line-height:1.4;color:#d8ccc3}
.qv .cal .br{display:block;height:17px;margin:3px -5px 0 0;position:relative;font-size:12px!important;transition:opacity .2s}.qv .cal .br[style]{place-items:center start;padding-left:8px}.qv .br.s{margin-left:4px!important;border-radius:6px 0 0 6px}.qv .br.z{margin-right:4px!important;border-radius:0 6px 6px 0}.qv .br.s.z{border-radius:6px}.qv .cal .br.x{margin-right:0!important}.qv .dy:last-child .br:not(.z){margin-right:0!important}.qv .ds{display:flex;flex-wrap:wrap;gap:4px;padding:5px 5px 0}.qv .cal .ds i{width:24px;height:24px;border-radius:50%;transition:opacity .2s}.qv .cal.one [data-n]:not(.me){opacity:.13}
.qv .mr>summary{margin:36px auto 0;width:max-content;max-width:100%;border:1.5px solid #ffffff5e;border-radius:99px;padding:15px 28px;font:750 18px/1.2 Archivo,Arial,sans-serif}.qv .mr[open]{display:flex;flex-direction:column-reverse}
.qv .end{position:relative;background:#000;overflow:hidden;min-height:860px;scroll-margin-top:0}.qv .end>img{position:absolute;left:max(0px,calc(50% - 700px));bottom:0;height:860px;width:auto}.qv .end .w{position:relative;display:flex;justify-content:flex-end;padding-top:100px;padding-bottom:110px}.qv .r{width:min(640px,54cqi);scroll-margin-top:50px}.qv .end h2{font-size:min(80px,6.4cqi)}.qv .end p{color:#e6dbd3;margin:20px 0 30px}
.qv .qdock{position:sticky;bottom:16px;z-index:9;width:min(1000px,calc(100% - 32px));margin:-90px auto 16px;background:#17100cf0;border:1px solid #ffffff33;border-radius:99px;padding:10px 11px 10px 32px;display:flex;align-items:center;justify-content:space-between;gap:20px;transition:opacity .25s,visibility .25s}.qv .qdock b{font-size:23px;line-height:1.15;display:block}.qv .qdock button{min-height:54px;flex:none}.qv .qdock .qln{border:0;font:600 17px Inter,Arial,sans-serif;text-decoration:underline;text-decoration-color:#ff7a1a;text-decoration-thickness:2px;text-underline-offset:5px}.qv .qdock.off{opacity:0;visibility:hidden}
@container (max-width:900px){.qv .qhi .w{grid-template-columns:180px 1fr;gap:36px}.qv .say{font-size:26px}.qv .bt{grid-template-columns:1fr;gap:16px}.qv .bt dl{order:-1}.qv .mos{gap:44px 24px}.qv .pg{display:block}.qv .one b,.qv .one:only-child b{font-size:min(150px,calc((100cqi - 2*var(--g))/(var(--c)*.68)))}.qv .mo{border-left:0;border-top:3px solid #160600;padding:22px 0 0;margin-top:30px}.qv .path{grid-auto-flow:row;grid-auto-columns:auto;gap:34px;margin-top:44px}.qv .path:before{width:8px;height:auto;top:10px;bottom:50px;left:25px;right:auto;background:linear-gradient(#ff4a12,#ffd15c)}.qv .path li{padding:2px 0 0 84px}.qv .path b{font-size:min(50px,calc((100cqi - 130px)/(var(--c)*.68)))}}
@container (max-width:640px){.qv>*{--g:20px;font-size:17px}.qv .qhero{min-height:min(844px,max(680px,100svh))}.qv .bird{width:min(480px,122cqi);right:-11cqi;top:44px}.qv .top{justify-content:space-between;padding-top:20px}.qv .top img{height:50px}.qv .qpill{font-size:13px;padding:7px 13px}.qv .qhero>.w{padding-bottom:120px}.qv .c{width:auto;margin:auto 0 0;padding-top:300px;position:relative}.qv .c:before{content:"";position:absolute;inset:230px -20px -140px;background:linear-gradient(#0000,#000d 30%,#000)}.qv .c>*{position:relative}.qv .them{padding:8px 13px;margin-bottom:16px;border-radius:12px}.qv .them img{max-height:40px;max-width:150px}.qv h1{font-size:12cqi}.qv h1.sm{font-size:10cqi}.qv h1.xs{font-size:8cqi}.qv .qhero p{font-size:17px;margin:14px 0 0}.qv .qhero .qbtn{display:none}.qv.won .qhero .qbtn{display:flex;margin-top:22px}
.qv .price{padding:70px 0 52px}.qv .pg span{font-size:18px;margin-bottom:12px}.qv .mo b{font-size:min(58px,calc((100cqi - 40px)/(var(--c)*.68)))}.qv .qhi{padding:68px 0 10px}.qv .qhi .w{grid-template-columns:1fr;gap:24px}.qv .qhi img{width:130px}.qv .say.long{font-size:20px}
.qv .ch{display:block;min-height:0}.qv .ch:after{display:none}.qv .ch .pic{position:relative;display:block;inset:auto;height:300px;-webkit-mask:none;mask:none}.qv .ch .pic.no{height:90px}.qv .ch .w{padding-top:0;padding-bottom:48px;margin-top:-38px}.qv .ch .ic{width:70px;height:70px;margin-bottom:20px}.qv .ch h2{font-size:42px}.qv .ch h2.sm{font-size:34px}.qv .ch h2.xs{font-size:28px}.qv .pr b{font-size:38px}.qv .hide{top:14px;right:14px;font-size:15px;padding:5px 5px 5px 16px}.qv .tg i{width:44px;height:44px;font-size:27px}
.qv .strip .w{min-height:110px;gap:14px}.qv .strip .ic{width:48px;height:48px;border-radius:15px}.qv .strip .ic svg{width:27px;height:27px}.qv .nm{font-size:21px}.qv .strip b{font-size:20px;text-align:right}.qv .strip small{display:block;font-size:13px}.qv .strip .tg u,.qv .full summary u{display:none!important}
.qv .pay{padding:68px 0 48px}.qv .pay h2{font-size:40px}.qv .full{padding:20px 0 68px}.qv .full .w{padding:0 12px}.qv .h{font-size:34px;padding-left:8px}.qv [data-lines]:not([open]) summary{padding:22px 18px}.qv [data-lines]:not([open]) .h{font-size:25px;padding:0}.qv span.sm{font-size:15px}.qv .sheet{padding:24px 18px;border-radius:20px;margin-top:24px}.qv .hd{display:grid;grid-template-columns:auto 1fr;gap:14px 18px;font-size:15px;padding-bottom:24px}.qv .hd img{height:64px}.qv .hd div+div,.qv .hd button{grid-column:1/-1;margin:0}.qv .hd b{font-size:19px}
.qv .it{grid-template-columns:44px 1fr;gap:4px 14px;padding:22px 0}.qv .it .ic{width:44px;height:44px;border-radius:13px}.qv .it .ic svg{width:24px;height:24px}.qv h3{font-size:19px}.qv .it p{font-size:16px}.qv .am{grid-column:2;text-align:left;display:flex;flex-wrap:wrap;align-items:baseline;gap:2px 10px;margin-top:6px}.qv .it .tx:first-child,.qv .it .tx:first-child+.am{grid-column:1/-1}.qv .am b{font-size:25px}.qv .am s{order:2}.qv .am span{order:3}.qv .qon{width:100%}
.qv .vs{margin-top:30px;padding-top:22px}.qv .vs p{font-size:25px}.qv .vs p.lg{font-size:21px}.qv .vs p.s2{font-size:16px}.qv .cal{padding:68px 0 40px}.qv .cal .h{font-size:40px;padding:0}.qv .cal span.sm{font-size:17px;margin-top:8px}.qv .cal summary u{display:none!important}.qv .cn{margin:18px 0 22px!important}.qv .mos{grid-template-columns:minmax(0,1fr);gap:36px;margin-top:36px}.qv .wk{gap:3px;margin-bottom:3px}.qv .dy{min-height:46px}.qv .dy>span{padding-left:6px}.qv .cal .br{margin-right:-3px}.qv .ds{padding:4px 3px 0;gap:3px}.qv .cal .ds i{width:20px;height:20px;font-size:12px}
.qv .end{min-height:0}.qv .end>img{height:auto;width:100%;left:0;top:0;bottom:auto}.qv .end .w{display:block;padding-top:90cqi;padding-bottom:70px}.qv .r{width:auto;position:relative;scroll-margin-top:20px}.qv .end h2{font-size:50px;position:relative}.qv .r:before{content:"";position:absolute;inset:-90px -20px 0;background:linear-gradient(#0000,#000 130px)}.qv .r>*{position:relative}.qv .qdock{padding:8px 8px 8px 22px;bottom:12px;gap:12px}.qv .qdock b{font-size:18px}.qv .qdock .qln{display:none}.qv .qdock button{font-size:16px;padding:12px 20px;min-height:50px;white-space:nowrap}}
@media print{.qv .qdock,.qv button,.qv .tg,.qv .end>img{display:none!important}.qv .key button{display:flex!important}.qv{print-color-adjust:exact;-webkit-print-color-adjust:exact}}`;

// A signed envelope is how the command center tells the website's quote service to do something. The page
// can't call out itself, so it hands the envelope over in a link (after the #, which never reaches a server).
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const pipe = async (u8, st) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(st)).arrayBuffer());
async function sign(json, key) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(json)))].map((x) => x.toString(16).padStart(2, '0')).join('');
}
const zip = async (t) => b64(await pipe(new TextEncoder().encode(t), new CompressionStream('deflate-raw')));
const unzip = async (s) => new TextDecoder().decode(await pipe(unb64(s), new DecompressionStream('deflate-raw')));
// Uploaded pictures ride along after a "~". They aren't signed: the quote names each one by its fingerprint.
const pack = async (json, sig, pics) => sig + '.' + (await zip(json)) + (pics && Object.keys(pics).length ? '~' + (await zip(JSON.stringify(pics))) : '');
const unpack = async (s) => { const [a, b] = s.slice(65).split('~'); return { sig: s.slice(0, 64), json: await unzip(a), pics: b ? await unzip(b) : '' }; };
/** The day of an acceptance Brandon entered himself. It has no real time of day. */
const markDay = (a) => new Date(a.at).toLocaleDateString('en-US', { timeZone: 'America/Chicago', dateStyle: 'long' });
const hash = async (t) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map((x) => x.toString(16).padStart(2, '0')).join('').slice(0, 32);
const newId = () => b64(crypto.getRandomValues(new Uint8Array(16)));
const link = (id) => `${SITE}/quote?q=${id}`;

window.QK = { ICONS, PLANS, icon, safeUrl, showUrl, extras, bigLabel, billed, termsName, mailRows, saveLabel, SITE, APP, SERVICES, FREQ, PER, TERMS, DISC, esc, num, pos, cents, money, day, todayCT, addDays, calc, schedule, headline, sumRows, stdNotes, safeLogo, PICS, picOf, picSrc, spot, upPics, look, CAL, WD, calBad, calWords, roadmap, calNote, vsLines, vsHire, dayN, isoN, monthsOn, heroText, NOTE, markDay, hash, wire, watchBar, view, css, sign, pack, unpack, newId, link };
})();
