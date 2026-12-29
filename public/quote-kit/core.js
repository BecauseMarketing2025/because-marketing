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

// [name, description, how it's billed]. The 16 site services plus the add-ons Brandon quotes most.
const SERVICES = {
  Build: [
    ['Website Design', 'A fast, custom website built to rank and built to sell. Includes design, page layouts, mobile version, contact forms, basic on-page SEO and launch.', 'once'],
    ['Landing Page', 'One focused page for a single offer or campaign, with a clear call to action and a form that sends leads straight to you.', 'once'],
    ['E-commerce Store', 'An online store with product pages, cart, checkout and payments set up and ready to take orders.', 'once'],
    ['Website Care', 'Updates, backups, fixes and small content changes, so your site stays fast, secure and current.', 'month'],
    ['Brand & Logo Design', 'Logo design or refresh, colors, type and brand standards, delivered with every file you need for print and web.', 'once'],
    ['App Development', 'A custom web app, member portal or dashboard, designed and built in-house around the way you work.', 'once'],
    ['Video, 3D & Graphic Design', 'Video production, 3D product renderings and graphics made to stop the scroll.', 'once'],
    ['Explainer Video', 'An animated video that shows how your product, program or process works, in the style that fits your brand. Includes script, design, animation and sound.', 'once'],
  ],
  'Get found': [
    ['SEO Services', 'Ongoing search engine optimization: keyword research, on-page work, technical fixes, new content and monthly reporting.', 'month'],
    ['Local SEO & Google Business Profile', 'Set up and ongoing care of your Google Business Profile, local listings and reviews, so nearby customers find you in Maps.', 'month'],
    ['AI Search Optimization', 'Content and site changes that help ChatGPT, Google AI Overviews and Perplexity quote and recommend you.', 'month'],
    ['Social Media Marketing', 'Consistent, on-brand content: planning, design, captions, posting and monthly reporting on the channels that suit your business.', 'month'],
    ['Content Marketing', 'Articles, pages and video planned around what your customers search for, written and published for you.', 'month'],
  ],
  'Get leads': [
    ['Lead Generation', 'A measurable online lead system: landing pages, offers, forms, call tracking and follow-up built to make the phone ring.', 'month'],
    ['Paid Ads & PPC', 'Google Ads, Local Services Ads and Meta campaigns: setup, creative, weekly tuning and reporting tracked to the sale. Ad spend is paid directly to the ad platform and is not included.', 'month'],
    ['Email Marketing', 'Newsletters and automated emails that turn your list into repeat sales, written, designed and sent for you.', 'month'],
    ['Marketing Automation', 'Email drips, CRM flows and reporting that follow up with every lead on autopilot.', 'month'],
    ['CRM Setup', 'Your CRM set up with pipelines, contact fields, lead capture and automations, plus training for your team.', 'once'],
  ],
  Sell: [
    ['Pitch Decks & Sales Materials', 'Investor decks, brochures and sales collateral, written and designed to win the room.', 'once'],
    ['Sales Training', 'Scripts, process and coaching that help your team turn more leads into closed deals.', 'once'],
    ['Marketing Consulting', 'Audits, 90-day plans and fractional CMO leadership before you spend another dollar.', 'month'],
    ['Influencer Marketing', 'A creator program built and run for you: outreach, contracts, content and reports.', 'month'],
  ],
};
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

/** Everything in cents. Line discount first, then the quote discount, then tax. */
function calc(q) {
  const sub = { once: 0, month: 0, year: 0 }, save = { once: 0, month: 0, year: 0 };
  const items = (q.items || []).map((i) => {
    const f = FREQ[i.freq] ? i.freq : 'once', gross = Math.round(pos(i.qty) * cents(pos(i.price)));
    const off = Math.min(gross, i.dt === '$' ? cents(pos(i.dv)) : Math.round(gross * Math.min(100, pos(i.dv)) / 100));
    sub[f] += gross - off; save[f] += off;
    return { gross, off, net: gross - off, freq: f };
  });
  const d = q.discount || {}, off = { once: 0, month: 0, year: 0 }, tax = {}, total = {};
  for (const f in sub) {
    if (d.kind === 'pct') off[f] = Math.round(sub[f] * Math.min(100, pos(d.value)) / 100);
    else if (d.kind === f) off[f] = Math.min(sub[f], cents(pos(d.value)));
    tax[f] = Math.round((sub[f] - off[f]) * Math.min(100, pos(q.tax)) / 100);
    total[f] = sub[f] - off[f] + tax[f];
  }
  const has = { once: !items.length || items.some((i) => i.freq === 'once'), month: items.some((i) => i.freq === 'month'), year: items.some((i) => i.freq === 'year') };
  const months = Math.min(120, Math.round(pos(q.months)));
  const commit = has.month && months ? total.once + total.month * months + total.year * Math.max(1, Math.ceil(months / 12)) : null;
  const saved = save.once + off.once + (save.month + off.month) * (months || 1) + save.year + off.year;
  return { items, sub, off, tax, total, has, months, commit, saved };
}

function schedule(q, c = calc(q)) {
  const t = TERMS[q.terms?.id] || TERMS.half, out = [];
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
function headline(c) {
  const p = ['once', 'month', 'year'].filter((f) => c.total[f] || (c.has[f] && f !== 'once'));
  return (p.length ? p : ['once']).map((f) => money(c.total[f]) + PER[f]).join(' + ');
}

/** Standard wording, from the Happiness Guarantee page. It follows the payment terms until Brandon edits it. */
function stdNotes(q) {
  const c = calc(q), o = ['Prices are in US dollars and are good until the expiration date above.'];
  if (c.has.once && q.terms?.id === 'half') o.push('Happiness Guarantee: on websites and projects started with a 50% deposit, you can walk away after the concept stage and owe nothing more.');
  if (c.has.once && q.terms?.id === 'twelve') o.push('Installment payments carry 0% interest and are owed in full, so the walk-away option does not apply.');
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
    if (detail) rows.push([`${names[f]} subtotal`, money(c.sub[f]) + PER[f], '']);
    if (c.off[f]) rows.push([(q.discount.label || 'Discount') + (q.discount.kind === 'pct' ? ` (${pos(q.discount.value)}%)` : ''), money(-c.off[f]) + PER[f], 'off']);
    if (c.tax[f]) rows.push([`Sales tax (${pos(q.tax)}%)`, money(c.tax[f]) + PER[f], '']);
    rows.push([live.length > 1 ? `${names[f]} total` : f === 'once' ? 'Total' : `${names[f]} total`, money(c.total[f]) + PER[f], 'tot']);
  }
  return rows;
}

/** The quote as HTML. Everything typed is escaped here. `o.logo` = our own logo's address. */
function view(q, o = {}) {
  const c = calc(q), cl = q.client || {}, logo = safeLogo(q.logo), t = TERMS[q.terms?.id] || TERMS.half, sch = schedule(q, c);
  return `<div class="qv"><header><img class="us" src="${esc(o.logo || SITE + '/quote-kit/logo.png')}" alt="Because Marketing">
  <div class="hd"><p class="no">Quote ${esc(q.number)}</p><h1>${esc(q.title || 'Your quote')}</h1>
  <p class="for">Prepared for ${esc([cl.name, cl.company].filter(Boolean).join(', ') || 'your business')}</p></div>
  ${logo ? `<div class="them"><img src="${logo}" alt="${esc(cl.company || 'Client')} logo"></div>` : ''}</header>
  <div class="key"><div class="big"><span>${c.has.month && c.has.once && c.total.once ? 'One-time plus monthly' : c.has.month && !c.total.once ? 'Each month' : 'Total'}</span><b>${esc(headline(c))}</b></div>
  <div><span>Date</span><b>${esc(day(q.issued))}</b></div><div><span>Good until</span><b>${esc(day(q.expires) || 'No end date')}</b></div></div>
  ${q.intro ? `<p class="intro">${nl(q.intro)}</p>` : ''}
  <h2>What’s included</h2>
  <div class="its">${(q.items || []).map((i, k) => { const r = c.items[k], qty = pos(i.qty); return `<div class="it"><div><h3>${esc(i.name || 'Service')}</h3>${i.desc ? `<p>${nl(i.desc)}</p>` : ''}${qty !== 1 ? `<p class="m">${esc(qty)} × ${money(cents(pos(i.price)))}</p>` : ''}</div>
  <div class="am">${r.off ? `<s>${money(r.gross)}</s>` : ''}<b>${money(r.net)}${PER[r.freq]}</b><span>${r.freq === 'once' ? 'One-time' : r.freq === 'month' ? 'Billed monthly' : 'Billed yearly'}</span></div></div>`; }).join('') || '<p class="m">No services added yet.</p>'}</div>
  <dl class="sum">${sumRows(q, c).map(([l, v, k]) => `<div class="${k}"><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}${c.commit !== null && c.commit !== c.total.month ? `<div><dt>Full ${c.months}-month value</dt><dd>${money(c.commit)}</dd></div>` : ''}${c.saved ? `<div class="off"><dt>${saveLabel('You save', c)}</dt><dd>${money(c.saved)}</dd></div>` : ''}</dl>
  <h2>Payment terms</h2><p class="tn">${q.terms?.id === 'custom' ? nl(q.terms.custom || 'To be agreed') : c.total.once || !c.has.month ? esc(t.name) : 'Billed monthly'}</p>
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
.qv .its{padding:0 36px}.qv .it{display:flex;gap:24px;justify-content:space-between;padding:20px 0;border-top:1px solid var(--l)}.qv .it>div:first-child{flex:1}.qv h3{font-size:19px;font-weight:800;margin-bottom:6px}
.qv .it p{color:#c9c2b9;max-width:58ch}.qv .it .m,.qv p.m{color:#a29a90;font-size:14px;margin-top:6px}.qv .am{text-align:right;flex:none;max-width:45%}.qv .am b{display:block;font-size:19px;font-variant-numeric:tabular-nums}.qv .am span{color:#a29a90;font-size:14px}.qv .am s{color:#a29a90;font-size:15px}
.qv .sum{margin:0 36px;border-top:2px solid #ff6a13;padding:14px 0 0 0}.qv .sum div{display:flex;justify-content:space-between;gap:20px;padding:7px 0}.qv .sum dt{color:#c9c2b9}.qv .sum dd{margin:0;font-weight:600;font-variant-numeric:tabular-nums;text-align:right}
.qv .sum .off dd,.qv .sum .off dt{color:#ffae2b}.qv .sum .tot dt{color:#f6f2ec;font-weight:700;align-self:center}.qv .sum .tot dd{font-size:28px}
.qv .tn{padding:0 36px;font-size:17px}.qv .sch{list-style:none;margin:14px 36px 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:2px}.qv .sch li{background:#1d1920;padding:16px 18px}.qv .sch span{display:block;color:#c9c2b9;font-size:14px}.qv .sch b{font-size:20px}
.qv .notes{padding:0 36px;color:#c9c2b9;font-size:15px;max-width:52em}.qv>:last-child{padding-bottom:40px}
@container (max-width:640px){.qv header{flex-wrap:wrap;padding:26px 20px;gap:18px}.qv .us{width:58px}.qv .hd{flex:1 1 200px}.qv h1{font-size:30px}.qv .them{width:130px;height:84px;padding:10px}.qv .them img{max-height:62px}.qv .key{grid-template-columns:1fr 1fr;padding:18px 20px}.qv .key .big{grid-column:1/-1}.qv .key .big b{font-size:30px}.qv h2{padding:30px 20px 10px}.qv .its{padding:0 20px}.qv .intro,.qv .tn,.qv .notes{padding-left:20px;padding-right:20px}.qv .sum,.qv .sch{margin-left:20px;margin-right:20px}.qv .it{flex-direction:column;gap:10px}.qv .am{text-align:left;max-width:none}.qv .am b{display:inline;margin-right:8px}.qv .am s{margin-right:8px}}`;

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

window.QK = { saveLabel, SITE, APP, SERVICES, FREQ, PER, TERMS, DISC, esc, num, pos, cents, money, day, todayCT, addDays, calc, schedule, headline, sumRows, stdNotes, safeLogo, view, css, sign, pack, unpack, newId, link };
})();
