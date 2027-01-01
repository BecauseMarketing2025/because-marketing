// All calculator assumptions live here so they can be tuned without touching page code.
// These are general planning tools built on common benchmarks, not Because Marketing pricing.

export const SPEND = {
  // Share of revenue businesses typically put into marketing, by stage.
  ages: [
    { id: 'startup', label: 'Under 2 years', pct: [10, 16] },
    { id: 'growing', label: '2–5 years', pct: [7, 11] },
    { id: 'established', label: '5+ years', pct: [4, 7] },
  ],
  saturation: [
    { id: 'low', label: 'Wide open', mult: 0.85 },
    { id: 'medium', label: 'Competitive', mult: 1 },
    { id: 'high', label: 'Saturated', mult: 1.25 },
  ],
  wordOfMouth: [
    { id: 'most', label: 'Most of it', mult: 0.8 },
    { id: 'some', label: 'Some', mult: 1 },
    { id: 'little', label: 'Very little', mult: 1.15 },
  ],
  // Growth target scales the budget: 0% growth ≈ maintenance spend, 20% ≈ the benchmark, more costs more.
  growth: { atZero: 0.6, perPoint: 0.025, maxMult: 2.6 },
  maxPct: 35,
  split: {
    startup: { 'Brand & website': 30, 'Search (SEO + Google)': 25, 'Paid social & ads': 20, 'Content & social': 15, 'Email, CRM & tools': 10 },
    growing: { 'Brand & website': 15, 'Search (SEO + Google)': 30, 'Paid social & ads': 27, 'Content & social': 18, 'Email, CRM & tools': 10 },
    established: { 'Brand & website': 12, 'Search (SEO + Google)': 28, 'Paid social & ads': 28, 'Content & social': 17, 'Email, CRM & tools': 15 },
  } as Record<string, Record<string, number>>,
};

// ---------- Where should my marketing dollars go? ----------
export const CHANNELS: Record<string, { name: string; what: string }> = {
  seo: { name: 'SEO', what: 'Rank for what people already search. Slow to start, cheapest leads long term.' },
  ppc: { name: 'Google Ads', what: 'Show up the moment someone searches, starting tomorrow.' },
  gbp: { name: 'Google Business & reviews', what: 'Win the map pack with a complete profile and steady reviews.' },
  social: { name: 'Organic social', what: 'Stay top of mind and give people a reason to share you.' },
  socialAds: { name: 'Social ads (Meta, TikTok)', what: 'Put your offer in front of the right people before they search.' },
  mail: { name: 'Direct mail', what: 'Postcards to the exact neighborhoods you serve.' },
  billboard: { name: 'Billboards & outdoor', what: 'Big local awareness. Best when you already convert well.' },
  email: { name: 'Email & SMS', what: 'Turn past customers into repeat and referral business.' },
  referral: { name: 'Referral program', what: 'Reward the customers who already love you for bringing friends.' },
  video: { name: 'Video & YouTube', what: 'Show the product, the process and the people. Builds trust fast.' },
  linkedin: { name: 'LinkedIn & outbound', what: 'Reach decision makers directly with content and outreach.' },
  website: { name: 'Website upgrade', what: 'Every other channel lands here. Fix the bucket before pouring.' },
};

type Q = { id: string; q: string; options: { label: string; w: Record<string, number>; why?: string }[] };
export const FINDER: Q[] = [
  { id: 'sell', q: 'What do you sell?', options: [
    { label: 'Local service', w: { gbp: 4, seo: 3, ppc: 3, mail: 1, referral: 1 }, why: 'Local service buyers search and pick from the map.' },
    { label: 'Storefront or restaurant', w: { gbp: 4, social: 3, socialAds: 2, mail: 2, billboard: 1, email: 1 }, why: 'Walk-in businesses win on maps, social proof and nearby awareness.' },
    { label: 'B2B', w: { linkedin: 4, seo: 3, email: 2, video: 1, website: 1 }, why: 'Business buyers research, so content and direct reach matter.' },
    { label: 'Online store', w: { socialAds: 4, email: 4, seo: 2, ppc: 2, social: 1 }, why: 'E-commerce lives on paid social, search and repeat email.' },
    { label: 'High-ticket project', w: { seo: 3, video: 3, referral: 3, ppc: 2, website: 2 }, why: 'Big purchases need trust: proof, video and referrals.' },
  ] },
  { id: 'buy', q: 'How do customers decide?', options: [
    { label: 'Urgent: they need it now', w: { ppc: 4, gbp: 3, seo: 2 }, why: 'Urgent buyers call whoever shows up first in search.' },
    { label: 'They compare options', w: { seo: 3, website: 2, video: 2, gbp: 1, email: 1 }, why: 'Comparison shoppers read reviews, pages and videos.' },
    { label: 'Impulse or discovery', w: { socialAds: 4, social: 3, video: 1 }, why: 'Discovery purchases start in the feed, not the search bar.' },
    { label: 'Long relationship', w: { email: 3, linkedin: 2, referral: 3, video: 1 }, why: 'Long sales cycles are won by staying in touch.' },
  ] },
  { id: 'area', q: 'Where are your customers?', options: [
    { label: 'A few miles around me', w: { gbp: 3, mail: 3, social: 1 }, why: 'A tight radius is perfect for maps and postcards.' },
    { label: 'Across the metro', w: { ppc: 2, billboard: 2, seo: 1, socialAds: 1, mail: 1 } },
    { label: 'Statewide or regional', w: { seo: 2, ppc: 2, socialAds: 2 } },
    { label: 'Nationwide', w: { seo: 3, socialAds: 2, email: 1, video: 1, mail: -3, billboard: -4, gbp: -2 }, why: 'National reach rewards search content and targeted ads.' },
  ] },
  { id: 'who', q: 'Who is your typical customer?', options: [
    { label: 'Under 35', w: { social: 2, socialAds: 3, video: 2, mail: -1 } },
    { label: '35 to 55', w: { ppc: 1, socialAds: 1, seo: 1, email: 1 } },
    { label: 'Over 55', w: { mail: 3, gbp: 1, email: 1, social: -1 }, why: 'Older buyers still open, keep and act on mail.' },
    { label: 'Other businesses', w: { linkedin: 3, email: 1, social: -1 } },
  ] },
  { id: 'visual', q: 'How visual is what you sell?', options: [
    { label: 'Very: people want to see it', w: { social: 3, video: 3, socialAds: 1 }, why: 'Visual products sell themselves on video and social.' },
    { label: 'Somewhat', w: { social: 1, video: 1 } },
    { label: 'Not really', w: { seo: 1, ppc: 1, social: -1 } },
  ] },
  { id: 'speed', q: 'How fast do you need results?', options: [
    { label: 'This month', w: { ppc: 4, socialAds: 2, mail: 1, seo: -2 }, why: 'Paid search is the fastest lead source you can turn on.' },
    { label: 'This quarter', w: { ppc: 1, gbp: 1, socialAds: 1 } },
    { label: 'Building for the long run', w: { seo: 4, social: 1, video: 1, email: 1, ppc: -1 }, why: 'Long horizons favor SEO, which compounds every month.' },
  ] },
  { id: 'base', q: 'How many past customers do you have?', options: [
    { label: 'Hundreds or more', w: { email: 3, referral: 3 }, why: 'Your customer list is the cheapest marketing you own.' },
    { label: 'A handful', w: { referral: 1 } },
    { label: 'Just getting started', w: { email: -2, referral: -2 } },
  ] },
  { id: 'site', q: 'How is your website?', options: [
    { label: 'Fast and converts well', w: { ppc: 1, seo: 1, website: -6 } },
    { label: 'It’s okay', w: { website: 2 } },
    { label: 'Outdated or none', w: { website: 6 }, why: 'Ads and SEO leak money until the website converts.' },
  ] },
  { id: 'budget', q: 'Monthly marketing budget?', options: [
    { label: 'Under $1,000', w: { gbp: 2, social: 1, referral: 1, billboard: -6, video: -2, ppc: -1 }, why: 'Small budgets go furthest on free and owned channels.' },
    { label: '$1,000–$3,000', w: { billboard: -3 } },
    { label: '$3,000–$10,000', w: { billboard: 1, video: 1 } },
    { label: '$10,000+', w: { billboard: 2, video: 2, socialAds: 1, ppc: 1 } },
  ] },
];
export const FINDER_BUDGETS = [700, 2000, 6000, 15000]; // midpoint of each budget answer, for dollar amounts

// ---------- SEO traffic value ----------
// Share of searchers who click each organic position (1–10), a conservative blend of 2025–26 CTR studies
// (Advanced Web Ranking, First Page Sage, Visionary Marketing). Page 2 and beyond get a small tail.
export const SEO = {
  ctr: [27.6, 15.8, 11.0, 8.4, 6.3, 4.9, 3.9, 3.3, 2.7, 2.4],
  page2: 0.9, // average CTR for positions 11–20
  deep: 0.2, // positions 21–30
  notRanking: 31, // slider value that means "not in the top 30"
  // When Google shows an AI Overview, organic clicks drop (Ahrefs 2026: about 58% at #1; Seer saw a partial recovery).
  aioCut: 0.45,
};
export const seoCtr = (pos: number) =>
  pos >= SEO.notRanking ? 0 : pos <= 10 ? SEO.ctr[pos - 1] : pos <= 20 ? SEO.page2 : SEO.deep;

// ---------- Local map pack ----------
// Share of local searchers who click each Google Maps / local pack position. Top 3 from seoClarity and
// BrightLocal data (about 44% of local-search clicks go to the 3-pack); 4+ are behind "More places".
export const MAP = {
  share: [17.6, 15.4, 15.1, 2.2, 1.6, 1.3, 1.1, 0.9, 0.8, 0.7],
  tail: 0.3, // positions 11–20
  clicked: 0.6, // share of local searches that end in a click on anything (the rest call from the listing, refine or leave)
};
export const mapShare = (pos: number) => (pos <= 10 ? MAP.share[pos - 1] : MAP.tail) * MAP.clicked;

// ---------- AEO readiness ----------
// How likely AI answer engines (ChatGPT, Google AI Overviews, Perplexity, Copilot) are to find, trust and cite you.
// Each question's options score 2 (strong), 1 (partial) or 0 (missing); `w` is how much the question matters.
export const AEO_GROUPS = ['Answers', 'Structure', 'Trust', 'Presence'] as const;
type AeoQ = { id: string; group: (typeof AEO_GROUPS)[number]; q: string; w: number; options: string[]; fix: string };
export const AEO: AeoQ[] = [
  { id: 'direct', group: 'Answers', w: 3, q: 'Do your pages answer customer questions directly, in the first sentence or two?',
    options: ['Yes, most pages', 'Some pages', 'Rarely'],
    fix: 'Lead each page and section with a plain one or two sentence answer, then the detail. AI tools quote the answer, not the intro.' },
  { id: 'faq', group: 'Answers', w: 2, q: 'Do you have FAQs built from real customer questions?',
    options: ['On every key page', 'One FAQ page', 'No FAQs'],
    fix: 'Add 4 to 6 real customer questions to each service page, worded the way people ask them out loud.' },
  { id: 'depth', group: 'Answers', w: 2, q: 'Do you publish specifics: price ranges, comparisons, how-tos or your own data?',
    options: ['Regularly', 'Now and then', 'Not really'],
    fix: 'Publish the specifics people ask AI about: typical price ranges, “X vs Y” comparisons, timelines and step-by-step guides.' },
  { id: 'schema', group: 'Structure', w: 3, q: 'Does your site use schema markup (Organization or LocalBusiness, FAQ, Service, Review)?',
    options: ['Several types', 'Basic only', 'None or not sure'],
    fix: 'Add structured data: LocalBusiness or Organization, Service, FAQPage and Review schema so machines can read who you are and what you do.' },
  { id: 'crawl', group: 'Structure', w: 2, q: 'Is your site fast, crawlable and open to AI crawlers (not blocked in robots.txt)?',
    options: ['Yes, checked', 'Not sure', 'Slow or blocking'],
    fix: 'Check robots.txt allows GPTBot, OAI-SearchBot, PerplexityBot and Google-Extended, and make key pages fast and readable without scripts.' },
  { id: 'fresh', group: 'Structure', w: 1, q: 'Has your main content been updated in the last 12 months?',
    options: ['Yes', 'Some of it', 'No'],
    fix: 'Refresh your top pages at least yearly and show an “updated” date. Answer engines favor current information.' },
  { id: 'reviews', group: 'Trust', w: 3, q: 'How many reviews do you have, and are they recent?',
    options: ['50+ with recent ones', '10 to 50', 'Under 10'],
    fix: 'Ask every customer for a Google review and reply to each one. Review volume and recency are top trust signals for AI and maps.' },
  { id: 'expert', group: 'Trust', w: 2, q: 'Do you show who’s behind the business: named experts, credentials, an About page?',
    options: ['Yes, clearly', 'Partly', 'No'],
    fix: 'Put real names, credentials, years of experience and photos on your About and service pages, and add author bios to articles.' },
  { id: 'mentions', group: 'Trust', w: 3, q: 'Are you mentioned on other sites: directories, press, Reddit, YouTube, industry lists?',
    options: ['Often', 'A few places', 'Rarely'],
    fix: 'Earn mentions where AI tools read: industry directories, local press, “best of” lists, Reddit threads and YouTube. Citations follow mentions.' },
  { id: 'gbp', group: 'Presence', w: 2, q: 'Is your Google Business Profile complete and active?',
    options: ['Complete, posting monthly', 'Claimed but thin', 'Not claimed'],
    fix: 'Complete every field of your Google Business Profile: categories, services, hours, photos, Q&A, and post at least monthly.' },
  { id: 'bing', group: 'Presence', w: 2, q: 'Are you set up in Bing Webmaster Tools and Bing Places?',
    options: ['Yes, both', 'One of them', 'No or not sure'],
    fix: 'Set up Bing Webmaster Tools and Bing Places. ChatGPT search and Copilot lean on Bing’s index.' },
  { id: 'nap', group: 'Presence', w: 1, q: 'Is your business name, address, phone and description the same everywhere online?',
    options: ['Yes, everywhere', 'Mostly', 'It varies'],
    fix: 'Make your name, address, phone and one-line description match on your site, Google, Bing, Yelp, Apple Maps and social profiles.' },
];
export const AEO_LEVELS = [
  { min: 85, label: 'Answer-engine ready', note: 'You’re set up to be quoted. Keep content fresh and keep the reviews and mentions coming.' },
  { min: 65, label: 'Likely to be cited', note: 'AI tools can find and trust you. Closing a few gaps could make you the default answer.' },
  { min: 40, label: 'Mentioned sometimes', note: 'You show up now and then, but competitors with clearer answers and more proof get quoted first.' },
  { min: 0, label: 'Mostly invisible', note: 'AI answers probably skip you today. The good news: the first fixes are the cheapest and fastest.' },
];

// ---------- SEO cost ----------
// Market prices for the calculator in /post/how-much-does-seo-cost. Never Because Marketing's own prices.
// Base: average local retainer in Ahrefs' poll of 439 SEO providers (ahrefs.com/blog/seo-pricing): agencies $1,819.
// Agency only, on purpose (Brandon, Dec 30: no freelancer option). `national` is the same poll's worldwide average over its local average ($3,474 / $1,557).
// Every other multiplier is our own planning assumption, and the calculator says so.
// forms/Code.gs (seoCost_) repeats this math for the emailed estimate: change both together.
export const SEO_COST = {
  base: 1819,
  area: { city: 1, metro: 1.4, national: 2.2 },
  comp: { low: 0.75, mid: 1, high: 1.4 },
  content: { none: 0.8, some: 1, lots: 1.35 },
  site: { good: 1, work: 1.1 },
  spread: 0.25,
};

// ---------- What does a website cost? (/website-cost-calculator and the website cost post) ----------
// Range = hours x hourly rate. Hours are our own estimates. Rates: agency = Clutch's typical US web design rate
// ($100-$149/hour, Dec 2026). Agency only, on purpose (Brandon, Dec 30: no freelancer option).
// Upkeep = GoDaddy's 2026 monthly averages. Never our own prices. forms/Code.gs webCost_() has a copy: change both together.
export const WEB_COST = {
  rate: [100, 149],
  pages: { one: [35, 70], few: [60, 110], mid: [95, 170], large: [165, 290] },
  look: { template: 0.6, custom: 1, animated: 1.3 },
  copy: { have: 1, write: 1.25 },
  extras: { store: [30, 120], booking: [4, 10], tool: [12, 35], login: [25, 70], crm: [6, 20], move: [5, 20], language: [15, 40] },
  upkeep: { site: [50, 500], store: [300, 1000] },
};

// ---------- What does a custom web app cost? (/app-cost-calculator) ----------
// Range = hours x hourly rate. Hours are our own estimates for a first version. Rate = Clutch's average for U.S. web development
// companies ($100-$149/hour, clutch.co/web-developers/pricing, Jan 2027). Upkeep = the 15% to 20% of the build a year Goodfirms suggests for websites.
// Agency only, like the others, and never our own prices. forms/Code.gs appCost_() has a copy: change both together.
export const APP_COST = {
  rate: [100, 149],
  goal: { portal: [260, 480], booking: [200, 380], quote: [180, 340], dashboard: [220, 420], internal: [200, 400] },
  who: { one: 1, two: 1.25, three: 1.5 },
  look: { simple: 1, custom: 1.2 },
  extras: { payments: [30, 80], alerts: [15, 40], connect: [30, 90], files: [15, 40], reports: [30, 90], move: [20, 70], ai: [40, 120] },
  week: 40, // hours of work a week, for the timeline
  upkeep: [0.15, 0.2], // share of the build price, each year
};
