// Local SEO audit (/local-seo-audit). Three sources feed one score out of 100:
//   'page'  = our own check of the visitor's website (forms/Audit.gs auditScan_, because a browser can't read another site)
//   'speed' = Google PageSpeed Insights, run in the visitor's browser like the website grader
//   'ask'   = a yes-or-no question, for things only a paid service could look up
// The points are our own judgment of what matters for local search, not Google's formula, and the page says so.
// forms/Audit.gs keeps a copy of AREAS and CHECKS for the emailed report. Change both together.
import type { Lighthouse } from './grader';

export type AreaId = 'profile' | 'reviews' | 'website' | 'phones' | 'listings';
export type CheckId = 'claimed' | 'category' | 'complete' | 'active' | 'count' | 'fresh' | 'reply'
  | 'open' | 'title' | 'heading' | 'servicepage' | 'tap' | 'place' | 'schema' | 'secure' | 'mobile' | 'speed' | 'same' | 'listed';
/** 1 = good, 0.5 = partly there, 0 = missing. No entry = not checked, so it doesn't count either way. */
export type Marks = Partial<Record<CheckId, 0 | 0.5 | 1>>;

export const AREAS: { id: AreaId; label: string; help: { href: string; label: string } }[] = [
  { id: 'profile', label: 'Google Business Profile', help: { href: '/services/seo', label: 'SEO Services' } },
  { id: 'reviews', label: 'Google reviews', help: { href: '/services/seo', label: 'SEO Services' } },
  { id: 'website', label: 'Your website', help: { href: '/services/seo', label: 'SEO Services' } },
  { id: 'phones', label: 'On a phone', help: { href: '/services/website-redesign', label: 'Website Redesign' } },
  { id: 'listings', label: 'Other listings', help: { href: '/services/seo', label: 'SEO Services' } },
];

type Check = {
  id: CheckId; area: AreaId; w: number; from: 'page' | 'speed' | 'ask';
  /** Name in the full list. */ name: string;
  /** The question. On a 'page' check it's asked only when we couldn't read the website. */ q?: string; hint?: string;
  /** The fix, most useful advice first. */ t: string; d: string;
  more?: { href: string; label: string };
};
export const CHECKS: Check[] = [
  { id: 'claimed', area: 'profile', w: 10, from: 'ask', name: 'Profile claimed and verified',
    q: 'Have you claimed and verified your Google Business Profile?', hint: 'It’s the box with your hours, photos and reviews on Google Maps.',
    t: 'Claim your Google Business Profile', d: 'It’s free, and it’s how you get onto Google Maps. Add or claim your business at business.google.com, then verify it.' },
  { id: 'category', area: 'profile', w: 8, from: 'ask', name: 'Main category matches your main service',
    q: 'Is its main category your main service?', hint: 'For example “Plumber”, not “Contractor”.',
    t: 'Set the right main category', d: 'Your main category tells Google which searches you belong in. Pick the closest match to the work you want most.' },
  { id: 'complete', area: 'profile', w: 7, from: 'ask', name: 'Profile filled in completely',
    q: 'Are your hours, services, description and photos all filled in?',
    t: 'Fill in every part of your profile', d: 'Add your hours, each service you offer, a description, your service area and at least ten real photos.' },
  { id: 'active', area: 'profile', w: 5, from: 'ask', name: 'Photo or post in the last month',
    q: 'Have you added a photo or post to it in the last month?',
    t: 'Post to your profile every month', d: 'A fresh job photo or a short update shows customers you’re open and busy.' },
  { id: 'count', area: 'reviews', w: 7, from: 'ask', name: 'More than 20 Google reviews',
    q: 'Do you have more than 20 Google reviews?',
    t: 'Get past 20 Google reviews', d: 'Ask every customer the day you finish, with a link that opens your review form.', more: { href: '/google-review-link-generator', label: 'Make your free review link' } },
  { id: 'fresh', area: 'reviews', w: 7, from: 'ask', name: 'New review in the last month',
    q: 'Did you get a new one in the last month?',
    t: 'Keep new reviews coming', d: 'A steady few each month looks better to customers than a big batch from two years ago. Make asking part of every job.', more: { href: '/google-review-link-generator', label: 'Make your free review link' } },
  { id: 'reply', area: 'reviews', w: 6, from: 'ask', name: 'Replies to most reviews',
    q: 'Do you reply to most of them?',
    t: 'Reply to your reviews', d: 'Thank the good ones and answer the bad ones calmly. Future customers read your replies too.' },
  { id: 'open', area: 'website', w: 4, from: 'page', name: 'Google is allowed to list your page',
    t: 'Google is blocked from your page', d: 'A setting tells search engines to skip it. Until that’s turned off, the page won’t show up in search.' },
  { id: 'title', area: 'website', w: 7, from: 'page', name: 'Page title names your service and city',
    q: 'Does your home page title name your service and your city?', hint: 'The title is the text on the browser tab and the blue headline on Google.',
    t: 'Put your service and city in your page title', d: 'The title is the headline Google shows. Say what you do and where, then your business name.' },
  { id: 'heading', area: 'website', w: 5, from: 'page', name: 'Main heading names your service and city',
    q: 'Does the big headline on your home page say what you do and where?',
    t: 'Say what you do and where in your main heading', d: 'Visitors and Google both read the big headline first. A slogan alone doesn’t tell them they’re in the right place.' },
  { id: 'servicepage', area: 'website', w: 4, from: 'page', name: 'A page for your main service',
    q: 'Does your main service have its own page?',
    t: 'Give your main service its own page', d: 'One page about one service answers a search better than a list of everything you do. Link to it from your menu.' },
  { id: 'tap', area: 'website', w: 4, from: 'page', name: 'Phone number people can tap',
    q: 'Can people tap your phone number to call you?',
    t: 'Make your phone number tap to call', d: 'Put your number at the top of every page as a real phone link, so one tap starts the call.' },
  { id: 'place', area: 'website', w: 4, from: 'page', name: 'Address or service area on the site',
    q: 'Does your site show your address or the areas you serve?',
    t: 'Show your address or service area', d: 'List your address, or name the cities you serve if you go to your customers. The bottom of every page is a good spot.' },
  { id: 'schema', area: 'website', w: 3, from: 'page', name: 'Local business code for search engines',
    t: 'Add local business code to your site', d: 'It’s called schema markup. It spells out your business type, phone and address for search engines and AI tools. Your web person can add it.' },
  { id: 'secure', area: 'website', w: 2, from: 'page', name: 'Secure address (https)',
    t: 'Make your site secure', d: 'Browsers warn visitors about sites without https. Most web hosts turn it on for free.' },
  { id: 'mobile', area: 'phones', w: 4, from: 'speed', name: 'Built for phones',
    t: 'Set your site up for phones', d: 'It loads like a shrunken desktop page. Most local searches lead to a phone screen, so this usually calls for a redesign.', more: { href: '/services/website-redesign', label: 'See website redesign' } },
  { id: 'speed', area: 'phones', w: 6, from: 'speed', name: 'Loads quickly on a phone',
    t: 'Speed up your site on phones', d: 'Smaller pictures and fewer add-ons usually help most.', more: { href: '/website-grader', label: 'Get the speed details' } },
  { id: 'same', area: 'listings', w: 4, from: 'ask', name: 'Same name, address and phone everywhere',
    q: 'Are your name, address and phone the same on Google, Facebook and your website?',
    t: 'Match your name, address and phone everywhere', d: 'Old numbers and addresses send customers to the wrong place. Pick one version and fix every listing to match.' },
  { id: 'listed', area: 'listings', w: 3, from: 'ask', name: 'On Apple Maps, Bing and Yelp',
    q: 'Are you listed on Apple Maps, Bing and Yelp too?',
    t: 'Get on Apple Maps, Bing and Yelp', d: 'All three are free to claim. iPhones use Apple Maps, and some AI tools use Bing.', more: { href: '/google-review-link-generator#directory', label: 'Get a free listing on our site too' } },
];

export const LEVELS = [
  { min: 85, label: 'On fire.', note: 'Your local basics are in great shape. Keep the reviews and photos coming.' },
  { min: 70, label: 'Hot, with a few cold spots.', note: 'You’ve done most of the work. A few fixes would finish the job.' },
  { min: 50, label: 'Warm, but not burning.', note: 'Customers can find you, but you’re leaving easy points on the table.' },
  { min: 30, label: 'Smoldering.', note: 'Some of the basics are missing. The first few fixes are free and make the biggest difference.' },
  { min: 0, label: 'Needs a spark.', note: 'Local customers will have a hard time finding you. Start at the top of this list.' },
];
export const levelFor = (score: number) => LEVELS.find((l) => score >= l.min)!;

/** What auditScan_ sends back. */
export type Scan = {
  ok: true; /** Next to no text to read, so only the title, code and address count. */ thin: boolean; secure: boolean; open: boolean; title: string; titleService: boolean; titleCity: boolean;
  h1: string; h1Service: boolean; h1City: boolean; servicePage: boolean;
  phone: 'tap' | 'text' | ''; place: 'yes' | 'city' | ''; schema: 'local' | 'some' | '';
} | { ok: false; why: 'bad' | 'busy' | 'closed' };

const both = (a: boolean, b: boolean) => (a && b ? 1 : a || b ? 0.5 : 0);
export const scanMarks = (s: Scan): Marks => (!s.ok ? {} : {
  open: s.open ? 1 : 0, secure: s.secure ? 1 : 0,
  title: both(s.titleService, s.titleCity),
  ...(!s.thin && {
    heading: both(s.h1Service, s.h1City),
    servicepage: s.servicePage ? 1 : 0,
    tap: s.phone === 'tap' ? 1 : s.phone ? 0.5 : 0,
    place: s.place === 'yes' ? 1 : s.place ? 0.5 : 0,
  }),
  schema: s.schema === 'local' ? 1 : s.schema ? 0.5 : 0,
} as Marks);
export function speedMarks(lh: Lighthouse): Marks {
  const m: Marks = {}, perf = lh.categories.performance?.score, view = lh.audits['viewport-insight']?.score, crawl = lh.audits['is-crawlable']?.score;
  if (typeof perf === 'number') m.speed = perf >= 0.7 ? 1 : perf >= 0.4 ? 0.5 : 0;
  // No score here means Google found nothing wrong.
  if (lh.audits['viewport-insight']) m.mobile = view === 0 ? 0 : 1;
  if (typeof crawl === 'number') m.open = crawl >= 0.9 ? 1 : 0;
  return m;
}

/** Without a claimed profile the other three profile answers can't be yes. */
export const NEEDS_PROFILE: CheckId[] = ['category', 'complete', 'active'];

/** `none`: they said they have no profile, rather than "not sure", so its three follow-ups fold into one fix. */
export function audit(marks: Marks, none = false) {
  const m: Marks = { ...marks };
  const known = CHECKS.filter((c) => m[c.id] !== undefined);
  const sum = (list: Check[]) => {
    const max = list.reduce((t, c) => t + c.w, 0);
    return max ? Math.round((list.reduce((t, c) => t + c.w * m[c.id]!, 0) / max) * 100) : null;
  };
  const total = known.reduce((t, c) => t + c.w, 0);
  // A page Google can't list outranks everything else; after that, whatever loses the most points.
  const fixes = known.filter((c) => m[c.id]! < 1 && !(none && NEEDS_PROFILE.includes(c.id)))
    .map((c) => {
      const lost = c.w * (1 - m[c.id]!) + (c.id === 'claimed' && none ? CHECKS.filter((x) => NEEDS_PROFILE.includes(x.id)).reduce((t, x) => t + x.w, 0) : 0);
      return { ...c, mark: m[c.id]!, gain: Math.max(1, Math.round((lost / total) * 100)) };
    }).sort((a, b) => Number(b.id === 'open') - Number(a.id === 'open') || b.gain - a.gain);
  return {
    score: sum(known) ?? 0, marks: m, fixes,
    areas: AREAS.map((a) => ({ ...a, score: sum(known.filter((c) => c.area === a.id)) })),
  };
}
