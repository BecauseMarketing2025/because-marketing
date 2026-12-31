// Builds the quote as a real, selectable-text PDF (US Letter). Needs core.js, fonts.js and jspdf.js loaded.
window.quotePDF = async (q, o = {}) => {
  const K = window.QK, F = window.QUOTE_FONTS, d = new window.jspdf.jsPDF({ unit: 'pt', format: 'letter', compress: true });
  for (const n in F) { d.addFileToVFS(n + '.ttf', F[n]); d.addFont(n + '.ttf', n, 'normal'); }
  const W = 612, H = 792, M = 48, R = W - M, c = K.calc(q), cl = q.client || {};
  const INK = '#17130f', SUB = '#5d534a', LINE = '#e3dbd0', FIRE = '#c93a0c';
  // Our fonts cover Latin letters; anything else (emoji, say) would print as an empty box.
  const cl_ = (s) => String(s ?? '').replace(/[\u2010\u2011]/g, '-').replace(/\u202f/g, ' ').replace(/[^\n\x20-\x7e\u00a0-\u017f\u2013\u2014\u2018\u2019\u201c\u201d\u2022\u2026\u20ac\u2122\u2192\u2212]/g, '');
  const put = (s, x, y, size, font = 'Inter', color = INK, align = 'left') => { d.setFont(font, 'normal'); d.setFontSize(size); d.setTextColor(color); d.text(cl_(s), x, y, { align }); };
  const wrap = (s, w, size, font = 'Inter') => { d.setFont(font, 'normal'); d.setFontSize(size); return d.splitTextToSize(cl_(s), w); };
  const stops = [[0, 255, 59, 31], [.4, 255, 106, 19], [.8, 255, 174, 43], [1, 255, 224, 138]];
  const fire = (y, h) => { const n = 153; for (let i = 0; i < n; i++) { const p = i / (n - 1), k = Math.max(1, stops.findIndex((s) => s[0] >= p)), a = stops[k - 1], b = stops[k], f = (p - a[0]) / (b[0] - a[0]);
    d.setFillColor(...[1, 2, 3].map((j) => Math.round(a[j] + (b[j] - a[j]) * f))); d.rect(i * W / n, y, W / n + .6, h, 'F'); } };
  const pic = (src) => new Promise((ok) => { if (!src) return ok(null); const im = new Image(); im.onload = () => { const s = Math.min(1, 700 / Math.max(im.naturalWidth || 300, im.naturalHeight || 300)), cv = document.createElement('canvas');
    cv.width = Math.max(1, Math.round((im.naturalWidth || 300) * s)); cv.height = Math.max(1, Math.round((im.naturalHeight || 300) * s)); cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); try { ok({ data: cv.toDataURL('image/png'), w: cv.width, h: cv.height }); } catch (e) { ok(null); } }; im.onerror = () => ok(null); im.src = src; });
  // A service's icon, drawn on a small canvas from the same paths the web page uses.
  const drawn = {}, tile = (k) => { if (!(k in drawn)) { const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = cv.height = 144; g.fillStyle = '#141116'; g.beginPath(); g.roundRect(0, 0, 144, 144, 40); g.fill(); g.translate(33, 33); g.scale(3.25, 3.25); g.strokeStyle = '#ffae2b'; g.lineWidth = 1.8; g.lineCap = g.lineJoin = 'round'; g.stroke(new Path2D(K.ICONS[k][1])); drawn[k] = cv.toDataURL('image/png'); } return drawn[k]; };
  const [us, them] = await Promise.all([pic(o.logo || '/quote-kit/logo.png'), pic(K.safeLogo(q.logo))]);
  let y;
  const page = () => { d.addPage(); fire(0, 5); y = 52; };
  const room = (h) => { if (y + h > H - 62) page(); };

  // Dark header band with the client's logo, then the fire strip with the total.
  const hw = them ? 300 : 420; const title = wrap(q.title || 'Your quote', hw, 25, 'ArchivoBlack').slice(0, 3), forL = wrap('Prepared for ' + ([cl.name, cl.company].filter(Boolean).join(', ') || 'your business'), hw, 10.5).slice(0, 2);
  const hh = Math.max(136, 74 + title.length * 27 + forL.length * 14);
  d.setFillColor('#0b0a0c'); d.rect(0, 0, W, hh, 'F');
  if (us) d.addImage(us.data, 'PNG', M, (hh - 96) / 2, 96 * us.w / us.h, 96, undefined, 'FAST');
  let ty = (hh - (22 + title.length * 27 + forL.length * 14)) / 2 + 10;
  put('Quote ' + (q.number || ''), M + 80, ty, 10.5, 'InterBold', '#ffae2b'); ty += 28;
  title.forEach((l) => { put(l, M + 80, ty, 25, 'ArchivoBlack', '#f6f2ec'); ty += 27; }); ty -= 7;
  forL.forEach((l) => { put(l, M + 80, ty, 10.5, 'Inter', '#c9c2b9'); ty += 14; });
  if (them) { const bw = 118, bh = 78, bx = R - bw, by = (hh - bh) / 2, s = Math.min((bw - 20) / them.w, (bh - 20) / them.h); d.setFillColor('#ffffff'); d.roundedRect(bx, by, bw, bh, 9, 9, 'F'); d.addImage(them.data, 'PNG', bx + (bw - them.w * s) / 2, by + (bh - them.h * s) / 2, them.w * s, them.h * s, undefined, 'FAST'); }
  fire(hh, 62);
  put(K.bigLabel(c), M, hh + 22, 9.5, 'InterBold', '#1a0b04');
  let hs = 23; const head = K.headline(c, true); d.setFont('ArchivoBlack', 'normal'); d.setFontSize(hs); while (d.getTextWidth(head) > 280 && hs > 11) d.setFontSize(--hs); put(head, M, hh + 46, hs, 'ArchivoBlack', '#1a0b04');
  [['Date', K.day(q.issued)], ['Good until', K.day(q.expires) || 'No end date']].forEach(([l, v], i) => { put(l, 348 + i * 112, hh + 22, 9.5, 'InterBold', '#1a0b04'); put(v, 348 + i * 112, hh + 42, 10.5, 'InterBold', '#1a0b04'); });
  y = hh + 62 + 34;

  const para = (s, size, color, w = R - M, lh = 1.5) => { for (const l of wrap(s, w, size)) { room(size * lh); put(l, M, y, size, 'Inter', color); y += size * lh; } };
  const h2 = (s, keep = 60) => { y += 16; room(keep); put(s, M, y, 14.5, 'ArchivoBlack'); y += 14; };
  const [v1, v2] = K.vsLines(q);
  if (v1) { for (const l of wrap(v1, R - M, 13, 'InterBold')) { room(19); put(l, M, y, 13, 'InterBold', FIRE); y += 19; } if (v2) para(v2, 10, SUB); y += 10; }
  if (q.intro) { para(q.intro, 11, INK); y += 2; }
  h2('What’s included');
  for (const [k, i] of (q.items || []).entries()) {
    const r = c.items[k], e = K.extras(i), u = K.safeUrl(e.url), ic = !!K.ICONS[e.icon], X = ic ? M + 42 : M, tw = ic ? 320 : 350, desc = i.desc ? wrap(i.desc, tw, 9.5) : [], name = wrap(i.name || 'Service', tw, 11.5, 'InterBold'), qty = K.pos(i.qty);
    room(Math.min(24 + name.length * 15 + desc.length * 13.5 + (qty !== 1 ? 14 : 0) + (r.span ? 14 : 0) + (u ? 15 : 0), 300));
    d.setDrawColor(LINE); d.setLineWidth(.8); d.line(M, y, R, y); y += 20;
    put(K.money(r.net) + K.PER[r.freq], R, y, 11.5, 'InterBold', INK, 'right');
    put(K.billed(r), R, y + 14, 9, 'Inter', SUB, 'right');
    if (r.off) put('Was ' + K.money(r.gross) + ', you save ' + K.money(r.off), R, y + 27, 9, 'Inter', FIRE, 'right');
    if (ic) d.addImage(tile(e.icon), 'PNG', M, y - 10, 30, 30, 'icon-' + e.icon, 'FAST');
    const top = y; name.forEach((l) => { put(l, X, y, 11.5, 'InterBold'); y += 15; });
    for (const l of desc) { room(13.5); put(l, X, y, 9.5, 'Inter', SUB); y += 13.5; }
    if (qty !== 1) { room(14); put(`${qty} × ${K.money(K.cents(K.pos(i.price)))}`.replace('×', 'x'), X, y, 9.5, 'Inter', SUB); y += 13.5; }
    if (r.span) { room(14); put(`${r.rate} for ${r.span}`, X, y, 9.5, 'Inter', SUB); y += 13.5; }
    if (u) { room(15); const w = wrap(K.showUrl(u), tw, 9)[0]; y += 1; d.setFont('InterBold', 'normal'); d.setFontSize(9); d.setTextColor(FIRE); d.textWithLink(w, X, y, { url: u }); y += 14; }
    if (y > top) y = Math.max(y, top + (r.off ? 33 : ic ? 27 : 20)); y += 4;
  }
  const rows = K.sumRows(q, c); if (c.commit !== null && c.commit !== c.total.month) rows.push([`Full ${c.months}-month value`, K.money(c.commit), '']); if (c.saved) rows.push([K.saveLabel('You save', c), K.money(c.saved), 'off']);
  room(rows.length * 18 + 24); d.setDrawColor('#ff6a13'); d.setLineWidth(1.6); d.line(M, y, R, y); y += 20;
  for (const [l, v, k] of rows) { const big = k === 'tot'; if (big) y += 3; put(l, 250, y, big ? 11.5 : 10, big || k === 'sub' ? 'InterBold' : 'Inter', k === 'off' ? FIRE : big || k === 'sub' ? INK : SUB); put(v.replace('−', '-'), R, y, big ? 15 : 10.5, big ? 'ArchivoBlack' : 'InterBold', k === 'off' ? FIRE : INK, 'right'); y += big ? 21 : 17; }

  const sch = K.schedule(q, c); h2('Payment terms', Math.min(400, 60 + sch.length * 23)); y += 2;
  para(K.termsName(q, c), 10.5, INK); y += 4;
  for (const [l, v] of sch) { room(22); d.setFillColor('#f6f1ea'); d.rect(M, y - 9, R - M, 21, 'F'); put(l, M + 10, y + 5, 10, 'Inter', SUB); put(v, R - 10, y + 5, 10.5, 'InterBold', INK, 'right'); y += 23; }
  if (q.notes) { h2('The fine print'); y += 1; para(q.notes, 9, SUB); }

  const a = o.accepted;
  y += 22; room(96); d.setDrawColor(LINE); d.setLineWidth(.8);
  if (a) { d.setFillColor('#fff3e6'); d.rect(M, y - 6, R - M, 62, 'F'); put(a.manual ? 'Accepted' : 'Accepted online', M + 14, y + 14, 12.5, 'ArchivoBlack', FIRE); put([a.name, a.title].filter(Boolean).join(', '), M + 14, y + 31, 10.5, 'InterBold'); put(a.manual ? `${K.markDay(a)}, recorded by Because Marketing` : new Date(a.at).toLocaleString('en-US', { timeZone: 'America/Chicago', dateStyle: 'long', timeStyle: 'short' }) + ' Central', M + 14, y + 46, 9.5, 'Inter', SUB); y += 60; }
  else {
    if (o.url) { put('Accept online', M, y, 12.5, 'ArchivoBlack', FIRE); d.setFont('InterBold', 'normal'); d.setFontSize(10); d.setTextColor(INK); d.textWithLink(o.url.replace('https://www.', ''), M, y + 16, { url: o.url }); y += 44; }
    d.setDrawColor('#8f877e'); d.line(M, y + 18, 300, y + 18); d.line(330, y + 18, R, y + 18); put('Signature and printed name', M, y + 31, 9, 'Inter', SUB); put('Date', 330, y + 31, 9, 'Inter', SUB); }
  const cal = K.look(q).cal === 'off' ? null : K.roadmap(q);
  if (cal) {
    page(); put('Your roadmap', M, y, 14.5, 'ArchivoBlack'); y += 20; para(`${cal.span}. ${K.calNote(!!a)}`, 10, SUB); y += 6;
    const mark = (e, x, yy, w, h, t, r = 2) => { d.setFillColor(e.color); d.roundedRect(x, yy, w, h, r, r, 'F'); if (t) put(String(e.no), x + (w > 12 ? 3.5 : w / 2), yy + h - 2, 6.5, 'InterBold', '#160600', w > 12 ? 'left' : 'center'); };
    for (const e of cal.list) { const t = wrap(e.name + (e.of ? `, ${e.of}` : ''), 245, 10, 'InterBold'), w = wrap(e.words, 236, 9), h = Math.max(t.length * 13, w.length * 12) + 6; room(h); d.setFillColor(e.color); d.roundedRect(M, y - 9, 15, 13, 3, 3, 'F'); put(String(e.no), M + 7.5, y + .5, 8, 'InterBold', '#160600', 'center'); t.forEach((l, i) => put(l, M + 24, y + i * 13, 10, 'InterBold')); w.forEach((l, i) => put(l, R, y + i * 12, 9, 'Inter', SUB, 'right')); y += h; }
    y += 14;
    // Two months to a row. A week grows taller when it holds more.
    const CW = 34, MW = CW * 7, G = R - M - 2 * MW, high = (w) => { const c = w.filter(Boolean); return Math.max(26, 13 + Math.max(...c.map((x) => x.bars.length)) * 10 + Math.max(...c.map((x) => Math.ceil(x.dots.length / 3))) * 11 + 3); };
    for (let k = 0; k < cal.months.length; k += 2) {
      const pair = cal.months.slice(k, k + 2), tall = Math.max(...pair.map((m) => 26 + m.weeks.reduce((s, w) => s + high(w), 0))); room(tall); const top = y;
      pair.forEach((m, j) => {
        const X = M + j * (MW + G); let v = top; put(m.name, X, v, 11, 'ArchivoBlack'); v += 14; K.WD.forEach((n, i) => put(n.slice(0, 3), X + i * CW + CW / 2, v, 7, 'Inter', SUB, 'center')); v += 5;
        for (const w of m.weeks) { const h = high(w); w.forEach((c, i) => { if (!c) return; const x = X + i * CW; d.setDrawColor(LINE); d.setLineWidth(.6); d.rect(x, v, CW, h); put(String(c.d), x + 3.5, v + 8.5, 7, 'Inter', SUB); });
          w.forEach((c, i) => { if (!c) return; const x = X + i * CW; c.bars.forEach((b, r) => { if (!b) return; const l = b.s ? 2 : 0; mark(b.e, x + l, v + 12 + r * 10, CW - l - (b.z ? 2 : 0), 8, b.no, 0); }); c.dots.forEach((e, r) => mark(e, x + 2 + (r % 3) * 10.3, v + 13 + c.bars.length * 10 + Math.floor(r / 3) * 11, 9.4, 9.4, true, 4.7)); }); v += h; }
      });
      y = top + tall + 14;
    }
  }
  const n = d.getNumberOfPages();
  for (let p = 1; p <= n; p++) { d.setPage(p); d.setDrawColor(LINE); d.setLineWidth(.8); d.line(M, H - 42, R, H - 42); put('Because Marketing  ·  Houston, TX  ·  281.940.4104  ·  becausemarketing.net', M, H - 27, 8.5, 'Inter', SUB); put(n > 1 ? `Quote ${q.number}, page ${p} of ${n}` : `Quote ${q.number}`, R, H - 27, 8.5, 'Inter', SUB, 'right'); }
  d.setProperties({ title: `Quote ${q.number} from Because Marketing`, author: 'Because Marketing' });
  const file = `Because Marketing quote ${q.number}${cl.company ? ' ' + cl.company : ''}`.replace(/[^\w .&-]+/g, '').trim() + '.pdf';
  return { doc: d, blob: d.output('blob'), file };
};
