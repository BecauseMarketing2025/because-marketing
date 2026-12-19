// Renders on-brand 1200x630 cover images for blog posts into public/blog/covers/<slug>.jpg.
// A post opts in with `cover: "/blog/covers/<slug>.jpg"` in its front matter.
// Usage: npm run build first is NOT needed. Run `node scripts/make-post-covers.cjs` (add --force to redraw existing covers).
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const blogDir = path.join(root, 'src/content/blog');
const outDir = path.join(root, 'public/blog/covers');
const force = process.argv.includes('--force');
const CATS = {
  'marketing-strategy': 'Marketing Strategy', 'marketing-cheat-codes': 'Marketing Cheat Codes', 'industry-news': 'Industry News',
  'your-community': 'Your Community', 'getting-started': 'Getting Started', 'announcements': 'Announcements',
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const dataUri = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString('base64')}`;

const jobs = fs.readdirSync(blogDir).filter((f) => f.endsWith('.md')).flatMap((f) => {
  const src = fs.readFileSync(path.join(blogDir, f), 'utf8');
  const cover = (src.match(/^cover:\s*"?(\/blog\/covers\/[^"\n]+)"?/m) || [])[1];
  if (!cover) return [];
  const out = path.join(root, 'public', cover);
  if (fs.existsSync(out) && !force) return [];
  const title = JSON.parse(src.match(/^title:\s*(".*")$/m)[1]);
  const cats = JSON.parse((src.match(/^categories:\s*(\[.*\])$/m) || [, '[]'])[1]);
  return [{ out, title, kicker: CATS[cats[0]] || 'Marketing Cheat Codes' }];
});

(async () => {
  if (!jobs.length) return console.log('No covers to make.');
  fs.mkdirSync(outDir, { recursive: true });
  const font = dataUri('public/fonts/archivo.woff2', 'font/woff2');
  const bird = dataUri('public/brand/phoenix-mark.png', 'image/png');
  const browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const j of jobs) {
    // Title: the part before a colon or question mark is the headline; the rest is the subline.
    // A trailing "(...)" also becomes the subline.
    const m = j.title.match(/^(.+?[?:])\s+(.+)$/) || j.title.match(/^(.+?)\s+\((.+)\)$/);
    const head = m ? m[1].replace(/:$/, '') : j.title;
    const sub = m ? m[2] : '';
    await page.setContent(`<!doctype html><html><head><style>
      @font-face{font-family:A;src:url(${font}) format('woff2-variations');font-weight:100 900;font-stretch:62% 125%}
      *{margin:0;box-sizing:border-box}
      body{width:1200px;height:630px;overflow:hidden;background:#0b0a0c;font-family:A,sans-serif;color:#f6f2ec;position:relative}
      .glow{position:absolute;inset:0;background:radial-gradient(55% 75% at 88% 50%,rgba(255,90,20,.38),transparent 70%)}
      .bird{position:absolute;right:56px;top:50%;height:500px;transform:translateY(-50%);opacity:.5;filter:drop-shadow(0 0 40px rgba(255,106,19,.5))}
      .wrap{position:absolute;left:80px;top:70px;bottom:64px;width:720px;display:flex;flex-direction:column}
      .k{font-weight:700;font-size:20px;letter-spacing:.2em;text-transform:uppercase;color:#FFAE2B}
      .bar{width:56px;height:5px;border-radius:5px;margin:22px 0 26px;background:linear-gradient(100deg,#FF3B1F,#FF6A13,#FFAE2B,#FFE08A)}
      h1{font-weight:900;font-stretch:112%;text-transform:uppercase;line-height:.98;letter-spacing:-.01em}
      .sub{margin-top:20px;font-weight:700;font-size:30px;line-height:1.15;background:linear-gradient(100deg,#FF3B1F,#FF6A13 30%,#FFAE2B 70%,#FFE08A);-webkit-background-clip:text;background-clip:text;color:transparent}
      .brand{margin-top:auto;font-weight:900;font-stretch:112%;font-size:26px;letter-spacing:.02em}
      .brand b{background:linear-gradient(100deg,#FF3B1F,#FFAE2B);-webkit-background-clip:text;background-clip:text;color:transparent}
    </style></head><body><div class="glow"></div><img class="bird" src="${bird}"><div class="wrap">
      <p class="k">${esc(j.kicker)}</p><div class="bar"></div><h1 id="h">${esc(head)}</h1>${sub ? `<p class="sub">${esc(sub)}</p>` : ''}
      <p class="brand">BE<b>CAUSE</b> MARKETING</p></div></body></html>`);
    // Shrink the headline until the whole block fits.
    await page.evaluate(() => {
      const h = document.getElementById('h'); const w = document.querySelector('.wrap');
      let s = 76; h.style.fontSize = s + 'px';
      while (s > 40 && (w.scrollHeight > w.clientHeight + 1 || h.scrollWidth > h.clientWidth)) { s -= 2; h.style.fontSize = s + 'px'; }
    });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: j.out, type: 'jpeg', quality: 86 });
    console.log('made', path.relative(root, j.out));
  }
  await browser.close();
})();
