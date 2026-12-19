// SEO safety net: every URL from the old Wix sitemaps must resolve in the build,
// either as a real page or as a 301 redirect. Run after `npm run build`.
import { existsSync, readFileSync } from 'node:fs';
import { legacyRedirects, wixPrefixes } from '../src/data/redirects.mjs';

const OLD = [
  '/', '/brandon-bain-music', '/etj', '/site-features', '/websites', '/free-resources', '/blog', '/questionnaire',
  '/terms-and-conditions', '/social-media-management-estimator', '/v-commerce', '/happiness-guarantee',
  '/site-design-estimator', '/services', '/brand', '/b41n', '/v-commerce2', '/privacy', '/strategy-guide', '/blank-1',
  '/project-submit-form', '/marketing-roi-calculator', '/spend-calculator',
  '/post/how-to-win-followers-influence-buyers', '/post/ios-14-privacy-impact-on-marketing',
  '/post/6-easy-steps-for-marketing-your-small-business', '/post/how-resources-relate-to-results',
  '/post/the-transference-theory-of-consumer-loyalty', '/post/grow-your-blog-community',
  '/post/relationship-counseling-for-your-business', '/post/get-reviews-like-now',
  '/post/why-you-won-t-implement-cause-marketing', '/post/getting-noticed',
  '/post/the-problem-with-perfect-the-minimally-viable-product', '/post/reciprocal-selling-as-a-cost-of-client-acquisition',
  '/blog/categories/your-community', '/blog/categories/industry-news', '/blog/categories/marketing-strategy',
  '/blog/categories/marketing-cheat-codes', '/blog/categories/getting-started', '/blog/categories/announcements',
  '/portfolio/lakeside', '/portfolio/cowboy-jack',
  '/coachlaurietracker/paityn-schlabach', '/coachlaurietracker/addy-ondracek', '/coachlaurietracker/izzy-gillett',
  '/coachlaurietracker/lexi-gillett', '/coachlaurietracker/keith-russell', '/coachlaurietracker/caroline-rice',
  '/coachlaurietracker/everly-hydock', '/coachlaurietracker/lil-joe-muehlberg',
  '/recon', '/golf', '/golf-log',
  // Also seen in Search Console (Dec 19 2026)
  '/home', '/contact', '/sitemap.xml', '/blog-feed.xml',
];

let kept = 0, redirected = 0;
const missing = [];
let wix = 0;
for (const url of OLD) {
  if (wixPrefixes.some((p) => url.startsWith(p))) { wix++; continue; } // forwarded to the Wix subdomain by 404.astro
  const file = url === '/' ? 'dist/index.html' : url.endsWith('.xml') ? `dist${url}` : `dist${url}.html`;
  if (legacyRedirects[url]) {
    if (!existsSync(file) || !readFileSync(file, 'utf8').includes('http-equiv="refresh"')) missing.push(`${url} (redirect page missing)`);
    else redirected++;
  } else if (existsSync(file)) kept++;
  else missing.push(url);
}
console.log(`Old URLs: ${OLD.length} · kept at same path: ${kept} · 301 redirected: ${redirected} · forwarded to Wix by 404: ${wix}`);
if (missing.length) { console.error('MISSING:\n  ' + missing.join('\n  ')); process.exit(1); }
console.log('All legacy URLs resolve.');
