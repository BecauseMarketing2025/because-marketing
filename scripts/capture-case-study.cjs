// Capture a case study: desktop + mobile screenshots after the hero settles, and 300 frames of a 10 s scroll (N=300).
// Usage: node scripts/capture-case-study.cjs <slug> <url>   (needs Playwright + Chromium; output in /tmp/cap/out/<slug>)
// Optional: DIST=<px> sets the scroll distance (default 3200; RohmTek uses 1500, Texas Pro Fleet 1600), N=<frames> the length.
// Encode: ffmpeg -framerate 30 -i frames/f%03d.jpg -vf scale=960:600 -c:v libvpx-vp9 -b:v 0 -crf 42 -an public/work/<slug>.webm
//         ffmpeg -framerate 30 -i frames/f%03d.jpg -vf scale=960:600 -c:v libx264 -crf 31 -preset slow -pix_fmt yuv420p -movflags +faststart -an public/work/<slug>.mp4
const { chromium } = require('playwright');
const fs = require('fs');
const [slug, url, mode] = process.argv.slice(2);
const out = `/tmp/cap/out/${slug}`; fs.mkdirSync(out + '/frames', { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function settle(p) {
  try { await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); } catch (e) { console.log('goto', e.message.split('\n')[0]); }
  await p.addStyleTag({ content: '.sqs-popup-overlay,.sqs-cookie-banner-v2,#sqs-cookie-banner,.sqs-announcement-bar-dropzone{display:none!important}' }).catch(()=>{});
  await sleep(2500);
  const H = await p.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < Math.min(H, 9000); y += 500) { await p.evaluate((y) => window.scrollTo(0, y), y); await sleep(180); }
  await p.evaluate(() => window.scrollTo(0, 0));
  await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].filter((i) => !i.complete).map((i) => new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); }))); });
  await sleep(+process.env.WAIT || 4500);
}
(async () => {
  const b = await chromium.launch();
  if (!process.env.SKIPSTILLS) {
  // desktop still
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await settle(p);
  await p.screenshot({ path: `${out}/desktop.png` });
  // mobile still
  const mctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const m = await mctx.newPage(); await settle(m);
  await m.screenshot({ path: `${out}/mobile.png` });
  }
  // video frames
  const vctx = await b.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
  const v = await vctx.newPage(); await settle(v);
  const H = await v.evaluate(() => document.documentElement.scrollHeight);
  const D = Math.max(0, Math.min(H - 800, +process.env.DIST || 3200));
  console.log(slug, 'height', H, 'scroll', D);
  const N = +process.env.N || 150, hold = Math.round(N / 10);
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  for (let i = 0; i < N; i++) {
    const t = Math.min(1, Math.max(0, (i - hold) / (N - hold - Math.round(N / 18))));
    const y = Math.round(D * ease(t));
    await v.evaluate((y) => { window.scrollTo({ top: y, behavior: 'instant' }); }, y);
    await v.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    await v.screenshot({ path: `${out}/frames/f${String(i).padStart(3, '0')}.jpg`, type: 'jpeg', quality: 85 });
  }
  await b.close();
})();
