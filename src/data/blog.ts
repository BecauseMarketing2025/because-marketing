// Existing Wix blog categories; slugs preserved at /blog/categories/<slug>.
export const CATEGORIES = [
  { slug: 'marketing-strategy', label: 'Marketing Strategy', description: 'Strategy, planning and the psychology of why people buy.' },
  { slug: 'marketing-cheat-codes', label: 'Marketing Cheat Codes', description: 'Quick, tactical tips you can use this week.' },
  { slug: 'industry-news', label: 'Industry News', description: 'Platform and privacy changes that affect your marketing.' },
  { slug: 'your-community', label: 'Your Community', description: 'Cause marketing, giving back and building community.' },
  { slug: 'getting-started', label: 'Getting Started', description: 'Marketing fundamentals for new and growing businesses.' },
  { slug: 'announcements', label: 'Announcements', description: 'News from the Because Marketing team.' },
];

// Free tools a post can promote with `tool:` in its front matter.
export const TOOLS: Record<string, { name: string; blurb: string; cta: string }> = {
  '/website-grader': { name: 'Website Grader', blurb: 'Enter your web address and get a grade for phone speed, search basics and ease of use, plus what to fix first.', cta: 'Grade my website' },
  '/local-seo-audit': { name: 'Local SEO Audit', blurb: 'We check your website while you answer nine quick questions. Get one score out of 100 and what to fix first.', cta: 'Get my local score' },
  '/spend-calculator': { name: 'Marketing Spend Calculator', blurb: 'Estimate how much to spend on marketing from your revenue, growth goals and market, with a suggested channel split.', cta: 'Find your budget' },
  '/marketing-roi-calculator': { name: 'Marketing ROI Calculator', blurb: 'See your true return using margin, average ticket, repeat customers and referrals. Get break-even, ROAS and lifetime value.', cta: 'Run your numbers' },
  '/marketing-channel-finder': { name: 'Marketing Channel Finder', blurb: 'Answer nine quick questions and get a ranked list of the channels that fit your business best.', cta: 'Find your channels' },
  '/website-cost-calculator': { name: 'Website Cost Calculator', blurb: 'Pick your pages, design and features to see what a website usually costs, plus monthly upkeep. Market prices, no sign-up.', cta: 'Price my website' },
  '/app-cost-calculator': { name: 'App Cost Calculator', blurb: 'Pick what your app should do and who will use it. See a market price range, a timeline and how fast it could pay for itself.', cta: 'Price my app' },
  '/site-design-estimator': { name: 'Website ROI Calculator', blurb: 'See how many leads and how much revenue a better website could add, from your traffic, conversion rate and average sale.', cta: 'See what your site could earn' },
  '/social-media-management-estimator': { name: 'Social Media Time Calculator', blurb: 'Add up the hours DIY social really takes each month and what that time is worth.', cta: 'Count your hours' },
  '/seo-traffic-value-calculator': { name: 'SEO Traffic Value Calculator', blurb: 'See the visitors, leads and revenue a better Google ranking brings, adjusted for AI Overviews, and what that traffic would cost in ads.', cta: 'Value your rankings' },
  '/aeo-readiness-score': { name: 'AEO Readiness Score', blurb: 'Answer 12 quick questions to see how likely ChatGPT, Google AI Overviews and Perplexity are to cite you, plus your top fixes.', cta: 'Get your score' },
  '/google-review-link-generator': { name: 'Google Review Link Generator', blurb: 'Get a link that opens your Google review form, plus a QR code, a counter card to print and a message to send.', cta: 'Make my review link' },
  '/what-does-my-phone-number-spell': { name: 'Phone Number Spelling Tool', blurb: 'Enter your phone number to see the words hiding in it, or start with a word and get the number to ask for.', cta: 'See what mine spells' },
  '/qr-code-generator': { name: 'QR Code Generator', blurb: 'Make a free dynamic QR code you can change after it’s printed, and see how many people scan it.', cta: 'Make my QR code' },
  '/local-map-pack-calculator': { name: 'Local Map Pack Calculator', blurb: 'See the calls and revenue a top 3 spot on Google Maps brings, and how many reviews it takes to get there.', cta: 'Size up the map pack' },
};
