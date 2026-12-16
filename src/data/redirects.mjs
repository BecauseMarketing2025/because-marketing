// Old Wix URLs that have no direct equivalent in the new site.
// Every other existing URL (pages, /post/*, /blog/categories/*, /portfolio/*) keeps its exact path.
// These are emitted three ways: Astro static redirect pages (GitHub Pages / any static host),
// public/_redirects (Netlify / Cloudflare Pages) and vercel.json, all as 301s.
export const legacyRedirects = {
  '/blank-1': '/',
  '/v-commerce': '/websites',
  '/v-commerce2': '/websites',
  '/etj': '/portfolio',
  '/b41n': '/about',
  '/brandon-bain-music': '/about',
  '/online-reputation': '/services/lead-generation',
  '/home': '/',
  '/contact': '/project-submit-form',
  '/coachlaurietracker/paityn-schlabach': '/',
  '/coachlaurietracker/addy-ondracek': '/',
  '/coachlaurietracker/izzy-gillett': '/',
  '/coachlaurietracker/lexi-gillett': '/',
  '/coachlaurietracker/keith-russell': '/',
  '/coachlaurietracker/caroline-rice': '/',
  '/coachlaurietracker/everly-hydock': '/',
  '/coachlaurietracker/lil-joe-muehlberg': '/',
};

// Pattern redirects that only real hosts can do (not GitHub Pages).
export const wildcardRedirects = [
  ['/single-post/*', '/blog'],
  ['/blog/page/*', '/blog'],
  ['/coachlaurietracker/*', '/'],
  ['/forum/*', '/blog'],
];
