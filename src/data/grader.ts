// Website grader (/website-grader). Google's PageSpeed Insights runs the check in the visitor's browser;
// this file turns its answer into four plain-English scores and a list of fixes.
// forms/Code.gs keeps a copy of AREAS and GRADE_FIXES for the emailed report. Change both together.
export type AreaId = 'speed' | 'search' | 'ease' | 'trust';
export const AREAS: { id: AreaId; label: string; cat: string; w: number; about: string }[] = [
  { id: 'speed', label: 'Speed on phones', cat: 'performance', w: 35, about: 'How fast your page shows up on a phone' },
  { id: 'search', label: 'Search basics', cat: 'seo', w: 30, about: 'Whether Google can read and list your page' },
  { id: 'ease', label: 'Ease of use', cat: 'accessibility', w: 20, about: 'Whether everyone can read it and tap the right thing' },
  { id: 'trust', label: 'Trust & security', cat: 'best-practices', w: 15, about: 'Whether browsers treat it as safe and healthy' },
];

export const GRADES = [
  { min: 90, g: 'A', label: 'On fire.', note: 'Your site is in great shape. Keep it that way as you add pages and pictures.' },
  { min: 80, g: 'B', label: 'Hot, with a few cold spots.', note: 'A solid site. A few fixes would put it ahead of most local rivals.' },
  { min: 70, g: 'C', label: 'Warm, but not burning.', note: 'Your site works, but it’s giving some visitors a reason to leave.' },
  { min: 60, g: 'D', label: 'Smoldering.', note: 'Visitors and Google are both running into problems. The fixes below come first.' },
  { min: 0, g: 'F', label: 'Needs a spark.', note: 'Your site is likely costing you customers. Start with the fixes below.' },
];
export const gradeFor = (score: number) => GRADES.find((x) => score >= x.min)!;

/** Most important first. `id` is the Lighthouse audit that triggers it. */
export const GRADE_FIXES: { id: string; area: AreaId; t: string; d: string }[] = [
  { id: 'is-crawlable', area: 'search', t: 'Google is blocked from this page', d: 'A setting tells search engines to skip it. Turn that off or the page won’t show up in search.' },
  { id: 'is-on-https', area: 'trust', t: 'The page isn’t fully secure', d: 'Browsers warn visitors when a site isn’t secure. Install an SSL certificate and load everything over https.' },
  { id: 'viewport-insight', area: 'speed', t: 'The page isn’t set up for phones', d: 'It loads like a shrunken desktop page. Most sites need a responsive redesign to fix this properly.' },
  { id: 'largest-contentful-paint', area: 'speed', t: 'Your main content is slow to appear', d: 'Aim for 2.5 seconds or less on a phone. Lighter pictures and fewer add-ons usually help most.' },
  { id: 'document-title', area: 'search', t: 'The page has no title', d: 'The title is the headline Google shows. Write one that says what you do and where.' },
  { id: 'meta-description', area: 'search', t: 'There’s no search description', d: 'Add one or two sentences that tell searchers why to click your page.' },
  { id: 'http-status-code', area: 'search', t: 'The page returns an error', d: 'Google may drop pages that answer with an error code. Have your web host or developer fix it.' },
  { id: 'total-blocking-time', area: 'speed', t: 'Taps feel stuck while it loads', d: 'Scripts are keeping the phone busy. Remove chat boxes, trackers and plugins you don’t use.' },
  { id: 'cumulative-layout-shift', area: 'speed', t: 'The page jumps around as it loads', d: 'Save space for pictures and banners so people don’t tap the wrong thing.' },
  { id: 'image-delivery-insight', area: 'speed', t: 'Pictures are heavier than they need to be', d: 'Resize them to fit the page and save them as WebP or AVIF.' },
  { id: 'render-blocking-insight', area: 'speed', t: 'Files are holding up the first view', d: 'Load styles and scripts that aren’t needed right away after the page appears.' },
  { id: 'server-response-time', area: 'speed', t: 'Your web host is slow to answer', d: 'Turn on caching or move to a faster host.' },
  { id: 'unused-javascript', area: 'speed', t: 'The page loads code it doesn’t use', d: 'Old plugins and themes are common causes. Remove what you don’t need.' },
  { id: 'color-contrast', area: 'ease', t: 'Some text is hard to read', d: 'Make the text darker or the background lighter so it reads in bright sun.' },
  { id: 'target-size', area: 'ease', t: 'Buttons or links are too small to tap', d: 'Make them bigger and leave space between them.' },
  { id: 'label', area: 'ease', t: 'Form boxes are missing labels', d: 'Label each box so people, screen readers and autofill know what goes in it.' },
  { id: 'image-alt', area: 'search', t: 'Pictures are missing descriptions', d: 'Add short alt text. It helps Google Images and people who use screen readers.' },
  { id: 'link-text', area: 'search', t: 'Links say things like “click here”', d: 'Say where each link goes, so Google and visitors know what’s behind it.' },
  { id: 'crawlable-anchors', area: 'search', t: 'Google can’t follow some links', d: 'Rebuild those links as normal web links so Google can find the pages behind them.' },
  { id: 'robots-txt', area: 'search', t: 'Your robots.txt file has errors', d: 'This file tells search engines where they can go. Fix it so they don’t guess.' },
  { id: 'canonical', area: 'search', t: 'The page points Google to the wrong address', d: 'Fix the canonical tag so Google lists the page you want.' },
  { id: 'link-name', area: 'ease', t: 'Some links have no name', d: 'Icon links need hidden text that says where they go, like “Facebook”.' },
  { id: 'button-name', area: 'ease', t: 'Some buttons have no name', d: 'Icon buttons need hidden text that says what they do, like “Open menu”.' },
  { id: 'meta-viewport', area: 'ease', t: 'Visitors can’t zoom in', d: 'The page blocks pinch to zoom. Allow it, so people can enlarge small text.' },
  { id: 'html-has-lang', area: 'ease', t: 'The page doesn’t say what language it’s in', d: 'It’s a one-word fix in the page’s code that helps screen readers and translators.' },
  { id: 'heading-order', area: 'ease', t: 'Headings are out of order', d: 'Use headings like an outline, so screen readers can follow along.' },
  { id: 'errors-in-console', area: 'trust', t: 'Something on the page is failing', d: 'The browser logged errors. A form, map or tracker may be broken, so have a developer look.' },
  { id: 'third-party-cookies', area: 'trust', t: 'Outside companies are setting cookies', d: 'Check which add-ons track your visitors and remove the ones you don’t need.' },
  { id: 'deprecations', area: 'trust', t: 'The page uses outdated code', d: 'Browsers will stop supporting it. Update your theme and plugins.' },
  { id: 'image-aspect-ratio', area: 'trust', t: 'Some pictures look stretched', d: 'Upload them in the shape they’re shown in.' },
  { id: 'image-size-responsive', area: 'trust', t: 'Some pictures look blurry', d: 'Upload sharper versions for today’s phone screens.' },
];

interface Audit { score: number | null; numericValue?: number; metricSavings?: Record<string, number>; details?: any }
export interface Lighthouse { finalDisplayedUrl?: string; finalUrl?: string; runtimeError?: { code: string }; categories: Record<string, { score: number | null }>; audits: Record<string, Audit> }

/** "Example.com/shop?x=1" becomes "https://example.com/shop". Returns null for anything that isn't a public web address. */
export function cleanUrl(raw: string): string | null {
  const s = raw.trim();
  if (!s || /[\s@]/.test(s)) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    if (!/^([a-z0-9-]+\.)+[a-z][a-z0-9-]+$/i.test(url.hostname) || url.port) return null;
    return url.origin + url.pathname;
  } catch { return null; }
}

const fails = (id: string, a?: Audit) => {
  if (!a || a.score === null || a.score === undefined || a.score >= 0.9) return false;
  // These can be flagged when fixing them would save next to nothing.
  if (/^(image-delivery-insight|render-blocking-insight|server-response-time|unused-javascript)$/.test(id)) {
    const m = a.metricSavings || {};
    return Math.max(m.FCP || 0, m.LCP || 0, m.TBT || 0) >= 100;
  }
  return true;
};

export function grade(lh: Lighthouse) {
  const areas = AREAS.map((a) => ({ ...a, score: Math.round((lh.categories[a.cat]?.score ?? NaN) * 100) }));
  if (areas.some((a) => Number.isNaN(a.score))) return null;
  const score = Math.round(areas.reduce((t, a) => t + a.score * a.w, 0) / 100);
  const fixes = GRADE_FIXES.filter((f) => fails(f.id, lh.audits[f.id]));
  const shot = lh.audits['final-screenshot']?.details?.data;
  return {
    score, areas, fixes,
    lcp: lh.audits['largest-contentful-paint']?.numericValue,
    shot: typeof shot === 'string' && shot.startsWith('data:image/') ? shot : '',
  };
}
