// Central business facts. Edit here and every page, schema block and footer updates.
export const SITE = {
  name: 'Because Marketing',
  legalName: 'Because Marketing',
  tagline: 'Your Brand On Fire',
  canonical: 'https://www.becausemarketing.net',
  description:
    'Because Marketing is a Houston-area marketing agency building high-converting websites, bold brands, lead generation and sales materials for small and mid-sized businesses. Wix Legend Partner with 200+ sites launched.',
  phone: '281.940.4104',
  phoneHref: 'tel:+12819404104',
  city: 'Houston',
  region: 'TX',
  country: 'US',
  areaServed: ['Houston', 'Katy', 'Sugar Land', 'Cypress', 'Fort Bend County', 'Texas', 'United States'],
  email: 'brandon@becausemarketing.net',
  calendly: 'https://calendly.com/because-marketing/15min',
  // Google Analytics 4 (gtag.js). Loads only on the production domain.
  ga4: 'G-P09F569B10',
  // Microsoft Clarity project ID (heat maps and visit recordings). Loads only on the production domain, only after a visitor accepts the
  // cookie banner, and never on the pages in Base.astro's NO_CLARITY list. Empty = off, and the banner doesn't mention it.
  clarity: '101nwuko2gx',
  // Website forms backend (Google Apps Script web app, source in /forms/Code.gs).
  formEndpoint: 'https://script.google.com/macros/s/AKfycbzMBXNmfBXpiHGrgygEZfaaIUDGdD6QzT1gNIICfLbRBy6zYol6D9GZ_9gx-VZfhi2V/exec',
  // Google PageSpeed Insights key for /website-grader. Public by design: Google only accepts it from our own site and for that one service.
  pageSpeedKey: 'AIzaSyCq9HCQPV7OmrvrUB_6as2aRyRDqR5qMHI',
  founder: { name: 'Brandon Bain', title: 'Founder & CEO', linkedin: 'https://www.linkedin.com/in/brandonbain/',
    stats: [{ n: '3', t: 'companies founded' }, { n: '10+', t: 'years in marketing strategy' }, { n: '200+', t: 'websites launched' }, { n: '$20MM+', t: 'raised by clients' }] },
  sister: { name: 'Bedhead Marketing', url: 'https://www.bedheadmarketing.com' },
  // Because Marketing partner; title is his role at Bedhead. Facts: bedheadmarketing.com/about, plus Brandon (7 businesses, investor).
  partner: { name: 'Stephen Ferguson', title: 'Co-Founder & President', linkedin: 'https://www.linkedin.com/in/stephen-m-ferguson/' },
  wixPartner: 'https://www.wix.com/marketplace',
  social: {
    facebook: 'https://www.facebook.com/because.marketing',
    // The page's real address ends in a period; without it LinkedIn says the page doesn't exist.
    linkedin: 'https://www.linkedin.com/company/because.marketing./',
    youtube: 'https://www.youtube.com/@BecauseMarketing',
    instagram: 'https://www.instagram.com/becausemarketing/',
    tiktok: 'https://www.tiktok.com/@because.marketing',
  },
  // Listings and agency directories. Shown on /about only (Brandon, Dec 31 2026: list every profile there) and in the schema.
  clutch: 'https://clutch.co/profile/because-marketing',
  wixProfile: 'https://www.wix.com/studio/community/partners/because-marketing',
  designrush: 'https://www.designrush.com/agency/profile/because-marketing',
  goodfirms: 'https://www.goodfirms.co/company/because-marketing',
  sortlist: 'https://www.sortlist.com/agency/because-marketing',
  nextdoor: 'https://nextdoor.com/pages/because-marketing-montgomery-tx/',
  yelp: 'https://www.yelp.com/biz/because-marketing-houston',
  bing: 'https://www.bing.com/maps?ss=ypid.YN412A0B544E6DC1ED',
  // Alignable profile, linked from the badge in the home page reviews.
  alignable: 'https://www.alignable.com/katy-tx/because-marketing',
  // Google Business Profile on Maps (the reviews live here).
  google: 'https://maps.google.com/?cid=4331968590461886594',
  logo: '/logo.svg',
  ogImage: '/og/default.png',
};

// The main profiles, in display order. Used by the footer, /social and /contact. /about shows every one: PROFILE_GROUPS below.
export const PROFILES = [
  { icon: 'google', name: 'Google reviews', note: 'See what clients say.', href: SITE.google, label: 'Because Marketing reviews on Google' },
  { icon: 'linkedin', name: 'LinkedIn', note: 'Because Marketing', href: SITE.social.linkedin, label: 'Because Marketing on LinkedIn' },
  { icon: 'facebook', name: 'Facebook', note: '@because.marketing', href: SITE.social.facebook, label: 'Because Marketing on Facebook' },
  { icon: 'instagram', name: 'Instagram', note: '@becausemarketing', href: SITE.social.instagram, label: 'Because Marketing on Instagram' },
  { icon: 'tiktok', name: 'TikTok', note: '@because.marketing', href: SITE.social.tiktok, label: 'Because Marketing on TikTok' },
  { icon: 'youtube', name: 'YouTube', note: '@BecauseMarketing', href: SITE.social.youtube, label: 'Because Marketing on YouTube' },
];

// Every public profile, for /about. Keep the columns even. Add a new one here once its page is live
// (BBB: https://www.bbb.org/us/tx/montgomery/profile/marketing-consultant/because-marketing-0915-90081138, held until it shows the accreditation).
const main = (icon: string) => PROFILES.find((p) => p.icon === icon)!;
export const PROFILE_GROUPS = [
  { name: 'Follow us', items: ['linkedin', 'facebook', 'instagram', 'tiktok', 'youtube'].map(main) },
  { name: 'Local & reviews', items: [
    main('google'),
    { icon: 'yelp', name: 'Yelp', note: 'Hours, photos and reviews', href: SITE.yelp, label: 'Because Marketing on Yelp' },
    { icon: 'nextdoor', name: 'Nextdoor', note: 'Say hi, neighbor.', href: SITE.nextdoor, label: 'Because Marketing on Nextdoor' },
    { icon: 'alignable', name: 'Alignable', note: 'Highly Recommended badge', href: SITE.alignable, label: 'Because Marketing on Alignable' },
    { icon: 'bing', name: 'Bing Maps', note: 'Find us on the map', href: SITE.bing, label: 'Because Marketing on Bing Maps' },
  ] },
  { name: 'Agency profiles', items: [
    { icon: 'wix', name: 'Wix Partners', note: 'Wix Legend Partner', href: SITE.wixProfile, label: 'Because Marketing on Wix Partners' },
    { icon: 'clutch', name: 'Clutch', note: 'Services, clients and focus', href: SITE.clutch, label: 'Because Marketing on Clutch' },
    { icon: 'goodfirms', name: 'GoodFirms', note: 'See our portfolio', href: SITE.goodfirms, label: 'Because Marketing on GoodFirms' },
    { icon: 'sortlist', name: 'Sortlist', note: 'Projects and services', href: SITE.sortlist, label: 'Because Marketing on Sortlist' },
    { icon: 'designrush', name: 'DesignRush', note: 'How we work', href: SITE.designrush, label: 'Because Marketing on DesignRush' },
  ] },
];

export const STATS = [
  { value: 200, suffix: '+', label: 'websites launched', note: 'Wix, WordPress and Shopify' },
  { value: 20, prefix: '$', suffix: 'MM+', label: 'raised by our clients', note: 'in private equity' },
  { value: 10, prefix: '$', suffix: 'MM', label: 'in contracts closed', note: 'with materials we built' },
  { value: 1, suffix: '', label: 'Wix Legend Partner', note: "Wix's highest partner tier", text: 'Legend' },
];

/** The job each service does for a client, in the order it happens. Four services in each (Brandon, Dec 26 2026: keep them even). */
export const SERVICE_GROUPS = ['Build', 'Get found', 'Get leads', 'Sell'] as const;
export type ServiceGroup = (typeof SERVICE_GROUPS)[number];
export type Service = {
  slug: string;
  /** One short line shown under the name in the Services menu (full blurb shows in the menu's spotlight card). */
  tag: string;
  href: string;
  name: string;
  short: string;
  icon: string;
  blurb: string;
  group: ServiceGroup;
  more: { href: string; label: string }; // the menu spotlight's second link for this service
};

export const SERVICES: Service[] = [
  { slug: 'websites', tag: 'Sites that rank and sell', href: '/websites', name: 'Website Design', short: 'Websites', icon: 'browser', group: 'Build',
    blurb: 'Fast, interactive sites built to rank and built to sell. Wix, WordPress and Shopify.', more: { href: '/site-features', label: 'What’s in every site' } },
  { slug: 'brand', tag: 'Logos and brands that stick', href: '/brand', name: 'Brand & Logo Design', short: 'Brand', icon: 'flame', group: 'Build',
    blurb: 'Logos, refreshes and brand standards that make a first impression you can’t un-see.', more: { href: '/portfolio', label: 'See the brands we’ve built' } },
  { slug: 'app-development', tag: 'Portals, dashboards and web apps', href: '/services/app-development', name: 'App Development', short: 'Apps', icon: 'code', group: 'Build',
    blurb: 'Custom web apps, member portals and dashboards, designed and built in-house.', more: { href: '/portfolio/bednet', label: 'See the BedNet case study' } },
  { slug: 'lead-generation', tag: 'Funnels that make the phone ring', href: '/services/lead-generation', name: 'Lead Generation', short: 'Lead Gen', icon: 'magnet', group: 'Get leads',
    blurb: 'Get found, get clicked, get calls. Measurable, scalable online lead systems.', more: { href: '/seo-traffic-value-calculator', label: 'What ranking higher is worth' } },
  { slug: 'seo', tag: 'Rank in Google, Maps and AI', href: '/services/seo', name: 'SEO Services', short: 'SEO', icon: 'search', group: 'Get found',
    blurb: 'Page one, the map pack and AI answers. Local and national SEO that brings calls.', more: { href: '/portfolio/know-your-worth-counseling', label: 'See an SEO case study' } },
  { slug: 'ai-search-optimization', tag: 'Get recommended by ChatGPT', href: '/services/ai-search-optimization', name: 'AI Search Optimization', short: 'AI Search', icon: 'ai', group: 'Get found',
    blurb: 'AEO and GEO so ChatGPT, Google AI Overviews and Perplexity quote and recommend you.', more: { href: '/aeo-readiness-score', label: 'Get your AEO score' } },
  { slug: 'social-media-marketing', tag: 'Content and community that pays', href: '/services/social-media-marketing', name: 'Social Media Marketing', short: 'Social', icon: 'chat', group: 'Get found',
    blurb: 'Consistent, on-brand content and community that actually pays off.', more: { href: '/social-media-management-estimator', label: 'What DIY social really costs' } },
  { slug: 'content-marketing', tag: 'Articles and video that rank', href: '/services/content-marketing', name: 'Content Marketing', short: 'Content', icon: 'book', group: 'Get found',
    blurb: 'Articles, pages and video that rank in Google, get quoted by AI and keep bringing leads.', more: { href: '/services/content-marketing#planner', label: 'Plan your content growth' } },
  { slug: 'paid-advertising', tag: 'Google and Meta ads, tracked', href: '/services/paid-advertising', name: 'Paid Ads & PPC', short: 'Paid Ads', icon: 'target', group: 'Get leads',
    blurb: 'Google Ads, Local Services Ads and Meta campaigns tracked to the sale.', more: { href: '/services/paid-advertising#ad-calculator', label: 'What your ad budget buys' } },
  { slug: 'email-marketing', tag: 'Lists that drive repeat sales', href: '/services/email-marketing', name: 'Email Marketing', short: 'Email', icon: 'mail', group: 'Get leads',
    blurb: 'Newsletters and automated follow-up that turn your list into repeat sales.', more: { href: '/services/email-marketing#email-calculator', label: 'What your list is worth' } },
  { slug: 'marketing-automation', tag: 'Follow-up on autopilot', href: '/services/marketing-automation', name: 'Marketing Automation', short: 'Automation', icon: 'bolt', group: 'Get leads',
    blurb: 'Follow-up that never forgets. Email drips, CRM flows and reporting on autopilot.', more: { href: '/marketing-channel-finder', label: 'Find your best channels' } },
  { slug: 'pitch-decks-sales-materials', tag: 'Behind $20MM+ raised', href: '/services/pitch-decks-sales-materials', name: 'Pitch Decks & Sales Materials', short: 'Pitch Decks', icon: 'rocket', group: 'Sell',
    blurb: 'Investor decks, brochures and collateral behind $20MM+ raised and $10MM in closed contracts.', more: { href: '/shop/marketing-strategy-guide', label: 'Get the free strategy guide' } },
  { slug: 'sales-training', tag: 'Close more of your leads', href: '/services/sales-training', name: 'Sales Training', short: 'Sales Training', icon: 'handshake', group: 'Sell',
    blurb: 'Scripts, process and coaching that help your team turn more leads into closed deals.', more: { href: '/marketing-roi-calculator', label: 'What a better close rate is worth' } },
  { slug: 'marketing-consulting', tag: 'Audits, plans, fractional CMO', href: '/services/marketing-consulting', name: 'Marketing Consulting', short: 'Consulting', icon: 'team', group: 'Sell',
    blurb: 'Audits, 90-day plans and fractional CMO leadership before you spend another dollar.', more: { href: '/services/marketing-consulting#help-picker', label: 'Consultant or agency?' } },
  { slug: 'video-production', tag: 'Visuals that stop the scroll', href: '/services/video-production', name: 'Video, 3D & Graphic Design', short: 'Video & 3D', icon: 'play', group: 'Build',
    blurb: 'Video production, 3D product renderings and graphics that stop the scroll.', more: { href: '/services/explainer-videos', label: 'Watch our explainer videos' } },
  { slug: 'influencer-marketing', tag: 'Creators found and managed', href: '/services/influencer-marketing', name: 'Influencer Marketing', short: 'Influencers', icon: 'star', group: 'Sell',
    blurb: 'A content creator program built and run for you, from outreach and contracts to video and reports.', more: { href: '/services/influencer-marketing#suave', label: 'See the Suave creator reels' } },
];

/** Has its own strip under the Services menu's four groups, so the groups stay even. */
export const EXPLAINERS_LINK = {
  href: '/services/explainer-videos', name: 'Explainer Videos', tag: 'Watch the ones we’ve built and pick a style',
  title: 'Make it easy to understand', blurb: 'Animated videos that show how your product, program or process works, in the style that fits your brand.',
  more: { href: '/videos/texas-pro-fleet-explainer', label: 'Watch the Texas Pro Fleet explainer' },
};

/** The website grader has its own card in the menu, so the header leaves it out of the tool list. */
// Turns the member hub's icon and every link to it and the signature designer on or off. Off also keeps the designer out of
// Google; then add "email-signature-designer" back to the sitemap filter in astro.config.mjs. The hub itself is never in Google.
export const HUB_LAUNCHED: boolean = true;
export const GRADER = '/website-grader';
export const PHONE_WORDS = '/what-does-my-phone-number-spell';
// The Tools menu's columns, three or four each; every tool below except the grader (it has the banner) names its `group`.
export const TOOL_GROUPS = ['Budget & brand', 'Channels', 'Website & SEO', 'Maps & AI search'] as const;
export const TOOLS = [
  { href: GRADER, name: 'Website Grader', blurb: 'Enter your web address. Get a grade and your top fixes.', icon: 'bolt' },
  { href: '/marketing-roi-calculator', name: 'Marketing ROI Calculator', blurb: 'True return with margin, repeat buyers and referrals.', icon: 'chart', group: 'Budget & brand' },
  { href: '/spend-calculator', name: 'Marketing Spend Calculator', blurb: 'How much should you invest? Get a budget range.', icon: 'dial', group: 'Budget & brand' },
  { href: '/app-cost-calculator', name: 'App Cost Calculator', blurb: 'Portal, booking or dashboard? See what a custom web app costs.', icon: 'code', group: 'Budget & brand' },
  { href: PHONE_WORDS, name: 'Phone Number Spelling Tool', short: 'Phone Number Speller', blurb: 'What does your phone number spell? Find the words in it.', icon: 'phone', group: 'Budget & brand' },
  { href: '/marketing-channel-finder', name: 'Marketing Channel Finder', blurb: 'SEO, ads, social, mail or billboards? Find your best bet.', icon: 'magnet', group: 'Channels' },
  { href: '/website-cost-calculator', name: 'Website Cost Calculator', blurb: 'Pick your pages and features. See what they usually cost.', icon: 'tag', group: 'Website & SEO' },
  { href: '/site-design-estimator', name: 'Website ROI Calculator', blurb: 'See what your website is leaving on the table.', icon: 'browser', group: 'Website & SEO' },
  { href: '/social-media-management-estimator', name: 'Social Media Time Calculator', short: 'Social Media Calculator', blurb: 'What DIY social really costs you.', icon: 'chat', group: 'Channels' },
  ...(HUB_LAUNCHED ? [{ href: '/email-signature-designer', name: 'Email Signature Designer', blurb: 'Six bold designs to copy into Gmail or Outlook.', icon: 'mail', group: 'Channels' }] as const : []),
  { href: '/qr-code-generator', name: 'QR Code Generator', blurb: 'Free codes in your colors. See how many people scan them.', icon: 'qr', group: 'Channels' },
  { href: '/seo-traffic-value-calculator', name: 'SEO Traffic Value Calculator', short: 'SEO Calculator', blurb: 'What ranking higher on Google is worth.', icon: 'search', group: 'Website & SEO' },
  { href: '/local-seo-audit', name: 'Local SEO Audit', blurb: 'One score for how easily nearby customers can find you.', icon: 'target', group: 'Maps & AI search' },
  { href: '/aeo-readiness-score', name: 'AEO Readiness Score', blurb: 'Will ChatGPT and Google’s AI recommend you?', icon: 'ai', group: 'Maps & AI search' },
  { href: '/google-review-link-generator', name: 'Google Review Link Generator', short: 'Google Review Link', blurb: 'A review link, QR code and counter card in seconds.', icon: 'star', group: 'Maps & AI search' },
  { href: '/google-review-link-generator#directory', name: 'Free Backlink Generator', short: 'Free Backlink', blurb: 'Get your business listed on our site with a link to yours.', icon: 'link', group: 'Website & SEO' },
  { href: '/local-map-pack-calculator', name: 'Local Map Pack Calculator', short: 'Map Pack Calculator', blurb: 'What a top 3 spot on Google Maps brings in.', icon: 'pin', group: 'Maps & AI search' },
];

export const RESOURCES = [
  { href: '/blog', name: 'Marketing Cheat Codes (Blog)', blurb: 'Plain-talk marketing strategy from the field.' },
  { href: '/videos', name: 'Videos', blurb: 'Podcast clips, interviews and client films.' },
  { href: '/shop/marketing-strategy-guide', name: 'Free Marketing Strategy Guide', blurb: 'Our playbook. Free.' },
  { href: '/free-resources', name: 'Free Resources', blurb: 'Every free tool in one place.' },
  { href: '/happiness-guarantee', name: 'Happiness Guarantee', blurb: 'Love the concept or walk away.' },
  ...(HUB_LAUNCHED ? [{ href: '/hub', name: 'Your Free Hub', blurb: 'Saved signatures, every tool and Fire Insights videos.' }] : []),
  { href: '/site-features', name: 'What’s in Every Website', blurb: 'Speed, SEO, interactivity: standard.' },
  { href: '/questionnaire', name: 'Website Questionnaire', blurb: 'Step one of your new site.' },
];

// Testimonials. `source` says where each quote was published; quotes are verbatim
// excerpts (trimmed with "…") from that source. Never add a quote that isn't public.
// source: 'site' = the old Wix site; 'google' = Google Business Profile review (5★).
// All 19 five-star Google reviews are here (checked Dec 31 2026); the one 3★ review is left out on purpose.
// 'linkedin' / 'facebook' = recommendations (no star rating, so no stars shown).
export type Testimonial = { name: string; role: string; company: string; quote: string; source: 'site' | 'google' | 'linkedin' | 'facebook' | 'alignable'; /** Picture file in assets/people, when it isn't the person's name. */ photo?: string };
export const TESTIMONIALS: Testimonial[] = [
  // Posted Dec 31 2026 under the Google name "jesseisfunny comedy".
  { name: 'Jesse Peyton', role: 'Comedian', company: 'Jesse Peyton Comedy', source: 'google',
    quote: 'Brandon is AAAmazing! Absolutely five stars. Working with Because Marketing has been easy from start to finish. They’re responsive, professional, and they actually follow through on what they say they’ll do, which is rarer than it should be…' },
  { name: 'Walter Ulrich', role: 'President & CEO', company: 'Medical Bridges', source: 'site',
    quote: 'Red hot BeCAuse Marketing upgraded Medical Bridge’s website from the stone age to state of the art…' },
  { name: 'George Claude', role: '', company: '', source: 'google',
    quote: 'Amazing people with sound advice. Definitely use them' },
  { name: 'Patrick Blake', role: 'CEO', company: 'Lone Star Industrial Materials', source: 'site',
    quote: 'Being a serial entrepreneur Brandon has been an invaluable asset to all of my entities…' },
  { name: 'Mackenzie Childs', role: '', company: 'Blink Coaching, LLC', source: 'alignable',
    quote: 'Brandon and his team are AMAZING! They will ensure you get exactly what you are looking for.' },
  { name: 'Nicole Hawkins', role: 'Marketing', company: 'Chrysler / Mopar', source: 'site',
    quote: 'They were great to work with and exceeded all expectations! They delivered on what was promised plus some…' },
  { name: 'Will Williams', role: '', company: 'Streamline Energy', source: 'alignable',
    quote: 'Brandon is an amazing talent… creative marketing genius, and business coach wrapped into 1. He lives to serve… The money we spend with him always pays the greatest returns.' },
  { name: 'Jeff Quinn', role: 'Current customer', company: '', source: 'google',
    quote: 'I’ve used Because Marketing for several projects and they have always exceeded my expectations. Brandon and his team provide cost-effective marketing solutions that deliver results!' },
  { name: 'Shannon Snider', role: '', company: 'Legacy Contractors, LLC', source: 'google',
    quote: 'We couldn’t be more thrilled with the quality of ideas and value we continuously receive from Because Marketing and their team…' },
  { name: 'Sylvia Hernandez', role: '', company: 'The Busy Paintbrush', source: 'alignable',
    quote: 'Great customer service and very skilled!' },
  { name: 'Nancy G Baker', role: 'Independent Agent', company: 'Sandler Partners', source: 'google',
    quote: 'Because Marketing is my go-to resource when helping my contacts leverage their marketing dollars…' },
  { name: 'Nancy Baker', role: '', company: '', source: 'facebook',
    quote: 'I have been a fan of Brandon Bain and his marketing strategies for years. I am so excited about this new venture. He has already become my go-to-guy for marketing and business strategies!' },
  { name: 'Adele Kline', role: '', company: 'Watertree Richmond East', source: 'alignable',
    quote: 'Brandon Bain from Because Marketing does an outstanding job getting your business noticed in the community… He goes above and beyond and is always available.' },
  { name: 'Jessica Carollo', role: 'Marketing', company: 'Moore Control Systems Inc.', source: 'google',
    quote: 'Brandon has been incredible to work with from the start… He is prompt and thorough and is a joy to work with. I highly recommend him!' },
  { name: 'Mark Kinsley', role: '', company: '', source: 'google',
    quote: 'The team from Because Marketing has been instrumental in developing a robust website for managing all of our marketing assets, creating sparkling product videos…' },
  { name: 'Sandy Flint', role: '', company: '', source: 'google',
    quote: 'They take their time to learn about your business and your goals, and then make high-impact recommendations that help you see results fast…' },
  { name: 'Patrick Blake', role: '', company: 'Lone Star Industrial Materials', source: 'alignable',
    quote: 'Because Marketing has set up 4 of my business websites, assisted in marketing campaigns, and designed my logos… Brandon and his team will treat you like family! You won’t be disappointed.' },
  { name: 'Kristen Cowan', role: '', company: '', source: 'google',
    quote: 'Brandon was eager to help us out, quick in every manner, easily available and just hands down amazing!' },
  { name: 'Mikel O’Leary', role: '', company: '', source: 'facebook',
    quote: 'I didn’t have a big project… Brandon took my general thoughts and ideas and ran with them! … He cares about his customer’s satisfaction. Brandon will be the first person I contact when I need something else done. Kudos, Brandon!' },
  { name: 'Rick Beale', role: '', company: 'East Texas Truck & Tire Services', source: 'google',
    quote: 'Brandon did an awesome job creating our website. He is a pleasure to deal with and will make sure you are 100% satisfied.' },
  { name: 'Loren Clint Strahm', role: '', company: 'Genuine Insurance Solutions', source: 'alignable',
    quote: 'Great company! Very attentive to your companies Marketing and Website needs!' },
  { name: 'Devin Greer', role: 'Wealth Management Advisor', company: 'Northwestern Mutual', source: 'linkedin',
    quote: 'Brandon’s approach to working with his clients is very far removed from a ‘one-size-fits-all’ approach.' },
  { name: 'Mark Quinn', role: 'Co-Founder', company: 'Spink & Co', source: 'site',
    quote: 'I have worked with Because Marketing on a few different occasions and they have NEVER let me down…' },
  { name: 'Shannon Walla', role: '', company: 'Legacy Contractors, LLC', source: 'alignable',
    quote: 'Because Marketing has time and time again proven to be an invaluable resource to our company. Brandon and his team are at the forefront of established and emerging marketing techniques…' },
  { name: 'Rhonnika Clifton', role: 'Owner', company: 'R.J. Clifton Designs', source: 'google',
    quote: 'Because Marketing was a breath of fresh air in my search for a company to assist with my SEO goals…' },
  { name: 'Andres Perez-Borges', role: '', company: '', source: 'google',
    quote: 'He has been a great strategic partner for our business. He is creative, knowledgeable, and highly responsive…' },
  { name: 'Jason Schroeder', role: '', company: '', source: 'google',
    quote: 'I have developed websites before, but never with a company that tailored their approach and communication to my style, on my timeline, and to my nit-picky standards.' },
  { name: 'Jerome Howard', role: 'Owner', company: 'Dynamic Performance Development', source: 'google',
    quote: 'Brandon and his team did a phenomenal job with my site…' },
  { name: 'Mikel O’Leary', role: '', company: 'Transforming Lives Together', source: 'alignable', photo: 'mikel-oleary-choose-to-win',
    quote: 'Brandon helped me with some design projects/updates on my website. Very pleased with the work he did!' },
  { name: 'Mike Willcox', role: '', company: '', source: 'google',
    quote: 'These guys are the best marketing firm we have worked with on our web site. Super good at what they do and very fast.' },
  { name: 'Austin Werner', role: '', company: '', source: 'google',
    quote: 'The knowledge, responsiveness, quality and attention to detail are second to none.' },
  { name: 'Mikel O’Leary', role: '', company: '', source: 'google',
    quote: 'Brandon was gracious and quick to help me in refining items on my site… I know he would be a great choice for others with greater needs than me.' },
  { name: 'Sohil Chopra', role: '', company: '', source: 'google',
    quote: 'Awesome, Out of the Box Thinkers! Best in Marketing :)' },
  { name: 'Roxanne Worsham', role: '', company: '', source: 'google',
    quote: 'Brandon is so easy to work with. He is always available. Brandon is super creative and a true genius in his field!' },
  { name: 'Jerome Howard', role: '', company: 'Dynamic Performance Development', source: 'alignable',
    quote: 'Great communication, efficient work, and outstanding results!' },
  { name: 'Belle Lundon', role: 'Singer / Songwriter / Actress', company: '', source: 'site',
    quote: 'Highly recommended. Professional and did an exceptional job within a short amount of time…' },
];

export const CLIENT_NAMES = [
  'Chrysler / Mopar', 'Elvaé Sleep', 'Medical Bridges', 'Lone Star Industrial Materials', 'RohmTek', 'Texas Pro Fleet',
  'Lakeside Floors To Go', 'Moore Control Systems', 'School Safety Solutions', 'Know Your Worth Counseling',
  'Spink & Co', 'Xtreme Luxury Living', 'Cowboy Jack', 'Sophia Dee Skincare', 'Diamondstar Roofing',
  'Austin Custom Pools', 'Jesse Is Funny', 'Native Forests', 'Little Flower Cafe',
];

export const NAV = {
  primary: [
    { key: 'services', label: 'Services', href: '/services' },
    { key: 'work', label: 'Work', href: '/portfolio' },
    { key: 'tools', label: 'Tools', href: '/free-resources' },
    { key: 'resources', label: 'Learn', href: '/blog' },
    { key: 'about', label: 'About', href: '/about' },
  ],
};
