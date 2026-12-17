// Central business facts. Edit here and every page, schema block and footer updates.
export const SITE = {
  name: 'Because Marketing',
  legalName: 'Because Marketing',
  tagline: 'Your Brand On Fire',
  canonical: 'https://www.becausemarketing.net',
  description:
    'Because Marketing is a Houston-area marketing agency building high-converting websites, bold brands, lead generation and sales materials for small and mid-sized businesses. Wix Legend Partner with 200+ sites launched.',
  phone: '713.855.6022',
  phoneHref: 'tel:+17138556022',
  city: 'Katy',
  region: 'TX',
  country: 'US',
  areaServed: ['Houston', 'Katy', 'Sugar Land', 'Cypress', 'Fort Bend County', 'Texas', 'United States'],
  calendly: 'https://calendly.com/because-marketing/15min',
  founder: { name: 'Brandon Bain', title: 'Founder & CEO' },
  sister: { name: 'Bedhead Marketing', url: 'https://www.bedheadmarketing.com' },
  wixPartner: 'https://www.wix.com/marketplace',
  social: {
    facebook: 'https://www.facebook.com/because.marketing',
  },
  logo: '/logo.svg',
  ogImage: '/og/default.png',
};

export const STATS = [
  { value: 200, suffix: '+', label: 'websites launched', note: 'Wix, WordPress and Shopify' },
  { value: 20, prefix: '$', suffix: 'MM+', label: 'raised by our clients', note: 'in private equity' },
  { value: 10, prefix: '$', suffix: 'MM', label: 'in contracts closed', note: 'with materials we built' },
  { value: 1, suffix: '', label: 'Wix Legend Partner', note: "Wix's highest partner tier", text: 'Legend' },
];

export type Service = {
  slug: string;
  href: string;
  name: string;
  short: string;
  icon: string;
  blurb: string;
  group: 'Build' | 'Grow' | 'Sell';
  more: { href: string; label: string }; // the menu spotlight's second link for this service
};

export const SERVICES: Service[] = [
  { slug: 'websites', href: '/websites', name: 'Website Design', short: 'Websites', icon: 'browser', group: 'Build',
    blurb: 'Fast, interactive sites built to rank and built to sell. Wix, WordPress and Shopify.', more: { href: '/site-features', label: 'What’s in every site' } },
  { slug: 'brand', href: '/brand', name: 'Brand & Logo Design', short: 'Brand', icon: 'flame', group: 'Build',
    blurb: 'Logos, refreshes and brand standards that make a first impression you can’t un-see.', more: { href: '/portfolio', label: 'See the brands we’ve built' } },
  { slug: 'app-development', href: '/services/app-development', name: 'App Development', short: 'Apps', icon: 'code', group: 'Build',
    blurb: 'Custom web apps, member portals and dashboards, designed and built in-house.', more: { href: '/portfolio/bednet', label: 'See the BedNet case study' } },
  { slug: 'lead-generation', href: '/services/lead-generation', name: 'Lead Generation & SEO', short: 'Lead Gen', icon: 'magnet', group: 'Grow',
    blurb: 'Get found, get clicked, get calls. Measurable, scalable online lead systems.', more: { href: '/marketing-roi-calculator', label: 'Find your break-even' } },
  { slug: 'social-media-marketing', href: '/services/social-media-marketing', name: 'Social Media Marketing', short: 'Social', icon: 'chat', group: 'Grow',
    blurb: 'Consistent, on-brand content and community that actually pays off.', more: { href: '/social-media-management-estimator', label: 'What DIY social really costs' } },
  { slug: 'marketing-automation', href: '/services/marketing-automation', name: 'Marketing Automation', short: 'Automation', icon: 'bolt', group: 'Grow',
    blurb: 'Follow-up that never forgets. Email drips, CRM flows and reporting on autopilot.', more: { href: '/marketing-channel-finder', label: 'Find your best channels' } },
  { slug: 'pitch-decks-sales-materials', href: '/services/pitch-decks-sales-materials', name: 'Pitch Decks & Sales Materials', short: 'Pitch Decks', icon: 'rocket', group: 'Sell',
    blurb: 'Investor decks, brochures and collateral behind $20MM+ raised and $10MM in closed contracts.', more: { href: '/strategy-guide', label: 'Get the free strategy guide' } },
  { slug: 'sales-training', href: '/services/sales-training', name: 'Sales Training', short: 'Sales Training', icon: 'handshake', group: 'Sell',
    blurb: 'Scripts, process and coaching that help your team turn more leads into closed deals.', more: { href: '/marketing-roi-calculator', label: 'What a better close rate is worth' } },
  { slug: 'video-production', href: '/services/video-production', name: 'Video, 3D & Graphic Design', short: 'Video & 3D', icon: 'play', group: 'Sell',
    blurb: 'Video production, 3D product renderings and graphics that stop the scroll.', more: { href: '/portfolio', label: 'See our work' } },
];

export const TOOLS = [
  { href: '/marketing-roi-calculator', name: 'Marketing ROI Calculator', blurb: 'True return with margin, repeat buyers and referrals.', icon: 'chart' },
  { href: '/spend-calculator', name: 'Marketing Spend Calculator', blurb: 'How much should you invest? Get a budget range.', icon: 'dial' },
  { href: '/marketing-channel-finder', name: 'Marketing Channel Finder', blurb: 'SEO, ads, social, mail or billboards? Find your best bet.', icon: 'magnet' },
  { href: '/site-design-estimator', name: 'Website ROI Calculator', blurb: 'See what your website is leaving on the table.', icon: 'browser' },
  { href: '/social-media-management-estimator', name: 'Social Media Time Calculator', blurb: 'What DIY social really costs you.', icon: 'chat' },
];

export const RESOURCES = [
  { href: '/blog', name: 'Marketing Cheat Codes (Blog)', blurb: 'Plain-talk marketing strategy from the field.' },
  { href: '/strategy-guide', name: 'Free Marketing Strategy Guide', blurb: 'Our playbook. Free.' },
  { href: '/free-resources', name: 'Free Resources', blurb: 'Every free tool in one place.' },
  { href: '/happiness-guarantee', name: 'Happiness Guarantee', blurb: 'Walk away anytime. Seriously.' },
  { href: '/site-features', name: 'What’s in Every Website', blurb: 'Speed, SEO, interactivity: standard.' },
  { href: '/questionnaire', name: 'Website Questionnaire', blurb: 'Step one of your new site.' },
];

export const TESTIMONIALS = [
  { name: 'Walter Ulrich', role: 'President & CEO', company: 'Medical Bridges',
    quote: 'Red hot BeCAuse Marketing upgraded Medical Bridge’s website from the stone age to state of the art…' },
  { name: 'Patrick Blake', role: 'CEO', company: 'Lone Star Industrial Materials',
    quote: 'Being a serial entrepreneur Brandon has been an invaluable asset to all of my entities…' },
  { name: 'Nicole Hawkins', role: 'Marketing', company: 'Chrysler / Mopar',
    quote: 'They were great to work with and exceeded all expectations! They delivered on what was promised plus some…' },
  { name: 'Jessica Carollo', role: 'Marketing', company: 'Moore Control Systems Inc.',
    quote: 'Because Marketing has been incredible to work with from the start…' },
  { name: 'Mark Quinn', role: 'Co-Founder', company: 'Spink & Co',
    quote: 'I have worked with Because Marketing on a few different occasions and they have NEVER let me down…' },
  { name: 'Rhonnika Clifton', role: 'Owner', company: 'R.J. Clifton Designs',
    quote: 'Because Marketing was a breath of fresh air in my search for a company to assist with my SEO goals…' },
  { name: 'Jerome Howard', role: 'Owner', company: 'Dynamic Performance Development',
    quote: 'Brandon and his team did a phenomenal job with my site…' },
  { name: 'Belle Lundon', role: 'Singer / Songwriter / Actress', company: '',
    quote: 'Highly recommended. Professional and did an exceptional job within a short amount of time…' },
];

export const CLIENT_NAMES = [
  'Chrysler / Mopar', 'Medical Bridges', 'Lone Star Industrial Materials', 'RohmTek', 'Texas Pro Fleet',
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
