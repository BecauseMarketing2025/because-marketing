// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import searchIndex from './src/integrations/search-index.mjs';
import { legacyRedirects } from './src/data/redirects.mjs';

// Blog categories with no posts are noindexed, so keep them out of the sitemap too.
const usedCategories = new Set(
  readdirSync('./src/content/blog').flatMap((f) => {
    const m = readFileSync(`./src/content/blog/${f}`, 'utf8').match(/^categories:\s*\[(.*)\]/m);
    return m ? m[1].split(',').map((c) => c.trim().replace(/["']/g, '')).filter(Boolean) : [];
  })
);

// lastmod for the sitemap: Google uses it to decide what to recrawl (it ignores changefreq/priority).
// Only posts and the pages that list them get one, from the post's own `updated`/`date`,
// so the value is always true rather than the build time.
const postDates = Object.fromEntries(
  readdirSync('./src/content/blog').map((f) => {
    const src = readFileSync(`./src/content/blog/${f}`, 'utf8');
    const d = (src.match(/^updated:\s*["']?([^"'\n]+)/m) || src.match(/^date:\s*["']?([^"'\n]+)/m))?.[1];
    const cats = src.match(/^categories:\s*\[(.*)\]/m)?.[1].split(',').map((c) => c.trim().replace(/["']/g, '')).filter(Boolean) ?? [];
    return [f.replace(/\.mdx?$/, ''), { date: d ? new Date(d) : null, cats }];
  })
);
// The social feed changes when a post is added to it (newest first).
const socialDate = JSON.parse(readFileSync('./src/data/social.json', 'utf8'))[0]?.postedAt;
const newest = (list) => list.filter(Boolean).reduce((a, b) => (b > a ? b : a), null);
function lastmodFor(path) {
  const post = path.match(/^\/post\/([^/]+)$/);
  if (post) return postDates[post[1]]?.date ?? null;
  if (path === '/social') return socialDate ? new Date(socialDate) : null;
  if (path === '/blog') return newest(Object.values(postDates).map((p) => p.date));
  const cat = path.match(/^\/blog\/categories\/([^/]+)$/);
  if (cat) return newest(Object.values(postDates).filter((p) => p.cats.includes(cat[1])).map((p) => p.date));
  return null;
}

// Production lives at the root of www.becausemarketing.net.
// Preview builds (GitHub Pages) set DEPLOY_SITE + DEPLOY_BASE so links resolve under /because-marketing/.
const site = process.env.DEPLOY_SITE || 'https://www.becausemarketing.net';
const base = process.env.DEPLOY_BASE || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  compressHTML: true,
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  redirects: Object.fromEntries(
    Object.entries(legacyRedirects).map(([from, to]) => [from, { status: 301, destination: to }])
  ),
  integrations: [
    sitemap({
      filter: (page) => {
        if (/\/(404|thank-you|order-received|hero-match|services-story|strategy-guide-live|hub|email-signature-designer)(\/|$)/.test(page)) return false;
        const cat = page.match(/\/blog\/categories\/([^/]+)/);
        return !cat || usedCategories.has(cat[1]);
      },
      changefreq: 'weekly',
      priority: 0.7,
      serialize(item) {
        const path = new URL(item.url).pathname.replace(base.replace(/\/$/, ''), '') || '/';
        if (path === '/' ) item.priority = 1.0;
        else if (/^\/(services|websites|brand|portfolio|about)/.test(path)) item.priority = 0.9;
        else if (/calculator|estimator/.test(path)) item.priority = 0.8;
        const mod = lastmodFor(path);
        if (mod && !isNaN(mod)) item.lastmod = mod.toISOString();
        return item;
      },
    }),
    searchIndex(),
  ],
});
