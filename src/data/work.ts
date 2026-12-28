import type { ImageMetadata } from 'astro';

// Screenshots are captured from the live sites after the hero has fully loaded (1440x900 desktop, 390x844 @2x mobile).
// Hover videos live in public/work/<slug>.webm|.mp4 (960x600, 10 s slow scroll, muted; elvae-sleep and austin-custom-pools run 12.5 s).
const shots = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.jpg', { eager: true });
const shot = (name: string) => shots[`../assets/work/${name}.jpg`]?.default;

export const CATEGORIES = ['Website Design', 'Application Development', 'SEO'] as const;
export type Category = (typeof CATEGORIES)[number];

export type CaseStudy = {
  slug: string; // /portfolio/<slug>. "lakeside" and "cowboy-jack" keep their existing Wix URLs.
  client: string;
  /** Shorter name for tight lists such as the footer. */
  short?: string;
  title: string; // SEO title
  description: string; // meta description
  industry: string;
  location?: string;
  year: string;
  url?: string;
  urlLabel?: string;
  image?: ImageMetadata;
  mobileImage?: ImageMetadata;
  /** Picture behind the client's name when it is highlighted in the Work menu. No text in it. */
  menuImage?: ImageMetadata;
  /** object-position for cards much wider than the screenshot, when the headline sits low on the page. */
  focus?: string;
  video?: boolean; // has /work/<slug>.webm + .mp4 hover preview
  categories: Category[];
  /** Extra footer dropdowns for work that has started but isn't part of the case study yet. Doesn't tag the case study or the /portfolio filters. */
  footerAlso?: Category[];
  palette: [string, string, string]; // bg, accent, ink for the typographic cover when no screenshot
  mark: string; // big letterform for the typographic cover
  headline: string;
  summary: string;
  stat?: { value: string; label: string }; // big proof number in the case study hero
  challenge: string;
  approach: string[];
  features: string[];
  services: string[];
  isNew?: boolean;
  /** Corner bubble for a fresh launch by an existing client, e.g. 'Just launched'. Shows instead of "New client". */
  badge?: string;
  /** A concept/prototype build rather than a live client site. Shows a small "Prototype" bubble wherever the case study appears. */
  prototype?: boolean;
  featured?: boolean;
  /** Left out of the home page, menus, footer and "next" links. It still shows on its own page, on service pages that showcase it and, with `inPortfolio`, in the /portfolio grid. */
  unlisted?: boolean;
  /** Show an unlisted case study in the /portfolio grid anyway. */
  inPortfolio?: boolean;
};

export const WORK: CaseStudy[] = [
  {
    slug: 'elvae-sleep',
    categories: ['Website Design', 'SEO'],
    image: shot('elvae-sleep'),
    mobileImage: shot('elvae-sleep-mobile'),
    focus: '50% 100%',
    video: true,
    client: 'Elvaé Sleep',
    title: 'Elvaé Sleep Luxury Mattress Brand & Website Case Study',
    description:
      'How Because Marketing developed the Elvaé luxury mattress brand: brand identity, product guidance, an online store, SEO, social media and placement on the retail floor.',
    industry: 'Luxury mattresses',
    location: 'Québec, Canada',
    year: '2026',
    url: 'https://www.elvaesleep.com/',
    urlLabel: 'elvaesleep.com',
    palette: ['#2b1d18', '#b8505a', '#f6f1ea'],
    mark: 'é',
    headline: 'A luxury bed brand, from name to showroom.',
    summary:
      'Elvaé mattresses are made by hand in Québec by a family workshop that opened in 1980. We developed the brand, advised on the products, built the website, led the marketing, social media and SEO, and placed the beds at retail.',
    challenge:
      'Four decades of craft needed a brand to match it. Luxury shoppers needed to feel the quality before they ever touched a bed, understand nine comforts without a salesperson beside them, and then choose: order online or go lie down on one. Retailers needed a reason to give it floor space.',
    approach: [
      'A brand world built around the split “e”: the logo, the quilted pattern on every cover, the color, the type and a calm, confident voice.',
      'Product guidance that shaped a clear line: three collections (e4.2, e3.2 and e3.1) and nine named comforts, from Encore at ultra firm to Couture at ultra plush.',
      'A cinematic website with film-style scenes, a 3D bed you can turn and flip on screen, and a layer-by-layer look at what is inside.',
      'Two ways to buy: order online with white-glove delivery, or find a showroom by ZIP code and see which beds are on the floor.',
      'Marketing, social media and SEO that carry one message everywhere, with a journal, comfort guide and comparison pages that answer what shoppers ask.',
      'Retail placement, with every bed and all nine comforts on the floor at Sleepworks on Long Island, New York.',
    ],
    features: ['3D bed viewer', 'Comfort scale & guide', 'Compare every bed', 'Online store', 'Showroom finder by ZIP code', 'Retailer sign-up path', 'Journal', 'Private consultation booking'],
    services: ['Brand development', 'Product guidance', 'Website design', 'Marketing', 'Social media', 'SEO', 'Retail placement'],
    featured: true,
  },
  {
    slug: 'lakeside',
    prototype: true,
    categories: ['Website Design'],
    image: shot('lakeside'),
    mobileImage: shot('lakeside-mobile'),
    video: true,
    client: 'Lakeside Floors To Go',
    title: 'Lakeside Floors To Go Website Case Study',
    description:
      'How Because Marketing rebuilt the homepage for Lakeside Floors To Go, a family-owned Huffman, TX flooring showroom, with a cinematic hero, live sale countdown and commercial sector pages.',
    industry: 'Flooring retail & commercial installs',
    location: 'Huffman, TX',
    year: '2026',
    url: 'https://becausemarketing2025.github.io/lakeside-floors/',
    urlLabel: 'View the homepage concept',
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
    slug: 'austin-custom-pools',
    badge: 'Just launched',
    categories: ['Website Design'],
    image: shot('austin-custom-pools'),
    mobileImage: shot('austin-custom-pools-mobile'),
    menuImage: shot('austin-custom-pools-menu'),
    video: true,
    client: 'Austin Custom Pools',
    title: 'Austin Custom Pools Website & 3D Pool Designer Case Study',
    description:
      'How Because Marketing rebuilt the website for Austin Custom Pools, a family-owned Houston pool builder: a dive-in opening, a pool that builds as you scroll and a 3D pool designer.',
    industry: 'Custom pool builder',
    location: 'Houston, TX',
    year: '2026',
    url: 'https://www.austincustompools.net/',
    urlLabel: 'austincustompools.net',
    palette: ['#061a2e', '#f4b25f', '#e6ecee'],
    mark: 'A',
    headline: 'Design your pool before anyone digs.',
    summary:
      'Austin Custom Pools has built and remodeled Houston pools since 1992. We rebuilt the website so homeowners can dive into the water, watch a pool go in stage by stage, and design their own in 3D.',
    challenge:
      'A custom pool is a big check for something nobody can see yet, and most builders’ sites show little more than finished photos. Austin spent years repairing pools other people built, and that is the reason to hire him. The site had to make that point fast, answer the money and permit questions early, and give homeowners something to do besides fill out a form.',
    approach: [
      'An opening you fall into: a pool seen from above with water that ripples under the cursor, then a scroll that takes you below the surface.',
      'A pool that builds itself as you scroll, from layout and excavation through rebar, gunite, tile and decking to the first night with the lights on.',
      'A 3D pool designer: pick the shape, size, water color, spa, waterfalls, fire and decking, change the time of day, then place the pool in a photo of your own yard.',
      'A direct path from idea to lead: save or share the design, or send it to Austin with the quote request.',
      'Straight answers before the first call: published price ranges, permits, a payment calculator and seven questions to ask any builder.',
      'Every old page address kept, with new guides on Houston pool costs, permits and timelines.',
    ],
    features: ['3D pool designer', 'See it in your own yard', 'Scroll-built 3D pool', 'Interactive water', 'Before & after sliders', 'Day-to-night lighting switch', 'Payment calculator', 'Step-by-step quote form'],
    services: ['Website design', 'Copywriting', '3D & interactive design', 'Custom development'],
    featured: true,
  },
  {
    slug: 'cowboy-jack',
    prototype: true,
    categories: ['Website Design'],
    image: shot('cowboy-jack'),
    mobileImage: shot('cowboy-jack-mobile'),
    video: true,
    client: 'Cowboy Jack',
    title: 'Cowboy Jack Website Case Study',
    description:
      'A kid-friendly, parent-approved website concept for Cowboy Jack (YouTube @CowboyJackShow, 360M+ views): episodes, a merch shop, a rewards program and partner pages in one bright, playful brand world.',
    industry: 'Kids’ entertainment & creator brand',
    year: '2026',
    url: 'https://becausemarketing2025.github.io/cowboy-jack/',
    urlLabel: 'View the website concept',
    palette: ['#1d3b8f', '#f5a623', '#fff8ec'],
    mark: 'CJ',
    headline: 'Yee-haw meets e-commerce.',
    stat: { value: '360M+', label: 'YouTube views' },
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
    isNew: true,
  },
  {
    slug: 'texas-pro-fleet',
    categories: ['Website Design', 'Application Development'],
    image: shot('texas-pro-fleet'),
    mobileImage: shot('texas-pro-fleet-mobile'),
    video: true,
    client: 'Texas Pro Fleet',
    title: 'Texas Pro Fleet Website Case Study',
    description:
      'Texas Pro Fleet, led by Luke Prentiss, got a scroll-story website, an industries library, a fleet report builder and a customer portal, built on Wix Studio with custom Velo code.',
    industry: 'Commercial fleet leasing',
    location: 'Texas',
    year: '2026',
    // texasprofleet.com 301s to an unrelated site as of Dec 2026, so no outbound link until that's fixed.
    urlLabel: 'TexasProFleet.com',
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
    categories: ['Website Design'],
    image: shot('xtreme-living'),
    mobileImage: shot('xtreme-living-mobile'),
    video: true,
    client: 'Xtreme Luxury Living',
    title: 'Xtreme Luxury Living Website Case Study',
    description:
      'An immersive, dark-luxury website for Xtreme Luxury Living’s self-funded luxury rental program: architectural storytelling, a five-year portfolio program and an eligibility flow.',
    industry: 'Luxury real estate investment',
    location: 'Houston, TX',
    year: '2026',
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
    categories: ['Website Design'],
    image: shot('rohmtek'),
    mobileImage: shot('rohmtek-mobile'),
    video: true,
    client: 'RohmTek',
    title: 'RohmTek Website Redesign Case Study',
    description:
      'A website redesign for RohmTek, a Houston analytical instrument rental and lab services company: field-ready XRF and FT-IR rentals, lab testing, Pulse data delivery and Bruker instrument sales, with an instrument finder that matches each job to the right tool.',
    industry: 'Analytical instruments & lab services',
    location: 'Houston, TX',
    year: '2026',
    url: 'https://becausemarketing2025.github.io/RohmTek/',
    urlLabel: 'View the website redesign',
    palette: ['#0b0f0c', '#2bd14a', '#eef6ef'],
    mark: 'Rt',
    headline: 'Field-ready instruments. Lab-grade results.',
    summary:
      'RohmTek rents handheld analytical instruments, runs a Houston lab and delivers results through its own data portal, for oil & gas, mining, metals, battery and semiconductor teams. The redesign makes a deeply technical offer feel simple.',
    challenge:
      'Buyers range from field geologists to lab managers, and the catalog is deeply technical: Bruker FT-IR and XRF, Thermo Niton, Olympus Vanta and more. RohmTek needed a site that serves experts fast, walks newcomers to the right instrument and turns both into quote requests.',
    approach: [
      'A cinematic, field-to-lab hero that rotates through the three things RohmTek does: rent, analyze and deliver.',
      'Five clear service lanes: equipment rentals, laboratory services, Pulse data delivery, Bruker instrument sales and service & calibration.',
      'An instrument finder: answer three questions about what you are testing and where, and see the matching instruments instantly.',
      'Individual pages for every instrument, structured for search, each with specs and a direct quote path.',
    ],
    features: ['Instrument finder', 'Rental catalog', 'Instrument detail pages', 'Lab services', 'Pulse data portal page', 'Bruker sales hub', 'Quote requests'],
    services: ['Website design', 'Technical copywriting', 'SEO structure', 'Interactive tools'],
  },
  {
    slug: 'school-safety-solutions',
    categories: ['Website Design'],
    footerAlso: ['SEO'], // SEO engagement just started (Dec 2026): no results to claim yet
    image: shot('school-safety-solutions'),
    mobileImage: shot('school-safety-solutions-mobile'),
    video: true,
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
    slug: 'truly-guided-plumbing',
    categories: ['Website Design'],
    image: shot('truly-guided-plumbing'),
    mobileImage: shot('truly-guided-plumbing-mobile'),
    video: true,
    client: 'Truly Guided Plumbing',
    title: 'Truly Guided Plumbing Website Case Study',
    description:
      'A website for Truly Guided Plumbing, a family-owned, owner-operated plumbing company serving homeowners, businesses and property managers across Greater Houston: emergency help up front, every service explained and an easy path to book.',
    industry: 'Residential & commercial plumbing',
    location: 'Greater Houston, TX',
    year: '2026',
    url: 'https://www.trulyguidedplumbing.com/',
    urlLabel: 'TrulyGuidedPlumbing.com',
    palette: ['#1f4e5f', '#5fb7c4', '#f2f8f9'],
    mark: 'TG',
    headline: 'Plumbing, guided right.',
    summary:
      'Branden and Alex run a family-owned plumbing company built on honest guidance and owner-operated accountability. Their site had to feel as trustworthy as they are, and get a homeowner with a leak to the phone fast.',
    challenge:
      'Plumbing is a crowded, price-driven search, and most competitor sites look the same. Truly Guided needed to stand out as the family you can trust, explain why they inspect before quoting, and serve both homeowners and commercial property managers without one audience drowning out the other.',
    approach: [
      'A rotating hero with the real family and van, with separate paths for homeowners and commercial customers.',
      'Emergency phone number and license in a bar on every page, plus Call Now and Book Online always in reach.',
      'A room-by-room services explorer (bathroom, kitchen, exterior, laundry, utility, drainage) so people find their exact problem.',
      'A simple four-step process and plain-talk FAQ that explain inspect-before-pricing up front.',
      'An interactive Greater Houston service-area map and city list built for local search.',
    ],
    features: ['Emergency call bar', 'Room-by-room services explorer', 'Homeowner & commercial paths', 'Interactive service-area map', 'Online booking & request form'],
    services: ['Website design', 'Copywriting', 'Local SEO', 'Booking & lead capture'],
  },
  {
    slug: 'know-your-worth-counseling',
    categories: ['SEO'],
    image: shot('know-your-worth-counseling'),
    mobileImage: shot('know-your-worth-counseling-mobile'),
    client: 'Know Your Worth Counseling',
    short: 'Know Your Worth',
    title: 'Know Your Worth Counseling SEO Case Study',
    description:
      'Know Your Worth Counseling and Wellness offers online counseling and medication management across Texas. Because Marketing runs their SEO: statewide telehealth visibility, service-page search structure and local signals.',
    industry: 'Mental health & telehealth',
    location: 'Southlake, TX · serving all of Texas',
    year: '2026',
    url: 'https://knowyourworthcounseling.com',
    urlLabel: 'KnowYourWorthCounseling.com',
    palette: ['#2b2238', '#e8a598', '#fbf5f2'],
    mark: 'K',
    headline: 'Found by the people who need it most.',
    summary:
      'A women-owned virtual practice offering counseling, EMDR and psychiatric medication management statewide. Our job is search: making sure Texans looking for online therapy find Know Your Worth first.',
    challenge:
      'Online therapy is one of the most competitive searches in Texas, crowded by national telehealth brands with huge budgets. A local, statewide practice needed to show up for “online counseling in Texas” and for each specialty, without sounding like an ad.',
    approach: [
      'Keyword map built around how people actually search: by need (anxiety, couples, teens), by treatment (EMDR, medication management) and by place.',
      'On-page SEO across every service page: titles, headings, internal links and FAQ structure that answers real questions.',
      'Statewide telehealth targeting anchored by the Southlake office, with Google Business Profile and local citation work.',
      'Monthly reporting on rankings, calls and booked sessions, so effort goes where it produces appointments.',
    ],
    features: ['Keyword strategy', 'On-page optimization', 'Google Business Profile', 'Local citations', 'Monthly ranking reports'],
    services: ['SEO', 'Local SEO', 'Content strategy', 'Reporting'],
  },
  {
    slug: 'bedhead-marketing',
    categories: ['Website Design'],
    image: shot('bedhead-marketing'),
    mobileImage: shot('bedhead-marketing-mobile'),
    video: true,
    client: 'Bedhead Marketing',
    title: 'Bedhead Marketing Website Design Case Study',
    description:
      'Bedhead Marketing is Because Marketing’s sister company, focused on building bedding brands. Because Marketing designed and built a scroll-driven website that shows the work, the team and the category experience in one story.',
    industry: 'Mattress & bedding marketing agency',
    year: '2026',
    url: 'https://www.bedheadmarketing.com/',
    urlLabel: 'BedheadMarketing.com',
    palette: ['#1b0d24', '#f47eb0', '#fdf8ee'],
    mark: 'Bh',
    headline: 'Waking up the bedding industry.',
    summary:
      'Bedhead Marketing is Because Marketing’s sister company, focused on building bedding brands. It works only with mattress and bedding companies: product, brand, 3D, digital and sales training. The site had to prove that specialist depth to manufacturers, retailers and suppliers in the first few seconds.',
    challenge:
      'Every agency in the category says the same things. Bedhead needed a site that felt as considered as the brands it builds, made its film and 3D work the hero, and turned years of industry experience into something a buyer could see at a glance.',
    approach: [
      'A cinematic 3D showroom hero with one clear promise: waking up the bedding industry.',
      'A scroll-driven story that starts with how alike the category sounds, then shows how Bedhead helps a brand stand apart.',
      'A floating wall of client films and 3D work, followed by the team and the numbers behind them.',
      'Case studies, a launch-journey section and a guided project form that routes each enquiry to the right people.',
    ],
    features: ['Scroll-driven storytelling', '3D & film showcase', 'Team & experience section', 'Case study library', 'Guided project form'],
    services: ['Website design', 'Development', 'Motion & interaction', 'Copywriting'],
  },
  {
    slug: 'coach-laurie-golf',
    categories: ['Application Development'],
    image: shot('coach-laurie-golf'),
    mobileImage: shot('coach-laurie-golf-mobile'),
    client: 'Coach Laurie Golf',
    short: 'Coach Laurie Golf',
    title: 'Coach Laurie Golf Hours Portal App Case Study',
    description:
      'A private hours portal for Coach Laurie Golf, a PGA Associate-led junior golf program. Players and parents log practice, the coach sees who is behind on weekly goals, and every season is tracked in one place.',
    industry: 'Junior golf coaching',
    year: '2026',
    urlLabel: 'Laurie Golf Hours Portal',
    palette: ['#14110f', '#ff6a13', '#f6f2ec'],
    mark: 'LG',
    headline: 'Own every hour. See every gain.',
    summary:
      'Coach Laurie runs a junior golf program where players have to log the hours behind their game. We built a private portal where players and parents record practice in seconds and the coach sees the whole team at a glance.',
    challenge:
      'Hours lived in website forms and a database only the coach could read. Families couldn’t easily see where a player stood against the weekly goal, and each new semester meant starting the records over. The portal also holds information about minors, so it had to be private by default.',
    approach: [
      'Separate player, parent and coach sign-ins, so each family sees only its own player and the coach sees everyone.',
      'A log form built for phones: quick picks for activity and minutes, plus “repeat last” for the session a player does every week.',
      'A coach dashboard that flags who is behind the weekly goal, with team totals, hours by activity and a feed of recent activity.',
      'Semester tools: start a new season, carry players over, look back at past semesters and print a semester report.',
      'Messages, a team schedule, private lesson balances and email alerts, with a guided tour the first time anyone signs in.',
    ],
    features: ['Player, parent & coach logins', 'Weekly goal tracking', 'Coach team dashboard', 'Semester history & reports', 'Messages & team schedule', 'Private lesson balances'],
    services: ['Web app design', 'Application development', 'Data migration', 'Brand'],
  },
  {
    slug: 'bednet',
    categories: ['Application Development'],
    image: shot('bednet'),
    mobileImage: shot('bednet-mobile'),
    video: true,
    client: 'BedNet (Bedhead Network)',
    title: 'BedNet Private Industry Network App Case Study',
    description:
      'BedNet is a private, members-only network for mattress and furniture industry professionals. Because Marketing designed and built the web app: verified applications, LinkedIn sign-in, member approvals and a daily editorial note.',
    industry: 'Mattress & furniture industry network',
    year: '2026',
    url: 'https://www.bedheadnetwork.com',
    urlLabel: 'BedheadNetwork.com',
    palette: ['#1b0d24', '#e07aa0', '#fdf8ee'],
    mark: 'Bn',
    headline: 'Connect with industry leaders.',
    summary:
      'Manufacturers, retailers, distributors and suppliers in the sleep and furniture business needed a place of their own. BedNet is a private network where every member is verified and every conversation is with someone in the trade.',
    challenge:
      'Open social networks are noisy and full of people outside the industry. BedNet needed to feel exclusive and trustworthy from the first screen, keep the wrong people out without slowing the right people down, and give members a reason to come back every day.',
    approach: [
      'A calm, editorial first screen: who it’s for, what members get and one clear choice between signing in and applying.',
      'Apply with LinkedIn: name, photo and email import in one click, with a manual path for anyone who prefers it.',
      'Application and approval flow so every member is a verified industry professional before they get access.',
      '“A note for today”: a short daily editorial line that gives members a reason to open the app.',
    ],
    features: ['Members-only access', 'LinkedIn sign-in & sharing', 'Application & approval flow', 'Member profiles', 'Daily editorial note'],
    services: ['Web app design', 'Application development', 'Authentication & onboarding', 'Brand'],
  },
  {
    slug: 'isa-handicap-app',
    categories: ['Application Development'],
    unlisted: true,
    inPortfolio: true, // Brandon, Dec 20: on /portfolio next to BedNet, still not on the home page
    image: shot('isa-handicap-app'),
    mobileImage: shot('isa-handicap-app-mobile'),
    video: true,
    client: 'Integrated Sportsman’s Association',
    short: 'ISA Handicap App',
    title: 'ISA Sports Shooting Handicap App Prototype Case Study',
    description:
      'A handicapping app prototype for the Integrated Sportsman’s Association: verified scores, discipline-specific handicaps, a leaderboard, training paths and member profiles that help shooting sports track competency and connect shooters.',
    industry: 'Sports shooting association',
    year: '2026',
    url: 'https://www.integratedsportsmansassociation.org/isa',
    urlLabel: 'ISA Handicap System (prototype)',
    palette: ['#24212b', '#c3a364', '#f6f3ee'],
    mark: 'ISA',
    headline: 'Every target counts.',
    summary:
      'The Integrated Sportsman’s Association wanted one fair standard for sporting clays, skeet, trap, 5-Stand and FITASC. We designed and built a working prototype of its handicap system: shooters log verified scores, earn a handicap for each discipline, train with purpose and meet the people they shoot with.',
    challenge:
      'In shooting sports, money and prizes ride on handicaps, yet most are self-reported, kept club by club and hard to trust. Newer shooters have little reason to enter against seasoned competitors, and there is no shared record of how a shooter is progressing. ISA needed a system that clubs and shooters could trust, and a prototype it could put in front of both to prove the idea.',
    approach: [
      'A shooter portal with one ISA member number and one record across every discipline, from score history to a handicap for each discipline and a Global Handicap for mixed events.',
      'Score submission and verification: every round stays pending until ISA approves it, and the control center flags scores that fall well below a shooter’s own average before they can move a handicap.',
      'A public leaderboard and a “How handicaps work” page with the formula and a calculator, so every competitor can see how the numbers are earned.',
      'A learning center with structured courses on safety, technique, strategy and the mental game, plus trainer profiles to turn score history into focused practice.',
      'Member profiles, events, meet-ups, messages and announcements to connect shooters, with a store, sponsor placements and Free and Premium memberships.',
      'An admin control center for scores, shooters, events, sponsors, store orders and announcements, with a demo mode that lets ISA flip between shooter and admin views.',
    ],
    features: ['Verified score submission', 'Discipline-specific handicaps', 'Global Handicap', 'Leaderboard & handicap calculator', 'Training courses & trainers', 'Member profiles & meet-ups', 'Events calendar', 'Admin control center', 'Free & Premium memberships'],
    services: ['Product strategy', 'Web app design', 'Application development', 'Prototype & demo mode'],
  },
];

/** Case studies for the home page, menus, footer and portfolio grid. */
export const LISTED = WORK.filter((w) => !w.unlisted);

/** Case studies for the /portfolio grid. */
export const PORTFOLIO = WORK.filter((w) => !w.unlisted || w.inPortfolio);

export const workHref = (slug: string) => `/portfolio/${slug}`;
