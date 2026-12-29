// Old Wix URLs that have no direct equivalent in the new site.
// Every other existing URL (pages, /post/*, /blog/categories/*, /portfolio/*) keeps its exact path.
// These are emitted three ways: Astro static redirect pages (GitHub Pages / any static host),
// public/_redirects (Netlify / Cloudflare Pages) and vercel.json, all as 301s.
// The old Wix site (Bcmx) keeps serving pages that need Wix forms and CMS data
// (Coach Laurie's golf log and student tracker). Brandon's /b41n is now the flip book in public/b41n;
// its earlier music universe stays on the Wix subdomain at /b41n, linked from the book's Contents page.
// It lives on its own subdomain; these paths forward there with the same path.
export const WIX_HOST = 'https://pages.becausemarketing.net';
export const wixPaths = ['/recon', '/golf', '/golf-log'];
export const wixPrefixes = ['/coachlaurietracker/'];

export const legacyRedirects = {
  '/blank-1': '/',
  '/v-commerce': '/websites',
  '/v-commerce2': '/websites',
  '/site-remodels': '/websites', // the Wix partner profile still links here
  '/etj': '/portfolio/etj-consulting',
  '/brandon-bain-music': '/about/brandon-bain',
  '/online-reputation': '/services/lead-generation',
  '/home': '/',
  '/strategyguide': '/shop/marketing-strategy-guide',
  '/strategy-guide': '/shop/marketing-strategy-guide', // the guide is a shop download since Dec 25 2026
  // Our own Google review form, made with /google-review-link-generator. Shown in the tool's video.
  '/review': 'https://search.google.com/local/writereview?placeid=ChIJsyqI_iIjQYYRgmChNHs-Hjw',
  ...Object.fromEntries(wixPaths.map((p) => [p, WIX_HOST + p])),
};

// Pattern redirects that only real hosts can do (not GitHub Pages).
export const wildcardRedirects = [
  ['/single-post/*', '/blog'],
  ['/blog/page/*', '/blog'],
  ['/coachlaurietracker/*', WIX_HOST + '/coachlaurietracker/:splat'],
  ['/forum/*', '/blog'],
  ['/blog/tags/*', '/blog'],
  ['/blog/hashtags/*', '/blog'],
  ['/blog/author/*', '/about/brandon-bain'],
  ['/profile/*', '/about'],
  // Links to the guide's PDF in older emails: it's a shop download now.
  ['/guides/because-marketing-strategy-guide.pdf', '/shop/marketing-strategy-guide'],
  ['/email/marketing-strategy-guide.pdf', '/shop/marketing-strategy-guide'],
];
