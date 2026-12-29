/**
 * Local SEO audit (/local-seo-audit). Add this file to the same Apps Script project as Code.gs.
 *
 * A visitor's browser can't read another website, so auditScan_() opens the page here and answers yes-or-no
 * questions about it. It never sends the page itself back, so it can't be used as a proxy, and nothing is stored.
 * Google PageSpeed (speed, phone friendliness) runs in the visitor's browser; see src/components/calc/LocalAudit.astro.
 * Free to run: it only uses this account's normal Apps Script allowance.
 */
const AUDIT = { MAX_PER_HOUR: 240, HOPS: 5, MAX_HTML: 3000000 };

/** GET ?action=audit&site=…&service=…&city=… */
function auditScan_(q) {
  const url = auditUrl_(q.site);
  const service = String(q.service || '').trim().slice(0, 60), city = String(q.city || '').trim().slice(0, 60);
  if (!url || !service || !city) return json_({ ok: false, why: 'bad' });
  const cache = CacheService.getScriptCache();
  const key = 'audit:' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, [url, service, city].join('\n').toLowerCase(), Utilities.Charset.UTF_8));
  const hit = cache.get(key);
  if (hit) return json_(JSON.parse(hit));
  const hour = 'audit-hour:' + new Date().toISOString().slice(0, 13), n = Number(cache.get(hour) || 0);
  if (n >= AUDIT.MAX_PER_HOUR) return json_({ ok: false, why: 'busy' });
  cache.put(hour, String(n + 1), 3700);
  const out = auditSite_(url, service, city);
  cache.put(key, JSON.stringify(out), out.ok ? 600 : 60);
  return json_(out);
}

function auditSite_(url, service, city) {
  let page = auditFetch_(url);
  if (!page && /^https:/.test(url)) page = auditFetch_(url.replace('https:', 'http:'));
  if (!page) return { ok: false, why: 'closed' };
  const facts = auditRead_(page, service, city);
  // Many sites keep their phone and address on the contact page.
  if (!facts.thin && facts.contact && (facts.phone !== 'tap' || facts.place !== 'yes' || facts.schema !== 'local')) {
    const more = auditFetch_(facts.contact), extra = more && auditRead_(more, service, city);
    if (extra && !extra.thin) {
      if (extra.phone === 'tap' || !facts.phone) facts.phone = extra.phone;
      if (extra.place === 'yes' || !facts.place) facts.place = extra.place;
      if (extra.schema === 'local' || !facts.schema) facts.schema = extra.schema;
    }
  }
  delete facts.contact;
  return Object.assign({ ok: true }, facts);
}

/** Only public web addresses: a real domain name, no port, no sign-in. */
function auditUrl_(raw) {
  const m = String(raw || '').trim().slice(0, 300).match(/^(https?):\/\/((?:[a-z0-9-]+\.)+[a-z][a-z0-9-]+)(\/[^\s?#]*)?(?:[?#].*)?$/i);
  if (!m || /\.(local|internal|localhost|lan|home|corp)$/i.test(m[2])) return null;
  return `${m[1].toLowerCase()}://${m[2].toLowerCase()}${m[3] || '/'}`;
}

/** Follows redirects one at a time, so every stop gets the same address check. */
function auditFetch_(url) {
  try {
    for (let i = 0; i <= AUDIT.HOPS; i++) {
      const res = UrlFetchApp.fetch(url, { followRedirects: false, muteHttpExceptions: true });
      const code = res.getResponseCode(), head = {};
      const all = res.getAllHeaders();
      Object.keys(all).forEach((k) => { head[k.toLowerCase()] = [].concat(all[k]).join(', '); });
      if (code >= 300 && code < 400 && head.location) {
        url = auditUrl_(auditJoin_(url, head.location));
        if (!url) return null;
        continue;
      }
      if (code !== 200 || !/html/i.test(head['content-type'] || 'text/html')) return null;
      return { url, robots: head['x-robots-tag'] || '', html: res.getContentText().slice(0, AUDIT.MAX_HTML) };
    }
  } catch (_) {} // not logged: the message would hold the visitor's web address
  return null;
}

/** Apps Script has no URL class. */
function auditJoin_(base, href) {
  const h = String(href || '').trim().replace(/&amp;/g, '&');
  const m = base.match(/^(https?:)\/\/([^/]+)(\/.*)?$/);
  if (/^https?:\/\//i.test(h)) return h;
  if (/^\/\//.test(h)) return m[1] + h;
  if (/^[a-z][a-z0-9+.-]*:/i.test(h) || !h || h[0] === '#') return '';
  if (h[0] === '/') return `${m[1]}//${m[2]}${h}`;
  return `${m[1]}//${m[2]}${(m[3] || '/').replace(/[?#].*$/, '').replace(/[^/]*$/, '')}${h.replace(/^\.\//, '')}`;
}

function auditText_(html) {
  const named = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '-', mdash: '-', rsquo: "'", lsquo: "'", middot: '·', bull: '·' };
  return String(html || '').replace(/<[^>]+>/g, ' ')
    .replace(/&#(x?)([0-9a-f]+);/gi, (_, x, n) => { const c = parseInt(n, x ? 16 : 10); return c > 0 && c < 0x110000 ? String.fromCodePoint(c) : ' '; })
    .replace(/&([a-z]+);/gi, (m, n) => named[n.toLowerCase()] || ' ')
    .replace(/[\u200b-\u200d\ufeff]/g, '').replace(/\s+/g, ' ').trim();
}
const auditWords_ = (s) => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/['’]/g, '').split(/[^a-z0-9]+/).filter(String);
/** "plumbing", "plumber" and "plumbers" all become "plumb". */
function auditStem_(w) {
  const s = w.replace(/(ricians?|rical|ric)$/, 'r').replace(/(istry|ists?|ations?|ings?|eries|ery|ers?|ors?|ics?|als?|es|s|e|y)$/, '');
  return s.length >= 3 ? s : w;
}
// Different words for the same trade, as stems.
const AUDIT_SAME = [['law', 'lawy', 'attorne', 'attorney', 'legal'], ['hvac', 'air', 'ac', 'cool', 'heat', 'condition'], ['landscap', 'lawn'], ['clean', 'maid', 'housekeep', 'janit', 'janitori'], ['counsel', 'therap'], ['realt', 'real', 'estat'], ['auto', 'car', 'mechan', 'automotiv'], ['doct', 'medic', 'clin', 'physician'], ['market', 'advertis'], ['remodel', 'renov'], ['dent', 'orthodont']];
const AUDIT_STOP = { and: 1, the: 1, for: 1, in: 1, of: 1, a: 1, services: 1, service: 1, company: 1, companies: 1, local: 1, near: 1, me: 1, best: 1 };

/** Does this text name the service (at least half of its words) and the city? */
function auditMatcher_(service, city) {
  const all = auditWords_(service), want = all.filter((w) => !AUDIT_STOP[w]);
  const stems = (want.length ? want : all).map(auditStem_);
  const states = /\s(a[klrz]|c[aot]|d[ce]|fl|ga|hi|i[adln]|k[sy]|la|m[adeinost]|n[cdehjmvy]|o[hkr]|pa|ri|s[cd]|t[nx]|ut|v[at]|w[aivy]|texas)$/;
  const place = ' ' + (auditWords_(city.split(',')[0]).join(' ').replace(states, '') || auditWords_(city).join(' ')) + ' ';
  return {
    service: (text) => {
      const have = {};
      auditWords_(text).forEach((w) => { have[w] = 1; have[auditStem_(w)] = 1; });
      const got = stems.filter((s) => have[s] || AUDIT_SAME.some((g) => g.indexOf(s) > -1 && g.some((x) => have[x]))).length;
      return got > 0 && got * 2 >= stems.length;
    },
    city: (text) => place.trim() !== '' && (' ' + auditWords_(text).join(' ') + ' ').indexOf(place) > -1,
  };
}

function auditRead_(page, service, city) {
  const is = auditMatcher_(service, city);
  const raw = page.html.replace(/<!--[\s\S]*?-->/g, ' ');
  const html = raw.replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1\s*>/gi, ' ');
  const text = auditText_(html.replace(/<head\b[\s\S]*?<\/head\s*>/i, ' '));
  const attr = (tag, name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? m[1] || m[2] || m[3] || '' : ''; };

  const title = auditText_((html.match(/<title\b[^>]*>([\s\S]*?)<\/title\s*>/i) || [])[1]);
  const h1s = (html.match(/<h1\b[\s\S]*?<\/h1\s*>/gi) || []).map(auditText_).filter(String);
  const h1 = h1s.join(' · ');
  const robots = (raw.match(/<meta\b[^>]*>/gi) || []).filter((m) => /^(robots|googlebot)$/i.test(attr(m, 'name'))).map((m) => attr(m, 'content')).join(',') + ',' + page.robots;

  const host = (u) => ((u.match(/^https?:\/\/([^/]+)/i) || [])[1] || '').toLowerCase().replace(/^www\./, '');
  const bare = (u) => u.replace(/[?#].*$/, '').replace(/\/$/, '');
  let contact = '', servicePage = false, tap = false;
  (html.match(/<a\b[^>]*>[\s\S]*?<\/a\s*>/gi) || []).forEach((a) => {
    const tag = a.match(/^<a\b[^>]*>/i)[0], href = attr(tag, 'href');
    if (/^\s*tel:/i.test(href)) { tap = true; return; }
    const to = auditJoin_(page.url, href);
    if (!to || host(to) !== host(page.url) || bare(to) === bare(page.url) || /\/$/.test(to) && bare(to).split('/').length < 4) return;
    const path = bare(to).replace(/^https?:\/\/[^/]+/, '');
    if (/\.(jpe?g|png|webp|gif|pdf|svg)$/i.test(path)) return;
    const label = auditText_(a);
    if (!contact && /contact/i.test(path + ' ' + label)) contact = auditUrl_(to) || '';
    // Articles about the service don't count as its page.
    if (!servicePage && !/\/(blog|post|news|tag|category|product)s?\//i.test(path) && is.service(path.replace(/[-_/]/g, ' ') + ' ' + label.slice(0, 80))) servicePage = true;
  });

  // Local business markup. 'local' = says what kind of business it is and how to reach it; 'some' = only the basics.
  let schema = '', address = false;
  const walk = (o, d) => {
    if (!o || typeof o !== 'object' || d > 12) return;
    if (Array.isArray(o)) { o.forEach((x) => walk(x, d + 1)); return; }
    const types = [].concat(o['@type'] || []).map((t) => String(t).split('/').pop());
    const reach = o.telephone || o.address || o.areaServed;
    if (o.streetAddress) address = true;
    if (types.length && reach && !types.every((t) => /^(Organization|Corporation|WebSite|WebPage|Person|ContactPoint|PostalAddress|Place|Event|JobPosting|Service|Offer|OnlineStore|OnlineBusiness|NGO|EducationalOrganization|Brand|Product|Review)$/.test(t))) schema = 'local';
    else if (!schema && types.some((t) => /(Organization|Corporation|Business|Store|Service|NGO)$/.test(t))) schema = 'some';
    Object.keys(o).forEach((k) => walk(o[k], d + 1));
  };
  (raw.match(/<script\b[^>]*ld\+json[^>]*>[\s\S]*?<\/script\s*>/gi) || []).forEach((s) => {
    try { walk(JSON.parse(s.replace(/^<script\b[^>]*>/i, '').replace(/<\/script\s*>$/i, '').trim()), 0); } catch (_) {}
  });
  if (/itemtype\s*=\s*["']?https?:\/\/schema\.org\/\w*(LocalBusiness|Business|Store|Contractor)\b/i.test(html)) schema = 'local';

  const zip = /\b(A[KLRZ]|C[AOT]|D[CE]|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY]|Texas)\.?,?\s+\d{5}\b/;
  const street = /\b\d{1,6}\s+(?:[NSEW]\.?\s+)?[A-Z0-9][\w.']*(?:\s+[A-Z0-9][\w.']*){0,4}\s+(?:Street|St|Avenue|Ave|Road|Rd|Boulevard|Blvd|Drive|Dr|Lane|Ln|Highway|Hwy|Parkway|Pkwy|Court|Ct|Circle|Cir|Freeway|Fwy|Loop|Plaza|Trail|Trl|Suite|Ste)\b/;
  const inCity = is.city(text);
  const area = inCity && /\b(serving|we serve|proudly serve|service areas?|areas? we serve|areas served|locations?)\b/i.test(text);
  return {
    // Next to no text: the page fills in with scripts or sits in a frame. The title still counts; the page asks about the rest.
    thin: text.length < 250,
    secure: /^https:/.test(page.url),
    open: !/noindex|\bnone\b/i.test(robots),
    title: title.slice(0, 140), titleService: is.service(title), titleCity: is.city(title),
    h1: h1.slice(0, 140), h1Service: is.service(h1), h1City: is.city(h1),
    servicePage,
    phone: tap ? 'tap' : /(?:^|[^\d])\(?[2-9]\d{2}\)?[\s.·-]{1,3}\d{3}[\s.·-]{1,2}\d{4}(?!\d)/.test(text) ? 'text' : '',
    place: address || zip.test(text) || street.test(text) || area ? 'yes' : inCity ? 'city' : '',
    schema, contact,
  };
}

/* ---------- emailed report ---------- */

// Copy of AREAS and CHECKS in src/data/local-audit.ts: id, points, name, fix, how. Change both together.
const AUDIT_AREAS = { profile: 'Google Business Profile', reviews: 'Google reviews', website: 'Your website', phones: 'On a phone', listings: 'Other listings' };
const AUDIT_CHECKS = {
  claimed: ['profile', 10, 'Profile claimed and verified', 'Claim your Google Business Profile', 'It’s free, and it’s how you get onto Google Maps. Add or claim your business at business.google.com, then verify it.'],
  category: ['profile', 8, 'Main category matches your main service', 'Set the right main category', 'Your main category tells Google which searches you belong in. Pick the closest match to the work you want most.'],
  complete: ['profile', 7, 'Profile filled in completely', 'Fill in every part of your profile', 'Add your hours, each service you offer, a description, your service area and at least ten real photos.'],
  active: ['profile', 5, 'Photo or post in the last month', 'Post to your profile every month', 'A fresh job photo or a short update shows customers you’re open and busy.'],
  count: ['reviews', 7, 'More than 20 Google reviews', 'Get past 20 Google reviews', 'Ask every customer the day you finish, with a link that opens your review form.'],
  fresh: ['reviews', 7, 'New review in the last month', 'Keep new reviews coming', 'A steady few each month looks better to customers than a big batch from two years ago. Make asking part of every job.'],
  reply: ['reviews', 6, 'Replies to most reviews', 'Reply to your reviews', 'Thank the good ones and answer the bad ones calmly. Future customers read your replies too.'],
  open: ['website', 4, 'Google is allowed to list your page', 'Google is blocked from your page', 'A setting tells search engines to skip it. Until that’s turned off, the page won’t show up in search.'],
  title: ['website', 7, 'Page title names your service and city', 'Put your service and city in your page title', 'The title is the headline Google shows. Say what you do and where, then your business name.'],
  heading: ['website', 5, 'Main heading names your service and city', 'Say what you do and where in your main heading', 'Visitors and Google both read the big headline first. A slogan alone doesn’t tell them they’re in the right place.'],
  servicepage: ['website', 4, 'A page for your main service', 'Give your main service its own page', 'One page about one service answers a search better than a list of everything you do. Link to it from your menu.'],
  tap: ['website', 4, 'Phone number people can tap', 'Make your phone number tap to call', 'Put your number at the top of every page as a real phone link, so one tap starts the call.'],
  place: ['website', 4, 'Address or service area on the site', 'Show your address or service area', 'List your address, or name the cities you serve if you go to your customers. The bottom of every page is a good spot.'],
  schema: ['website', 3, 'Local business code for search engines', 'Add local business code to your site', 'It’s called schema markup. It spells out your business type, phone and address for search engines and AI tools. Your web person can add it.'],
  secure: ['website', 2, 'Secure address (https)', 'Make your site secure', 'Browsers warn visitors about sites without https. Most web hosts turn it on for free.'],
  mobile: ['phones', 4, 'Built for phones', 'Set your site up for phones', 'It loads like a shrunken desktop page. Most local searches lead to a phone screen, so this usually calls for a redesign.'],
  speed: ['phones', 6, 'Loads quickly on a phone', 'Speed up your site on phones', 'Smaller pictures and fewer add-ons usually help most.'],
  same: ['listings', 4, 'Same name, address and phone everywhere', 'Match your name, address and phone everywhere', 'Old numbers and addresses send customers to the wrong place. Pick one version and fix every listing to match.'],
  listed: ['listings', 3, 'On Apple Maps, Bing and Yelp', 'Get on Apple Maps, Bing and Yelp', 'All three are free to claim. iPhones use Apple Maps, and some AI tools use Bing.'],
};

/** The page posts one mark per check: 2 good, 1 partly, 0 missing. Same math as audit() in src/data/local-audit.ts. */
function localAudit_(data) {
  const m = {}, ids = Object.keys(AUDIT_CHECKS);
  ids.forEach((id) => { const v = String(data['audit_' + id] || ''); if (/^[012]$/.test(v)) m[id] = Number(v) / 2; });
  const known = ids.filter((id) => id in m);
  if (known.length < 8) return null;
  const late = ['category', 'complete', 'active'], none = data.audit_none === '1' && m.claimed === 0; // no profile at all
  const sum = (list) => {
    const max = list.reduce((t, id) => t + AUDIT_CHECKS[id][1], 0);
    return max ? Math.round((list.reduce((t, id) => t + AUDIT_CHECKS[id][1] * m[id], 0) / max) * 100) : null;
  };
  const score = sum(known);
  const lost = (id) => AUDIT_CHECKS[id][1] * (1 - m[id]) + (id === 'claimed' && none ? 20 : 0);
  const fixes = known.filter((id) => m[id] < 1 && !(none && late.indexOf(id) > -1))
    .sort((a, b) => (b === 'open') - (a === 'open') || lost(b) - lost(a)).map((id) => [AUDIT_CHECKS[id][3], AUDIT_CHECKS[id][4]]);
  const scores = Object.keys(AUDIT_AREAS).map((a) => [AUDIT_AREAS[a], sum(known.filter((id) => AUDIT_CHECKS[id][0] === a))])
    .filter((r) => r[1] !== null).map((r) => [r[0], `${r[1]} out of 100`]);
  const clean = (v) => String(v || '').replace(/[^\p{L}\p{N} ,.'’&-]/gu, '').slice(0, 60);
  return {
    score, fixes, scores,
    website: auditUrl_(data.audit_site) || '',
    // For our lead email and sheet only. The visitor's email never repeats typed-in text.
    lead: [['Main service', clean(data.audit_service)], ['City', clean(data.audit_city)]].filter((r) => r[1]),
    rows: [['Local SEO score', `${score} out of 100`]].concat(scores, fixes.length ? [['To fix', fixes.map((f) => f[0]).join('; ')]] : []),
  };
}

function confirmLocalAudit_(form, data, first, r) {
  const link = `${CONFIG.SITE}/local-seo-audit`;
  const small = 'margin:28px 0 10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#8a837b;font-weight:700';
  const html = shell_({
    preheader: `Your local SEO score is ${r.score} out of 100.`,
    kicker: 'Your local SEO audit',
    title: `${r.score}<br><span style="color:#FF6A13">out of 100.</span>`,
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 18px">Here’s your full local SEO audit, from our check of your website and the answers you gave.</p>` + table_(r.scores) +
      (r.fixes.length
        ? `<p style="${small}">What to fix, most important first</p>` + table_(r.fixes)
        : `<p style="margin:18px 0 0">We didn’t find anything to fix. Nice work.</p>`),
    cta: { href: CONFIG.CALENDLY, label: 'Help me fix it' },
    after:
      `<p style="margin:26px 0 0">This scores how well you’re set up. It isn’t your position on Google, which changes with where each customer is searching from. <a href="${link}" style="color:#FFAE2B">Run it again</a> once you’ve made some fixes.</p>` +
      `<p style="margin:18px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body: `Hi ${first},\n\nYour local SEO score: ${r.score} out of 100\n\n${r.scores.map((x) => `${x[0]}: ${x[1]}`).join('\n')}\n\n` +
      (r.fixes.length ? `What to fix, most important first:\n\n${r.fixes.map((x, i) => `${i + 1}. ${x[0]}. ${x[1]}`).join('\n')}\n\n` : '') +
      `This scores how well you're set up. It isn't your position on Google.\n\nWant help? Book a free 15-minute call: ${CONFIG.CALENDLY}\nRun it again: ${link}\n\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}
