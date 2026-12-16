import cowboy from '../assets/work/cowboy-jack.png';
import lakeside from '../assets/work/lakeside.png';
import fleet from '../assets/work/texas-pro-fleet.png';
import xl from '../assets/work/xtreme-living.png';
import type { ImageMetadata } from 'astro';

export type CaseStudy = {
  slug: string; // /portfolio/<slug>. "lakeside" and "cowboy-jack" keep their existing Wix URLs.
  client: string;
  title: string; // SEO title
  description: string; // meta description
  industry: string;
  location?: string;
  year: string;
  url?: string;
  urlLabel?: string;
  image?: ImageMetadata;
  palette: [string, string, string]; // bg, accent, ink for the typographic cover when no screenshot
  mark: string; // big letterform for the typographic cover
  headline: string;
  summary: string;
  challenge: string;
  approach: string[];
  features: string[];
  services: string[];
  isNew?: boolean;
  featured?: boolean;
};

export const WORK: CaseStudy[] = [
  {
    slug: 'lakeside',
    client: 'Lakeside Floors To Go',
    title: 'Lakeside Floors To Go Website Case Study',
    description:
      'How Because Marketing rebuilt the homepage for Lakeside Floors To Go, a family-owned Huffman, TX flooring showroom, with a cinematic hero, live sale countdown and commercial sector pages.',
    industry: 'Flooring retail & commercial installs',
    location: 'Huffman, TX',
    year: '2026',
    url: 'https://becausemarketing2025.github.io/lakeside-floors/',
    urlLabel: 'View the homepage concept',
    image: lakeside,
    palette: ['#14181f', '#d1222f', '#f6f1ea'],
    mark: 'L',
    headline: 'Floors for the way you live.',
    summary:
      'A family-owned showroom since 2000 deserved a homepage that feels like walking into the store: warm rooms, real people and a clear path to a free in-home measure.',
    challenge:
      'Homeowners shop flooring online long before they visit. Lakeside needed to compete with big-box retailers on first impression while making their local, family-run service the reason to choose them, and they needed to speak to builders, schools and property managers on the same site.',
    approach: [
      'Cinematic full-bleed hero with rotating stories: shop floors, visit the showroom, easy financing.',
      'Live sale countdown bar that turns seasonal promotions into urgency without discount clutter.',
      'Proof up front: years serving neighbors, product categories and five-star service in one glance.',
      'Commercial sector entry points for builders, education, government, healthcare, multifamily, office and retail.',
    ],
    features: ['Free in-home measure booking', 'Financing calculator path', 'Partner (builder) login', 'Sale countdown', 'Sector landing hooks'],
    services: ['Website design', 'Copywriting', 'Local SEO', 'Photography direction'],
    featured: true,
  },
  {
    slug: 'cowboy-jack',
    client: 'Cowboy Jack',
    title: 'Cowboy Jack Website Case Study',
    description:
      'A kid-friendly, parent-approved website concept for Cowboy Jack (YouTube @CowboyJackShow): episodes, a merch shop, a rewards program and partner pages in one bright, playful brand world.',
    industry: 'Kids’ entertainment & creator brand',
    year: '2026',
    url: 'https://becausemarketing2025.github.io/cowboy-jack/',
    urlLabel: 'View the website concept',
    image: cowboy,
    palette: ['#1d3b8f', '#f5a623', '#fff8ec'],
    mark: 'CJ',
    headline: 'Yee-haw meets e-commerce.',
    summary:
      'Cowboy Jack is a YouTube creator for little explorers. We built a brand world that kids love and parents trust, with a path from every episode to the shop, the app and the rewards club.',
    challenge:
      'A YouTube channel builds an audience, but the platform owns it. Cowboy Jack needed a home base that turns viewers into subscribers, customers and partners, while staying safe, simple and fun for families.',
    approach: [
      'Rotating hero for featured episodes, brand spotlights and new merch.',
      'Separate lanes for kids (episodes and free stuff) and grown-ups (parents, shop, partners).',
      'Rewards program and flipbook experiences to keep families coming back.',
      'Built-in accessibility controls so every kid can join the ride.',
    ],
    features: ['Episode hub', 'Merch shop', 'Rewards program', 'Partner / sponsor page', 'Accessibility toolbar'],
    services: ['Brand world', 'Website design', 'E-commerce', 'Loyalty program'],
    featured: true,
  },
  {
    slug: 'texas-pro-fleet',
    client: 'Texas Pro Fleet (Luke Prentiss)',
    title: 'Texas Pro Fleet Website Case Study',
    description:
      'Texas Pro Fleet, led by Luke Prentiss, got a scroll-story website, an industries library, a fleet report builder and a customer portal, built on Wix Studio with custom Velo code.',
    industry: 'Commercial fleet leasing',
    location: 'Texas',
    year: '2026',
    url: 'https://www.texasprofleet.com',
    urlLabel: 'TexasProFleet.com',
    image: fleet,
    palette: ['#13202d', '#b8893b', '#f4f1ea'],
    mark: 'TPF',
    headline: 'Acquire smarter. Manage better. Replace strategically.',
    summary:
      'Luke Prentiss helps Texas businesses lease and manage fleets. We built a site that sells the strategy, not just the vehicle, with a report builder that turns a conversation into a deliverable.',
    challenge:
      'Fleet leasing is a trust sale with a long cycle. Luke needed a site that proves expertise before the first call, captures serious leads with real fleet data and gives customers a reason to log in after the deal closes.',
    approach: [
      'Scroll-story homepage that walks owners from one service truck to a growing fleet.',
      'Industries library powered by a CMS so every vertical gets its own search-friendly page.',
      '“Begin your report” intake that feeds a custom fleet report builder and shareable report pages.',
      'Customer portal with mileage logs, warranty terms and account activity.',
    ],
    features: ['Fleet report builder', 'Customer portal', 'Industries CMS', 'Lead intake to CRM', '9 core pages'],
    services: ['Website design', 'Custom web app', 'Wix Velo development', 'Lead generation'],
    featured: true,
  },
  {
    slug: 'xtreme-living',
    client: 'Xtreme Luxury Living',
    title: 'Xtreme Luxury Living Website Case Study',
    description:
      'An immersive, dark-luxury website for Xtreme Luxury Living’s self-funded luxury rental program: architectural storytelling, a five-year portfolio program and an eligibility flow.',
    industry: 'Luxury real estate investment',
    location: 'Houston, TX',
    year: '2026',
    image: xl,
    palette: ['#070b14', '#c9d4e6', '#f1f4f9'],
    mark: 'XL',
    headline: 'Self-funded luxury rentals.',
    summary:
      'Three homes a year. Five years. Fifteen homes. We turned a sophisticated investment program into an architectural, sheet-by-sheet story with one clear next step: check your eligibility.',
    challenge:
      'Investment programs live or die on clarity and credibility. Xtreme Living needed to explain a multi-part program (new townhomes, energy subsidies, in-house financing) to high-net-worth buyers without it reading like a brochure.',
    approach: [
      'Blueprint-inspired navigation: every section is a numbered “sheet” with a progress rail.',
      'Cinematic dusk photography and site films that sell the lifestyle and the build quality.',
      'Program explainer that breaks the five-year plan into simple, scannable steps.',
      'Eligibility check as the single primary call to action across the site.',
    ],
    features: ['Clickable prototype', 'Eligibility flow', 'Program explainer', 'Video storytelling', 'Wix Studio build'],
    services: ['Website design', 'Investor messaging', 'Prototype & UX', 'Video direction'],
    featured: true,
  },
  {
    slug: 'rohmtek',
    client: 'RohmTek',
    title: 'RohmTek Website Case Study',
    description:
      'RohmTek, a Houston analytical instrument rental and lab services company, needed a website that makes complex XRF and FT-IR rentals and lab testing easy to understand and easy to order.',
    industry: 'Analytical instruments & lab services',
    location: 'Houston, TX',
    year: '2025',
    url: 'https://www.rohmtek.com',
    urlLabel: 'RohmTek.com',
    palette: ['#0d1b2a', '#2ec4b6', '#e9f5f4'],
    mark: 'Rt',
    headline: 'Data generation made easy.',
    summary:
      'RohmTek rents portable analytical instruments and runs lab testing for oil & gas, mining, metals, battery and semiconductor teams. The site makes a technical offer feel simple.',
    challenge:
      'Buyers range from field geologists to lab managers, and the catalog is deeply technical: Bruker FT-IR, Thermo Niton XRF, Olympus Vanta and more. RohmTek needed a site that serves experts fast without losing newcomers.',
    approach: [
      'Lead with the outcome (“Data Generation Made Easy”), then route by need: rent, test, or get support.',
      'Industry entry points for oil & gas, mining, geothermal, carbon capture, metals, agriculture, art & archaeology, battery and semiconductor.',
      'Instrument rental pages structured for search, with clear specs and a quote path.',
      'Services for calibration, data verification, method development and project management.',
    ],
    features: ['Instrument rental catalog', 'Lab testing services', 'Industry pages', 'Quote requests'],
    services: ['Website design', 'Technical copywriting', 'SEO structure'],
  },
  {
    slug: 'school-safety-solutions',
    client: 'School Safety Solutions',
    title: 'School Safety Solutions Website Case Study',
    description:
      'School Safety Solutions LLC helps K-12 schools align safety strategy with expert assessments, training and support. We built a calm, credible Wix Studio site for school leaders.',
    industry: 'K-12 school safety training',
    location: 'Texas',
    year: '2026',
    url: 'https://www.schoolsafetysolutionsllc.com',
    urlLabel: 'SchoolSafetySolutionsLLC.com',
    palette: ['#0f2a44', '#f2b134', '#f3f6f9'],
    mark: 'S³',
    headline: 'Create a safer learning environment.',
    summary:
      'School leaders need a partner they can trust with their students and staff. The site communicates calm expertise and makes it simple to request an assessment or training.',
    challenge:
      'Safety is an emotional, high-stakes purchase made by committees. The site had to feel reassuring rather than alarming, show credentials fast and give administrators clear next steps.',
    approach: [
      'A calm, confident visual system: steady navy, warm accents, lots of breathing room.',
      'Services framed around how schools buy: assessments, training and ongoing support.',
      'Resources section that builds trust before the first meeting.',
      'Built on Wix Studio so the team can update trainings and resources themselves.',
    ],
    features: ['Services overview', 'Resources library', 'Contact & assessment requests', 'Wix Studio build'],
    services: ['Website design', 'Brand messaging', 'Wix Studio'],
  },
  {
    slug: 'know-your-worth-counseling',
    client: 'Know Your Worth Counseling',
    title: 'Know Your Worth Counseling Website',
    description:
      'Know Your Worth Counseling and Wellness offers online counseling and medication management across Texas. Our newest client: a warm, welcoming site built to help people take the first step.',
    industry: 'Mental health & telehealth',
    location: 'Southlake, TX · serving all of Texas',
    year: '2026',
    url: 'https://knowyourworthcounseling.com',
    urlLabel: 'KnowYourWorthCounseling.com',
    palette: ['#2b2238', '#e8a598', '#fbf5f2'],
    mark: 'K',
    headline: 'When you know your worth, you live differently.',
    summary:
      'A women-owned virtual practice offering individual, couples, family and teen counseling, EMDR and psychiatric medication management statewide. The site has one job: make reaching out feel safe.',
    challenge:
      'People looking for a therapist are often at a hard moment. The site needs to feel human, explain services and insurance plainly, and make booking a first session the easiest thing on the page, while ranking for “online counseling in Texas.”',
    approach: [
      'Warm, welcoming tone: “You belong here.”',
      'Service pages for counseling, EMDR, Christian counseling, medication management and GeneSight testing.',
      'Clinician profiles that help people choose the right fit.',
      'Statewide telehealth SEO for Texas, anchored by the Southlake office.',
    ],
    features: ['Clinician profiles', 'Service pages', 'Insurance info', 'Telehealth booking path', 'Statewide SEO'],
    services: ['Website design', 'SEO', 'Copywriting'],
    isNew: true,
  },
];

export const workHref = (slug: string) => `/portfolio/${slug}`;
