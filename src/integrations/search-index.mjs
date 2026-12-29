// Site search index. After every build this reads the finished pages and writes dist/search/index.json plus a small
// thumbnail per page, so new articles, products and pages are searchable with no manual step and no outside service.
// Pages marked noindex and redirect pages are left out. The search box itself is components/Search.astro.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cpus } from 'node:os';
import sharp from 'sharp';

const TOOLS = /(calculator|estimator|-finder|-score|-designer|-number-spell|-audit)$/;
const kindOf = (path) =>
  path.startsWith('/shop') ? 'shop'
  : /^\/(post\/|blog)/.test(path) ? 'article'
  : path.startsWith('/portfolio') ? 'work'
  : /^\/(services|industries|brand$|websites$|site-features$)/.test(path) ? 'service'
  : TOOLS.test(path) || path === '/free-resources' ? 'tool'
  : path.endsWith('-marketing-agency') || path === '/houston-areas-we-serve' ? 'area'
  : 'page';
// Only these pages open with a picture of their subject. The rest show an icon, articles too: their covers are mostly words.
const hasPicture = (path) => /^\/(shop|portfolio|about)\//.test(path) || path.endsWith('-marketing-agency');

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x?[\da-f]+|\w+);/gi, (all, e) =>
  e[0] === '#' ? String.fromCodePoint(/^#x/i.test(e) ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENTITIES[e] ?? all);
const text = (html) => decode(html.replace(/<(style|script|svg)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

const walk = (dir, at = '') => readdirSync(join(dir, at), { withFileTypes: true }).flatMap((f) =>
  f.isDirectory() ? walk(dir, `${at}${f.name}/`) : f.name.endsWith('.html') ? [at + f.name] : []);

function read(html, path) {
  const main = html.match(/<main\b[\s\S]*<\/main>/)?.[0] ?? '';
  const full = text(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '');
  const title = path === '/' ? 'Home' : full.replace(/\s*\|\s*(Because Marketing|Marketing Blog)\b.*$/, '');
  const prices = path.startsWith('/shop/')
    ? [...html.matchAll(/"price":"?(\d+(?:\.\d+)?)/g)].map((m) => +m[1])
    : [];
  const img = hasPicture(path) ? main.match(/<img\b[^>]*>/)?.[0] : null;
  const smallest = img?.match(/srcset="([^"\s]+)/)?.[1] ?? img?.match(/\ssrc="([^"]+)/)?.[1];
  return {
    path, title, img: smallest && decode(smallest),
    description: decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''),
    headings: [...main.matchAll(/<(h[1-3]|summary)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => text(m[2])).filter(Boolean),
    price: prices.length ? Math.min(...prices) : undefined,
    from: new Set(prices).size > 1,
  };
}

export default function searchIndex() {
  let base = '';
  return {
    name: 'because-search-index',
    hooks: {
      'astro:config:done': ({ config }) => { base = config.base.replace(/\/$/, ''); },
      'astro:build:done': async ({ dir, logger }) => {
        const dist = fileURLToPath(dir);
        const pages = walk(dist).flatMap((file) => {
          const html = readFileSync(join(dist, file), 'utf8');
          if (/<meta name="robots" content="[^"]*noindex/.test(html) || html.includes('http-equiv="refresh"')) return [];
          return [read(html, '/' + file.replace(/(^|\/)index\.html$|\.html$/, ''))];
        });
        // Headings shared by many pages ("Ready to catch fire?") say nothing about any one of them.
        const uses = new Map();
        for (const p of pages) for (const h of new Set(p.headings)) uses.set(h, (uses.get(h) ?? 0) + 1);

        mkdirSync(join(dist, 'search'), { recursive: true });
        const queue = pages.filter((p) => p.img);
        await Promise.all(cpus().map(async () => {
          for (let p; (p = queue.shift());) {
            const src = join(dist, p.img.slice(base.length));
            if (!existsSync(src)) { logger.warn(`${p.path}: no thumbnail, ${p.img} is missing`); continue; }
            p.thumb = p.path.slice(1).replaceAll('/', '--');
            await sharp(src).resize(144, 144, { fit: p.path.startsWith('/shop/') ? 'inside' : 'cover' }).webp({ quality: 72 }).toFile(join(dist, 'search', `${p.thumb}.webp`));
          }
        }));

        const index = pages.map((p) => ({
          u: p.path, k: kindOf(p.path), t: p.title, d: p.description,
          h: [...new Set(p.headings)].filter((h) => h !== p.title && uses.get(h) <= 6).join(' · ') || undefined,
          i: p.thumb, p: p.price, f: p.from || undefined,
        }));
        writeFileSync(join(dist, 'search/index.json'), JSON.stringify(index));
        logger.info(`${index.length} pages searchable`);
      },
    },
  };
}
