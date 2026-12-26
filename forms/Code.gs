/**
 * Because Marketing website forms backend (Google Apps Script web app).
 *
 * What it does for every submission from www.becausemarketing.net:
 *   1. Emails a lead notification to NOTIFY_TO (reply goes straight to the visitor).
 *   2. Emails the visitor an on-brand confirmation (reply goes to NOTIFY_TO).
 *   3. Logs the submission to a Google Sheet ("Because Marketing website leads") as a backup.
 *
 * Deploy: Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 * Put the /exec URL in src/data/site.ts (formEndpoint) or the repo variable PUBLIC_FORM_ENDPOINT.
 * Run sendTestEmails() once from the editor to authorize and preview both emails.
 */
const CONFIG = {
  NOTIFY_TO: 'brandon@becausemarketing.net',
  FROM_NAME: 'Because Marketing',
  SITE: 'https://www.becausemarketing.net',
  PHONE: '281.940.4104',
  PHONE_HREF: 'tel:+12819404104',
  CALENDLY: 'https://calendly.com/because-marketing/15min',
  LOGO: 'https://www.becausemarketing.net/email/logo.png',
  GUIDE: 'https://www.becausemarketing.net/guides/because-marketing-strategy-guide.pdf',
  SHEET_NAME: 'Because Marketing website leads',
  // Confirmation emails per address per hour, and per hour overall (spam brake).
  MAX_PER_ADDRESS: 3,
  MAX_PER_HOUR: 40,
};

const FORMS = {
  project: { label: 'Start a project', subject: (f) => `We've got your project details, ${f}` },
  'website-questionnaire': { label: 'Website questionnaire', subject: (f) => `Your website questionnaire is in, ${f}` },
  contact: { label: 'Contact', subject: (f) => `Thanks for reaching out, ${f}` },
  // Questions the chat assistant handed to a person.
  chat: { label: 'Chat question', subject: (f) => `We got your question, ${f}` },
  // Strategy guide signups: no "we'll reply" promise, just the guide link.
  'strategy-guide': { label: 'Strategy guide signup', subject: (f) => `Your Because Marketing strategy guide, ${f}`, guide: true },
  // ROI calculator results: the page posts the slider values, roi_() works out the result here.
  'roi-results': { label: 'ROI calculator results', subject: (f) => `Your marketing ROI results, ${f}`, calc: roi_, field: 'roi_summary', email: confirmRoi_ },
  // SEO cost calculator: same idea, seoCost_() works out the range here.
  'seo-estimate': { label: 'SEO cost calculator', subject: (f) => `Your SEO cost estimate, ${f}`, calc: seoCost_, field: 'seo_summary', email: confirmSeo_ },
  // Website grader: the page posts its four scores and the ids of the fixes, grade_() rebuilds the report here.
  'website-grade': { label: 'Website grader', subject: (f) => `Your website report, ${f}`, calc: grade_, field: 'grade_summary', email: confirmGrade_ },
  // Google review link generator: the page posts only the link, reviewKit_() checks it and writes the messages here.
  'review-kit': { label: 'Google review kit', subject: (f) => `Your Google review kit, ${f}`, calc: reviewKit_, field: 'review_summary', email: confirmReviewKit_ },
  // Short "take a look for me" forms (consulting page + post, redesign page + checklist). Until this version is
  // deployed they still arrive, labelled "Start a project".
  'marketing-check': { label: 'Marketing check', subject: (f) => `We've got your marketing check request, ${f}` },
  'redesign-check': { label: 'Redesign check', subject: (f) => `We've got your redesign details, ${f}` },
  // "Build my package" (social media packages page and the marketing packages post).
  'package-request': { label: 'Package request', subject: (f) => `We've got your package, ${f}` },
};

// Field order and labels for the emails and the sheet. Anything else posted is appended after these.
const FIELDS = [
  ['name', 'Name'], ['email', 'Email'], ['phone', 'Phone'], ['company', 'Company'], ['website', 'Current website'],
  ['services', 'Help with'], ['budget', 'Budget'], ['timeline', 'Timeline'], ['message', 'About the project'],
  ['business', 'Business & ideal customer'], ['primary_action', '#1 visitor action'], ['pages', 'Pages needed'],
  ['inspiration', 'Sites they love'], ['competitors', 'Competitors'], ['assets', 'Already has'],
  ['features', 'Features needed'], ['timing_budget', 'Launch date & budget'], ['chat_history', 'Asked the chat'],
  ['roi_summary', 'ROI calculator'], ['seo_summary', 'SEO cost calculator'], ['package', 'Package'],
  ['grade_summary', 'Website grader'], ['review_summary', 'Google review link'],
];
// ROI calculator sliders: [min, max], same as src/components/calc/RoiCalc.astro.
const ROI_RANGES = { spend: [250, 50000], ticket: [25, 50000], margin: [5, 95], cpl: [5, 1000], close: [1, 80], repeat: [0, 90], times: [1, 30], refer: [0, 50] };
const SKIP = { 'form-name': 1, company_url: 1, page: 1, spark: 1, t: 1 };

function doGet() {
  return json_({ ok: true, service: 'because-marketing-forms' });
}

function doPost(e) {
  try {
    const p = (e && e.parameters) || {};
    const one = (k) => String((p[k] && p[k][0]) || '').trim();
    // AI chat assistant, see Chat.gs. Until that file is added to the live project, the chat keeps its built-in answers.
    if (one('action') === 'chat') return typeof chat_ === 'function' ? chat_(p) : json_({ ok: false, fallback: true });
    if (one('company_url')) return json_({ ok: true }); // honeypot: bots fill it, people never see it
    // Human check: the form asks visitors to finish "Your Brand On ____" (fire) and stamps how long the page was open.
    // Bots that post straight here, or fill the form in under 3 seconds, are dropped quietly.
    if (one('spark').toLowerCase() !== 'fire' || Number(one('t')) < 3000) return json_({ ok: true });

    const formName = FORMS[one('form-name')] ? one('form-name') : 'project';
    const data = {};
    Object.keys(p).forEach((k) => {
      if (SKIP[k]) return;
      const v = p[k].map((x) => String(x).trim()).filter(String);
      if (v.length) data[k] = v.join(', ').slice(0, 5000);
    });
    const email = (data.email || '').toLowerCase();
    if (!data.name || !/^[^\s@<>]+@[^\s@<>]+\.[a-z]{2,}$/i.test(email)) {
      return json_({ ok: false, error: 'Please add your name and a valid email.' });
    }
    const source = one('page') || CONFIG.SITE;
    let result = null;
    if (FORMS[formName].calc) {
      result = FORMS[formName].calc(data);
      if (!result) return json_({ ok: false, error: 'Please set the calculator above and try again.' });
      // Keep only what we worked out ourselves; nothing else typed into the request reaches an email.
      Object.keys(data).forEach((k) => { if (k !== 'name' && k !== 'email') delete data[k]; });
      data.name = data.name.slice(0, 60);
      if (result.website) data.website = result.website; // for our lead email only, never the visitor's
      data[FORMS[formName].field] = result.rows.map((r) => `${r[0]}: ${r[1]}`).join('\n');
    }

    log_(formName, data, source);
    notify_(formName, data, source);
    if (allowConfirmation_(email)) confirm_(formName, data, result);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    try { MailApp.sendEmail(CONFIG.NOTIFY_TO, 'Website form error', String(err && err.stack || err)); } catch (_) {}
    return json_({ ok: false, error: 'Server error' });
  }
}

/* ---------- emails ---------- */

function notify_(formName, data, source) {
  const form = FORMS[formName];
  const rows = orderedRows_(data);
  const html = shell_({
    preheader: `${data.name} sent the ${form.label} form`,
    kicker: `New lead · ${form.label}`,
    title: esc_(data.name) + (data.company ? `<br><span style="color:#FFAE2B">${esc_(data.company)}</span>` : ''),
    body:
      `<p style="margin:0 0 18px">Hit reply to answer ${esc_(firstName_(data.name))} directly.</p>` +
      table_(rows) +
      `<p style="margin:18px 0 0;font-size:13px;color:#8a837b">Sent from <a href="${esc_(source)}" style="color:#8a837b">${esc_(source)}</a> · ${esc_(stamp_())}</p>`,
    cta: data.phone ? { href: 'tel:' + data.phone.replace(/[^\d+]/g, ''), label: `Call ${esc_(firstName_(data.name))}` } : null,
    footer: false,
  });
  MailApp.sendEmail({
    to: CONFIG.NOTIFY_TO,
    replyTo: data.email,
    name: 'Because Marketing website',
    subject: `New lead: ${data.name}${data.company ? ' (' + data.company + ')' : ''} · ${form.label}`,
    htmlBody: html,
    body: rows.map((r) => `${r[0]}: ${r[1]}`).join('\n') + `\n\nSent from ${source}`,
  });
}

function confirm_(formName, data, result) {
  const form = FORMS[formName];
  const first = firstName_(data.name);
  if (form.guide) return confirmGuide_(form, data, first);
  if (form.calc) return form.email(form, data, first, result);
  const recap = orderedRows_(data).filter((r) => ['Package', 'Help with', 'Budget', 'Timeline', 'About the project', 'Business & ideal customer', 'Pages needed', 'Features needed', 'Launch date & budget'].indexOf(r[0]) > -1);
  const html = shell_({
    preheader: 'Thanks for reaching out. Here is what happens next.',
    kicker: 'Got it',
    title: 'You’re on<br><span style="color:#FF6A13">our radar.</span>',
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 16px">Thanks for telling us about ${data.company ? esc_(data.company) : 'your business'}. A real person (usually Brandon, our founder) will read every word and get back to you <strong style="color:#F6F2EC">within one business day</strong>.</p>` +
      `<p style="margin:0 0 8px">Want to move faster? Grab 15 minutes on the calendar and we’ll talk it through.</p>`,
    cta: { href: CONFIG.CALENDLY, label: 'Book a 15-minute call' },
    after:
      (recap.length ? `<p style="margin:28px 0 10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#8a837b;font-weight:700">What you sent us</p>` + table_(recap) : '') +
      `<p style="margin:26px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>` +
      `<p style="margin:6px 0 0;font-size:14px;color:#8a837b">Prefer the phone? Call or text <a href="${CONFIG.PHONE_HREF}" style="color:#FFAE2B;text-decoration:none">${CONFIG.PHONE}</a>.</p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body:
      `Hi ${first},\n\nThanks for reaching out to Because Marketing. We'll get back to you within one business day.\n\n` +
      `Want to move faster? Book a 15-minute call: ${CONFIG.CALENDLY}\nOr call/text ${CONFIG.PHONE}.\n\nTalk soon,\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}

function confirmGuide_(form, data, first) {
  const html = shell_({
    preheader: 'Here is your copy of the 2027 marketing strategy guide.',
    kicker: 'Your free guide',
    title: 'Your brand<br><span style="color:#FF6A13">on fire.</span>',
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 8px">Here’s your copy of the Because Marketing strategy guide: the seven-stage system we use with clients, 11 fillable worksheets and a 90-day plan.</p>`,
    cta: { href: CONFIG.GUIDE, label: 'Download the guide (PDF)' },
    after:
      `<p style="margin:26px 0 0">When you’re ready to put it to work, grab 15 minutes with us: <a href="${CONFIG.CALENDLY}" style="color:#FFAE2B">book a call</a>.</p>` +
      `<p style="margin:18px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body: `Hi ${first},\n\nHere's your copy of the Because Marketing strategy guide:\n${CONFIG.GUIDE}\n\nWhen you're ready to put it to work, book 15 minutes: ${CONFIG.CALENDLY}\n\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}

function confirmRoi_(form, data, first, roi) {
  const html = shell_({
    preheader: `You get back $${roi.per} in gross profit for every $1 spent.`,
    kicker: 'Your marketing ROI',
    title: `$${roi.per}<br><span style="color:#FF6A13">per $1 spent.</span>`,
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 18px">Here are the numbers from your ROI calculator, counting repeat sales and referrals.</p>` + table_(roi.rows),
    cta: { href: roi.link, label: 'Reopen my numbers' },
    after:
      `<p style="margin:26px 0 0">This is an estimate for planning. Want a second pair of eyes on it? <a href="${CONFIG.CALENDLY}" style="color:#FFAE2B">Book a free 15-minute call</a>.</p>` +
      `<p style="margin:18px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body: `Hi ${first},\n\nHere are your ROI calculator results:\n\n${data.roi_summary}\n\nReopen your numbers: ${roi.link}\n\nThis is an estimate for planning. Book a free 15-minute call: ${CONFIG.CALENDLY}\n\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}

function confirmSeo_(form, data, first, est) {
  const html = shell_({
    preheader: `SEO like this typically costs ${est.range} a month.`,
    kicker: 'Your SEO cost estimate',
    title: `${est.range}<br><span style="color:#FF6A13">a month.</span>`,
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 18px">Here’s what SEO typically costs for a business like the one you described.</p>` + table_(est.rows),
    cta: { href: CONFIG.CALENDLY, label: 'Get a real quote' },
    after:
      `<p style="margin:26px 0 0">This is a planning range based on average market prices, not a quote from us. Read <a href="${est.link}" style="color:#FFAE2B">how SEO is priced</a>.</p>` +
      `<p style="margin:18px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body: `Hi ${first},\n\nHere's your SEO cost estimate:\n\n${data.seo_summary}\n\nThis is a planning range based on average market prices, not a quote from us. How SEO is priced: ${est.link}\n\nWant a real quote? Book a free 15-minute call: ${CONFIG.CALENDLY}\n\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}

/** Same math as SEO_COST in src/data/calculators.ts. Each choice is [multiplier, label]; returns null for anything else. */
function seoCost_(data) {
  const M = {
    who: { freelancer: [1150, 'A freelancer'], agency: [1819, 'An agency'] },
    area: { city: [1, 'One city or town'], metro: [1.4, 'A big metro or state'], national: [2.2, 'Nationwide'] },
    comp: { low: [0.75, 'Few rivals'], mid: [1, 'Average'], high: [1.4, 'Very crowded'] },
    content: { none: [0.8, 'None'], some: [1, '1 to 3 a month'], lots: [1.35, '4 or more a month'] },
    site: { good: [1, 'Good'], work: [1.1, 'Needs work'] },
  };
  const pick = {};
  const keys = Object.keys(M);
  let mid = 1;
  for (let i = 0; i < keys.length; i++) {
    const v = String(data['seo_' + keys[i]] || '');
    if (!Object.prototype.hasOwnProperty.call(M[keys[i]], v)) return null;
    pick[keys[i]] = M[keys[i]][v][1];
    mid *= M[keys[i]][v][0];
  }
  const raw = Number(data.seo_value);
  if (!raw || !isFinite(raw)) return null;
  const value = Math.min(10000, Math.max(50, raw));
  const money = (n) => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const lo = Math.round(mid * 0.75 / 50) * 50, hi = Math.round(mid * 1.25 / 50) * 50;
  const a = Math.ceil(lo / value), b = Math.ceil(hi / value);
  const range = `${money(lo)}–${money(hi)}`;
  return {
    range,
    link: `${CONFIG.SITE}/post/how-much-does-seo-cost`,
    rows: [
      ['Typical monthly cost', range],
      ['First year', `${money(lo * 12)}–${money(hi * 12)}`],
      ['Customers a month to cover it', `${a === b ? a : `${a} to ${b}`} at ${money(value)} profit each`],
      ['Who does the work', pick.who],
      ['Customers are in', pick.area],
      ['Market', pick.comp],
      ['New pages or articles', pick.content],
      ['Website', pick.site],
    ],
  };
}

// Copy of GRADE_FIXES in src/data/grader.ts, most important first. Change both together.
const GRADE_FIXES = {
  'is-crawlable': ['Google is blocked from this page', 'A setting tells search engines to skip it. Turn that off or the page won’t show up in search.'],
  'is-on-https': ['The page isn’t fully secure', 'Browsers warn visitors when a site isn’t secure. Install an SSL certificate and load everything over https.'],
  'viewport-insight': ['The page isn’t set up for phones', 'It loads like a shrunken desktop page. Most sites need a responsive redesign to fix this properly.'],
  'largest-contentful-paint': ['Your main content is slow to appear', 'Aim for 2.5 seconds or less on a phone. Lighter pictures and fewer add-ons usually help most.'],
  'document-title': ['The page has no title', 'The title is the headline Google shows. Write one that says what you do and where.'],
  'meta-description': ['There’s no search description', 'Add one or two sentences that tell searchers why to click your page.'],
  'http-status-code': ['The page returns an error', 'Google may drop pages that answer with an error code. Have your web host or developer fix it.'],
  'total-blocking-time': ['Taps feel stuck while it loads', 'Scripts are keeping the phone busy. Remove chat boxes, trackers and plugins you don’t use.'],
  'cumulative-layout-shift': ['The page jumps around as it loads', 'Save space for pictures and banners so people don’t tap the wrong thing.'],
  'image-delivery-insight': ['Pictures are heavier than they need to be', 'Resize them to fit the page and save them as WebP or AVIF.'],
  'render-blocking-insight': ['Files are holding up the first view', 'Load styles and scripts that aren’t needed right away after the page appears.'],
  'server-response-time': ['Your web host is slow to answer', 'Turn on caching or move to a faster host.'],
  'unused-javascript': ['The page loads code it doesn’t use', 'Old plugins and themes are common causes. Remove what you don’t need.'],
  'color-contrast': ['Some text is hard to read', 'Make the text darker or the background lighter so it reads in bright sun.'],
  'target-size': ['Buttons or links are too small to tap', 'Make them bigger and leave space between them.'],
  'label': ['Form boxes are missing labels', 'Label each box so people, screen readers and autofill know what goes in it.'],
  'image-alt': ['Pictures are missing descriptions', 'Add short alt text. It helps Google Images and people who use screen readers.'],
  'link-text': ['Links say things like “click here”', 'Say where each link goes, so Google and visitors know what’s behind it.'],
  'crawlable-anchors': ['Google can’t follow some links', 'Rebuild those links as normal web links so Google can find the pages behind them.'],
  'robots-txt': ['Your robots.txt file has errors', 'This file tells search engines where they can go. Fix it so they don’t guess.'],
  'canonical': ['The page points Google to the wrong address', 'Fix the canonical tag so Google lists the page you want.'],
  'link-name': ['Some links have no name', 'Icon links need hidden text that says where they go, like “Facebook”.'],
  'button-name': ['Some buttons have no name', 'Icon buttons need hidden text that says what they do, like “Open menu”.'],
  'meta-viewport': ['Visitors can’t zoom in', 'The page blocks pinch to zoom. Allow it, so people can enlarge small text.'],
  'html-has-lang': ['The page doesn’t say what language it’s in', 'It’s a one-word fix in the page’s code that helps screen readers and translators.'],
  'heading-order': ['Headings are out of order', 'Use headings like an outline, so screen readers can follow along.'],
  'errors-in-console': ['Something on the page is failing', 'The browser logged errors. A form, map or tracker may be broken, so have a developer look.'],
  'third-party-cookies': ['Outside companies are setting cookies', 'Check which add-ons track your visitors and remove the ones you don’t need.'],
  'deprecations': ['The page uses outdated code', 'Browsers will stop supporting it. Update your theme and plugins.'],
  'image-aspect-ratio': ['Some pictures look stretched', 'Upload them in the shape they’re shown in.'],
  'image-size-responsive': ['Some pictures look blurry', 'Upload sharper versions for today’s phone screens.'],
};

/** Same math as grade() in src/data/grader.ts. Returns null unless all four scores are 0 to 100. */
function grade_(data) {
  const areas = [['speed', 'Speed on phones', 35], ['search', 'Search basics', 30], ['ease', 'Ease of use', 20], ['trust', 'Trust & security', 15]];
  let sum = 0;
  const rows = [];
  for (let i = 0; i < areas.length; i++) {
    const raw = String(data['grade_' + areas[i][0]] || '');
    if (!/^\d{1,3}$/.test(raw) || Number(raw) > 100) return null;
    sum += Number(raw) * areas[i][2];
    rows.push([areas[i][1], `${Number(raw)} out of 100`]);
  }
  const score = Math.round(sum / 100);
  const letter = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 70 ? 'C' : score >= 60 ? 'D' : 'F';
  const sent = String(data.grade_fixes || '').split(/,\s*/);
  const fixes = Object.keys(GRADE_FIXES).filter((k) => sent.indexOf(k) > -1).map((k) => GRADE_FIXES[k]);
  const site = String(data.grade_site || '');
  return {
    score, letter, fixes,
    website: /^https?:\/\/([a-z0-9-]+\.)+[a-z][a-z0-9-]+(\/[^\s<>"']*)?$/i.test(site) ? site.slice(0, 300) : '',
    link: `${CONFIG.SITE}/website-grader`,
    scores: rows,
    rows: [['Grade', `${letter} (${score} out of 100)`]].concat(rows, fixes.length ? [['To fix', fixes.map((f) => f[0]).join('; ')]] : []),
  };
}

function confirmGrade_(form, data, first, r) {
  const list = r.fixes.map((f) => [f[0], f[1]]);
  const small = 'margin:28px 0 10px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:#8a837b;font-weight:700';
  const html = shell_({
    preheader: `Your website scored ${r.score} out of 100.`,
    kicker: 'Your website report',
    title: `Grade: ${r.letter}<br><span style="color:#FF6A13">${r.score} out of 100.</span>`,
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 18px">Here’s the full report for the page you checked. Google PageSpeed Insights ran the test.</p>` + table_(r.scores) +
      (list.length
        ? `<p style="${small}">What to fix, most important first</p>` + table_(list)
        : `<p style="margin:18px 0 0">We didn’t find anything major to fix. Nice work.</p>`),
    cta: { href: CONFIG.CALENDLY, label: 'Help me fix it' },
    after:
      `<p style="margin:26px 0 0">Forward this to whoever looks after your website, then <a href="${r.link}" style="color:#FFAE2B">check it again</a> once they’re done. Scores can move a few points between checks.</p>` +
      `<p style="margin:18px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body: `Hi ${first},\n\nYour website grade: ${r.letter} (${r.score} out of 100)\n\n${r.scores.map((x) => `${x[0]}: ${x[1]}`).join('\n')}\n\n` +
      (list.length ? `What to fix, most important first:\n\n${list.map((x, i) => `${i + 1}. ${x[0]}. ${x[1]}`).join('\n')}\n\n` : '') +
      `Want help? Book a free 15-minute call: ${CONFIG.CALENDLY}\nCheck again: ${r.link}\n\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}

/** Accepts only the two link shapes src/data/review-link.ts makes. Returns null for anything else. */
function reviewKit_(data) {
  const link = String(data.review_link || '');
  const m = link.match(/^https:\/\/search\.google\.com\/local\/writereview\?placeid=(ChIJ[\w-]{23})$/) || link.match(/^https:\/\/g\.page\/r\/([\w-]{10,40})\/review$/);
  if (!m) return null;
  return { link, tool: `${CONFIG.SITE}/google-review-link-generator?place=${m[1]}`, rows: [['Review link', link]] };
}

function confirmReviewKit_(form, data, first, kit) {
  // Same wording as MESSAGES in src/data/review-link.ts.
  const text = `Hi, thanks for choosing us. Would you share how it went in a quick Google review? It takes about a minute: ${kit.link}`;
  const mail = `Hi,\n\nThank you for choosing us. We’d like to hear how it went, good or bad. Would you leave us a short Google review?\n\n${kit.link}\n\nIf anything wasn’t right, reply to this email and we’ll look into it.\n\nThank you`;
  const html = shell_({
    preheader: 'Your review link, plus a text and an email to send.',
    kicker: 'Your Google review kit',
    title: 'Ask every<br><span style="color:#FF6A13">customer.</span>',
    body:
      `<p style="margin:0 0 16px">Hi ${esc_(first)},</p>` +
      `<p style="margin:0 0 18px">Here’s your Google review link and two messages you can copy. Open the link once to check that it shows your business.</p>` +
      table_([['Review link', kit.link], ['Text message', text], ['Email', mail]]),
    cta: { href: kit.tool, label: 'Get my QR code and card' },
    after:
      `<p style="margin:26px 0 0">Send it to everyone, not only the customers you expect to be happy, and never offer anything in return. Google doesn’t allow either.</p>` +
      `<p style="margin:18px 0 0">Want this sent for you after every job? <a href="${CONFIG.CALENDLY}" style="color:#FFAE2B">Book a free 15-minute call</a>.</p>` +
      `<p style="margin:18px 0 0">Talk soon,<br><strong style="color:#F6F2EC">The Because Marketing team</strong></p>`,
    footer: true,
  });
  MailApp.sendEmail({
    to: data.email,
    replyTo: CONFIG.NOTIFY_TO,
    name: CONFIG.FROM_NAME,
    subject: form.subject(first),
    htmlBody: html,
    body: `Hi ${first},\n\nYour Google review link: ${kit.link}\n\nText message:\n${text}\n\nEmail:\n${mail}\n\nQR code and counter card: ${kit.tool}\n\nThe Because Marketing team\n${CONFIG.SITE}`,
  });
}

/** Same math as src/components/calc/RoiCalc.astro. Returns null unless every slider value is a number. */
function roi_(data) {
  const v = {};
  const keys = Object.keys(ROI_RANGES);
  for (let i = 0; i < keys.length; i++) {
    const raw = data['roi_' + keys[i]];
    const n = Number(raw);
    if (raw === undefined || raw === '' || !isFinite(n)) return null;
    v[keys[i]] = Math.min(ROI_RANGES[keys[i]][1], Math.max(ROI_RANGES[keys[i]][0], n));
  }
  const margin = v.margin / 100, repeat = v.repeat / 100;
  const direct = (v.spend / v.cpl) * (v.close / 100);
  const total = direct / (1 - v.refer / 100);
  const perCustRev = v.ticket * (1 + repeat * v.times);
  const rev = total * perCustRev, profit = rev * margin;
  const roi = (profit - v.spend) / v.spend, ltv = perCustRev * margin, cac = v.spend / total;
  const money = (n) => '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const n1 = (n) => (n < 10 ? n.toFixed(1).replace(/\.0$/, '') : String(Math.round(n)));
  return {
    per: (profit / v.spend).toFixed(2),
    link: `${CONFIG.SITE}/marketing-roi-calculator?` + keys.map((k) => `${k}=${v[k]}`).join('&'),
    rows: [
      ['Marketing ROI', `${roi >= 0 ? '+' : ''}${Math.round(roi * 100)}%`],
      ['Monthly spend', money(v.spend)],
      ['Average sale', `${money(v.ticket)} at a ${v.margin}% margin`],
      ['Leads', `${money(v.cpl)} each, ${v.close}% become customers`],
      ['Repeat & referrals', `${v.repeat}% buy again (${v.times} more times), ${v.refer}% refer`],
      ['New customers a month', `${n1(direct)}, plus ${n1(total - direct)} referred`],
      ['Lifetime revenue', money(rev)],
      ['ROAS', `${(rev / v.spend).toFixed(1)}x`],
      ['Customer lifetime value', `${money(ltv)} profit`],
      ['Cost per customer', money(cac)],
      ['Break-even', `${n1(v.spend / ltv)} customers a month`],
    ],
  };
}

/** Shared dark, fire-accented layout. Table-based with inline styles so Gmail, Outlook and Apple Mail agree. */
function shell_(o) {
  const font = "font-family:Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
  const display = "font-family:Archivo,'Arial Black','Helvetica Neue',Helvetica,Arial,sans-serif";
  const btn = o.cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:22px 0 4px"><tr><td bgcolor="#FF6A13" style="border-radius:999px;background:#FF6A13;background-image:linear-gradient(100deg,#FF3B1F 0%,#FF6A13 40%,#FFAE2B 80%,#FFE08A 100%)">` +
      `<a href="${o.cta.href}" style="display:inline-block;padding:15px 28px;${font};font-size:16px;font-weight:700;color:#140a05;text-decoration:none;border-radius:999px">${o.cta.label} &rarr;</a></td></tr></table>`
    : '';
  const foot = o.footer
    ? `<tr><td style="padding:26px 36px 34px;border-top:1px solid #2a2529;${font};font-size:13px;line-height:1.6;color:#8a837b">` +
      `<strong style="color:#c9c2b9">Because Marketing</strong> · Your Brand On Fire<br>Houston, TX · <a href="${CONFIG.PHONE_HREF}" style="color:#8a837b">${CONFIG.PHONE}</a> · <a href="${CONFIG.SITE}" style="color:#8a837b">becausemarketing.net</a><br>` +
      `You’re getting this because you filled out a form on our website. We’ll only use your details to reply.</td></tr>`
    : '';
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="dark light"><meta name="supported-color-schemes" content="dark light"><title>Because Marketing</title></head>` +
    `<body style="margin:0;padding:0;background:#0b0a0c" bgcolor="#0b0a0c">` +
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc_(o.preheader)}</div>` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#0b0a0c" style="background:#0b0a0c"><tr><td align="center" style="padding:28px 12px">` +
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#121014;border:1px solid #2a2529;border-radius:20px;overflow:hidden" bgcolor="#121014">` +
    `<tr><td height="6" style="height:6px;line-height:6px;font-size:0;background:#FF6A13;background-image:linear-gradient(100deg,#FF3B1F 0%,#FF6A13 40%,#FFAE2B 80%,#FFE08A 100%)" bgcolor="#FF6A13">&nbsp;</td></tr>` +
    `<tr><td style="padding:30px 36px 6px"><a href="${CONFIG.SITE}"><img src="${CONFIG.LOGO}" width="84" height="134" alt="Because Marketing" style="display:block;border:0;width:84px;height:134px"></a></td></tr>` +
    `<tr><td style="padding:22px 36px 0;${font}">` +
    `<p style="margin:0 0 10px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:700;color:#FFAE2B">${o.kicker}</p>` +
    `<h1 style="margin:0 0 22px;${display};font-size:40px;line-height:1.02;font-weight:900;letter-spacing:-.01em;color:#F6F2EC">${o.title}</h1>` +
    `<div style="font-size:16px;line-height:1.6;color:#c9c2b9">${o.body}${btn}${o.after || ''}</div></td></tr>` +
    `<tr><td style="height:30px;line-height:30px;font-size:0">&nbsp;</td></tr>${foot}</table>` +
    `</td></tr></table></body></html>`;
}

function table_(rows) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border:1px solid #2a2529;border-radius:14px;border-collapse:separate;background:#0f0d10" bgcolor="#0f0d10">` +
    rows.map((r, i) =>
      `<tr><td valign="top" style="padding:12px 16px;${i ? 'border-top:1px solid #2a2529;' : ''}width:34%;font-size:13px;color:#8a837b;font-family:Inter,Helvetica,Arial,sans-serif">${esc_(r[0])}</td>` +
      `<td valign="top" style="padding:12px 16px;${i ? 'border-top:1px solid #2a2529;' : ''}font-size:15px;line-height:1.5;color:#F6F2EC;font-family:Inter,Helvetica,Arial,sans-serif">${linkify_(r[0], r[1])}</td></tr>`
    ).join('') + `</table>`;
}

/* ---------- helpers ---------- */

function orderedRows_(data) {
  const known = {};
  const rows = [];
  FIELDS.forEach(([k, label]) => { known[k] = 1; if (data[k]) rows.push([label, data[k]]); });
  Object.keys(data).forEach((k) => { if (!known[k]) rows.push([k.replace(/_/g, ' '), data[k]]); });
  return rows;
}

function linkify_(label, v) {
  const s = esc_(v).replace(/\n/g, '<br>');
  if (label === 'Email') return `<a href="mailto:${esc_(v)}" style="color:#FFAE2B">${s}</a>`;
  if (label === 'Phone') return `<a href="tel:${esc_(v.replace(/[^\d+]/g, ''))}" style="color:#FFAE2B">${s}</a>`;
  if (/^https?:\/\/\S+$/i.test(v)) return `<a href="${esc_(v)}" style="color:#FFAE2B">${s}</a>`;
  return s;
}

function allowConfirmation_(email) {
  const cache = CacheService.getScriptCache();
  const k1 = 'a:' + Utilities.base64EncodeWebSafe(email).slice(0, 200);
  const k2 = 'h:' + Utilities.formatDate(new Date(), 'UTC', 'yyyyMMddHH');
  const n1 = Number(cache.get(k1) || 0), n2 = Number(cache.get(k2) || 0);
  if (n1 >= CONFIG.MAX_PER_ADDRESS || n2 >= CONFIG.MAX_PER_HOUR) return false;
  cache.put(k1, String(n1 + 1), 3600);
  cache.put(k2, String(n2 + 1), 3600);
  return true;
}

function log_(formName, data, source) {
  try {
    const props = PropertiesService.getScriptProperties();
    let ss;
    const id = props.getProperty('SHEET_ID');
    if (id) ss = SpreadsheetApp.openById(id);
    else { ss = SpreadsheetApp.create(CONFIG.SHEET_NAME); props.setProperty('SHEET_ID', ss.getId()); }
    const sh = ss.getSheets()[0];
    const header = ['Received', 'Form', 'Page'].concat(FIELDS.map((f) => f[1]));
    if (sh.getLastRow() === 0) { sh.appendRow(header); sh.setFrozenRows(1); }
    else if (sh.getLastColumn() < header.length) sh.getRange(1, 1, 1, header.length).setValues([header]); // new fields go on the end
    sh.appendRow([new Date(), FORMS[formName].label, source].concat(FIELDS.map((f) => data[f[0]] || '')));
  } catch (err) {
    console.error('Sheet log failed', err); // never block the emails on the backup log
  }
}

function firstName_(n) { return String(n || '').trim().split(/\s+/)[0] || 'there'; }
function stamp_() { return Utilities.formatDate(new Date(), 'America/Chicago', "EEE, MMM d 'at' h:mm a z"); }
function esc_(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Run once from the editor: authorizes the script and sends you both emails as a preview. */
function sendTestEmails() {
  const res = doPost({ parameters: {
    'form-name': ['project'], spark: ['fire'], t: ['9000'], name: ['Test Lead'], email: [CONFIG.NOTIFY_TO], phone: ['713-555-0100'], company: ['Test Co'],
    services: ['Website', 'Lead generation & SEO'], budget: ['$5,000–$10,000'], timeline: ['Within a month'],
    website: ['https://example.com'], message: ['This is a test submission from sendTestEmails().'], page: [CONFIG.SITE + '/project-submit-form'],
  } });
  console.log(res.getContent());
}
