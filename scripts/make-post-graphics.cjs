// Renders on-brand in-article graphics (diagrams, checklists, comparisons) for blog posts.
// Graphics are described in scripts/post-graphics.json and written to public/blog/img/<slug>/<name>.jpg.
// Each one is also made as <name>-phone.jpg: one column with phone-size type. Blog posts show that one on phones by
// themselves (src/pages/post/[slug].astro), so a post only needs the normal <img>.
// Usage: node scripts/make-post-graphics.cjs [--force]   (set CHROMIUM_PATH if Playwright's own browser is missing)
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const force = process.argv.includes('--force');
const specs = JSON.parse(fs.readFileSync(path.join(__dirname, 'post-graphics.json'), 'utf8'));
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;

function body(g) {
  if (g.type === 'grid') {
    return `<div class="grid c${g.cols || 3}">${g.items.map((it, i) => `<div class="card"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(it.h)}</h3>${it.p ? `<p>${esc(it.p)}</p>` : ''}</div>`).join('')}</div>`;
  }
  if (g.type === 'steps') {
    return `<div class="steps">${g.items.map((it) => `<div class="step"><span class="tag">${esc(it.tag)}</span><i></i><h3>${esc(it.h)}</h3>${it.p ? `<p>${esc(it.p)}</p>` : ''}</div>`).join('')}</div>`;
  }
  if (g.type === 'compare') {
    const col = (c, hot) => `<div class="col ${hot ? 'hot' : ''}"><p class="lab">${esc(c.label)}</p><ul>${c.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
    return `<div class="cmp">${col(g.left, false)}${col(g.right, true)}</div>`;
  }
  if (g.type === 'anatomy' && g.small) {
    return `<div class="ana">${g.items.map((it, i) => `<div class="mail"><div class="part"><span class="n">${i + 1}</span><div><p class="lab">${esc(it.tag)}</p><p class="txt">${esc(it.h)}</p></div></div></div><p class="why">${esc(it.p)}</p>`).join('')}</div>`;
  }
  if (g.type === 'anatomy') {
    return `<div class="ana"><div class="mail">${g.items.map((it, i) => `<div class="part"><span class="n">${i + 1}</span><div><p class="lab">${esc(it.tag)}</p><p class="txt">${esc(it.h)}</p></div></div>`).join('')}</div><div class="notes">${g.items.map((it, i) => `<p><b>${i + 1}</b>${esc(it.p)}</p>`).join('')}</div></div>`;
  }
  throw new Error('Unknown graphic type ' + g.type);
}

(async () => {
  const all = specs.flatMap((g) => [g, { ...g, name: `${g.name}-phone`, small: true }]);
  const jobs = all.filter((g) => force || !fs.existsSync(path.join(root, 'public/blog/img', g.slug, g.name + '.jpg')));
  if (!jobs.length) return console.log('No graphics to make.');
  const font = dataUri('public/fonts/archivo.woff2', 'font/woff2');
  const bird = dataUri('public/brand/phoenix-mark.png', 'image/png');
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const wide = await browser.newPage({ viewport: { width: 1200, height: 600 }, deviceScaleFactor: 1.5 });
  const small = await browser.newPage({ viewport: { width: 360, height: 600 }, deviceScaleFactor: 3 });
  for (const g of jobs) {
    const page = g.small ? small : wide;
    const out = path.join(root, 'public/blog/img', g.slug, g.name + '.jpg');
    fs.mkdirSync(path.dirname(out), { recursive: true });
    await page.setContent(`<!doctype html><html><head><style>
      @font-face{font-family:A;src:url(${font}) format('woff2-variations');font-weight:100 900;font-stretch:62% 125%}
      *{margin:0;padding:0;box-sizing:border-box}
      body{width:1200px;background:#0b0a0c;font-family:A,sans-serif;color:#f6f2ec}
      .f{position:relative;padding:64px 72px 56px;overflow:hidden;background:radial-gradient(60% 70% at 100% 0%,rgba(255,90,20,.28),transparent 70%),#0b0a0c}
      .bird{position:absolute;right:48px;top:44px;height:92px;opacity:.9}
      .k{font-weight:700;font-size:17px;letter-spacing:.2em;text-transform:uppercase;color:#FFAE2B}
      .bar{width:52px;height:5px;border-radius:5px;margin:18px 0 20px;background:linear-gradient(100deg,#FF3B1F,#FF6A13,#FFAE2B,#FFE08A)}
      h2{font-weight:900;font-stretch:110%;text-transform:uppercase;font-size:50px;line-height:1;max-width:900px}
      .sub{margin-top:14px;font-size:22px;line-height:1.35;color:#c9c2b8;max-width:860px}
      .main{margin-top:40px}
      .brand{margin-top:40px;display:flex;justify-content:space-between;font-weight:900;font-stretch:112%;font-size:18px;letter-spacing:.04em;color:#8d867d}
      .brand b{background:linear-gradient(100deg,#FF3B1F,#FFAE2B);-webkit-background-clip:text;background-clip:text;color:transparent}
      h3{font-weight:800;font-size:23px;line-height:1.15}
      p{font-size:17px;line-height:1.4;color:#c9c2b8}
      .grid{display:grid;gap:16px}.c2{grid-template-columns:1fr 1fr}.c3{grid-template-columns:repeat(3,1fr)}.c4{grid-template-columns:repeat(4,1fr)}
      .card{padding:22px 22px 24px;border-radius:18px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.09)}
      .card .n{display:block;font-weight:900;font-size:15px;letter-spacing:.1em;margin-bottom:10px;background:linear-gradient(100deg,#FF3B1F,#FFAE2B);-webkit-background-clip:text;background-clip:text;color:transparent}
      .card p{margin-top:8px;font-size:16px}
      .steps{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:18px;position:relative}
      .step{position:relative;padding-top:4px}
      .step .tag{display:inline-block;font-weight:800;font-size:15px;letter-spacing:.08em;text-transform:uppercase;padding:7px 12px;border-radius:999px;background:linear-gradient(100deg,#FF3B1F,#FF6A13);color:#fff}
      .step i{display:block;height:3px;margin:18px 0 18px;background:linear-gradient(90deg,rgba(255,106,19,.9),rgba(255,174,43,.25))}
      .step p{margin-top:8px;font-size:16px}
      .cmp{display:grid;grid-template-columns:1fr 1fr;gap:20px}
      .col{padding:28px;border-radius:20px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09)}
      .col.hot{background:linear-gradient(160deg,rgba(255,90,20,.22),rgba(255,174,43,.05));border-color:rgba(255,106,19,.55)}
      .lab{font-weight:800;font-size:15px;letter-spacing:.16em;text-transform:uppercase;color:#FFAE2B}
      .col:not(.hot) .lab{color:#8d867d}
      .col ul{list-style:none;margin-top:16px;display:grid;gap:12px}
      .col li{position:relative;padding-left:30px;font-size:20px;line-height:1.3}
      .col li::before{content:'';position:absolute;left:2px;top:.38em;width:14px;height:14px;border-radius:50%;background:#3a3631}
      .col.hot li::before{background:linear-gradient(100deg,#FF3B1F,#FFAE2B)}
      .ana{display:grid;grid-template-columns:1.1fr .9fr;gap:26px;align-items:start}
      .mail{border-radius:20px;background:#f6f2ec;color:#1a1715;padding:10px 26px}
      .part{display:flex;gap:16px;padding:18px 0;border-bottom:1px dashed #d8d0c4}.part:last-child{border:0}
      .part .n,.notes b{flex:none;display:inline-grid;place-items:center;width:30px;height:30px;border-radius:50%;background:linear-gradient(100deg,#FF3B1F,#FF6A13);color:#fff;font-weight:800;font-size:15px}
      .part .lab{font-size:12px;color:#b4561c}
      .part .txt{margin-top:4px;font-size:18px;line-height:1.35;color:#1a1715}
      .notes{display:grid;gap:26px;padding-top:12px}
      .notes p{display:flex;gap:14px;font-size:20px;line-height:1.35;color:#e4ddd3}
      .phone{width:360px}
      .phone .f{padding:30px 20px 24px}
      .phone .bird{right:18px;top:20px;height:50px}
      .phone .k{font-size:13px;letter-spacing:.14em;padding-right:64px}
      .phone .bar{width:40px;height:4px;margin:14px 0 16px}
      .phone h2{font-size:29px;line-height:1.04}
      .phone .sub{font-size:17px}
      .phone .main{margin-top:24px}
      .phone .grid{grid-template-columns:1fr;gap:12px}
      .phone .card{padding:18px 18px 20px;border-radius:16px}
      .phone .card .n{font-size:14px;margin-bottom:8px}
      .phone h3{font-size:21px}
      .phone .card p{font-size:17px;color:#d6cfc5}
      .phone .steps{display:block}
      .phone .step{padding:0 0 26px 24px;border-left:3px solid rgba(255,106,19,.55);margin-left:6px}
      .phone .step:last-child{padding-bottom:4px}
      .phone .step::before{content:'';position:absolute;left:-10px;top:7px;width:17px;height:17px;border-radius:50%;background:linear-gradient(100deg,#FF3B1F,#FFAE2B)}
      .phone .step i{display:none}
      .phone .step .tag{font-size:14px;padding:6px 12px}
      .phone .step h3{margin-top:12px}
      .phone .step p{margin-top:6px;font-size:17px;color:#d6cfc5}
      .phone .cmp{grid-template-columns:1fr;gap:14px}
      .phone .col{padding:20px 18px 22px;border-radius:16px}
      .phone .col li{font-size:18px;padding-left:26px}
      .phone .lab{font-size:14px}
      .phone .ana{display:block}
      .phone .mail{padding:0 16px;border-radius:16px}
      .phone .part{gap:12px;padding:16px 0}
      .phone .part .lab{font-size:13px}
      .phone .part .txt{font-size:18px}
      .phone .why{margin:10px 4px 22px;font-size:17px;color:#e4ddd3}
      .phone .why:last-child{margin-bottom:0}
      .phone .brand{margin-top:22px;font-size:11px;letter-spacing:.02em;white-space:nowrap}
    </style></head><body class="${g.small ? 'phone' : ''}"><div class="f"><img class="bird" src="${bird}">
      <p class="k">${esc(g.kicker)}</p><div class="bar"></div><h2>${esc(g.title)}</h2>${g.sub ? `<p class="sub">${esc(g.sub)}</p>` : ''}
      <div class="main">${body(g)}</div>
      <p class="brand"><span>BE<b>CAUSE</b> MARKETING</span><span>becausemarketing.net</span></p></div></body></html>`);
    await page.evaluate(() => document.fonts.ready);
    const el = await page.$('.f');
    await el.screenshot({ path: out, type: 'jpeg', quality: 84 });
    console.log('made', path.relative(root, out));
  }
  await browser.close();
})();
