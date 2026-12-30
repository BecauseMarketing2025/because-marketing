/**
 * Online quotes (becausemarketing.net/quote). Same Apps Script project as Code.gs, which routes here.
 *
 * Brandon writes a quote in his private command center. It arrives as a signed envelope, either from
 * /quote-desk in his browser or from command-center/quotes/quotes.py. Quotes live in the "Quotes" tab of the
 * leads sheet; the "quote" and "state" columns are JSON and the ones before them are only for reading.
 *
 * Public:  GET action=quote&id=..            the quote, for its web page
 *          POST action=quote-view id         the client looked at it
 *          POST action=quote-accept id rev name title email agree
 *          GET action=quote-tick             sends reminders that are due (safe to call any time)
 * Private: POST action=quote-do json sig     put online, email, mark accepted, undo that, withdraw, delete, list
 *          (with pics = {fingerprint: picture} for pictures he uploaded, kept in the "Quote pictures" tab)
 *          GET action=quote-admin&key=..     list, with the same key as the directory approval page
 */
const QUOTE_COLS = ['id', 'updated', 'number', 'client', 'status', 'total', 'quote', 'logo', 'state'];
const QUOTE_ID = /^[\w-]{22}$/;
const QUOTE_MAX_EMAILS = 40; // quotes and reminders emailed a day, in case the signing key ever leaks

function quoteGet_(q) {
  if (q.action === 'quote-tick') return json_(quoteTick_());
  if (q.action === 'quote-admin') return q.key === dirKey_() ? json_({ ok: true, quotes: quoteList_() }) : json_({ ok: false });
  const r = QUOTE_ID.test(q.id || '') ? quoteFind_(q.id) : null;
  if (!r || r.state.withdrawn) return json_({ ok: false, gone: !!r });
  const a = r.state.accepted;
  return json_({ ok: true, quote: Object.assign({}, r.quote, { logo: r.logo }), pics: quotePics_(quotePicIds_(r.quote)), rev: r.state.rev, expired: quoteExpired_(r), accepted: a ? { name: a.name, title: a.title, at: a.at, manual: !!a.manual } : null });
}

function quotePost_(one) {
  const act = one('action');
  if (act === 'quote-do') return json_(quoteDo_(one('json'), one('sig'), one('pics')));
  const id = one('id');
  if (!QUOTE_ID.test(id)) return json_({ ok: false, error: 'This quote link isn’t right.' });
  if (act === 'quote-view') return json_(quoteView_(id));
  if (act === 'quote-accept') return json_(quoteAccept_(id, one));
  return json_({ ok: false });
}

/* ---------- storage ---------- */

function quoteSheet_() {
  const ss = book_();
  let sh = ss.getSheetByName('Quotes');
  if (!sh) {
    sh = ss.insertSheet('Quotes', ss.getSheets().length); // last, because log_ writes to the first tab
    sh.appendRow(QUOTE_COLS);
    sh.setFrozenRows(1);
  }
  return sh;
}

function quoteRows_() {
  return quoteSheet_().getDataRange().getValues().slice(1).map((v, i) => {
    try { return { row: i + 2, id: String(v[0]), quote: JSON.parse(v[6]), logo: String(v[7] || ''), state: JSON.parse(v[8]) }; } catch (_) { return null; }
  }).filter(Boolean);
}

function quoteFind_(id) { return quoteRows_().filter((r) => r.id === id)[0] || null; }

function quoteSave_(r) {
  const text = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v); // keeps Sheets from running typed text as a formula
  const c = r.quote.client || {}, sh = quoteSheet_();
  const row = [r.id, new Date(), text(String(r.quote.number || '')), text([c.name, c.company].filter(String).join(', ')), quoteStatus_(r), text(String((r.state.sum || {}).total || '')),
    JSON.stringify(r.quote), r.logo, JSON.stringify(r.state)];
  if (r.row) sh.getRange(r.row, 1, 1, row.length).setValues([row]); else { sh.appendRow(row); r.row = sh.getLastRow(); }
  SpreadsheetApp.flush();
}

function quoteLocked_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function quoteToday_() { return Utilities.formatDate(new Date(), 'America/Chicago', 'yyyy-MM-dd'); }
function quoteDay_(s, n) { const p = s.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2] + (n || 0))).toISOString().slice(0, 10); }
function quoteLong_(s) { const p = s.split('-').map(Number); return Utilities.formatDate(new Date(Date.UTC(p[0], p[1] - 1, p[2], 12)), 'UTC', 'MMMM d, yyyy'); }
function quoteExpired_(r) { return !r.state.accepted && !!r.quote.expires && r.quote.expires < quoteToday_(); }
function quoteStatus_(r) {
  const s = r.state;
  return s.removed ? 'deleted' : s.accepted ? 'accepted' : s.withdrawn ? 'withdrawn' : quoteExpired_(r) ? 'expired' : s.views ? 'viewed' : 'sent';
}

/** What the command center shows. No quote contents. */
function quoteList_() {
  return quoteRows_().filter((r) => !r.state.removed).map((r) => {
    const s = r.state;
    return { id: r.id, number: r.quote.number, client: (r.quote.client || {}).company || (r.quote.client || {}).name || '', total: (s.sum || {}).total || '', status: quoteStatus_(r), rev: s.rev, views: s.views || 0, firstView: s.firstView || '',
      lastView: s.lastView || '', sentAt: s.sentAt || '', emailedTo: s.emailedTo || '', reminders: s.reminders || [], accepted: s.accepted || null, off: !!s.withdrawn };
  });
}

/* ---------- from Brandon ---------- */

function quoteSignKey_() { return quoteHex_(Utilities.computeHmacSha256Signature('quotes', dirKey_(), Utilities.Charset.UTF_8)); }
function quoteHex_(b) { return b.map((x) => ('0' + (x & 255).toString(16)).slice(-2)).join(''); }

function quoteDo_(json, sig, pics) {
  if (!json || json.length > 95000 || quoteHex_(Utilities.computeHmacSha256Signature(json, quoteSignKey_(), Utilities.Charset.UTF_8)) !== sig) return { ok: false, error: 'This link wasn’t made by the command center.' };
  const m = JSON.parse(json);
  if (m.op === 'list') return Date.now() - m.at < 12 * 3600000 ? { ok: true, quotes: quoteList_() } : { ok: false, error: 'This status link is old. Open a new one from the Quotes tab.' };
  if (!QUOTE_ID.test(m.id || '')) return { ok: false, error: 'This quote has no id.' };
  return quoteLocked_(() => {
    let r = quoteFind_(m.id);
    // The same envelope can arrive twice (browser and backup). The second one changes nothing.
    if (r && m.at <= r.state.at) { quoteKeepPics_(r.quote, pics); return { ok: true, already: true, number: r.quote.number, emailedTo: r.state.emailedTo || '', status: quoteStatus_(r), missing: quoteLost_(r.quote) }; }
    // Deleting takes the link down for good. The sheet keeps the row, so nothing a client signed is lost.
    if (m.op === 'remove') {
      if (!r) return { ok: true };
      Object.assign(r.state, { withdrawn: true, removed: true, at: m.at });
      quoteSave_(r);
      return { ok: true, number: r.quote.number, status: 'deleted' };
    }
    // Only an acceptance Brandon entered himself can be undone, never one a client signed.
    if (m.op === 'unmark') {
      if (!r || !r.state.accepted) return { ok: true, number: r ? r.quote.number : '' };
      if (!r.state.accepted.manual) return { ok: false, error: `Your client accepted ${r.quote.number} online, so that can’t be undone.` };
      delete r.state.accepted; r.state.at = m.at;
      quoteSave_(r);
      return { ok: true, number: r.quote.number, status: quoteStatus_(r) };
    }
    if (r && r.state.accepted) return { ok: false, error: `${r.quote.number} was already accepted, so it can’t be changed. Make a copy instead.` };
    if (m.op === 'withdraw') {
      if (!r) return { ok: true };
      r.state.withdrawn = true; r.state.at = m.at;
      quoteSave_(r);
      return { ok: true, number: r.quote.number, status: 'withdrawn' };
    }
    const mark = m.op === 'mark' ? quoteMark_(m.accepted) : null;
    if (m.op === 'mark' && !mark) return { ok: false, error: 'Say who accepted it and when.' };
    if ((m.op !== 'put' && !mark) || !m.quote || !m.quote.number) return { ok: false, error: 'Nothing to do.' };
    const quote = Object.assign({}, m.quote), logo = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(quote.logo || '') ? quote.logo : '';
    delete quote.logo;
    if (JSON.stringify(quote).length > 49000 || logo.length > 49000) return { ok: false, error: 'This quote is too long to put online. Shorten the descriptions or use a smaller logo.' };
    const old = r ? r.state : {};
    r = { row: r && r.row, id: m.id, quote, logo, state: Object.assign({}, old, { at: m.at, rev: (old.rev || 0) + 1, sum: m.sum || {}, withdrawn: !!mark && !!old.withdrawn, removed: false }) };
    if (mark) { m.email = null; r.state.accepted = Object.assign(mark, { rev: r.state.rev, total: (m.sum || {}).total || '' }); }
    if (!old.sentAt || m.email) { r.state.sentAt = new Date().toISOString(); r.state.reminders = []; }
    const to = m.email ? String(m.email.to || '').trim() : '';
    if (to && !/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i.test(to)) return { ok: false, error: 'The client’s email address isn’t right.' };
    if (to && !quoteMailOk_()) return { ok: false, error: 'Too many quote emails today. Try again tomorrow.' };
    quoteKeepPics_(quote, pics);
    // Saved first, so a client never gets a link to a quote that isn't there.
    quoteSave_(r);
    if (to) { quoteEmail_(r, to, m.email); r.state.emailedTo = to; quoteSave_(r); }
    return { ok: true, number: quote.number, emailedTo: to, status: quoteStatus_(r), missing: quoteLost_(quote) };
  });
}

/** An acceptance Brandon entered himself (phone, paper, email). Always marked as his, so it never passes for a client's signature. */
function quoteMark_(a) {
  const name = String((a && a.name) || '').replace(/\s+/g, ' ').trim().slice(0, 100), at = new Date((a && a.at) || '');
  if (name.length < 2 || isNaN(at) || at - new Date() > 86400000) return null;
  return { name, title: '', email: '', at: at.toISOString(), how: String(a.how || '').slice(0, 40), manual: true };
}

/* Pictures Brandon uploaded. A quote names each by its fingerprint ("u:" + the first 32 characters of its SHA-256), and
   the quote is signed, so only a picture he picked can be stored. A cell holds 50,000 characters, so big ones take two rows. */
function quotePicIds_(q) {
  const out = [];
  (q.items || []).forEach((i) => { const m = /^u:([0-9a-f]{32})$/.exec((i && i.img) || ''); if (m && out.indexOf(m[1]) < 0) out.push(m[1]); });
  return out.slice(0, 8);
}
function quotePicSheet_() { return book_().getSheetByName('Quote pictures'); }
function quotePics_(ids) {
  const sh = ids.length ? quotePicSheet_() : null, out = {};
  if (!sh || sh.getLastRow() < 1) return out;
  sh.getRange(1, 1, sh.getLastRow(), 1).getValues().forEach((v, i) => { if (ids.indexOf(v[0]) >= 0) out[v[0]] = (out[v[0]] || '') + sh.getRange(i + 1, 2, 1, 1).getValues()[0][0]; });
  return out;
}
function quoteLost_(q) { const ids = quotePicIds_(q), have = quotePics_(ids); return ids.filter((k) => !have[k]).length; }
function quoteKeepPics_(q, text) {
  const ids = quotePicIds_(q);
  if (!ids.length || !text || text.length > 800000) return;
  let pics; try { pics = JSON.parse(text); } catch (_) { return; }
  const have = quotePics_(ids), ss = book_();
  ids.forEach((k) => {
    const d = pics[k];
    if (have[k] || typeof d !== 'string' || d.length > 90000 || !/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(d)) return;
    if (quoteHex_(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, d, Utilities.Charset.UTF_8)).slice(0, 32) !== k) return;
    const sh = quotePicSheet_() || ss.insertSheet('Quote pictures', ss.getSheets().length);
    for (let i = 0; i < d.length; i += 45000) sh.appendRow([k, d.slice(i, i + 45000)]);
  });
  SpreadsheetApp.flush();
}

function quoteMailOk_() {
  const cache = CacheService.getScriptCache(), k = 'quote-mail:' + quoteToday_(), n = Number(cache.get(k) || 0);
  if (n >= QUOTE_MAX_EMAILS) return false;
  cache.put(k, String(n + 1), 21600);
  return true;
}

function quoteLink_(r) { return `${CONFIG.SITE}/quote?q=${r.id}`; }
function quoteFacts_(r) {
  const rows = [['Quote', `${r.quote.number}${r.quote.title ? ': ' + r.quote.title : ''}`]].concat(((r.state.sum || {}).rows || []).slice(0, 8).map((x) => [String(x[0]), String(x[1])]));
  if (r.quote.expires) rows.push(['Good until', quoteLong_(r.quote.expires)]);
  return rows;
}

function quoteEmail_(r, to, mail) {
  const first = firstName_((r.quote.client || {}).name), link = quoteLink_(r), rows = quoteFacts_(r);
  const msg = String(mail.message || '').slice(0, 3000), hi = `Hi ${first},`;
  MailApp.sendEmail({
    to, replyTo: CONFIG.NOTIFY_TO, name: CONFIG.FROM_NAME,
    subject: String(mail.subject || `Your quote from Because Marketing`).replace(/[\r\n]+/g, ' ').slice(0, 150),
    htmlBody: shell_({
      preheader: 'View it online and accept it when you’re ready.', kicker: `Quote ${esc_(r.quote.number)}`,
      title: 'Your quote<br><span style="color:#FF6A13">is ready.</span>',
      body: `<p style="margin:0 0 16px">${esc_(hi)}</p><p style="margin:0 0 18px">${esc_(msg).replace(/\n/g, '<br>')}</p>` + table_(rows),
      cta: { href: link, label: 'View and accept' },
      after: `<p style="margin:26px 0 0">Questions? Reply to this email or call <a href="${CONFIG.PHONE_HREF}" style="color:#FFAE2B;text-decoration:none">${CONFIG.PHONE}</a>.</p>`,
      footer: true, why: 'You’re getting this because Because Marketing prepared a quote for you.',
    }),
    body: `${hi}\n\n${msg}\n\n${rows.map((x) => `${x[0]}: ${x[1]}`).join('\n')}\n\nView and accept: ${link}\n\nQuestions? Reply to this email or call ${CONFIG.PHONE}.\n\nBecause Marketing\n${CONFIG.SITE}`,
  });
}

/* ---------- from the client ---------- */

function quoteView_(id) {
  let first = null;
  const out = quoteLocked_(() => {
    const r = quoteFind_(id);
    if (!r || r.state.withdrawn) return { ok: false };
    const s = r.state, now = new Date();
    // Reloads within half an hour are the same visit.
    if (s.lastView && now - new Date(s.lastView) < 1800000) return { ok: true };
    s.views = (s.views || 0) + 1; s.lastView = now.toISOString();
    if (!s.firstView) { s.firstView = s.lastView; first = r; }
    quoteSave_(r);
    return { ok: true };
  });
  if (first) quoteTell_(first, 'opened', 'Quote opened', 'just opened your quote.', []);
  return out;
}

function quoteAccept_(id, one) {
  const name = one('name').replace(/\s+/g, ' ').slice(0, 100), title = one('title').replace(/\s+/g, ' ').slice(0, 100), email = one('email').slice(0, 200);
  const no = (error, reload) => ({ ok: false, error, reload: !!reload });
  if (name.length < 2) return no('Please type your full name.');
  if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i.test(email)) return no('Please add a valid email.');
  if (one('agree') !== 'yes') return no('Please tick the box to agree to the quote.');
  let done = null;
  const out = quoteLocked_(() => {
    const r = quoteFind_(id);
    if (!r || r.state.withdrawn) return no('This quote is no longer available. Please call us.');
    if (r.state.accepted) return no('This quote was already accepted.', true);
    if (Number(one('rev')) !== r.state.rev) return no('This quote was just updated. Please look it over again.', true);
    if (quoteExpired_(r)) return no('This quote has expired. Please ask us for a fresh one.', true);
    r.state.accepted = { name, title, email, at: new Date().toISOString(), rev: r.state.rev, total: (r.state.sum || {}).total || '' };
    if (!r.state.firstView) { r.state.firstView = r.state.lastView = r.state.accepted.at; r.state.views = 1; }
    quoteSave_(r);
    done = r;
    return { ok: true, accepted: { name, title, at: r.state.accepted.at } };
  });
  if (done) quoteTell_(done, 'accepted', 'Quote accepted', 'accepted your quote.', [['Accepted by', name + (title ? ', ' + title : '')], ['Email', email], ['When', stamp_()]]);
  return out;
}

/** Tells Brandon. Never the client: he doesn't want automatic thank-you emails (Dec 25 2026). */
function quoteTell_(r, verb, kicker, line, extra) {
  const c = r.quote.client || {}, who = c.company || c.name || 'Your client', rows = extra.concat(quoteFacts_(r));
  try {
    MailApp.sendEmail({
      to: CONFIG.NOTIFY_TO, name: 'Because Marketing website', subject: `${who} ${verb} quote ${r.quote.number}`,
      htmlBody: shell_({ preheader: `${esc_(who)} ${line}`, kicker, title: `${esc_(who)}<br><span style="color:#FFAE2B">${verb} it.</span>`, body: table_(rows), cta: { href: quoteLink_(r) + '&preview=1', label: 'See the quote' }, footer: false }),
      body: `${who} ${line}\n\n${rows.map((x) => `${x[0]}: ${x[1]}`).join('\n')}\n\n${quoteLink_(r)}&preview=1`,
    });
  } catch (err) { console.error('Quote notice failed', err); } // the client's view or acceptance is already saved
}

/* ---------- reminders ---------- */

/** Reminders for one quote that are due and not sent: "a3" is 3 days after sending, "b2" is 2 days before it expires. */
function quoteDue_(r, today) {
  const s = r.state, m = r.quote.remind || {};
  if (!m.on || !s.sentAt || s.accepted || s.withdrawn || quoteExpired_(r) || !(s.emailedTo || (r.quote.client || {}).email)) return [];
  const sent = Utilities.formatDate(new Date(s.sentAt), 'America/Chicago', 'yyyy-MM-dd'), done = (s.reminders || []).map((x) => x.key), out = [];
  (m.after || []).forEach((n) => { if (n > 0 && quoteDay_(sent, n) <= today) out.push('a' + n); });
  (m.before || []).forEach((n) => { if (r.quote.expires && quoteDay_(r.quote.expires, -n) <= today && quoteDay_(r.quote.expires, -n) > sent) out.push('b' + n); });
  return out.filter((k) => done.indexOf(k) < 0);
}

/** Runs daily from .github/workflows/quote-reminders.yml and with each command center sync. Business hours only. */
function quoteTick_() {
  const hour = Number(Utilities.formatDate(new Date(), 'America/Chicago', 'H'));
  if (hour < 8 || hour >= 18) return { ok: true, sent: 0 };
  return quoteLocked_(() => {
    const today = quoteToday_();
    let sent = 0;
    quoteRows_().forEach((r) => {
      const due = quoteDue_(r, today);
      if (!due.length) return;
      // Several can come due at once (a missed day). The client still gets one email.
      const last = r.state.reminders && r.state.reminders.length ? r.state.reminders[r.state.reminders.length - 1].at : '';
      if (last && Date.now() - new Date(last) < 20 * 3600000) return;
      if (!quoteMailOk_()) return;
      const at = new Date().toISOString();
      r.state.reminders = (r.state.reminders || []).concat(due.map((key) => ({ key, at })));
      quoteSave_(r); // before sending, so a crash can't send the same one twice
      quoteRemind_(r, today);
      sent++;
    });
    return { ok: true, sent };
  });
}

function quoteRemind_(r, today) {
  const first = firstName_((r.quote.client || {}).name), link = quoteLink_(r), rows = quoteFacts_(r), exp = r.quote.expires;
  const left = exp ? Math.round((new Date(exp) - new Date(today)) / 86400000) : 99;
  const soon = left <= 5, when = left <= 0 ? 'today' : left === 1 ? 'tomorrow' : `on ${exp ? quoteLong_(exp) : ''}`;
  const line = soon ? `Your quote from Because Marketing expires ${when}. If you’d like to go ahead, you can accept it online.` : `Checking in on the quote we sent you. You can look it over and accept it online whenever you’re ready.`;
  MailApp.sendEmail({
    to: r.state.emailedTo || r.quote.client.email, replyTo: CONFIG.NOTIFY_TO, name: CONFIG.FROM_NAME,
    subject: soon ? `Your quote expires ${when}` : `Your quote from Because Marketing`,
    htmlBody: shell_({
      preheader: line, kicker: `Quote ${esc_(r.quote.number)}`,
      title: soon ? 'Your quote<br><span style="color:#FF6A13">expires soon.</span>' : 'Your quote<br><span style="color:#FF6A13">is waiting.</span>',
      body: `<p style="margin:0 0 16px">Hi ${esc_(first)},</p><p style="margin:0 0 18px">${line}</p>` + table_(rows),
      cta: { href: link, label: 'View and accept' },
      after: `<p style="margin:26px 0 0">Questions, or want something changed? Reply to this email or call <a href="${CONFIG.PHONE_HREF}" style="color:#FFAE2B;text-decoration:none">${CONFIG.PHONE}</a>. If the timing isn’t right, reply and we’ll stop the reminders.</p>`,
      footer: true, why: 'You’re getting this because Because Marketing prepared a quote for you.',
    }),
    body: `Hi ${first},\n\n${line}\n\n${rows.map((x) => `${x[0]}: ${x[1]}`).join('\n')}\n\nView and accept: ${link}\n\nQuestions? Reply to this email or call ${CONFIG.PHONE}. If the timing isn't right, reply and we'll stop the reminders.\n\nBecause Marketing\n${CONFIG.SITE}`,
  });
}
