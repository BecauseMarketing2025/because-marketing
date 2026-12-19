// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';
import { legacyRedirects } from './src/data/redirects.mjs';

// Blog categories with no posts are noindexed, so keep them out of the sitemap too.
const usedCategories = new Set(
  readdirSync('./src/content/blog').flatMap((f) => {
    const m = readFileSync(`./src/content/blog/${f}`, 'utf8').match(/^categories:\s*\[(.*)\]/m);
    return m ? m[1].split(',').map((c) => c.trim().replace(/["']/g, '')).filter(Boolean) : [];
  })
);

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
        if (/\/(404|thank-you|hero-match|services-story)(\/|$)/.test(page)) return false;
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
        return item;
      },
    }),
  ],
});
