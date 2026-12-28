// Copies Austin Custom Pools' 3D pool designer into public/embeds/pool-designer/, for the case study page.
// Run again when their designer changes: node scripts/sync-pool-designer.mjs <path to the austin-custom-pools repo>
// Their code is copied as it is. The page around it is ours: a button that minimizes the options panel, no header, and no quote, save or share
// buttons, so a visitor to our site never sends Austin a lead by accident.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
const from = `${process.argv[2]}/site`;
const to = new URL('../public/embeds/pool-designer/', import.meta.url).pathname;
const html = readFileSync(`${from}/design-your-pool.html`, 'utf8');
const a = html.indexOf('<section class="dz"'), b = html.indexOf('</section>', a) + 10;
if (a < 0 || b < 10) throw new Error('The designer section was not found. Their page layout has changed.');
const quote = '<a class="btn a" href="#quote">Get a quote for this pool</a>';
let dz = html.slice(a, b);
if (!dz.includes(quote)) throw new Error('The quote button was not found. Their page layout has changed.');
dz = dz.replace(quote, '<a class="btn a" href="https://www.austincustompools.net/design-your-pool" target="_blank" rel="noopener">See it on their site</a>');
rmSync(to, { recursive: true, force: true });
for (const f of ['acp.css', 'acp.js', 'design.js', 'water.js', 'fonts/instrument-sans.woff2', 'fonts/marcellus.woff2', 'vendor/three.module.min.js']) cpSync(`${from}/assets/${f}`, `${to}assets/${f}`);
// Their smooth wheel scrolling would hold the wheel inside the frame, so it is switched off here.
mkdirSync(`${to}assets/vendor`, { recursive: true });
writeFileSync(`${to}assets/vendor/lenis.mjs`, 'export default class { raf() {} scrollTo(y) { scrollTo(0, y); } start() {} stop() {} destroy() {} }\n');
for (const f of ['panel.css', 'panel.js']) cpSync(new URL(`./pool-designer/${f}`, import.meta.url), `${to}${f}`);
writeFileSync(`${to}index.html`, `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>3D pool designer by Because Marketing for Austin Custom Pools</title>
<link rel="stylesheet" href="assets/acp.css"><link rel="stylesheet" href="panel.css">
<style>body{margin:0;background:#061a2e}.acp{--hh:0px!important}.acp .hd,.acp .drawer,.acp .dz [data-a=save],.acp .dz [data-a=share]{display:none!important}@media(min-width:901px){.acp .dz{height:100vh;min-height:0}}</style></head>
<body><div class="acp"><header class="hd" hidden><div class="nav"><button type="button"></button></div><button class="burger" type="button"></button></header><nav class="drawer" hidden><canvas></canvas></nav>
<main id="main">${dz}</main></div><script type="module" src="assets/acp.js"></script><script type="module" src="panel.js"></script></body></html>
`);
console.log('Pool designer copied to public/embeds/pool-designer/');
