// Industry pages at /industries/<slug> (hub at /industries). Built from Search Console queries such as
// "home builder marketing agency", "marketing agency for beauty brands", "book marketing agency",
// "real estate marketing companies", "non profit marketing agency" and "ecommerce marketing agency".
// Case studies listed here must be real ones from work.ts.
import type { ClientItem } from '../components/rich/ClientProof.astro';

export type Industry = {
  slug: string;
  name: string; // menu / card name
  icon: string;
  img: string; // file in src/assets/gallery
  /** Hero picture when it should differ from the card image. */
  heroImg?: { img: string; alt: string };
  title: string; // <title>
  description: string;
  headline: string;
  intro: string;
  answer: { q: string; a: string; points?: string[] };
  challenges: { name: string; text: string }[];
  /** Channel mix, weight 0-100 = how much of the plan it usually gets. */
  channels: { name: string; weight: number; why: string }[];
  playbook: { name: string; text: string }[];
  work: string[];
  services: string[]; // hrefs
  /** Second hero button. Defaults to the budget calculator. */
  tool?: { href: string; label: string };
  /** Long-form sections under the playbook. */
  sections?: { h: string; html: string; art?: string }[];
  /** Past clients in this industry without a full case study. */
  clients?: { title: string; lead?: string; items: ClientItem[] };
  posts: string[];
  /** Short lead form above the FAQ, also the first hero button. */
  check?: 'hvac' | 'plumber' | 'b2b' | 'builder' | 'nonprofit' | 'realestate';
  faqs: { q: string; a: string }[];
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'home-services',
    name: 'Home Services & Trades',
    icon: 'bolt',
    img: 'home-services-clients.jpg',
    heroImg: { img: 'home-services-clients-hero.jpg', alt: 'Client home pages: KMR AV home automation, Ace Water Purification, Ameritec kitchen remodeling and Streamline Energy solar' },
    title: 'Marketing for Home Service Businesses | Plumbers, HVAC, Roofers',
    description: 'Marketing for plumbers, HVAC, electricians, roofers and remodelers: Google Business Profile, Local Services Ads, local SEO and fast follow-up that books more jobs.',
    headline: 'Book more jobs. <em>Answer faster.</em>',
    intro: 'When a pipe bursts, nobody reads ten websites. They call the first business on the map with good reviews that answers the phone. We make sure that’s you, and that every call and form gets followed up in minutes.',
    answer: {
      q: 'What is the best marketing for a home service business?',
      a: 'For plumbers, HVAC, electricians, roofers and other trades, the highest-return marketing is usually a complete Google Business Profile with a steady flow of reviews, Google Local Services Ads, service-and-city pages for local SEO, a fast mobile website with click-to-call, and instant follow-up on every lead. Seasonal email reminders then bring past customers back.',
      points: ['Win the Google map pack', 'Pay per lead with Local Services Ads', 'A page for every service and city', 'Answer every lead in minutes'],
    },
    challenges: [
      { name: 'Emergency searches', text: 'Buyers decide in minutes, on a phone, often after dark. Slow sites and missed calls lose the job.' },
      { name: 'Crowded maps', text: 'Every competitor wants the same three spots in the map pack. Reviews and relevance decide who gets them.' },
      { name: 'Seasonal swings', text: 'AC in summer, heating in winter, storms whenever. Marketing has to flex with the calendar.' },
    ],
    channels: [
      { name: 'Google Business Profile & reviews', weight: 95, why: 'The map pack gets the emergency calls. Reviews and complete profiles win it.' },
      { name: 'Local Services & Google Ads', weight: 85, why: 'Pay per lead or per click from people searching right now.' },
      { name: 'Local SEO & service pages', weight: 80, why: 'One page per service and city ranks for the searches that turn into jobs.' },
      { name: 'Follow-up & email', weight: 65, why: 'Instant replies, review requests and seasonal tune-up reminders.' },
      { name: 'Social & video', weight: 40, why: 'Before-and-after clips build trust and referrals.' },
    ],
    playbook: [
      { name: 'Fix the profile', text: 'Complete every Google Business field, categories and service areas, plus real job photos.' },
      { name: 'Turn on reviews', text: 'An automatic text or email asking every customer for a Google review.' },
      { name: 'Build service-city pages', text: 'Water heater repair in Katy, drain cleaning in Cypress, and so on.' },
      { name: 'Add pay-per-lead ads', text: 'Local Services Ads and tight Google Search campaigns.' },
      { name: 'Answer in minutes', text: 'Call tracking, instant text-back and a simple follow-up script.' },
    ],
    work: ['truly-guided-plumbing'],
    clients: {
      title: 'Local companies we’ve built for',
      items: [
        { name: 'Henson’s Designs', tag: 'Custom window coverings', img: 'sites/hensons-designs.jpg', text: 'A woman-owned company in Katy, Texas that makes custom blinds, shades, shutters and curtains. Finished rooms sell the work, and scheduling a call is the next step.', url: 'https://info7169680.wixsite.com/hensonsdesigns' },
        { name: 'Ace Water Purification', tag: 'Home water systems', img: 'sites/ace-water-purification.jpg', text: 'Whole home filters, well water softeners and purification systems. The site explains what’s in tap water, then offers a free water exam.', url: 'https://www.acewaterpurification.com/' },
        { name: 'Verdant Tree Farm & Landscape', tag: 'Tree farm', img: 'sites/verdant-tree-farm.jpg', text: 'A Houston tree farm for homeowners and commercial buyers. We built a site that opens with a walk through the trees, with separate paths for each kind of customer.' },
        { name: 'Forthebirds Farms', tag: 'Dog training', img: 'sites/forthebirds-farms.jpg', text: 'Training for family and hunting dogs. “We live and breathe dogs” says it all, and the training programs are one click away.', url: 'https://www.forthebirdsfarms.net/' },
      ],
    },
    services: ['/services/lead-generation', '/services/paid-advertising', '/websites'],
    sections: [
      { h: 'Run a plumbing or HVAC company?', html: `<p>Each trade has its own searches, seasons and best channels. We put the details on their own pages: <a href="/industries/plumbers">SEO and marketing for plumbers</a> and <a href="/industries/hvac">HVAC marketing and SEO</a>.</p>\n<p>Need a better website first? See <a href="/services/contractor-website-design">contractor website design</a>.</p>` },
    ],
    posts: ['local-seo-for-plumbers-and-home-service-businesses', 'speed-to-lead-lead-response-time', 'google-business-profile-checklist'],
    faqs: [
      { q: 'Are Local Services Ads worth it for plumbers and HVAC companies?', a: 'Often, yes. You pay per lead rather than per click, and the Google Guaranteed or Google Screened badge builds trust. Results depend on your reviews, response time and budget, so we test them alongside regular Google Ads.' },
      { q: 'How do I get more Google reviews for my service business?', a: 'Ask every customer, right after the job, with a direct link to your review form. An automated text or email makes it consistent. Never buy reviews or offer rewards for them, which breaks Google’s rules.' },
      { q: 'Do I need a separate page for every city I serve?', a: 'If you want to rank in each city, yes. A page per service and area, with real local details and photos, helps Google match you to searches such as “plumber in Fulshear.”' },
    ],
  },
  {
    slug: 'plumbers',
    name: 'Plumbing',
    icon: 'pin',
    img: 'truly-guided-plumbing-home.jpg',
    title: 'SEO for Plumbers | Plumber Marketing Agency in Houston',
    description: 'SEO and marketing for plumbers: Google Maps, service and city pages, Local Services Ads, reviews and a website that turns emergencies into calls. Houston-based, serving the US.',
    headline: 'More calls. <em>Better jobs.</em>',
    intro: 'We help plumbing companies show up when a homeowner searches, look like the safe choice and get the call. SEO, Google Maps, ads and websites, from a Houston agency that serves businesses across the US.',
    answer: {
      q: 'What is SEO for plumbers?',
      a: 'SEO for plumbers is the work that gets a plumbing company found on Google when someone nearby needs a plumber. It covers the Google Business Profile that appears on the map, a website page for each service and main service area, steady customer reviews, consistent listings and a fast mobile site with tap-to-call. The goal is booked jobs, not just traffic.',
      points: ['Show up on Google Maps', 'One page per service', 'Reviews after every job', 'Every call tracked to its source'],
    },
    challenges: [
      { name: 'The call goes to the first good answer', text: 'With water on the floor, people call a plumber they can see, trust and reach. If the phone rings out, they call the next one.' },
      { name: 'Expensive clicks', text: 'Plumbing ads are competitive. Sending paid clicks to a slow or vague page burns money fast.' },
      { name: 'The wrong jobs', text: 'A full calendar of small drain calls isn’t the goal. Your marketing should pull in the work you want more of.' },
    ],
    channels: [
      { name: 'Google Business Profile & reviews', weight: 95, why: 'The map is where most urgent local searches start. A complete profile and recent reviews earn the call.' },
      { name: 'SEO & service pages', weight: 85, why: 'Separate pages for water heaters, drains, leaks and repiping let you show up for each one, without paying per click.' },
      { name: 'Local Services & Google Ads', weight: 80, why: 'Calls while SEO builds. Local Services Ads charge per lead, and search ads can focus on your best jobs.' },
      { name: 'Website & click-to-call', weight: 75, why: 'Every other channel sends people here. It has to load fast and make calling easy.' },
      { name: 'Follow-up & past customers', weight: 55, why: 'Missed-call text-back, estimate follow-up and reminders bring in jobs you already paid to find.' },
    ],
    playbook: [
      { name: 'Fix the foundation', text: 'Google Business Profile, listings, tap-to-call and call tracking, so nothing leaks.' },
      { name: 'Pick the jobs you want', text: 'Rank your services by profit and demand, then build pages and ads around the top ones.' },
      { name: 'Build service and area pages', text: 'Real problems, real photos, what affects the price and how to book.' },
      { name: 'Make reviews automatic', text: 'A text with your review link before the truck leaves the driveway.' },
      { name: 'Measure booked jobs', text: 'See which searches and ads turn into work, then put more behind them.' },
    ],
    sections: [
      { h: 'What’s included in our plumber SEO', html: `<ul>
<li><strong>Google Business Profile:</strong> the right categories, every service, service areas, photos and regular posts.</li>
<li><strong>Service pages:</strong> water heaters, drain cleaning, leak detection, repiping, sewer lines and whatever else you want more of.</li>
<li><strong>Service-area pages:</strong> only for places you really work, with local detail on each one.</li>
<li><strong>Technical SEO:</strong> speed, mobile layout, site structure and schema markup, so Google understands what you do and where.</li>
<li><strong>Reviews and listings:</strong> a simple way to ask every customer, and matching details everywhere you’re listed.</li>
<li><strong>Tracking:</strong> calls and forms tied back to the page, search or ad that produced them.</li>
</ul>
<p>Want to see the steps in detail? Read our <a href="/post/local-seo-for-plumbers-and-home-service-businesses">local SEO playbook for plumbers</a>.</p>` },
      { h: 'SEO or ads: where should a plumber start?', html: `<table><thead><tr><th>Channel</th><th>Best for</th><th>Speed</th><th>What you pay for</th></tr></thead><tbody>
<tr><td>Google Maps &amp; reviews</td><td>Urgent, nearby jobs</td><td>Weeks to months</td><td>Time and upkeep</td></tr>
<tr><td>SEO &amp; service pages</td><td>Steady calls for specific services</td><td>Months, and it builds</td><td>Pages and ongoing work</td></tr>
<tr><td>Local Services Ads</td><td>Calls now</td><td>Fast once approved</td><td>Each lead</td></tr>
<tr><td>Google Search Ads</td><td>Higher-value jobs such as repipes</td><td>Fast</td><td>Each click</td></tr>
</tbody></table>
<p>Most plumbers do best with ads for calls now and SEO for calls later. See what a map spot could be worth with the <a href="/local-map-pack-calculator">map pack calculator</a>, or check whether your ads pay off with the <a href="/marketing-roi-calculator">marketing ROI calculator</a>.</p>` },
      { h: 'A plumbing website we built', html: `<p><a href="/portfolio/truly-guided-plumbing">Truly Guided Plumbing</a> is a family-owned plumber serving Greater Houston. We designed and built their site around how people look for a plumber:</p>
<ul>
<li>An emergency phone number and license in a bar on every page.</li>
<li>Call Now and Book Online always in reach.</li>
<li>A room-by-room explorer, so homeowners find their exact problem.</li>
<li>Separate paths for homeowners and commercial customers.</li>
<li>An interactive service-area map and city list built for local search.</li>
</ul>
<p>See what goes into <a href="/services/contractor-website-design">contractor website design</a>.</p>` },
    ],
    work: ['truly-guided-plumbing'],
    services: ['/services/seo', '/services/paid-advertising', '/websites'],
    tool: { href: '/local-map-pack-calculator', label: 'What’s a map spot worth?' },
    check: 'plumber',
    posts: ['local-seo-for-plumbers-and-home-service-businesses', 'google-business-profile-checklist', 'speed-to-lead-lead-response-time'],
    faqs: [
      { q: 'How much does SEO for plumbers cost?', a: 'It depends on your market, how many services and areas you want to rank for and the shape your website is in today. We quote after a free 15-minute call, so you pay for the work you need. As a check, compare the monthly cost to the profit on the extra jobs you’d need to cover it.' },
      { q: 'How long does SEO take for a plumbing company?', a: 'Profile and website fixes can show movement within weeks. Steady rankings usually build over several months of pages, reviews and consistent listings. Ads can bring in calls while that happens.' },
      { q: 'Is SEO or Google Ads better for plumbers?', a: 'They do different jobs. Ads bring calls quickly but stop when you stop paying. SEO takes longer and keeps working. Many plumbers start with both, then shift budget as organic calls grow.' },
      { q: 'Do you only work with plumbers in Houston?', a: 'No. We’re based in Houston, TX, and work with businesses across the United States remotely.' },
      { q: 'Can you guarantee the top spot on Google?', a: 'No, and be careful with anyone who does. Nobody controls Google’s results. We can control the quality of your profile, pages, reviews and tracking, and show you what changed each month.' },
    ],
  },
  {
    slug: 'hvac',
    name: 'HVAC',
    icon: 'bolt',
    img: 'hvac-marketing.jpg',
    title: 'HVAC Marketing Agency | SEO & Marketing for HVAC Companies',
    description: 'HVAC marketing and SEO that keeps the calendar full in spring and fall, not just in July: Google Maps, service and city pages, reviews and maintenance plan reminders.',
    headline: 'Busy in July. <em>Booked in October.</em>',
    intro: 'When it’s 98 degrees, the phone rings by itself. The hard part is the rest of the year, and getting the calls you want instead of whatever comes in. We help heating and air companies show up on Google, look like the safe choice and stay in touch between seasons.',
    answer: {
      q: 'What is the best marketing for an HVAC company?',
      a: 'For most HVAC companies, the best marketing is a complete Google Business Profile with steady reviews, a website page for each service and main city, fast answers to every call, and reminders that bring past customers back for tune-ups each spring and fall. Search brings in people with a problem today. Reminders and maintenance plans fill the slower months in between.',
      points: ['Show up on Google Maps', 'A page for each service and city', 'Tune-up reminders before each season', 'Every call tracked to its source'],
    },
    challenges: [
      { name: 'The weather runs your calendar', text: 'Too many calls in a heat wave, too few in a mild month. Marketing has to work ahead of the season, not during it.' },
      { name: 'Every company says the same thing', text: '“Fast, reliable, affordable.” Homeowners can’t tell you apart, so they choose by reviews or price.' },
      { name: 'The best jobs need trust', text: 'A new system is a big purchase, often made in a hurry. People pick the company that explained it clearly.' },
    ],
    channels: [
      { name: 'Google Business Profile & reviews', weight: 95, why: 'No-cool and no-heat searches are urgent and local. A strong profile with recent reviews gets the call.' },
      { name: 'SEO & service pages', weight: 85, why: 'Separate pages for AC repair, heating repair, replacement and tune-ups let you show up for each one.' },
      { name: 'Email & text reminders', weight: 80, why: 'Your past customers are the cheapest tune-ups you’ll ever book. Most of them only need a nudge.' },
      { name: 'Website & booking', weight: 75, why: 'Tap to call for emergencies, online booking for tune-ups, straight answers for replacements.' },
      { name: 'Local Services Ads', weight: 45, why: 'You pay per lead. Useful when you have open slots, easy to switch off when you don’t.' },
    ],
    playbook: [
      { name: 'Stop the leaks', text: 'Answer or text back every call, fix the Google profile and track where calls come from.' },
      { name: 'Pick the calls you want', text: 'Replacements, maintenance plans, commercial work: choose what to grow, then build around it.' },
      { name: 'Build the pages', text: 'One for each service and each main city, written before the season that needs it.' },
      { name: 'Remind past customers', text: 'A tune-up email and text each spring and fall, with a link that books it.' },
      { name: 'Count booked jobs', text: 'See which searches, pages and reminders turn into work, then do more of those.' },
    ],
    sections: [
      { h: 'An HVAC marketing calendar', art: 'hv-calendar', html: `<p>Homeowners are told to get the cooling system checked in spring and the heating system in fall, because <a href="https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist" target="_blank" rel="noopener">contractors get busy once summer and winter come</a>. That’s ENERGY STAR’s advice, and it’s a marketing plan too.</p>
<table><thead><tr><th>When</th><th>What people need</th><th>What to send and post</th></tr></thead><tbody>
<tr><td>Late winter</td><td>Nothing yet</td><td>Update your AC pages and photos. Call back old replacement quotes</td></tr>
<tr><td>Spring</td><td>An AC check</td><td>Tune-up email and text to every past customer, with online booking</td></tr>
<tr><td>Summer</td><td>Cold air, today</td><td>Answer fast. Post open slots on Google. Ask for a review after every repair</td></tr>
<tr><td>Early fall</td><td>A heating check</td><td>Heating tune-up reminder, plus a follow-up to everyone you patched up in summer</td></tr>
<tr><td>Winter</td><td>Heat, today</td><td>Emergency info up top. A short “what to do before we get there” post</td></tr>
</tbody></table>
<p>Your dates depend on your weather. In Houston, the AC season starts early and hangs on. Want more to work with? Read <a href="/post/hvac-marketing-ideas">24 HVAC marketing ideas</a>.</p>` },
      { h: 'SEO for HVAC companies, in plain English', art: 'hv-maps', html: `<p>HVAC SEO is the work that gets you found when someone nearby searches “AC repair” or “furnace not working.” Most of it comes down to four jobs:</p>
<ul>
<li><strong>Google Business Profile.</strong> The right categories, every service, the areas you cover, real photos and hours that are true.</li>
<li><strong>Reviews.</strong> Ask after every job, while the house is comfortable again. Our free <a href="/google-review-link-generator">review link maker</a> gives you a link and a QR code for the truck.</li>
<li><strong>Your website.</strong> Quick on a phone, with a page for each service you want calls about.</li>
<li><strong>Matching details.</strong> The same name, phone and address everywhere you’re listed.</li>
</ul>
<p>See what a spot on the map could be worth with the <a href="/local-map-pack-calculator">map pack calculator</a>.</p>` },
      { h: 'Service pages and city pages that earn their place', art: 'hv-pages', html: `<p>A single “Services” page can’t rank for everything. Start with the pages that match your best work:</p>
<ul>
<li>AC repair, AC replacement and AC tune-ups</li>
<li>Furnace and heat pump repair</li>
<li>Ductwork, thermostats and indoor air quality</li>
<li>Maintenance plans</li>
<li>Commercial service, if you want it</li>
</ul>
<p>Then add a page for each main city, but only where you really send trucks. Mention the kinds of homes, the systems you see most and jobs you’ve done there. Ten copies of one page with the city name swapped won’t help you.</p>` },
      { h: 'Make the maintenance plan do the work', art: 'hv-plan', html: `<p>A plan member calls you first, books in the slow months and is easier to talk to when the old system finally quits. Treat the plan like a product:</p>
<ul>
<li>Give it its own page with what’s included, in one short list.</li>
<li>Have the tech mention it at the end of every repair.</li>
<li>Send the reminder with a link that books the visit, not just a phone number.</li>
<li>Tell members what you checked and what to watch, every time.</li>
</ul>
<p>We set up the page, the emails and the texts. See <a href="/services/email-marketing">email marketing</a> and <a href="/services/marketing-automation">marketing automation</a>.</p>` },
      { h: 'A home service website we built', art: 'hv-proof', html: `<p><a href="/portfolio/truly-guided-plumbing">Truly Guided Plumbing</a> is a plumbing company, not an HVAC company. The problem is the same: a homeowner with a broken house, a phone and five tabs open. We built their site with:</p>
<ul>
<li>An emergency phone number and license in a bar on every page.</li>
<li>Call Now and Book Online always in reach.</li>
<li>A room-by-room explorer, so people find their exact problem.</li>
<li>An interactive service-area map and city list built for local search.</li>
</ul>
<p>Need a new site first? See <a href="/services/contractor-website-design">contractor website design</a>.</p>` },
    ],
    work: ['truly-guided-plumbing'],
    services: ['/services/seo', '/services/email-marketing', '/websites'],
    tool: { href: '/local-map-pack-calculator', label: 'What’s a map spot worth?' },
    check: 'hvac',
    posts: ['hvac-marketing-ideas', 'google-business-profile-checklist', 'speed-to-lead-lead-response-time'],
    faqs: [
      { q: 'How much does HVAC marketing cost?', a: 'It depends on your market, how many services and cities you want to be found for, and the shape your website and Google profile are in. We quote after a free 15-minute call. As a check, compare the monthly cost to the profit on the extra jobs you’d need to cover it.' },
      { q: 'How long does SEO take for an HVAC company?', a: 'Profile and website fixes can show movement within weeks. Steady rankings usually build over several months, so start on AC pages in winter and heating pages in summer.' },
      { q: 'How do HVAC companies get more customers in the slow season?', a: 'Start with people who already know you. Send past customers a tune-up reminder before each season, offer a maintenance plan and follow up on replacement quotes that went quiet.' },
      { q: 'What should an HVAC website include?', a: 'A phone number to tap, online booking for tune-ups, a page for each service and main city, your license, reviews, real photos of your team and clear information about replacement and financing if you offer it.' },
      { q: 'Do you only work with HVAC companies in Houston?', a: 'No. We’re based in Houston, TX, and work with businesses across the United States.' },
      { q: 'Can you guarantee the top spot on Google?', a: 'No, and be careful with anyone who does. Nobody controls Google’s results. We can control the quality of your profile, pages, reviews and tracking, and show you what changed each month.' },
    ],
  },
  {
    slug: 'therapists-healthcare',
    name: 'Therapists & Healthcare',
    icon: 'shield',
    img: 'healthcare-clients.jpg',
    heroImg: { img: 'healthcare-clients-hero.jpg', alt: 'Client home pages: Magnolia Counseling of Pearland, Neville Foot & Ankle Centers, Thrive Psychotherapy and Pulmonary Critical Care & Sleep Associates' },
    title: 'Marketing for Therapists, Counselors & Healthcare Practices',
    description: 'Ethical marketing for therapists, counseling practices, telehealth and clinics: SEO, Google Business Profile and websites that help the right clients find you.',
    headline: 'Help the right clients <em>find you.</em>',
    intro: 'People looking for a therapist or a clinic are often anxious, comparing options late at night. Marketing for care practices should feel calm, clear and trustworthy, never salesy, and it has to respect privacy rules from the first click.',
    answer: {
      q: 'How do therapists and healthcare practices get more clients online?',
      a: 'Most practices grow fastest with local and statewide SEO built around the conditions and services they treat, a complete Google Business Profile, a calm, mobile-friendly website with easy booking, and helpful articles that answer the questions people search before they reach out. Ads can help, but healthcare ads have extra rules, so organic visibility usually comes first.',
      points: ['Pages for each specialty and service', 'Statewide telehealth visibility', 'Easy, private booking', 'Content that answers real questions'],
    },
    challenges: [
      { name: 'Trust comes first', text: 'Clients choose who feels safe. Bios, credentials and tone matter more than slogans.' },
      { name: 'Privacy rules', text: 'Tracking pixels and forms need care with health information. We build with privacy in mind.' },
      { name: 'Ad restrictions', text: 'Google and Meta limit health-related targeting, which makes organic search more valuable.' },
    ],
    channels: [
      { name: 'SEO & specialty pages', weight: 95, why: 'Searches like “anxiety therapist near me” or “online counseling Texas” bring most new clients.' },
      { name: 'Google Business Profile', weight: 80, why: 'Local searches and map results for in-person practices.' },
      { name: 'Helpful content', weight: 75, why: 'Answering questions builds trust before the first session.' },
      { name: 'Directories & referrals', weight: 55, why: 'Psychology Today, insurance directories and provider referrals still matter.' },
      { name: 'Paid search', weight: 35, why: 'Useful for specific services, within healthcare ad policies.' },
    ],
    playbook: [
      { name: 'Clarify who you help', text: 'Specialties, approaches, insurance and session types, in plain words.' },
      { name: 'Build specialty pages', text: 'One page per condition or service, plus telehealth pages by state.' },
      { name: 'Polish your profiles', text: 'Google Business Profile and directory listings that match your site.' },
      { name: 'Publish helpful answers', text: 'Short articles on the questions clients ask in a first call.' },
      { name: 'Make booking easy', text: 'Clear next steps, privacy-friendly forms and quick replies.' },
    ],
    work: ['know-your-worth-counseling'],
    clients: {
      title: 'Practices we’ve built for',
      items: [
        { name: 'Family Psychiatry of the Woodlands', tag: 'Psychiatry', img: 'sites/family-psychiatry-woodlands.jpg', text: 'A practice for patients age five and up. New patients can request an appointment from the first screen, and forms and references are one tap away.', url: 'https://www.woodlandsfamilypsychiatry.com/' },
        { name: 'Magnolia Counseling of Pearland', tag: 'Counseling', img: 'sites/g16.jpg', text: 'A Pearland, Texas practice that helps people heal from stress and emotional trauma.' },
        { name: 'Thrive Psychotherapy', tag: 'Individual & couples therapy', img: 'sites/thrive-psychotherapy.jpg', text: 'A practice in The Woodlands, Texas. Couples, individuals and groups each find their own way in, and free resources and recommended readings help before the first visit.', url: 'https://www.thrivepsychotherapy.net/' },
        { name: 'Pulmonary Critical Care & Sleep Associates', tag: 'Lung & sleep medicine', img: 'sites/pulmonary-critical-care.jpg', text: 'A lung and sleep practice in Conroe, Texas. Scheduling and insurance sit at the top, with separate sections for pulmonary, sleep and allergies.', url: 'https://www.txlungdoc.com/' },
        { name: 'DBS Allergy', tag: 'Allergy testing', img: 'sites/dbs-allergy.jpg', text: 'Allergy testing and immunotherapy offered through physician partners. The home page answers the first questions patients ask: how long, how soon and does it hurt.', url: 'https://www.dbsallergy.com/' },
        { name: 'Total Wellness Medicine', tag: 'Pain management', img: 'sites/total-wellness-medicine.jpg', text: 'A pain management clinic focused on regenerative therapies. The menu sorts the site by conditions, services and technology, with a button to find a treatment up front.', url: 'https://mmiller844.wixsite.com/totalwellness' },
        { name: 'Houston Medical ER', tag: 'Emergency rooms', img: 'sites/houston-medical-er.jpg', text: 'A website for emergency rooms in Houston, Clear Lake and Spring. Every address is at the top of the page, because nobody in an emergency wants to hunt for one.' },
        { name: 'Community Imaging at Clear Lake', tag: 'Breast imaging', img: 'sites/community-imaging.jpg', text: 'A breast center in the Clear Lake area. We built a soft, welcoming site for an appointment many people put off.' },
      ],
    },
    services: ['/services/lead-generation', '/services/content-marketing', '/websites'],
    posts: ['seo-for-therapists-and-counselors', 'what-is-seo-small-business-guide', 'how-to-show-up-in-ai-overviews-and-chatgpt'],
    faqs: [
      { q: 'How can a therapist market without feeling salesy?', a: 'Focus on being helpful and findable: clear pages about who you help, honest bios, answers to common questions and an easy way to book. Good SEO is quiet marketing that meets people when they are already looking.' },
      { q: 'Can telehealth practices rank statewide?', a: 'Yes. Telehealth practices can build pages for the states they are licensed in and the services they offer, which lets them appear for searches across the state rather than only near an office.' },
      { q: 'Is it safe to use Facebook or Google tracking on a healthcare website?', a: 'Be careful. Health-related pages and forms can expose sensitive information to ad platforms. We set up analytics and forms with privacy in mind and recommend reviewing your setup with your compliance advisor.' },
    ],
  },
  {
    slug: 'home-builders-remodelers',
    name: 'Home Builders & Remodelers',
    icon: 'pin',
    img: 'lakeside-home.jpg',
    heroImg: { img: 'xtreme-living-home.jpg', alt: 'Xtreme Luxury Living website home page showing a modern home at dusk' },
    title: 'Home Builder Marketing Agency | Marketing for Builders & Remodelers',
    description: 'Home builder marketing for custom builders, remodelers and design-build firms: portfolio websites, 3D renderings, video, local SEO and lead follow-up.',
    headline: 'Sell the home <em>before it’s built.</em>',
    intro: 'A new home or a major remodel is one of the biggest checks a family will ever write. They want to see your work, trust your process and picture themselves in the finished space. We make your portfolio, your renderings and your follow-up do the selling.',
    answer: {
      q: 'How should a home builder or remodeler market their business?',
      a: 'Builders and remodelers win with a portfolio-first website, professional photos, video and 3D renderings of past and planned projects, local SEO for each community and service, reviews from past clients, and a patient follow-up system, because high-ticket buyers often take months to decide.',
      points: ['Portfolio-first website', '3D renderings and walk-through video', 'Pages for each community you build in', 'Long-cycle lead nurturing'],
    },
    challenges: [
      { name: 'Long decisions', text: 'Buyers can take six months or more to choose a builder. Follow-up has to last that long.' },
      { name: 'Show, don’t tell', text: 'Photos, video and renderings do more selling than any paragraph.' },
      { name: 'Local reputation', text: 'Most work comes from specific communities and referrals. Marketing has to amplify both.' },
    ],
    channels: [
      { name: 'Portfolio website', weight: 95, why: 'Your best projects, organized by style and budget, are the first sales meeting.' },
      { name: 'Video & 3D renderings', weight: 85, why: 'Help buyers picture the finished home before the slab is poured.' },
      { name: 'Local SEO & community pages', weight: 70, why: 'Rank for “custom home builder in Fulshear” and similar searches.' },
      { name: 'Email nurturing', weight: 65, why: 'Keeps you top of mind through a long decision.' },
      { name: 'Social & paid social', weight: 55, why: 'Visual platforms suit before-and-after and new listings.' },
    ],
    playbook: [
      { name: 'Shoot the work', text: 'Professional photos, video and 3D renderings of signature projects.' },
      { name: 'Build the portfolio site', text: 'Filterable by style, size and community, with clear next steps.' },
      { name: 'Claim every community', text: 'Pages and Google presence for each area you build in.' },
      { name: 'Nurture for months', text: 'A monthly email with progress, new projects and design ideas.' },
      { name: 'Ask for referrals', text: 'A simple system at closing and at each anniversary.' },
    ],
    clients: {
      title: 'Builders and contractors we’ve built for',
      items: [
        { name: 'TRACON & Bella Olivia', tag: 'Luxury home builder', img: 'sites/g1.jpg', text: 'New homes, remodeling and renovation. The home page leads with a finished house, then gives homeowners, realtors and investors their own way in.' },
        { name: 'Austin Custom Pools', tag: 'Custom pool builder', img: 'sites/g11.jpg', text: 'New pools, remodels and 3D designs. Homeowners watch a pool get built as they scroll, then design their own in 3D and send it in with a quote request.', url: 'https://www.austincustompools.net/' },
        { name: 'Brown Land Services', tag: 'Heavy equipment dirt contractor', img: 'sites/brown-land-services.jpg', text: 'A Leon County, Texas dirt contractor with 25 years in the industry. The home page puts the equipment to work and leads straight to services and projects.', url: 'https://www.brownlandservicesllc.com/' },
        { name: 'Elevate Construction', tag: 'Construction training', img: 'sites/elevate-construction.jpg', text: 'Consulting, training and coaching for the people who run jobsites. Superintendents and project managers can find the next boot camp and sign up from the top of the page.', url: 'https://www.elevateconstructionevents.com/' },
        { name: 'The Takt Guide', tag: 'Construction planning', img: 'sites/takt-guide.jpg', text: 'A free library about Takt planning for construction teams. We built a site that turns a deep subject into nine clear topics.' },
      ],
    },
    sections: [
      { h: 'What’s in a home builder marketing plan', html: `<ul>
<li><strong>A portfolio people can search:</strong> projects sorted by style, size and community, each with its own page, photos and story.</li>
<li><strong>A page for each community:</strong> lots, schools, build restrictions and homes you’ve finished there.</li>
<li><strong>Pictures before the slab:</strong> <a href="/services/video-production">3D renderings and video</a> for plans that aren’t built yet.</li>
<li><strong>Google Maps and reviews:</strong> a complete profile, with a review request built into closing day.</li>
<li><strong>Follow-up for the long haul:</strong> a monthly <a href="/services/email-marketing">email</a> with progress photos and new plans, plus a call list that never goes cold.</li>
<li><strong>Tracking:</strong> every call and form tied to the page or project that prompted it.</li>
</ul>
<p>Is the website the weak spot? See <a href="/services/contractor-website-design">contractor website design</a>. Looking for things to try this month? See <a href="/post/home-builder-marketing-ideas">25 home builder marketing ideas</a>.</p>` },
      { h: 'Custom builder, remodeler or production builder?', html: `<p>The plan changes with what you sell:</p>
<table><thead><tr><th>You are</th><th>Buyers want to know</th><th>Start with</th></tr></thead><tbody>
<tr><td>A custom home builder</td><td>Can you build my idea, on my lot?</td><td>Project stories, your process, an allowances and budget guide</td></tr>
<tr><td>A remodeler</td><td>What will it cost, and can we live here during it?</td><td>Before-and-after pages, timelines, reviews</td></tr>
<tr><td>A builder with several communities</td><td>What’s available, where and when?</td><td>Community pages, floor plans, a move-in-ready list</td></tr>
</tbody></table>` },
    ],
    check: 'builder',
    work: ['austin-custom-pools', 'xtreme-living', 'lakeside'],
    services: ['/websites', '/services/video-production', '/services/lead-generation'],
    posts: ['home-builder-marketing-ideas', '3d-product-rendering-vs-photography', 'how-to-follow-up-with-leads'],
    faqs: [
      { q: 'What does a home builder marketing agency do?', a: 'It helps builders and remodelers get found, trusted and remembered through a long decision. The work usually includes a portfolio website, photography, video and 3D renderings, local SEO for the communities you build in, reviews, and an email and call plan that keeps leads warm for months.' },
      { q: 'What should a home builder website include?', a: 'A strong portfolio, floor plans or project types, the communities you build in, your process, reviews, team bios and a clear way to start a conversation. Fast loading and great photos matter more than fancy effects.' },
      { q: 'Are 3D renderings worth it for builders?', a: 'For homes not yet built, renderings let buyers see the finished result, which helps presales and marketing. They also make social posts and ads far more engaging than floor plans alone.' },
      { q: 'How long should builders follow up with leads?', a: 'Longer than most do. Many buyers take months to decide, so a steady, useful email and a personal check-in schedule keep you in the running.' },
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate & Investment',
    icon: 'chart',
    img: 'xtreme-living-home.jpg',
    title: 'Real Estate Marketing Agency for Developers, Investors & Brokers',
    description: 'Marketing for real estate investment firms, brokers, developers and property companies: investor decks, websites, video and lead generation that build trust with buyers and backers.',
    headline: 'Raise trust. <em>Then raise capital.</em>',
    intro: 'Whether you’re courting investors, buyers or tenants, real estate runs on confidence. We’re a Houston real estate marketing agency that builds the decks, websites, video and campaigns that make a firm look as solid as its numbers.',
    answer: {
      q: 'What marketing does a real estate company need?',
      a: 'Real estate firms usually need a credible website, an investor or buyer presentation, professional property visuals and video, local SEO for the markets they work in, and lead capture with follow-up. Investment firms lean on decks and thought leadership; brokers and developers lean on listings, ads and local search.',
      points: ['Investor and buyer decks', 'Property photos, video and 3D', 'Local market pages', 'Lead capture and follow-up'],
    },
    challenges: [
      { name: 'Big-ticket trust', text: 'Investors and buyers check everything. Sloppy materials kill deals.' },
      { name: 'Compliance', text: 'Fair housing and securities rules shape what ads and claims can say.' },
      { name: 'Market by market', text: 'Each city or submarket needs its own story and search presence.' },
    ],
    channels: [
      { name: 'Pitch decks & sales materials', weight: 90, why: 'Investor and buyer presentations carry the biggest decisions.' },
      { name: 'Website & property pages', weight: 85, why: 'Where investors and buyers go to verify you.' },
      { name: 'Video & 3D', weight: 70, why: 'Tours and renderings sell properties and projects.' },
      { name: 'Local SEO & content', weight: 60, why: 'Market reports and area pages attract buyers and sellers.' },
      { name: 'Paid social & retargeting', weight: 50, why: 'Keeps listings and offerings in front of interested people.' },
    ],
    playbook: [
      { name: 'Sharpen the story', text: 'Your track record, strategy and why investors or buyers should trust you.' },
      { name: 'Build the deck', text: 'A clear, designed presentation for investors or buyers.' },
      { name: 'Upgrade the site', text: 'Credible, fast and built around properties or offerings.' },
      { name: 'Shoot the properties', text: 'Photos, drone, video and 3D where it helps.' },
      { name: 'Capture and follow up', text: 'Forms, CRM and a follow-up rhythm for every lead.' },
    ],
    work: ['xtreme-living'],
    clients: {
      title: 'A commercial client we’ve built for',
      items: [
        { name: 'ProMed Realty Services', tag: 'Medical & professional property', img: 'sites/promed-realty.jpg', text: 'Leases, manages and sells medical and professional buildings from Conroe, Texas. We built a site with separate pages for space for sale, space for lease and current tenants.' },
      ],
    },
    check: 'realestate',
    tool: { href: '/website-cost-calculator', label: 'Price a property website' },
    sections: [
      { h: 'Marketing for real estate developers', art: 're-developers', html: `<p>You’re selling something people can’t walk through yet. The job is to make it feel real, then make the next step easy.</p>
<ul>
<li><strong>A website for the project.</strong> Location, floor plans, finishes, timeline and a way to join the interest list.</li>
<li><strong>Renderings and video.</strong> <a href="/services/video-production">3D pictures and walk-throughs</a> show the finished place while it’s still dirt.</li>
<li><strong>A deck for each audience.</strong> Lenders, partners, the city and buyers all ask different questions.</li>
<li><strong>Progress updates.</strong> A short email with new site photos keeps interested people warm until you’re ready to sell or lease.</li>
</ul>
<p>Our guide to <a href="/post/real-estate-developer-marketing">real estate developer marketing</a> walks through each stage of a project.</p>` },
      { h: 'Marketing for real estate investors and investment firms', art: 're-investors', html: `<p>People who hand you money check everything. They want to know who you are, how the investment works, what could go wrong and what you’ve done before. Your deck, website and follow-up should answer those questions in the same words.</p>
<p>For <a href="/portfolio/xtreme-living">Xtreme Luxury Living</a>, we turned a five-year, fifteen-home rental program into a sheet-by-sheet story with one clear next step: check your eligibility.</p>
<p>Raising money from investors? The rules on public advertising depend on how your offering is set up. The SEC explains <a href="https://www.sec.gov/resources-small-businesses/exempt-offerings/general-solicitation-rule-506c" target="_blank" rel="noopener">when you can advertise to investors</a>. We write and design. Your securities attorney approves what goes out.</p>` },
      { h: 'Marketing for commercial brokers and property managers', art: 're-brokers', html: `<p>Leasing needs clear listings, a fast way to ask about a space and follow-up that doesn’t stall. It helps to give each kind of tenant a page of their own, because a dentist and a retailer look for different things.</p>
<p>Our clients include <a href="https://promedrealty.com/" target="_blank" rel="noopener">ProMed Realty Services</a>, a commercial brokerage that leases, manages and sells medical offices, retail and other business space.</p>` },
      { h: 'Real estate ads have their own rules', art: 're-rules', html: `<p>In the U.S., Google doesn’t let housing ads target people by <a href="https://support.google.com/adspolicy/answer/143465" target="_blank" rel="noopener">age, gender, marital status, parental status or ZIP code</a>. Meta has a special category for housing ads with limits of its own. So the ad and the page it leads to have to do the sorting: say who the property is for by describing the property, not the person.</p>` },
    ],
    services: ['/services/pitch-decks-sales-materials', '/websites', '/services/video-production'],
    posts: ['real-estate-developer-marketing', 'pitch-deck-slide-by-slide', 'landing-pages-that-convert'],
    faqs: [
      { q: 'What does a real estate marketing agency do?', a: 'A real estate marketing agency helps property companies find buyers, tenants or investors. The work usually includes a website, presentations, renderings, photos and video, search and ads, and follow-up with the people who ask for details.' },
      { q: 'Do you work with individual real estate agents?', a: 'Our real estate work is mostly for developers, investment firms and brokerages. If you’re an agent or a small team with your own brand to build, tell us what you need and we’ll say honestly if we’re a good fit.' },
      { q: 'Do you build investor pitch decks for real estate firms?', a: 'Yes. We write and design investor decks and offering presentations. Our clients have raised more than $20 million in private equity with materials we built.' },
      { q: 'What makes a good real estate website?', a: 'Clear positioning, a strong track record or listings section, great visuals, fast mobile performance and an obvious way to get in touch or request information.' },
      { q: 'Can you help with real estate ads?', a: 'Yes. We run Google and Meta campaigns for real estate and follow the platforms’ special-category rules for housing ads.' },
    ],
  },
  {
    slug: 'retail-showrooms',
    name: 'Retail & Showrooms',
    icon: 'star',
    img: 'showroom-render.jpg',
    title: 'Retail Marketing Agency | Marketing for Showrooms & Local Stores',
    description: 'Marketing for flooring, furniture, mattress and specialty showrooms: websites with live promotions, Google presence, ads and email that drive store visits.',
    headline: 'Fill the floor. <em>Every weekend.</em>',
    intro: 'Showrooms live and die by foot traffic. We connect your website, Google presence, ads, email and in-store materials so every promotion actually brings people through the door.',
    answer: {
      q: 'How can a local store or showroom get more customers?',
      a: 'Local retailers and showrooms grow by keeping their Google Business Profile current with hours, photos and offers, running a website that shows inventory and live promotions, using local search and social ads around sale events, emailing past customers before every promotion, and making the in-store experience match the brand online.',
      points: ['Google profile that drives visits', 'Live promotions on the website', 'Local ads around sale events', 'Email before every sale'],
    },
    challenges: [
      { name: 'Online before in-store', text: 'Shoppers check you on their phone before they drive over.' },
      { name: 'Sale-driven traffic', text: 'Promotions need to reach the right people before they end.' },
      { name: 'Big-box competition', text: 'Independent stores win on service and experience. Marketing has to show it.' },
    ],
    channels: [
      { name: 'Google Business & local SEO', weight: 90, why: '“Near me” searches turn into store visits.' },
      { name: 'Website with live offers', weight: 80, why: 'Shoppers check sales, brands and hours before they visit.' },
      { name: 'Local paid ads', weight: 70, why: 'Search and social ads around each event.' },
      { name: 'Email & text', weight: 65, why: 'Past customers are the cheapest visits you’ll get.' },
      { name: 'In-store materials', weight: 50, why: 'Signs, table tents and displays that match your brand.' },
    ],
    playbook: [
      { name: 'Update Google', text: 'Hours, photos, products and posts for every promotion.' },
      { name: 'Put promotions on the site', text: 'A live countdown and offer that matches the store.' },
      { name: 'Run local ads', text: 'Small radius, event-driven campaigns.' },
      { name: 'Email past buyers', text: 'Before every sale, with a reason to come in.' },
      { name: 'Match the floor', text: 'In-store signage and displays that carry the same message.' },
    ],
    work: ['elvae-sleep', 'lakeside'],
    clients: {
      title: 'Showrooms we’ve built for',
      lead: 'Much of our bedding work is done with our sister company, Bedhead Marketing.',
      items: [
        { name: 'Golden Dreams Mattress', tag: 'Private mattress showroom', img: 'sites/golden-dreams.jpg', text: 'A by-appointment mattress showroom in Carlsbad, California. The page is built around one step: booking a private consultation.', url: 'https://www.goldendreamsmattress.com/' },
        { name: 'Halstead', tag: 'Custom mattresses & sofas', img: 'sites/halstead.jpg', text: 'Custom mattresses and sofas made in Calgary and sold factory direct. Shoppers see that they design the piece before they ever visit.', url: 'https://www.halstead.ca/' },
      ],
    },
    services: ['/websites', '/services/paid-advertising', '/services/email-marketing'],
    posts: ['google-business-profile-checklist', 'get-reviews-like-now', 'email-marketing-for-small-business'],
    faqs: [
      { q: 'Should a showroom website show prices?', a: 'Showing price ranges or current promotions usually helps, because shoppers compare online before visiting. At a minimum, show brands, categories and what’s on sale now.' },
      { q: 'What’s the best way to advertise a store sale?', a: 'Email and text past customers first, update your Google Business Profile with the offer, put it on your home page, then run local search and social ads inside your driving radius for the length of the sale.' },
      { q: 'Do you design in-store materials too?', a: 'Yes. We design signs, table tents, brochures and retail toolkits that match your website and ads.' },
    ],
  },
  {
    slug: 'ecommerce-shopify',
    name: 'Ecommerce & Shopify',
    icon: 'browser',
    img: 'tumble-pillow-web.jpg',
    title: 'Ecommerce Marketing Agency | Shopify Marketing & Store Design',
    description: 'Ecommerce marketing for Shopify and online stores: store design, product pages, Google Shopping, Meta ads, email flows and SEO that grow sales and repeat orders.',
    headline: 'More carts. <em>Fewer abandoned.</em>',
    intro: 'Online stores have two jobs: bring the right shoppers in and convince them before they leave. We design Shopify stores and product pages that sell, then grow traffic with Shopping ads, social, SEO and email flows that bring buyers back.',
    answer: {
      q: 'What is the best way to market a Shopify store?',
      a: 'Most Shopify stores grow with fast, persuasive product pages, Google Shopping and Performance Max campaigns, Meta ads with strong creative, automated email and text flows (welcome, abandoned cart, post-purchase), product reviews and SEO content around what the products solve.',
      points: ['Product pages that convert', 'Google Shopping and Meta ads', 'Abandoned-cart and welcome flows', 'Reviews and SEO content'],
    },
    challenges: [
      { name: 'Paid traffic costs', text: 'Ad costs rise every year. Conversion rate and repeat orders decide profit.' },
      { name: 'Creative fatigue', text: 'Ads wear out fast. You need a steady supply of new images and video.' },
      { name: 'Abandoned carts', text: 'Most shoppers leave without buying. Flows bring some back.' },
    ],
    channels: [
      { name: 'Store & product pages', weight: 90, why: 'Every other channel depends on pages that convert.' },
      { name: 'Google Shopping & PMax', weight: 80, why: 'Shoppers searching for products, with prices and images.' },
      { name: 'Email & SMS flows', weight: 80, why: 'Welcome, abandoned cart and post-purchase flows run 24/7.' },
      { name: 'Meta & social ads', weight: 70, why: 'Create demand with video and creator-style content.' },
      { name: 'SEO & content', weight: 55, why: 'Category and guide pages bring free traffic over time.' },
    ],
    playbook: [
      { name: 'Fix the product page', text: 'Photos, 3D or video, reviews, clear benefits and speed.' },
      { name: 'Install the flows', text: 'Welcome, abandoned cart, browse abandon and post-purchase.' },
      { name: 'Launch Shopping', text: 'Clean product feed and Shopping or Performance Max campaigns.' },
      { name: 'Feed the creative', text: 'New ad images and video every month.' },
      { name: 'Grow repeat orders', text: 'Loyalty, reviews and replenishment reminders.' },
    ],
    work: ['cowboy-jack', 'bedhead-marketing'],
    services: ['/websites', '/services/paid-advertising', '/services/email-marketing'],
    posts: ['3d-product-rendering-vs-photography', 'email-automations-every-small-business-needs', 'wix-vs-squarespace-vs-custom-website'],
    faqs: [
      { q: 'Do you build Shopify stores?', a: 'Yes. We design and build on Shopify, Wix and WordPress, and we help you pick the right one. Product pages, collections, apps and checkout are set up to convert.' },
      { q: 'Which email flows should every online store have?', a: 'At minimum: a welcome series, abandoned cart, browse abandonment, post-purchase thank you with a review request, and a win-back for lapsed customers.' },
      { q: 'Should my store use Google Shopping or Facebook ads first?', a: 'If people already search for your type of product, start with Google Shopping. If your product is new or visual, Meta ads can create demand. Most stores end up using both.' },
    ],
  },
  {
    slug: 'consumer-brands',
    name: 'Consumer & Beauty Brands',
    icon: 'spark',
    img: 'sophia-dee-home.jpg',
    title: 'Marketing Agency for Beauty, Bedding & Consumer Product Brands',
    description: 'Brand, packaging, 3D product renderings, video, retail toolkits and launch campaigns for beauty, bedding, home and consumer product brands.',
    headline: 'Make the product <em>impossible to scroll past.</em>',
    intro: 'Consumer brands live on shelves, feeds and marketplaces at the same time. We build the brand, the visuals and the launch campaigns, with 3D renderings and video that make products look as good as they feel.',
    answer: {
      q: 'What marketing does a beauty or consumer product brand need?',
      a: 'Consumer and beauty brands need a distinctive brand identity and packaging, high-quality product visuals (photography, 3D renderings and short video), a fast ecommerce site, social and creator content, retail sell-in materials for buyers and store staff, and launch campaigns that coordinate all of it.',
      points: ['Brand and packaging', '3D renderings and product video', 'Retail toolkits and sell sheets', 'Launch campaigns across channels'],
    },
    challenges: [
      { name: 'Visual competition', text: 'Every feed is full of beautiful products. Yours needs to stop the thumb.' },
      { name: 'Retail and online at once', text: 'Store buyers, sales associates and shoppers all need different materials.' },
      { name: 'Constant launches', text: 'New products and seasons need fresh visuals fast.' },
    ],
    channels: [
      { name: 'Brand & packaging', weight: 90, why: 'The look shoppers recognize on shelf and online.' },
      { name: '3D & product video', weight: 90, why: 'Product visuals for ads, sites and retailers, without endless photo shoots.' },
      { name: 'Social & creators', weight: 75, why: 'Short video and creator content drive discovery.' },
      { name: 'Retail toolkits', weight: 65, why: 'Sell sheets, displays and training for buyers and associates.' },
      { name: 'Ecommerce & email', weight: 60, why: 'Direct sales and repeat orders.' },
    ],
    playbook: [
      { name: 'Define the brand', text: 'Name, story, look and the one thing the product does better.' },
      { name: 'Build the visuals', text: '3D renderings, photography and short video for every product.' },
      { name: 'Arm retail', text: 'Sell sheets, line reviews, displays and associate training.' },
      { name: 'Launch loud', text: 'Coordinated social, ads, email and PR for each release.' },
      { name: 'Keep it fresh', text: 'New creative each season, reusing the 3D assets.' },
    ],
    work: ['bedhead-marketing'],
    clients: {
      title: 'Brands we’ve built websites for',
      lead: 'Much of our bedding work is done with our sister company, Bedhead Marketing.',
      items: [
        { name: 'Gunsmoke Salsa', tag: 'Food brand', img: 'sites/gunsmoke-salsa.jpg', text: 'A Texas-made salsa with a big personality. The jar is the hero, followed by the flavors, the story and distribution.', url: 'https://www.gunsmokesalsa.com/' },
        { name: 'Levitate Sleep', tag: 'Bedding brand', img: 'sites/levitate.jpg', text: 'Sheets and sleep products sold through retailers. The home page makes you feel the promise first, then helps you find a store.', url: 'https://www.levitate-sleep.com/' },
        { name: 'Capital Bedding', tag: 'Mattress manufacturer', img: 'sites/capital-bedding.jpg', text: 'A Mississippi mattress manufacturer serving retailers and institutions. Each audience gets its own path, plus a catalog to browse.', url: 'https://www.capitalbedding.net/' },
        { name: 'Nüwave', tag: 'Natural latex foam', img: 'sites/nuwave.jpg', text: 'A natural latex foam supplier. The site tells the story from the land to the lab to the finished product options.', url: 'https://www.nuwavelatex.com/' },
        { name: 'Keystone Textiles', tag: 'Pillows & bedding', img: 'sites/keystone-textiles.jpg', text: 'Pillows, protectors and toppers for retailers. The products lead the page, and “Partner With Us” stays in reach for buyers.', url: 'https://www.keystone-tex.com/' },
        { name: 'Hollywood Bed', tag: 'Bed frames & bases', img: 'sites/hollywood-bed.jpg', text: 'Bed frames and bases for homes and hotels. We built a site that splits home and hospitality buyers on the first screen and lets retailers download product files.' },
        { name: 'Amaze N Play', tag: 'Product launch', img: 'sites/amazenplay.jpg', text: 'A coming-soon page for a launch: one playful picture, the logo and a place to sign up for news.' },
      ],
    },
    services: ['/brand', '/services/video-production', '/services/pitch-decks-sales-materials'],
    posts: ['3d-product-rendering-vs-photography', 'brand-identity-more-than-a-logo', 'short-form-video-for-small-business'],
    faqs: [
      { q: 'Do you work with beauty brands?', a: 'Yes. We build brands, product visuals, websites and launch campaigns for beauty, personal care, home and bedding brands. Much of our consumer product work is made with our sister company, Bedhead Marketing.' },
      { q: 'Why use 3D renderings instead of photos?', a: '3D renderings can show products in any color, angle or setting without a new shoot, and they can be made before the product exists. They are ideal for launches, retailer presentations and ads.' },
      { q: 'What is a retail toolkit?', a: 'A set of materials that helps retailers sell your product: sell sheets, in-store signs, displays, associate training and digital assets for the retailer’s website.' },
    ],
  },
  {
    slug: 'b2b-industrial',
    name: 'B2B & Industrial',
    icon: 'handshake',
    img: 'moore-control-home.jpg',
    title: 'Industrial Marketing Agency in Houston | B2B, Energy & Manufacturing',
    description: 'Houston industrial and B2B marketing for energy, manufacturing, equipment and service companies: websites, sales materials, SEO and lead follow-up.',
    headline: 'Houston industrial marketing <em>built for long sales.</em>',
    intro: 'Your buyers are engineers, plant managers and purchasing teams. They research quietly, compare a few suppliers and take their time. We give your company the website, sales materials and search presence that get you on the short list and keep you there.',
    answer: {
      q: 'How is B2B marketing different from consumer marketing?',
      a: 'B2B marketing sells to businesses, where several people weigh in and decisions take weeks or months. It relies on a credible website with detailed service and capability pages, sales materials such as decks and brochures, SEO and content for technical questions, LinkedIn and targeted ads, trade shows and close alignment with the sales team.',
      points: ['Capability-rich website', 'Decks, brochures and proposals', 'SEO for technical searches', 'LinkedIn and trade shows'],
    },
    challenges: [
      { name: 'Many decision-makers', text: 'Engineers, buyers and executives each need different proof.' },
      { name: 'Long cycles', text: 'Months between first visit and contract. Content keeps you in the room.' },
      { name: 'Technical detail', text: 'Buyers search specific terms. Generic copy doesn’t rank or convince.' },
    ],
    channels: [
      { name: 'Website & capability pages', weight: 90, why: 'Every buyer checks your site before the first call.' },
      { name: 'Sales materials', weight: 85, why: 'Decks, brochures and proposals your team uses every day.' },
      { name: 'SEO & technical content', weight: 75, why: 'Rank for the exact equipment, service and problem terms buyers use.' },
      { name: 'LinkedIn & targeted ads', weight: 60, why: 'Reach specific companies and roles.' },
      { name: 'Trade shows & events', weight: 50, why: 'Booths and follow-up that turn conversations into pipeline.' },
    ],
    playbook: [
      { name: 'Map the buyers', text: 'Who signs, who influences and what each needs to see.' },
      { name: 'Rebuild the site', text: 'Capability pages, finders and proof for every service.' },
      { name: 'Arm the sales team', text: 'Decks, brochures, case studies and proposal templates.' },
      { name: 'Own the technical searches', text: 'Pages and articles for the terms buyers type.' },
      { name: 'Follow up longer', text: 'CRM, email nurturing and event follow-up.' },
    ],
    clients: {
      title: 'Industrial companies we’ve built for',
      lead: 'Some of the energy, manufacturing and equipment companies whose websites we’ve built.',
      items: [
        { name: 'Moore Control Systems', tag: 'Controls & fabrication', img: 'gallery/moore-control-home.jpg', text: 'Engineering and design, field support, fabrication and buildings, and construction. The home page opens on the work itself: real crews and equipment on the shop floor.', quoteFrom: 'Moore Control Systems Inc.', url: 'https://www.moore-control.com/' },
        { name: 'Third Coast', tag: 'Oil & gas transportation', img: 'sites/g12.jpg', text: 'A Gulf Coast midstream operator. Safety comes first on the page, with an emergency hotline at the top and clear sections for operations and customer resources.', url: 'https://www.third-coast.com/' },
        { name: 'Tennille, Inc.', tag: 'Metal fabrication', img: 'sites/tennille.jpg', text: 'A Texas City metal fabricator that opened in 1904 and serves the petrochemical industry. Quote requests sit at the top of every visit.', url: 'https://www.tennilletx.com/' },
        { name: 'Precise Power Systems', tag: 'Engineered fluid systems', img: 'sites/precise-power-systems.jpg', text: 'Designs and builds equipment skids for marine propulsion, power generation and industry. Visitors choose their application first, then see what fits.', url: 'https://www.precisepowersystems.com/' },
        { name: 'Plant & Machinery, Inc.', tag: 'Industrial auctions', img: 'sites/plant-and-machinery.jpg', text: 'Houston auctioneers for plant and machinery liquidations. Buyers go to current auctions, and sellers go straight to a confidential conversation.', url: 'https://www.pmi-auction.com/' },
        { name: 'HS2', tag: 'Mattress spring manufacturer', img: 'sites/hs2.jpg', text: 'Springs and microcoils for mattress manufacturers, made in the USA. The site sorts the products and makes it easy to request a sample.', url: 'https://www.hs2springs.com/' },
        { name: '72 Concepts', tag: 'Engineering & prototyping', img: 'sites/72-concepts.jpg', text: 'A Houston engineering company that designs custom machines and products. Visitors pick the help they need: a custom design, a product to get into production or a process to improve.', url: 'https://www.72concepts.com/' },
        { name: 'Chemostrat', tag: 'Geological data', img: 'sites/chemostrat.jpg', text: 'Geological data and lab services for oil and gas companies, based in Houston. Large picture buttons sort a very technical business into five clear choices.', url: 'https://www.chemostratus.com/' },
        { name: 'Taube Family of Companies', tag: 'Industrial group', img: 'sites/taube.jpg', text: 'Five manufacturing, distribution and engineering companies under one roof. Each has its own place in the menu, so buyers go straight to the one they need.', url: 'https://www.taubeco.com/' },
        { name: 'Custom Energy, Inc.', tag: 'Renewable energy', img: 'sites/custom-energy.jpg', text: 'Designs, finances and builds solar, wind and biogas projects. The home page puts the business case first: renewable energy that’s easy and profitable.', url: 'https://www.customenergyinc.com/' },
        { name: 'Theophilus Operating', tag: 'Oil & gas operator', img: 'sites/theophilus.jpg', text: 'A minority-owned independent energy company. Visitors create a login, which keeps its project information behind a front door.', url: 'https://www.theophilusoperating.com/' },
        { name: 'Texas Pocket Springs', tag: 'Mattress spring manufacturer', img: 'sites/texas-pocket-springs.jpg', text: 'Pocket springs made in Alvarado, Texas. One simple drawing explains the product, and mattress makers can request samples from the first screen.', url: 'https://www.texaspocketsprings.com/' },
      ],
    },
    sections: [
      { h: 'What we do for industrial companies', html: `<ul>
<li><strong>Capability pages:</strong> one page for each service, product line or piece of equipment, with the specs, industries and certifications a buyer checks before calling.</li>
<li><strong>Quote requests that qualify:</strong> forms that ask for the application, material, quantity or site, so your team can answer instead of chasing details.</li>
<li><strong>Sales materials:</strong> <a href="/services/pitch-decks-sales-materials">capabilities decks, line cards, brochures and proposals</a> that match the website.</li>
<li><strong>Search:</strong> <a href="/services/seo">SEO</a> for the exact equipment, process and problem terms your buyers type, plus Houston and Gulf Coast searches.</li>
<li><strong>Follow-up:</strong> a CRM and email sequence that stays in touch while a project waits on budget or approval.</li>
<li><strong>Photo, video and 3D:</strong> shop tours, equipment in use and <a href="/services/video-production">3D animations</a> of the parts nobody can see from outside.</li>
</ul>` },
      { h: 'Who’s on the buying side', html: `<p>One page rarely convinces everyone. We plan the site and the sales materials around the people who weigh in:</p>
<table><thead><tr><th>Buyer</th><th>What they ask</th><th>What to show them</th></tr></thead><tbody>
<tr><td>Engineer or technical lead</td><td>Will it meet the spec?</td><td>Data sheets, drawings, tolerances, standards</td></tr>
<tr><td>Plant or operations manager</td><td>Will it keep us running?</td><td>Lead times, field support, service area, photos of similar jobs</td></tr>
<tr><td>Purchasing</td><td>Is this supplier safe to add?</td><td>Certifications, insurance, safety record, references</td></tr>
<tr><td>Owner or executive</td><td>Is it worth it?</td><td>A short case for cost, risk and time saved</td></tr>
</tbody></table>` },
      { h: 'What that looked like for three clients', html: `<ul>
<li><strong><a href="/portfolio/rohmtek">RohmTek</a></strong> rents handheld analytical instruments and runs a Houston lab for oil and gas, mining, metals, battery and semiconductor teams. We redesigned the site around five clear service lanes, a page for every instrument and a finder that asks three questions and shows the matching tools.</li>
<li><strong><a href="/portfolio/texas-pro-fleet">Texas Pro Fleet</a></strong> helps Texas businesses lease and manage vehicles. We built an industries library, a report builder that collects real fleet details and a portal customers log in to after the deal closes.</li>
<li><strong><a href="/portfolio/school-safety-solutions">School Safety Solutions</a></strong> sells training and assessments that committees decide on. The site shows credentials early and makes requesting an assessment simple.</li>
</ul>` },
      { h: 'Serving Houston, the Gulf Coast and beyond', html: `<p>We’re based in Houston, TX and work with companies in the <a href="/energy-corridor-marketing-agency">Energy Corridor</a>, <a href="/pasadena-marketing-agency">Pasadena</a>, <a href="/baytown-marketing-agency">Baytown</a> and across Greater Houston, plus clients around the United States.</p>
<p>Want to start on your own? Read our guide to <a href="/post/marketing-for-industrial-companies">marketing for industrial companies</a>.</p>` },
    ],
    check: 'b2b',
    work: ['rohmtek', 'texas-pro-fleet', 'school-safety-solutions'],
    services: ['/services/pitch-decks-sales-materials', '/websites', '/services/marketing-consulting'],
    posts: ['marketing-for-industrial-companies', 'sales-deck-vs-pitch-deck', 'small-business-sales-process'],
    faqs: [
      { q: 'Do you work with industrial and energy companies in Houston?', a: 'Yes. Our work includes RohmTek (analytical instruments and lab services), Moore Control Systems, Third Coast (oil and gas transportation), Lone Star Industrial Materials and Texas Pro Fleet.' },
      { q: 'What does an industrial marketing agency do?', a: 'It helps companies that sell equipment, materials or technical services get found and chosen by business buyers. That usually means a website with detailed capability pages, SEO for technical terms, sales decks and brochures, trade show support and a follow-up system for long sales cycles.' },
      { q: 'We get most of our work from referrals. Do we need marketing?', a: 'Referrals still look you up. A clear website, current project photos and a capabilities deck help a referred buyer say yes and help them explain you to the rest of their team. It also protects you when a key contact retires or changes jobs.' },
      { q: 'What B2B marketing materials matter most?', a: 'A strong website, a capabilities deck, a brochure or line card, case studies and a proposal template. Those five cover most of the sales conversations a B2B team has.' },
      { q: 'Is LinkedIn advertising worth it for B2B?', a: 'It can be for high-value contracts, because you can target by company, industry and job title. Clicks cost more than other platforms, so offers and landing pages need to be strong.' },
    ],
  },
  {
    slug: 'authors-creators',
    name: 'Authors & Creators',
    icon: 'book',
    img: 'jesse-peyton-home.jpg',
    title: 'Book Marketing Agency for Authors & Creators | Websites, Launches & Ads',
    description: 'Book marketing and creator marketing: author websites, launch campaigns, email lists, Amazon and social ads, video and media kits for authors, speakers and creators.',
    headline: 'Your story deserves <em>an audience.</em>',
    intro: 'Writing the book (or the show) is the hard part. Getting it in front of readers shouldn’t be. We build author and creator brands, websites and launch campaigns that grow an audience you own.',
    answer: {
      q: 'How do you market a book or a creator brand?',
      a: 'Book and creator marketing starts with a clear brand and a website you own, then grows an email list with a reader magnet, runs a coordinated launch (pre-orders, reviews, social, ads and media), uses Amazon and social ads where they pay off, and keeps fans engaged with regular content, video and merch.',
      points: ['Author or creator website', 'Email list you own', 'Launch campaigns and ads', 'Media kits and speaking pages'],
    },
    challenges: [
      { name: 'Discovery', text: 'Thousands of new books and shows launch every week.' },
      { name: 'Owning the audience', text: 'Followers belong to platforms; email lists belong to you.' },
      { name: 'Launch timing', text: 'Reviews, ads and media all need to land in the same window.' },
    ],
    channels: [
      { name: 'Website & email list', weight: 90, why: 'The audience you own, no matter what happens to the algorithms.' },
      { name: 'Social & video', weight: 80, why: 'Where readers and fans discover new voices.' },
      { name: 'Launch campaign', weight: 75, why: 'Pre-orders, reviews and media in one coordinated push.' },
      { name: 'Amazon & social ads', weight: 55, why: 'Scale what’s working once reviews are in.' },
      { name: 'Media & speaking', weight: 45, why: 'Podcasts, interviews and events sell books and build authority.' },
    ],
    playbook: [
      { name: 'Build the brand', text: 'Look, voice and a one-line hook for you and your work.' },
      { name: 'Launch the site', text: 'Books, bio, media kit, events and an email sign-up.' },
      { name: 'Grow the list', text: 'A free chapter, bonus or guide in exchange for an email.' },
      { name: 'Run the launch', text: 'Pre-orders, review team, social, ads and outreach.' },
      { name: 'Keep it going', text: 'Monthly email, video and merch between releases.' },
    ],
    work: ['my-dog-can-preach', 'cowboy-jack'],
    clients: {
      title: 'A performer we’ve built for',
      items: [
        { name: 'Jesse Peyton Comedy', tag: 'Stand-up comedian', img: 'gallery/jesse-peyton-home.jpg', text: 'A website with as much personality as the act, built to help people find the show and book it.', quoteFrom: 'Jesse Peyton Comedy', url: 'https://www.jesseisfunny.com/' },
      ],
    },
    services: ['/websites', '/brand', '/services/social-media-marketing'],
    posts: ['short-form-video-for-small-business', 'best-social-media-platforms-for-small-business', 'email-marketing-for-small-business'],
    faqs: [
      { q: 'What should an author website include?', a: 'Your books with buy links, an engaging bio, an email sign-up with a reason to join, events, a media kit for press and podcasts, and a contact form for speaking or rights inquiries.' },
      { q: 'Are Amazon ads worth it for authors?', a: 'They can be once a book has reviews and a strong cover and description. Start small, test keywords and categories, and watch your cost per sale against your royalty.' },
      { q: 'How early should I start marketing a book?', a: 'Ideally three to six months before launch, so you have time to build an email list, gather early reviews and line up media.' },
    ],
  },
  {
    slug: 'nonprofits',
    name: 'Nonprofits & Causes',
    icon: 'flame',
    img: 'medical-bridges-home.jpg',
    heroImg: { img: 'celebrate-logo.jpg', alt: 'Five people looking up with their arms raised, standing around the Because Marketing phoenix logo' },
    title: 'Nonprofit Marketing Agency | Websites, Fundraising & Cause Marketing',
    description: 'Nonprofit marketing that grows donors and volunteers: websites with easy giving, storytelling video, email, Google Ad Grants and cause-marketing partnerships.',
    headline: 'Turn supporters into <em>a movement.</em>',
    intro: 'Nonprofits have the best stories and the smallest budgets. We help you tell those stories well, make giving and volunteering easy and use free and low-cost tools, like Google Ad Grants, to reach more people.',
    answer: {
      q: 'What is the best marketing for a nonprofit?',
      a: 'Nonprofits usually get the most from a clear, fast website with simple online giving, storytelling through photos and short video, a regular email to donors and volunteers, Google Ad Grants (free search ads for eligible nonprofits), social media focused on impact, and cause-marketing partnerships with local businesses.',
      points: ['Easy online giving', 'Stories told with video', 'Google Ad Grants', 'Business partnerships'],
    },
    challenges: [
      { name: 'Tight budgets', text: 'Every dollar on marketing is a dollar not spent on the mission, so it has to work.' },
      { name: 'Donor fatigue', text: 'Supporters hear from many causes. Specific stories cut through.' },
      { name: 'Volunteer-run', text: 'Marketing often falls to whoever has time. Simple systems help.' },
    ],
    channels: [
      { name: 'Website & giving', weight: 90, why: 'A clear story and a donate button that works on every phone.' },
      { name: 'Email to supporters', weight: 80, why: 'Donors who hear impact stories give again.' },
      { name: 'Video & storytelling', weight: 75, why: 'Show the mission, not just describe it.' },
      { name: 'Google Ad Grants', weight: 65, why: 'Free search ads for eligible nonprofits.' },
      { name: 'Cause partnerships', weight: 55, why: 'Local businesses that share your audience and values.' },
    ],
    playbook: [
      { name: 'Clarify the ask', text: 'Who you help, what a gift does and how to help today.' },
      { name: 'Simplify giving', text: 'One-click, mobile-friendly donations and recurring options.' },
      { name: 'Tell one story a month', text: 'A person, a moment, a result, in photos and short video.' },
      { name: 'Apply for Ad Grants', text: 'Set up and manage Google’s free nonprofit search ads.' },
      { name: 'Partner up', text: 'Cause-marketing programs with local businesses.' },
    ],
    work: ['safe-and-sound-schools', 'averted-school-violence'],
    services: ['/websites', '/services/video-production', '/services/email-marketing'],
    clients: {
      title: 'Nonprofits we’ve worked with',
      items: [
        { name: 'Medical Bridges', tag: 'Healthcare nonprofit', img: 'gallery/medical-bridges-home.jpg', text: 'Collects medical donations in the U.S. and sends them to healthcare workers around the world. We rebuilt the website with ways to donate money, donate items and request aid right at the top.', quoteFrom: 'Medical Bridges' },
        { name: 'Native Forests', tag: 'Environmental nonprofit', img: 'sites/g13.jpg', text: 'Offsets carbon emissions and promotes natural biodiversity. The website pairs its story with a carbon calculator and a donate link in the main menu.' },
        { name: 'Smilin’ Rylen Foundation', tag: 'Organ donation & family support', img: 'gallery/smilin-rylen-logo.jpg', text: 'A Katy, Texas nonprofit that raises awareness about organ donation and helps families in crisis, in memory of Rylen, who saved five lives as an organ donor. When COVID shut down its annual event in 2020, we helped set up its first live online auction, pro bono. The foundation raised more that year than in the years before.' },
        { name: 'ETJ Ministries', tag: 'Faith-based ministry', img: 'gallery/etjm-home.jpg', text: 'Helps churches build counseling programs and plan for crises. Its web page makes it simple to give, learn or book a free consultation.' },
        { name: 'Cub Scout Pack 548', tag: 'Scouting', img: 'sites/cub-scout-pack-548.jpg', text: 'One place for a busy pack: the calendar, forms, Pinewood Derby details, updates and popcorn sales.' },
      ],
    },
    check: 'nonprofit',
    tool: { href: '/post/nonprofit-marketing-plan#plan-builder', label: 'Build a one-page plan' },
    sections: [
      { h: 'Nonprofit marketing services', html: `<p>Pick one or hand us the whole list. Each one starts with who you need to reach: donors, volunteers, partners or the people you serve.</p>
<ul>
<li><strong>Nonprofit website design:</strong> your story, your impact and clear ways to give, volunteer or ask for help. For Medical Bridges, we put donate money, donate items and request aid right at the top.</li>
<li><strong>Tools that explain the mission:</strong> Native Forests pairs its story with a carbon calculator, so visitors can see the problem in their own numbers.</li>
<li><strong>Email and fundraising campaigns:</strong> welcome messages, thank-yous, monthly stories and year-end appeals.</li>
<li><strong>Online fundraising events:</strong> when the Smilin’ Rylen Foundation couldn’t gather in person in 2020, we helped set up its first live online auction, free of charge.</li>
<li><strong>Video and design:</strong> short stories, event graphics, sponsor decks and annual reports.</li>
<li><strong>Search:</strong> <a href="/services/seo">SEO</a> so people looking for your cause, your program or a place to volunteer can find you.</li>
<li><strong>Cause partnerships:</strong> a simple offer you can take to local businesses.</li>
</ul>
<p>Doing it yourself for now? Fill in our <a href="/post/nonprofit-marketing-plan">one-page nonprofit marketing plan</a>.</p>` },
      { h: 'Google Ad Grants, explained', html: `<p><strong>Google Ad Grants gives eligible nonprofits up to $10,000 a month in free search ads.</strong> It’s ad credit, not cash, and what you don’t use doesn’t carry over.</p>
<p>To qualify, your organization has to be approved for Google for Nonprofits and have a website that meets Google’s policy. Government agencies, hospitals and schools generally aren’t eligible.</p>
<p>Keeping the grant takes regular care. Google’s main account rules:</p>
<ul>
<li><strong>5% click-through rate</strong> across the account each month. Miss it two months in a row and the account is temporarily deactivated.</li>
<li><strong>Conversion tracking</strong> that records at least one real action a month, such as a donation, a volunteer sign-up or a call.</li>
<li><strong>Location targeting</strong> that matches the people you serve or raise money from.</li>
<li><strong>At least two sitelinks</strong>, the extra links shown under an ad.</li>
<li><strong>Conversion-based Smart Bidding</strong> on accounts created since April 22, 2019.</li>
</ul>
<p>Accounts that only use Smart campaigns are exempt from the click-through and bidding rules. Checked December 2026 against Google’s <a href="https://support.google.com/nonprofits/answer/117827" target="_blank" rel="noopener">account management policy</a>; rules can change, so read it before you apply.</p>` },
      { h: 'What a nonprofit marketing agency should do', html: `<p>A good one makes it easier to give, volunteer and ask for help. That usually means:</p>
<ol>
<li><strong>Fix the website first.</strong> Donate, volunteer and get help should each take one tap on a phone.</li>
<li><strong>Tell one true story at a time,</strong> with permission, in photos or short video.</li>
<li><strong>Stay in touch.</strong> Regular <a href="/services/email-marketing">email</a> keeps donors close between campaigns.</li>
<li><strong>Bring in business partners.</strong> See these <a href="/post/cause-marketing-examples">cause marketing examples</a> for ideas to take to local companies.</li>
<li><strong>Report in donors and volunteers,</strong> not likes.</li>
</ol>` },
    ],
    posts: ['nonprofit-marketing-plan', 'cause-marketing-examples', 'why-you-won-t-implement-cause-marketing'],
    faqs: [
      { q: 'What does a nonprofit marketing agency do?', a: 'It helps a mission-driven organization get found, trusted and supported. That usually means a website that makes giving and volunteering easy, email that keeps donors close, photos and video that show the work, search visibility, and materials for sponsors and partners.' },
      { q: 'Do you work with nonprofits outside Houston?', a: 'Yes. We’re based in Houston, TX and work with organizations across the United States.' },
      { q: 'What is Google Ad Grants?', a: 'A Google program that gives eligible nonprofits up to $10,000 a month in free search ads. Accounts have to follow Google’s rules, including a 5% click-through rate and working conversion tracking, so it works best with a well-built site and regular management.' },
      { q: 'Do you offer nonprofit pricing?', a: 'We scope every project to the organization’s budget and goals. Ask on a free 15-minute call and we’ll find the most efficient way to help.' },
      { q: 'How can businesses partner with nonprofits?', a: 'Through cause-marketing programs, sponsorships, round-up donations, volunteer days and co-branded campaigns. Done well, both the business and the cause grow.' },
    ],
  },
  {
    slug: 'faith-based',
    name: 'Churches & Faith-Based',
    icon: 'book',
    img: 'faith-clients.jpg',
    heroImg: { img: 'faith-clients-hero.jpg', alt: 'Faith-based client work: the ETJ Ministries shield with a cross, The Greatest Gift children’s book and My Dog Can Preach' },
    title: 'Church & Faith-Based Marketing Agency | Ministries, Christian Authors',
    description: 'Marketing for churches, ministries and Christian authors: websites, book launches, Kickstarter campaigns, email and video that share the message with care.',
    headline: 'Share the message. <em>Grow the mission.</em>',
    intro: 'People look for a church, a ministry or a book the same way they look for everything else: on a phone, with questions. We help faith-based organizations and Christian authors answer those questions clearly, look as good as the message deserves and make it easy to visit, give or join in.',
    answer: {
      q: 'What is the best marketing for a church, ministry or Christian author?',
      a: 'Faith-based marketing works best when it starts with a clear, welcoming website that says who you serve and what to do next, such as plan a visit, give, ask for help or buy the book. Real photos and short video build trust, a regular email keeps people close, local search helps nearby families find you, and a focused campaign, such as a book launch or a Kickstarter, gives supporters a specific way to help.',
      points: ['A welcoming website', 'Easy ways to give or join', 'Real stories and video', 'Launches people can support'],
    },
    challenges: [
      { name: 'Insider language', text: 'Words that feel natural inside a ministry can lose a first-time visitor. Plain words welcome everyone.' },
      { name: 'Many audiences', text: 'Members, newcomers, donors and people who need help all land on the same home page.' },
      { name: 'Small teams', text: 'Marketing usually falls to a volunteer or a pastor with a full week. It has to be simple to keep up.' },
    ],
    channels: [
      { name: 'Website & giving', weight: 90, why: 'The first visit happens online. Make the next step obvious.' },
      { name: 'Email & community', weight: 80, why: 'A steady note keeps members, readers and donors close.' },
      { name: 'Video & storytelling', weight: 75, why: 'A true story, told with permission, says more than a brochure.' },
      { name: 'Campaigns & launches', weight: 60, why: 'A book, a building or an event gives people a reason to act now.' },
      { name: 'Local search', weight: 55, why: 'Families nearby search for service times, programs and help.' },
    ],
    playbook: [
      { name: 'Say it plainly', text: 'Who you serve, what you believe and how you help, in words a newcomer understands.' },
      { name: 'Build the front door', text: 'A website with one clear path each for visitors, supporters and people who need help.' },
      { name: 'Show real people', text: 'Photos and short video from your own community, shared with permission.' },
      { name: 'Launch something', text: 'A book, a campaign or an event with a goal and an end date.' },
      { name: 'Stay in touch', text: 'A regular email that thanks, teaches and invites.' },
    ],
    work: ['my-dog-can-preach', 'etj-ministries'],
    clients: {
      title: 'Another ministry we’ve built for',
      items: [
        { name: 'Hope and Glory Ministries', tag: 'Healing ministry', img: 'sites/hope-and-glory.jpg', text: 'Roxanne Worsham’s ministry of hope and healing. The site shares her story, devotionals and testimonies, with simple ways to donate or sign up for monthly updates.', url: 'https://roxanne287.wixsite.com/mysite' },
      ],
    },
    services: ['/websites', '/services/video-production', '/services/email-marketing'],
    tool: { href: '/post/nonprofit-marketing-plan#plan-builder', label: 'Build a one-page plan' },
    sections: [
      { h: 'Faith-based marketing services', html: `<p>We work with ministries, churches, faith-based nonprofits and Christian authors. Pick one piece or hand us the whole list.</p>
<ul>
<li><strong>Ministry and church websites:</strong> a clear mission, service or program details, and simple ways to give, visit or ask for help. For <a href="/portfolio/etj-ministries">ETJ Ministries</a>, visitors can give, learn or book a free consultation from one page.</li>
<li><strong>Book launches:</strong> an author website, a launch plan and direct sales. See <a href="/portfolio/my-dog-can-preach">My Dog Can Preach</a>.</li>
<li><strong>Kickstarter campaigns:</strong> the story, the goal and the page that asks for support.</li>
<li><strong>Brand and print:</strong> logos, sermon series and event graphics, brochures and signs.</li>
<li><strong>Video and <a href="/services/email-marketing">email</a>:</strong> testimonies, welcome messages and regular updates.</li>
</ul>` },
      { h: 'How a Christian book got funded by its readers', html: `<p>Roxanne Worsham came to us with a devotional about the lessons her dogs taught her. We helped plan the launch and create a Kickstarter campaign, so the people who believed in the book could help print it.</p>
<p><strong>It raised $9,454 against an $8,000 goal, from 64 backers.</strong> The website we built then gave the book a permanent home, with autographed copies sold direct. Her children’s book, “The Greatest Gift,” now lives there too.</p>
<blockquote><p>“Brandon is so easy to work with. He is always available. Brandon is super creative and a true genius in his field!”</p><p>Roxanne Worsham, author, on Google</p></blockquote>` },
    ],
    posts: ['nonprofit-marketing-plan', 'cause-marketing-examples', 'email-marketing-for-small-business'],
    faqs: [
      { q: 'Do you work with churches and ministries?', a: 'Yes. Our faith-based work includes the website for ETJ Ministries, which helps churches build counseling programs, and the book launch, Kickstarter campaign and website for Christian author Roxanne Worsham.' },
      { q: 'What should a church website include?', a: 'Service times and location at the top, what a first visit is like, children’s and youth programs, how to ask for prayer or help, sermons, events, online giving and a real way to reach a person.' },
      { q: 'Can a Kickstarter campaign pay for a Christian book?', a: 'It can. My Dog Can Preach raised $9,454 against an $8,000 goal. Kickstarter funds creative projects such as books, and you only receive the money if you reach your goal, so the goal, the story and the first week of outreach matter most. It isn’t meant for general charity fundraising.' },
      { q: 'Can churches use Google Ad Grants?', a: 'Many can. The program is for eligible nonprofits approved through Google for Nonprofits, and the site has to meet Google’s rules. We can check whether yours is likely to qualify.' },
      { q: 'Do you work with faith-based organizations outside Houston?', a: 'Yes. We’re based in Houston, TX and work with organizations across the United States.' },
    ],
  },
  {
    slug: 'education',
    name: 'Education & School Safety',
    icon: 'team',
    img: 'education-clients.jpg',
    heroImg: { img: 'education-clients-hero.jpg', alt: 'Education client work: My Place Early Learning Center, Safe and Sound Schools, Averted School Violence and School Safety Solutions' },
    title: 'Education Marketing Agency | Preschools, School Safety & Training',
    description: 'Education marketing for preschools, school safety organizations and companies that serve K-12: websites, virtual tours, databases, photography and sales materials.',
    headline: 'Earn the trust of <em>parents and principals.</em>',
    intro: 'Parents choosing a preschool and districts choosing a safety partner have one thing in common: they are trusting you with children. We build websites, tours, tools and materials that show how you work before anyone has to ask.',
    answer: {
      q: 'What is the best marketing for schools and education companies?',
      a: 'For preschools and private schools, the best marketing is a clear website with real photos, a virtual tour and easy tour booking, backed by a strong Google Business Profile and parent reviews. For organizations that sell to schools, it is a credible website organized by role, useful free resources, case studies and sales materials a principal can pass along to the district.',
      points: ['Tours parents can take from home', 'Real photos and reviews', 'Pages for each decision-maker', 'Resources schools can use'],
    },
    challenges: [
      { name: 'Trust comes first', text: 'Nobody takes a chance with children. Proof has to come before the pitch.' },
      { name: 'Decisions by committee', text: 'Principals, counselors, police, boards and parents all weigh in, each with different questions.' },
      { name: 'A calendar of its own', text: 'Enrollment seasons, budget cycles and summer breaks decide when people are ready.' },
    ],
    channels: [
      { name: 'Website & virtual tour', weight: 95, why: 'Parents and administrators look online long before they call.' },
      { name: 'Google & reviews', weight: 75, why: 'Parents search by neighborhood and read what other parents say.' },
      { name: 'Resources & content', weight: 70, why: 'Toolkits and guides prove expertise and get shared between schools.' },
      { name: 'Sales materials', weight: 65, why: 'Brochures and decks carry your case into meetings you aren’t in.' },
      { name: 'Email & events', weight: 55, why: 'Open houses, trainings and enrollment reminders keep you on the calendar.' },
    ],
    playbook: [
      { name: 'Know who decides', text: 'Parents, principals and districts need different pages and different proof.' },
      { name: 'Show the real place', text: 'Photography and a virtual tour, with permission for every child in frame.' },
      { name: 'Make the next step small', text: 'Book a tour, request a brochure or ask for an assessment.' },
      { name: 'Give something useful', text: 'A checklist, toolkit or training that helps a school today.' },
      { name: 'Follow the calendar', text: 'Campaigns timed to enrollment, budgets and back to school.' },
    ],
    work: ['my-place-early-learning', 'safe-and-sound-schools', 'averted-school-violence', 'school-safety-solutions', 'etj-consulting'],
    clients: {
      title: 'More education clients we’ve built for',
      items: [
        { name: 'Tom Wilson Elementary PTA', tag: 'Parent-teacher association', img: 'sites/tom-wilson-pta.jpg', text: 'A PTA in Katy, Texas. Parents can join, volunteer, log their hours and shop the spirit store from one site.', url: 'https://webmaster4903.wixsite.com/twepta' },
        { name: 'Spring Strategies', tag: 'Leadership coaching', img: 'sites/spring-strategies.jpg', text: 'Coaching for small businesses, schools and ministries. Visitors can book online, ask for a free consultation or listen to a podcast.', url: 'https://www.playmoretoday.org/' },
      ],
    },
    services: ['/websites', '/services/app-development', '/services/pitch-decks-sales-materials'],
    sections: [
      { h: 'Education marketing services', html: `<p>We work on both sides of the school door: with the schools parents choose, and with the organizations that keep schools safe.</p>
<ul>
<li><strong>Preschool and child care marketing:</strong> website, photography, brochures, promotions and a 360° virtual tour, as we did for <a href="/portfolio/my-place-early-learning">My Place Early Learning Centers</a>.</li>
<li><strong>Websites for education nonprofits:</strong> speakers, training, toolkits and events in one place, like <a href="/portfolio/safe-and-sound-schools">Safe and Sound Schools</a>.</li>
<li><strong>Databases and member tools:</strong> private forms, reviewed access and search, like <a href="/portfolio/averted-school-violence">Averted School Violence</a>.</li>
<li><strong>Websites for school consultants:</strong> <a href="/portfolio/school-safety-solutions">School Safety Solutions</a> and <a href="/portfolio/etj-consulting">ETJ Consulting</a> both speak to school leaders without alarming them.</li>
<li><strong>Sales materials:</strong> brochures, one-pagers and <a href="/services/pitch-decks-sales-materials">decks</a> a principal can hand to the district.</li>
</ul>
<p>Need the website first? See <a href="/services/school-website-design">school website design</a>.</p>` },
      { h: 'Marketing school safety with care', html: `<p>School safety is one of the hardest subjects to market, because fear is the easy shortcut. We don’t take it. The work we’ve done in this field follows a few rules:</p>
<ol>
<li><strong>Lead with prevention.</strong> Show what works and who it helps.</li>
<li><strong>Keep the tone calm.</strong> School leaders are already worried. Give them a clear first step.</li>
<li><strong>Protect the details.</strong> Sensitive reports belong behind review and permission, not on a public page.</li>
<li><strong>Speak to each role.</strong> A counselor, an officer and a superintendent need different answers.</li>
</ol>` },
    ],
    posts: ['google-business-profile-checklist', 'landing-pages-that-convert', 'does-your-business-need-a-custom-web-app'],
    faqs: [
      { q: 'Which schools and education organizations have you worked with?', a: 'My Place Early Learning Centers in Katy, Safe and Sound Schools, the Averted School Violence database, School Safety Solutions and ETJ Consulting.' },
      { q: 'How do you market a preschool or child care center?', a: 'Show parents the real place. That means current photos, a virtual tour, a page for each campus, clear programs and ages, an easy way to book a visit, and a steady flow of Google reviews from parents.' },
      { q: 'Can you build a database or member portal for an education organization?', a: 'Yes. For Averted School Violence we built a public website with an anonymous report form, reviewed registration and a searchable incident database.' },
      { q: 'Do you make virtual tours and photography for schools?', a: 'Yes. We created a 360° virtual tour, photography, graphics and sales materials for My Place Early Learning Centers.' },
      { q: 'Do you work with education organizations outside Houston?', a: 'Yes. We’re based in Houston, TX, and our education work includes national organizations.' },
    ],
  },
];

export const industryHref = (slug: string) => `/industries/${slug}`;
