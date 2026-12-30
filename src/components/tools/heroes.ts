// The moving cartoon at the top of each free tool. ToolHero.astro draws and plays them.
// Every picture rests as its finished frame. What an element does while it plays:
//   data-p="k"  appears at step k        data-w="k"  is gone from step k on
//   data-n      its words at each step   data-at     its place [x, y] at each step   data-r  its turn, in degrees
// Lists hold the state before step 0 first, then one per step, so they are one longer than `steps`.
// Numbers come from the same math and opening answers as the calculators (the SEO one climbs on past its #3 goal to #1), unless a comment says they are an example.
import qrcode from 'qrcode-generator';
import { SPEND, SEO, seoCtr, mapShare } from '../../data/calculators';
import { TOOLS } from '../../data/site';

export type Pic = { src: string; w: number; h: number };
export type Hero = { alt: string; steps: number; pace?: number; body: string };
type Pics = Record<string, Pic>;

const K = '#120c0a', O = '#ff5a0a', C = '#fbe3c0', B = '#7a2f12', A = '#ffae2b';
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
const k$ = (n: number) => (n >= 1e4 ? `$${Math.round(n / 1000)}k` : money(n));
const js = (v: unknown) => JSON.stringify(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const last = <T,>(a: T[]) => a[a.length - 1];

const box = (x: number, y: number, w: number, h: number, r = 14, fill = C, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${K}" stroke-width="5" ${more}/>`;
const line = (x: number, y: number, w: number, fill = B, h = 9) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}"/>`;
const text = (x: number, y: number, t: string, size = 20, o: { a?: string; f?: string; c?: string; more?: string } = {}) => `<text x="${x}" y="${y}" class="${o.c ?? 'th-d'}" style="font-size:${size}px" text-anchor="${o.a ?? 'start'}" fill="${o.f ?? K}" ${o.more ?? ''}>${t}</text>`;
const says = (list: string[]) => `data-n="${js(list)}"`;
const at = (list: number[][]) => `data-at="${js(list)}" style="transform:translate(${last(list)[0]}px,${last(list)[1]}px)"`;
const turn = (list: number[], x: number, y: number) => `data-r="${js(list)}" style="transform-origin:${x}px ${y}px;transform:rotate(${last(list)}deg)"`;
const step = (k: number, inner: string, cls = '') => `<g class="th-p ${cls}" data-p="${k}">${inner}</g>`;
const tick = (x: number, y: number, s = 13) => `<circle cx="${x}" cy="${y}" r="${s}" fill="${O}" stroke="${K}" stroke-width="3.5"/><path d="M${x - s * 0.45} ${y}l${s * 0.32} ${s * 0.36} ${s * 0.6}-${s * 0.7}" fill="none" stroke="${C}" stroke-width="${s * 0.26}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tag = (k: number, x: number, y: number, t: string, w: number) => step(k, box(x, y, w, 42, 21) + tick(x + 23, y + 21) + text(x + 44, y + 27.5, t, 18, { c: 'th-b' }), 'th-pop');
const star = (x: number, y: number, r: number, fill = O, sw = 4) => { let d = ''; for (let i = 0; i < 10; i++) { const a = (Math.PI * i) / 5 - Math.PI / 2, q = i % 2 ? r * 0.46 : r; d += `${i ? 'L' : 'M'}${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`; } return `<path d="${d}Z" fill="${fill}" stroke="${K}" stroke-width="${sw}" stroke-linejoin="round"/>`; };
const pin = (x: number, y: number, s = 1, fill = O) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-7-16-24-28-24-47a24 24 0 0 1 48 0C24-28 7-16 0 0Z" fill="${fill}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/><circle cy="-47" r="9" fill="${C}" stroke="${K}" stroke-width="4"/></g>`;
const coin = (x: number, y: number, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${A}" stroke="${K}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r * 0.5}" fill="none" stroke="${K}" stroke-width="2.5"/>`;
/** The orange sunburst behind every scene. */
const sun = (x = 330, y = 195, r = 190) => { let d = ''; for (let i = 0; i < 12; i++) { const a = (Math.PI * i) / 6, b = a + Math.PI / 12; d += `M${x} ${y}L${(x + Math.cos(a) * r).toFixed(1)} ${(y + Math.sin(a) * r).toFixed(1)}A${r} ${r} 0 0 1 ${(x + Math.cos(b) * r).toFixed(1)} ${(y + Math.sin(b) * r).toFixed(1)}Z`; } return `<ellipse class="th-glow" cx="${x}" cy="${y}" rx="${r * 1.75}" ry="${r * 1.35}" fill="url(#th-g)"/><circle cx="${x}" cy="${y}" r="${r}" fill="#f04c06"/><path d="${d}" fill="#c93803"/>`; };
/** The answer, in a pill at the bottom. */
const sum = (label: string, values: string[], w = 360) => `<rect x="${330 - w / 2}" y="362" width="${w}" height="74" rx="18" fill="#120d10" stroke="url(#th-f)" stroke-width="2.5"/><text x="330" y="385" text-anchor="middle" class="th-k">${label}</text><text x="330" y="423" text-anchor="middle" class="th-n" fill="url(#th-f)" ${says(values)}>${last(values)}</text>`;
/** A cut-out drawing: height, middle, feet. */
const pic = (p: Pics, n: string, h: number, x: number, y: number, cls = 'th-bob', more = '') => { const w = (h * p[n].w) / p[n].h; return `<image class="${cls}" href="${p[n].src}" x="${(x - w / 2).toFixed(1)}" y="${y - h}" width="${w.toFixed(1)}" height="${h}" ${more}/>`; };
const grow = (k: number, x: number, y: number, w: number, h: number, fill = O) => `<rect class="th-p th-grow" data-p="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" style="transform-origin:${x}px ${y}px"/>`;
const windowTop = (x: number, y: number, w: number) => `<path d="M${x} ${y + 38}V${y + 16}q0-16 16-16h${w - 32}q16 0 16 16v22Z" fill="${O}" stroke="${K}" stroke-width="5"/>${[20, 38, 56].map((d) => `<circle cx="${x + d}" cy="${y + 19}" r="5.5" fill="${C}"/>`).join('')}`;

export const HEROES: Record<string, (p: Pics) => Hero> = {
  // An example grade.
  'website-grader': (p) => ({
    alt: 'A cheering magnifying glass checks a website for phone speed, search basics, ease of use and security. The grade climbs from D to A.', steps: 4,
    body: sun() + box(48, 44, 372, 288, 16) + windowTop(48, 44, 372) +
      ['Phone speed', 'Search basics', 'Ease of use', 'Security'].map((t, i) => { const y = 122 + i * 53; return `<circle cx="84" cy="${y}" r="13" fill="none" stroke="${K}" stroke-width="3" stroke-dasharray="5 5"/>` + step(i, tick(84, y, 15), 'th-pop') + text(110, y + 6.5, t, 19, { c: 'th-b' }) + `<rect x="252" y="${y - 8}" width="142" height="16" rx="8" fill="#e3bd8c"/>` + grow(i, 252, y - 8, [128, 118, 136, 142][i], 16); }).join('') +
      pic(p, 'mag', 246, 520, 340) + sum('YOUR WEBSITE GRADE', ['?', 'D', 'C', 'B', 'A'], 280),
  }),
  'marketing-roi-calculator': (p) => {
    const first = ((3000 / 60) * 0.2 * 1200 * 0.45) / 3000, repeat = first * 0.3 * 3, refer = (first + repeat) * (0.1 / 0.9), v = [first, repeat, refer], px = 64;
    let y = 332; const blocks = v.map((n, i) => { const h = Math.max(30, n * px); y -= h; return step(i + 1, box(178, y, 132, h, 8, [O, A, C][i]) + text(244, y + h / 2 + 7, '$' + n.toFixed(2), 21, { a: 'middle' }) + text(326, y + h / 2 + 6, ['First sale', 'Repeat buyers', 'Referrals'][i], 18, { c: 'th-b', f: '#fff' }), 'th-drop'); }).join('');
    const sums = [0, 0, first, first + repeat, first + repeat + refer].map((n) => '$' + n.toFixed(2));
    return { alt: `One dollar of marketing goes in. First sales, repeat buyers and referrals stack up to ${last(sums)} back.`, steps: 4,
      body: sun() + step(0, box(40, 332 - px, 108, px, 8, C) + text(94, 332 - px / 2 + 9, '$1', 26, { a: 'middle' }) + text(94, 252, 'You spend', 17, { c: 'th-b', a: 'middle', f: '#fff' }), 'th-drop') + blocks + `<path d="M24 334H336" stroke="${K}" stroke-width="6" stroke-linecap="round"/>` + pic(p, 'calc', 236, 548, 338) + sum('BACK FOR EVERY $1 SPENT', sums) };
  },
  'spend-calculator': (p) => {
    const goal = [0, 0, 5, 10, 20], range = goal.map((g) => SPEND.ages[1].pct.map((q) => k$((750000 * q * (SPEND.growth.atZero + g * SPEND.growth.perPoint)) / 100)).join('–'));
    const arc = (a: number, b: number, f: string) => { const q = (d: number, r: number) => `${(230 + Math.cos((d * Math.PI) / 180) * r).toFixed(1)} ${(264 + Math.sin((d * Math.PI) / 180) * r).toFixed(1)}`; return `<path d="M${q(a, 176)}A176 176 0 0 1 ${q(b, 176)}L${q(b, 108)}A108 108 0 0 0 ${q(a, 108)}Z" fill="${f}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>`; };
    return { alt: `A growth dial turns up from holding steady to 20 percent growth while coins drop into a piggy bank. Yearly budget: ${last(range)}.`, steps: 4,
      body: sun() + arc(180, 225, C) + arc(225, 270, A) + arc(270, 315, O) + arc(315, 360, '#e02a12') +
        `<g class="th-m" ${turn([-78, -67, -40, -22, 24], 230, 264)}><path d="M218 264 230 118l12 146Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/></g><circle cx="230" cy="264" r="22" fill="${K}"/><circle cx="230" cy="264" r="9" fill="${A}"/>` +
        box(128, 296, 204, 44, 22, C) + text(230, 325, last(goal.map((g) => (g ? `Goal: grow ${g}%` : 'Goal: hold steady'))), 18, { c: 'th-b', a: 'middle', more: says(goal.map((g) => (g ? `Goal: grow ${g}%` : 'Goal: hold steady'))) }) +
        [0, 1, 2, 3].map((k) => `<g class="th-coin" data-p="${k}">${coin(530, 96, 17)}</g>`).join('') + pic(p, 'pig', 184, 524, 336, '') + sum('YEARLY BUDGET, $750K BUSINESS', range) };
  },
  'what-does-my-phone-number-spell': (p) => {
    const d = '6397663', w = 'NEWROOF', x = (i: number) => 40 + i * 80 + (i > 2 ? 24 : 0), seen = Array.from({ length: 8 }, (_, k) => [...w].map((c, i) => (i < k ? c : d[i])).join('').replace(/^(...)/, '$1-'));
    return { alt: 'The phone number 639-7663 flips over, one digit at a time, to spell NEW-ROOF.', steps: 7, pace: 420,
      body: sun() + pic(p, 'hand', 186, 330, 196) + [...w].map((c, i) => box(x(i), 206, 70, 112, 12, C) + `<g class="th-p th-flip" data-w="${i}" style="transform-origin:${x(i) + 35}px 262px">${text(x(i) + 35, 283, d[i], 58, { a: 'middle' })}</g><g class="th-p th-flip" data-p="${i}" style="transform-origin:${x(i) + 35}px 262px">${box(x(i), 206, 70, 112, 12, O)}${text(x(i) + 35, 283, c, 54, { a: 'middle', f: '#fff' })}${text(x(i) + 13, 226, d[i], 15, { a: 'middle' })}</g>`).join('') + `<path d="M282 262h16" stroke="${C}" stroke-width="8" stroke-linecap="round"/>` + sum('639-7663 SPELLS', seen) };
  },
  // An example answer.
  'marketing-channel-finder': (p) => {
    const rows = [['Google Business', [3, 3, 2, 1, 0], 218], ['Google Ads', [1, 2, 1, 0, 1], 176], ['Direct mail', [2, 0, 0, 2, 2], 124], ['Billboards', [0, 1, 3, 3, 3], 62]] as [string, number[], number][];
    return { alt: 'A signpost points every way while four marketing channels trade places. Google Business ends up first.', steps: 4,
      body: sun() + pic(p, 'signpost', 330, 122, 344, '') + rows.map(([n, slot, w], i) => `<g class="th-m" ${at(slot.map((q) => [0, q * 72]))}>${box(248, 52, 384, 62, 14, C)}${text(300, 78, n, 19, { c: 'th-b' })}<rect x="300" y="88" width="300" height="13" rx="6.5" fill="#e3bd8c"/>${grow(3, 300, 88, w * 1.28, 13, i ? A : O)}</g>`).join('') +
        [0, 1, 2, 3].map((i) => `<circle cx="248" cy="${83 + i * 72}" r="21" fill="${i ? K : O}" stroke="${C}" stroke-width="4"/>` + text(248, 90.5 + i * 72, String(i + 1), 21, { a: 'middle', f: '#fff' })).join('') + sum('YOUR BEST BET', ['?', 'Direct mail?', 'Direct mail?', 'Google Ads?', 'Google Business'], 400) };
  },
  'site-design-estimator': (p) => {
    const base = 2000 * 0.015, year = (v: number, c: number) => (v * c - base) * 0.25 * 1500 * 12, got = [0, year(2000, 0.022), year(2000, 0.029), year(2000, 0.035), year(2500, 0.035)].map(k$), holes = [[158, 190, -1], [306, 206, 1], [178, 262, -1], [290, 282, 1]];
    return { alt: `A leaking bucket of coins gets four patches: slow pages, hard to use, no clear next step and hard to find. Extra sales a year: ${last(got)}.`, steps: 4,
      body: sun() + `<path d="M112 116Q232-24 352 116" fill="none" stroke="${K}" stroke-width="16"/><path d="M112 116Q232-24 352 116" fill="none" stroke="${C}" stroke-width="7"/>` + [138, 168, 198, 228, 258, 288, 318].map((x, i) => coin(x, 100 - (i % 2) * 9, 19)).join('') +
        `<path d="M104 104H360L326 336H138Z" fill="${O}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><path d="M109 138H355L351 162H113Z" fill="${C}" stroke="${K}" stroke-width="5"/>` + text(232, 156.5, 'YOUR WEBSITE', 16, { a: 'middle' }) +
        holes.map(([x, y, s], i) => `<g class="th-p" data-w="${i}"><circle cx="${x}" cy="${y}" r="12" fill="${K}"/>${[0, 1, 2].map((j) => `<g class="th-leak" style="--x:${s * 74}px;animation-delay:${j * 0.3 + i * 0.1}s">${coin(x, y, 9)}</g>`).join('')}</g>`).join('') +
        holes.map(([x, y], i) => step(i, `<g transform="rotate(${i % 2 ? 24 : -24} ${x} ${y})">${box(x - 30, y - 12, 60, 24, 12, C)}<g fill="${B}"><circle cx="${x - 5}" cy="${y - 4}" r="2"/><circle cx="${x + 5}" cy="${y - 4}" r="2"/><circle cx="${x - 5}" cy="${y + 4}" r="2"/><circle cx="${x + 5}" cy="${y + 4}" r="2"/></g></g>`, 'th-pop')).join('') +
        pic(p, 'plumber', 300, 520, 344) + sum('EXTRA SALES A YEAR', got) };
  },
  'social-media-management-estimator': (p) => {
    const make = (3 * 3 * 4.33 * 45) / 60, reply = (20 * 30.4) / 60, hrs = [0, make / 3, (make * 2) / 3, make, make + reply];
    return { alt: `Clock hands spin as ideas, photos, captions and replies add up to ${Math.round(last(hrs))} hours a month.`, steps: 4,
      body: sun() + `<circle cx="296" cy="188" r="142" fill="${C}" stroke="${K}" stroke-width="8"/><circle cx="296" cy="188" r="124" fill="none" stroke="${O}" stroke-width="7"/>` + Array.from({ length: 12 }, (_, i) => `<path d="M296 80v${i % 3 ? 11 : 22}" stroke="${K}" stroke-width="${i % 3 ? 5 : 8}" stroke-linecap="round" transform="rotate(${i * 30} 296 188)"/>`).join('') +
        `<g class="th-m" ${turn([-60, 30, 90, 150, 240], 296, 188)}><path d="M296 196v-66" stroke="${K}" stroke-width="13" stroke-linecap="round"/></g><g class="th-m" ${turn([0, 360, 720, 1080, 1440], 296, 188)}><path d="M296 200V98" stroke="${O}" stroke-width="8" stroke-linecap="round"/></g><circle cx="296" cy="188" r="12" fill="${K}"/>` +
        tag(0, 24, 36, 'Ideas', 112) + tag(1, 6, 112, 'Photos', 124) + tag(2, 6, 216, 'Captions', 140) + tag(3, 24, 292, 'Replies', 128) + pic(p, 'owner', 318, 536, 348, '') + sum(`WORTH ${money(last(hrs) * 100)} AT $100 AN HOUR`, hrs.map((h) => `${Math.round(h)} hours a month`), 420) };
  },
  'email-signature-designer': (p) => ({
    alt: 'A cheering fountain pen adds a photo, a name, a fire-colored line and buttons to the end of an email.', steps: 4,
    body: sun() + box(36, 34, 430, 304, 16) + windowTop(36, 34, 430) + line(64, 96, 220) + line(64, 116, 330, '#d9ab74') + line(64, 136, 280, '#d9ab74') +
      `<rect x="58" y="164" width="386" height="154" rx="12" fill="none" stroke="${B}" stroke-width="3" stroke-dasharray="8 8" class="th-p" data-w="0"/>` +
      step(0, `<circle cx="116" cy="222" r="43" fill="${A}" stroke="${K}" stroke-width="5"/><path d="M80 246q36-34 72 0-14 19-36 19t-36-19Z" fill="${K}"/><circle cx="116" cy="210" r="17" fill="${C}" stroke="${K}" stroke-width="4"/>`, 'th-pop') +
      step(1, text(178, 208, 'Your Name', 30) + text(178, 234, 'Owner, Your Business', 17, { c: 'th-b', f: B })) + grow(2, 178, 246, 246, 9, 'url(#th-f)').replace('th-grow', 'th-grow th-new') +
      step(3, `<rect x="178" y="270" width="136" height="38" rx="19" fill="${O}" stroke="${K}" stroke-width="4"/>` + text(246, 295, 'Book a call', 17, { c: 'th-b', a: 'middle', f: '#fff' }) + [0, 1, 2, 3, 4].map((i) => star(334 + i * 22, 289, 11, O, 2.5)).join(''), 'th-pop') +
      pic(p, 'pen', 290, 556, 344) + sum('COPY IT INTO YOUR EMAIL', ['Blank', 'Photo', 'Name', 'Color', 'Ready to send'], 340),
  }),
  // An example count. The code is real and opens the generator.
  'qr-code-generator': (p) => {
    const q = qrcode(0, 'M'); q.addData('https://www.becausemarketing.net/qr-code-generator'); q.make();
    const n = q.getModuleCount(), s = 136 / n, X = 254, Y = 94, part = ['', '', '', ''];
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) part[(r < n / 2 ? 0 : 2) + (c < n / 2 ? 0 : 1)] += `M${(X + c * s).toFixed(2)} ${(Y + r * s).toFixed(2)}h${(s + 0.12).toFixed(2)}v${(s + 0.12).toFixed(2)}h-${(s + 0.12).toFixed(2)}z`;
    return { alt: 'A cheering square fills in with a QR code while two people scan it with their phones. The scan count climbs.', steps: 5, pace: 700,
      body: sun() + pic(p, 'board', 334, 330, 354, '') + part.map((d, i) => `<path class="th-p" data-p="${i}" d="${d}" fill="${K}"/>`).join('') +
        `<g class="th-p" data-p="4"><path d="M130 108 236 66V222Z" fill="${A}" opacity=".5"/><path d="M526 108 418 66V222Z" fill="${A}" opacity=".5"/></g>` + pic(p, 'scan1', 296, 92, 350, '') + pic(p, 'scan2', 296, 568, 350, '') + sum('PEOPLE WHO SCANNED IT', ['0', '1', '12', '48', '96', '127'], 320) };
  },
  'seo-traffic-value-calculator': (p) => {
    const sale = (r: number) => (3000 * (seoCtr(r) - seoCtr(18)) * (1 - 0.3 * SEO.aioCut) * 0.03 * 0.25 * 1500 * 12) / 100, rank = [18, 9, 5, 3, 1], mine = [3, 3, 2, 1, 0], ys = (r: number) => 104 + r * 58;
    return { alt: `A business climbs the search results from number 18 to number 1. Extra sales a year: ${k$(sale(1))}.`, steps: 4,
      body: sun() + box(34, 34, 418, 52, 26) + `<circle cx="66" cy="58" r="10" fill="none" stroke="${K}" stroke-width="5"/><path d="m73 66 9 9" stroke="${K}" stroke-width="6" stroke-linecap="round"/>` + text(98, 66.5, 'best roofer near me', 20, { c: 'th-b' }) +
        [0, 1, 2].map((i) => `<g class="th-m" ${at([-1, 0, 1, 2, 3].map((_, s) => [0, ys(mine[s] <= i ? i + 1 : i)]))}>${box(34, 0, 418, 48, 12, '#e9c695')}${line(106, 13, 170 - i * 24)}${line(106, 29, 250 - i * 30, '#c99a62', 7)}</g>`).join('') +
        `<g class="th-m" ${at(mine.map((r) => [0, ys(r)]))}>${box(22, -4, 442, 56, 14, O)}<rect x="34" y="6" width="62" height="36" rx="10" fill="${K}"/>${text(65, 31, '#1', 20, { a: 'middle', f: '#fff', more: says(rank.map((r) => '#' + r)) })}${text(112, 32, 'Your business', 24, { f: '#fff' })}</g>` +
        pic(p, 'trophy', 322, 556, 350) + sum('EXTRA SALES A YEAR', rank.map((r) => (r < 18 ? `${k$(sale(r))} at #${r}` : '$0'))) };
  },
  // An example score.
  'local-seo-audit': (p) => ({
    alt: 'A magnifying glass walks a neighborhood map and drops four pins: website, Google profile, reviews and listings. The local score climbs to 92.', steps: 4,
    body: sun() + `<path d="M40 66 168 38l132 28 132-28v272l-132 28-132-28L40 338Z" fill="${C}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/><g fill="none" stroke="#e3a868" stroke-width="15"><path d="M43 148 168 122l132 34 129-30M43 268l125-32 132 36 129-34M110 54v272M242 56v266M366 54v270"/></g><path d="M43 214q70-32 125-22t132 10 129-24" fill="none" stroke="${A}" stroke-width="22"/><path d="M168 38v272M300 66v272" stroke="${B}" stroke-width="2.5" opacity=".6"/>` +
      ([[108, 152, 'Website', 124], [330, 146, 'Reviews', 122], [120, 292, 'Google profile', 176], [338, 288, 'Listings', 124]] as [number, number, string, number][]).map(([x, y, t, w], i) => step(i, pin(x, y, 0.95) + `<g transform="translate(${x - w / 2} ${y + 2})">${box(0, 0, w, 32, 16, K)}${text(w / 2, 22, t, 17, { c: 'th-b', a: 'middle', f: '#fff' })}</g>`, 'th-drop')).join('') +
      pic(p, 'mag2', 236, 538, 340) + sum('YOUR LOCAL SCORE', ['0', '24', '51', '70', '92 out of 100']),
  }),
  // An example score.
  'aeo-readiness-score': (p) => ({
    alt: 'Someone asks a friendly robot who to call. It writes an answer and recommends your business.', steps: 4,
    body: sun() + step(0, box(20, 28, 292, 58, 29, A) + text(166, 65, 'Who should I call?', 22, { c: 'th-b', a: 'middle' }), 'th-pop') +
      `<path d="M66 108H384q22 0 22 22v24l40-10-40 34v132q0 22-22 22H66q-22 0-22-22V130q0-22 22-22Z" fill="${C}" stroke="${K}" stroke-width="6" stroke-linejoin="round"/>` + `<g class="th-p" data-w="1"><g fill="${B}"><circle class="th-dot" cx="196" cy="220" r="11"/><circle class="th-dot" cx="226" cy="220" r="11" style="animation-delay:.15s"/><circle class="th-dot" cx="256" cy="220" r="11" style="animation-delay:.3s"/></g></g>` +
      step(1, line(72, 136, 270) + line(72, 156, 306, '#d9ab74') + line(72, 176, 214, '#d9ab74')) + step(2, box(66, 200, 318, 108, 14, O) + text(86, 238, 'Your business', 28, { f: '#fff' }), 'th-pop') + step(3, [0, 1, 2, 3, 4].map((i) => star(102 + i * 34, 274, 16, A, 3.5)).join('') + tick(350, 272, 20), 'th-pop') +
      pic(p, 'robot', 322, 546, 352) + sum('AEO READINESS SCORE', ['?', '30', '55', '78', '92 out of 100']),
  }),
  'google-review-link-generator': (p) => ({
    alt: 'A happy shop owner watches a customer’s phone fill in five stars, one at a time.', steps: 5, pace: 560,
    body: sun() + `<rect x="152" y="16" width="216" height="336" rx="32" fill="${K}" stroke="${C}" stroke-width="4"/><rect x="166" y="32" width="188" height="304" rx="20" fill="${C}"/><rect x="230" y="38" width="60" height="11" rx="5.5" fill="${K}"/>` + pin(260, 130, 0.9) + text(260, 156, 'Your Business', 20, { a: 'middle' }) + text(260, 178, 'How did we do?', 15, { c: 'th-b', a: 'middle', f: B }) +
      [0, 1, 2, 3, 4].map((i) => star(192 + i * 34, 206, 16, '#ecc793', 3) + step(i, star(192 + i * 34, 206, 16, O, 3), 'th-pop')).join('') + step(4, box(184, 238, 152, 48, 10, '#fff6e6') + line(198, 252, 118) + line(198, 268, 84, '#d9ab74') + `<rect x="196" y="298" width="128" height="28" rx="14" fill="${O}" stroke="${K}" stroke-width="3.5"/>` + text(260, 317, 'Post', 15, { c: 'th-b', a: 'middle', f: '#fff' }), 'th-pop') +
      step(4, `<path d="M20 60h104q16 0 16 16v40q0 16-16 16H92l-22 26-2-26H20q-16 0-16-16V76q0-16 16-16Z" fill="${C}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` + text(72, 90, 'Loved', 21, { a: 'middle' }) + text(72, 115, 'it!', 21, { a: 'middle' }), 'th-pop') + pic(p, 'waitress', 330, 500, 352) + sum('ONE LINK, STRAIGHT TO YOUR STARS', ['☆☆☆☆☆', '★☆☆☆☆', '★★☆☆☆', '★★★☆☆', '★★★★☆', '★★★★★'], 400),
  }),
  'local-map-pack-calculator': (p) => {
    const rank = [6, 3, 2, 1], clicks = rank.map((r) => String(Math.round((1500 * mapShare(r)) / 100))), spot: Record<string, number[]> = { g: [84, 336], 1: [330, 212], 2: [168, 256], 3: [492, 280], off: [700, 280] };
    const shop = (n: string, h: number, w: string[]) => `<g class="th-m" ${at(w.map((k) => spot[k]))}>${pic(p, n, h, 0, 0, '')}`;
    const stand = (x: number, y: number, n: string, f: string) => box(x - 80, y, 160, 344 - y, 8, f) + text(x, y + 52, n, 46, { a: 'middle' });
    return { alt: `Your shop climbs the Google Maps winners’ stand from outside the top three to first place. Clicks a month go from ${clicks[0]} to ${last(clicks)}.`, steps: 3, pace: 1100,
      body: sun() + stand(168, 256, '2', C) + stand(330, 212, '1', O) + stand(492, 280, '3', A) + shop('shopB', 112, ['1', '1', '1', '2']) + '</g>' + shop('shopC', 104, ['2', '2', '3', '3']) + '</g>' + `<g class="th-p" data-w="0">${shop('shopC', 92, ['3', 'off', 'off', 'off'])}</g></g>` + shop('shopA', 126, ['g', '3', '2', '1']) + `<g class="th-bob">${pin(0, -124, 1.05, '#e02a12')}</g></g>` + sum('MAP CLICKS A MONTH', clicks) };
  },
  // Only on the free tools page.
  'free-resources': (p) => ({
    alt: 'A cheering toolbox surrounded by marketing tools: a pen, a magnifying glass, a trophy, a projector, a playbook and a calculator.', steps: 6, pace: 380,
    body: sun() + ([['t4', 128, 96, 156], ['calc', 150, 566, 170], ['t0', 124, 226, 122], ['t1', 118, 436, 120], ['t2', 128, 90, 318], ['t3', 128, 580, 334]] as [string, number, number, number][]).map(([n, h, x, y], i) => step(i, pic(p, n, h, x, y, ''), 'th-pop')).join('') + pic(p, 'toolbox', 226, 330, 348) + sum('FREE TOOLS', ['0', '4', '7', '10', '12', '14', String(TOOLS.length)], 240),
  }),
  // Only as still pictures on the free tools page's cards (tool-art/cards), with no tool page of their own.
  backlink: (p) => ({
    alt: 'Two shops joined by a chain link.', steps: 1,
    body: sun() + pic(p, 'shopA', 196, 150, 306, '') + pic(p, 'shopB', 196, 510, 306, '') + `<g fill="none" stroke-linecap="round" transform="rotate(-8 330 176)">${[[284, 0], [352, 0]].map(([x]) => `<rect x="${x - 46}" y="146" width="100" height="58" rx="29" stroke="${K}" stroke-width="24"/><rect x="${x - 46}" y="146" width="100" height="58" rx="29" stroke="${A}" stroke-width="13"/>`).join('')}</g>` + sum('YOUR BUSINESS, LISTED', ['', 'A free link'], 340),
  }),
  call: (p) => ({
    alt: 'Two people on a phone call under a 15 minute clock.', steps: 1,
    body: sun() + pic(p, 'caller', 330, 160, 352, '') + pic(p, 'cust', 330, 500, 352, '') + `<circle cx="330" cy="170" r="84" fill="${C}" stroke="${K}" stroke-width="7"/><path d="M330 170V100A70 70 0 0 1 400 170Z" fill="${O}" stroke="${K}" stroke-width="4" stroke-linejoin="round"/>` + text(330, 222, '15 min', 26, { a: 'middle' }) + sum('TALK TO A STRATEGIST', ['', 'Free'], 300),
  }),
  guide: (p) => ({
    alt: 'The Marketing Strategy Guide.', steps: 1,
    body: sun() + `<g transform="rotate(-6 330 180)"><rect x="205" y="18" width="250" height="322" rx="8" fill="${K}"/><image href="/guides/strategy-guide-cover.webp" x="211" y="24" width="238" height="310"/></g>` + pic(p, 't0', 170, 126, 280, '') + pic(p, 't2', 170, 536, 280, '') + sum('THE FULL PLAYBOOK', ['', 'Free'], 300),
  }),
  blog: (p) => ({
    alt: 'A cheering fountain pen beside an article.', steps: 1,
    body: sun() + box(48, 40, 408, 298, 16) + windowTop(48, 40, 408) + text(76, 122, 'Cheat codes', 36) + line(76, 142, 300, O, 11) + `<rect x="76" y="174" width="142" height="136" rx="12" fill="${O}" stroke="${K}" stroke-width="5"/><path d="M156 188 118 250h26l-8 46 40-62h-27Z" fill="${A}" stroke="${K}" stroke-width="5" stroke-linejoin="round"/>` + [0, 1, 2, 3, 4].map((i) => line(240, 182 + i * 27, [186, 160, 180, 142, 104][i], i ? '#d9ab74' : B)).join('') + pic(p, 'pen', 296, 556, 346, '') + sum('MARKETING CHEAT CODES', ['', 'Use them this week'], 400),
  }),
};
