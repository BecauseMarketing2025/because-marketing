// Detail pages at /services/<slug>. Websites and Brand keep their existing top-level URLs (/websites, /brand).
export type ServicePage = {
  slug: string;
  name: string;
  title: string;
  description: string;
  kicker: string;
  headline: string;
  intro: string;
  deliverables: { name: string; text: string }[];
  outcomes: string[];
  faqs: { q: string; a: string }[];
  tool?: { href: string; label: string };
  /** Shows the "Grade my website" form, with its headline and line of text. */
  grader?: { title: string; text: string };
  /** The service's own explainer video, shown right under the quick answer. */
  film?: { slug: string; kicker: string; title: string; text: string };
  /** Podcast clips of Brandon on this subject, shown after "What you get". */
  clips?: { kicker: string; title: string; lead: string; slugs: string[] };
  /** A second set, of our partner Stephen Ferguson, shown right after `clips`. */
  stephenClips?: { kicker: string; title: string; lead: string; slugs: string[] };
  work?: string[]; // case study slugs to show under "Recent work"
  /** Case studies shown as large cards right under the hero (replaces "Recent work"). Can include unlisted case studies. */
  showcase?: { title: string; lead: string; slugs: string[] };
  /** Answer-first summary under the hero, written to be quoted by Google AI Overviews and AI assistants. */
  answer?: { q: string; a: string; points?: string[] };
  /** Interactive tool shown under the short answer. */
  widget?: 'content' | 'ads' | 'email' | 'consult' | 'plan' | 'social-packages' | 'packages' | 'creators' | 'explainers';
  /** Long-form, answer-first sections (HTML). */
  sections?: { h: string; html: string; art?: string }[];
  process?: { title?: string; lead?: string; steps: { name: string; text: string }[] };
  compare?: { title: string; lead?: string; cols: string[]; rows: { label: string; cells: string[] }[]; pick?: number };
  /** Services shown under "Related services" (defaults to others in the same menu group). */
  related?: string[];
  /** Blog post slugs shown as related reading. */
  posts?: string[];
  /** Puts that form right under the short answer, ahead of everything else. */
  checkFirst?: boolean;
  /** Short lead form after "What you get"; also becomes the main hero button. */
  check?: 'contractor' | 'small' | 'school' | 'app' | 'marketing' | 'redesign' | 'video' | 'wix' | 'seo' | 'care';
};

import { MORE_SERVICE_PAGES } from './services-more';
import { PHASES } from './creators';

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'app-development',
    film: { slug: 'app-development-explainer', kicker: 'Watch: 49 seconds', title: 'Are you digging a swimming pool <span class="fire-text">with a spoon?</span>',
      text: 'Your business has grown, but you’re still running it on spreadsheets and sticky notes. Here’s what doing it all by hand costs you, and how we build apps that fit the way you work.' },
    name: 'App Development',
    title: 'Custom Web App Development | Portals, Dashboards & Member Apps',
    description:
      'Because Marketing designs and builds custom web applications: member portals, private networks, dashboards, booking and quoting tools, with sign-in, approvals and integrations done right.',
    kicker: 'App Development',
    headline: 'When a website <em>isn’t enough.</em>',
    intro:
      'Some ideas need more than pages. Member portals, private networks, quoting tools and dashboards. We design and build custom web apps that look as good as your brand and work as hard as your team, from the first wireframe to launch day and beyond.',
    deliverables: [
      { name: 'Product strategy & UX', text: 'We map users, roles and the jobs they need done, then wireframe the flows before a line of code is written.' },
      { name: 'Interface design', text: 'On-brand screens for desktop and mobile, with a component system that keeps every new feature consistent.' },
      { name: 'Accounts & sign-in', text: 'Secure sign-up, social sign-in, approvals and role-based access so the right people see the right things.' },
      { name: 'Dashboards & data', text: 'Live metrics, feeds, leaderboards and admin views that turn data into decisions.' },
      { name: 'Integrations', text: 'CRMs, payments, email, calendars and third-party APIs wired together so nothing is copied by hand.' },
      { name: 'Launch & care', text: 'Hosting, monitoring, analytics and a roadmap for the next release, not a hand-off and a goodbye.' },
    ],
    outcomes: ['Ideas shipped, not stuck', 'Less manual work', 'A product people come back to'],
    faqs: [
      { q: 'What kind of apps do you build?', a: 'Web applications that run in the browser on any device: member portals, private communities, client dashboards, quoting and booking tools, and internal tools that replace spreadsheets.' },
      { q: 'How long does a custom app take?', a: 'A focused first version usually takes eight to sixteen weeks, depending on features and integrations. We scope a launch version first, then add to it in planned releases.' },
      { q: 'How much does a custom web app cost?', a: 'At typical U.S. agency rates of $100 to $149 an hour, a first version with one kind of user runs roughly $18,000 to $71,500, depending on what it does. Those are market estimates, not our prices. Our free app cost calculator gives you a range for your own idea, and we quote every project after a call.' },
      { q: 'Do you build iPhone and Android apps?', a: 'We build web apps, which open in the browser on any phone, tablet or computer. There’s nothing to install, and people can save one to their home screen. If your idea truly needs an app store app, we’ll say so.' },
      { q: 'Can it connect to the tools we already use?', a: 'Usually, yes. We regularly connect apps to CRMs, payment processors, email platforms, calendars and sign-in providers such as LinkedIn and Google.' },
    ],
    answer: {
      q: 'What is custom web application development?',
      a: 'Custom web application development is designing and building software that runs in a web browser and fits the way one business works. People sign in, see what belongs to them and get a job done: book, quote, approve, track or report. It works on a phone or a computer with nothing to install. It makes sense when the software you can buy forces your team into workarounds.',
      points: ['Runs in any browser', 'Each person sees their own information', 'Connects to tools you already use', 'Starts with one job, then grows'],
    },
    check: 'app',
    sections: [
      { h: 'Website, web app or phone app?', art: 'ap-kinds', html: `<p>We build web apps. Here’s how they differ from the other two.</p>
<table><thead><tr><th>Type</th><th>What it does</th><th>A good fit when</th></tr></thead><tbody>
<tr><td>Website</td><td>Explains, persuades and collects leads</td><td>Visitors read, then call or fill out a form</td></tr>
<tr><td><strong>Web app</strong></td><td>People sign in and do something</td><td>Customers or staff need their own information, on any device</td></tr>
<tr><td>Phone app from an app store</td><td>Installs on a phone</td><td>It must work offline, or depends on the phone itself</td></tr>
</tbody></table>
<p>Most business ideas that start with “we need an app” work well in a browser. Not sure which one you need? Read <a href="/post/does-your-business-need-a-custom-web-app">does your business need a custom web app</a>. Just need a better site? See <a href="/websites">website design</a>.</p>` },
      { h: 'What a custom web app costs', art: 'ap-cost', html: `<p>Cost is hours times an hourly rate. <a href="https://clutch.co/web-developers/pricing" target="_blank" rel="noopener">Clutch</a> lists $100 to $149 an hour as average for U.S. web development companies, and about $66,500 as the average web development project. These are market figures, not our prices.</p>
<table><thead><tr><th>First version</th><th>Our estimate of the hours</th><th>At those rates</th></tr></thead><tbody>
<tr><td>Quoting tool</td><td>180 to 340</td><td>$18,000 to $50,500</td></tr>
<tr><td>Booking system</td><td>200 to 380</td><td>$20,000 to $56,500</td></tr>
<tr><td>Tool that replaces spreadsheets</td><td>200 to 400</td><td>$20,000 to $59,500</td></tr>
<tr><td>Dashboard</td><td>220 to 420</td><td>$22,000 to $62,500</td></tr>
<tr><td>Customer or member portal</td><td>260 to 480</td><td>$26,000 to $71,500</td></tr>
</tbody></table>
<p>That’s for one kind of user and no extras. Payments, more kinds of users and links to other software add to it. <a href="/app-cost-calculator">Price your own app</a> in about a minute.</p>` },
      { h: 'How long it takes', art: 'ap-time', html: `<p>A focused first version usually takes eight to sixteen weeks:</p>
<ol>
<li><strong>Map the job.</strong> Who uses it, what they do today and where it goes wrong.</li>
<li><strong>Draw every screen.</strong> You click through it before we write code, while changes are cheap.</li>
<li><strong>Build in pieces.</strong> You try working parts as they’re finished.</li>
<li><strong>Test with a few real people.</strong> They’ll find what we all missed.</li>
<li><strong>Launch and watch.</strong> Then decide what the next release needs.</li>
</ol>
<p>Two things slow projects down most: old data that needs cleaning and decisions that wait for a meeting.</p>` },
      { h: 'Start with one job', art: 'ap-start', html: `<p>Pick the task that eats the most time or annoys customers the most. Build that first. A first version that does one job well gets used, and the people using it will tell you what to add.</p>
<p>Luke Prentiss manages trucks and vans for businesses across Texas. The <a href="/portfolio/texas-pro-fleet">Texas Pro Fleet platform</a> we built shows him which clients to call, which vehicles to replace and which warranties are running out. That’s a job spreadsheets do badly.</p>
<p>Sometimes the right answer is software you can buy today. If so, <a href="#app-plan">we’ll tell you</a>.</p>` },
    ],
    posts: ['does-your-business-need-a-custom-web-app', 'the-problem-with-perfect-the-minimally-viable-product', 'how-to-choose-a-crm-for-small-business'],
    tool: { href: '/app-cost-calculator', label: 'App cost calculator' },
    work: ['bednet', 'coach-laurie-golf', 'texas-pro-fleet'],
    showcase: {
      title: 'Apps we’ve built',
      lead: 'A private industry network, a fleet management platform, a coaching portal and a sports handicap system. Four very different problems, each solved with a custom web app.',
      slugs: ['bednet', 'texas-pro-fleet', 'coach-laurie-golf', 'isa-handicap-app'],
    },
  },
  {
    slug: 'lead-generation',
    grader: { title: 'Is your website losing leads?', text: 'Slow, hard-to-use pages send people away before they call. Get a grade and your top fixes in about 30 seconds.' },
    name: 'Lead Generation',
    title: 'Lead Generation Services in Houston | Ads, Landing Pages & Tracking',
    description:
      'Get found online and turn clicks into clients. Because Marketing builds measurable lead generation systems: local SEO, Google Business, paid ads, landing pages and tracking.',
    kicker: 'Lead Generation',
    headline: 'Let it rain (online leads).',
    intro:
      'If you can’t get someone’s attention, you’ve got nothing. We build lead systems that get you found, get you clicked and get your phone ringing, and we measure every step so you know exactly what each lead costs.',
    deliverables: [
      { name: 'Local & technical SEO', text: 'On-page SEO checklists, schema markup, site speed and Google Search Console set up right.' },
      { name: 'Google Business & reviews', text: 'Claim, build out and grow your profile, with a simple system that asks every client for a review.' },
      { name: 'Paid ads', text: 'Google and Meta campaigns with split testing: small bake-off budgets first, then scale the winner.' },
      { name: 'Landing pages', text: 'Offer-specific pages built to convert, not just to look good.' },
      { name: 'Retargeting', text: 'Bring back the people who clicked but didn’t call.' },
      { name: 'Click-2-Client tracking', text: 'Calls, forms and sales tied back to the source. If it can’t be measured, it doesn’t matter.' },
    ],
    outcomes: ['More qualified calls and forms', 'Known cost per lead', 'Rankings that compound month over month'],
    faqs: [
      { q: 'How long does SEO take to work?', a: 'Technical fixes and Google Business improvements can move local rankings in weeks. Competitive keywords usually take three to six months of consistent content and links. Paid ads produce leads from week one while SEO builds.' },
      { q: 'Do you require long contracts?', a: 'No. Our Happiness Guarantee lets you end a service contract early by paying half of the remaining term, and that payment is held for 12 months as a credit toward another 12-month service contract.' },
      { q: 'How do I know it’s working?', a: 'We track calls, form fills and booked appointments back to their source and report cost per lead and return on ad spend in plain English.' },
    ],
    tool: { href: '/marketing-roi-calculator', label: 'Find your break-even' },
  },
  {
    slug: 'seo',
    grader: { title: 'Can Google read your website?', text: 'Check your search basics, phone speed and ease of use. You’ll get a grade and your top fixes in about 30 seconds.' },
    film: { slug: 'seo-explainer', kicker: 'Watch: 50 seconds', title: 'Not on page one? You’re a <span class="fire-text">billboard in the desert.</span>',
      text: 'You’re great at what you do, but when people search for it, they find your competitor. Here’s what that costs you, and how we help you show up on Google, on the map and in AI answers.' },
    name: 'SEO Services',
    title: 'SEO Company in Houston | Local SEO & AI Search | Because Marketing',
    description:
      'Houston SEO services that turn searches into calls: keyword strategy, on-page and technical SEO, local SEO and Google Business Profile, content, links and AI search visibility, with monthly reporting.',
    kicker: 'Houston SEO services',
    headline: 'Get found first. Then get the call.',
    intro:
      'Most people pick from the first page of Google, the map pack or an AI answer. We make sure your business is there: the right keywords, pages Google understands, a Google Business Profile that wins the map, and content that answers buyers’ questions before your competitors do.',
    answer: {
      q: 'What does a Houston SEO company do?',
      a: 'A Houston SEO company helps local buyers find your business in Google’s regular results, on Google Maps and in AI answers. The work covers keyword research, fixing the website, service and area pages, your Google Business Profile and reviews, links from other sites, and a monthly report that ties it all to calls and forms.',
      points: ['Google, Maps and AI search', 'Service and area pages', 'Reviews and local listings', 'Calls and forms tracked'],
    },
    check: 'seo',
    showcase: {
      title: 'SEO work, up close',
      lead: 'Online therapy is a crowded search in Texas, full of national brands. Here’s how we approach it for a practice that serves the whole state.',
      slugs: ['know-your-worth-counseling'],
    },
    deliverables: [
      { name: 'Keyword & competitor research', text: 'We map how your buyers actually search, by service, problem and place, and see what is working for the competitors who outrank you.' },
      { name: 'On-page SEO', text: 'Titles, headings, descriptions, internal links and FAQ structure on every page, so each page targets one clear search.' },
      { name: 'Technical SEO', text: 'Site speed, mobile, indexing, sitemaps, redirects and schema markup, set up right and watched in Google Search Console.' },
      { name: 'Local SEO & Google Business Profile', text: 'Profile build-out, categories, services, photos, citations and a review system that helps you win the Google Maps 3-pack.' },
      { name: 'Content & links', text: 'Service pages, location pages and blog posts that answer real questions, plus listings and links that build authority.' },
      { name: 'AI search (AEO)', text: 'Structured, quotable answers and schema so ChatGPT, Google AI Overviews and Perplexity can find and cite you.' },
    ],
    outcomes: ['More page-one and map-pack rankings', 'More calls and form fills from search', 'Monthly reports in plain English'],
    faqs: [
      { q: 'How much does SEO cost in Houston?', a: 'Nationally, local SEO from an agency averages about $1,819 a month in an Ahrefs poll of 439 providers. Houston prices vary with competition, the area you want to cover and the work your website needs. We quote after looking at your site, so you see the cost before any work starts.' },
      { q: 'How long does SEO take to work?', a: 'Technical fixes and Google Business Profile improvements can move local rankings in weeks. Competitive keywords usually take three to six months of consistent content and links, and results compound from there.' },
      { q: 'Do you only do SEO for Houston businesses?', a: 'No. We are based in Houston, TX and do a lot of local SEO for Greater Houston, but we serve businesses across the United States, including statewide and national SEO.' },
      { q: 'What is the difference between SEO, local SEO and AEO?', a: 'SEO gets your pages ranking in Google’s regular results. Local SEO gets you into the Google Maps 3-pack for searches near your customers. AEO, answer engine optimization, makes your business the source that AI tools like ChatGPT and Google AI Overviews quote and recommend.' },
      { q: 'How do I know SEO is working?', a: 'We track rankings, search impressions and clicks in Google Search Console, and calls, forms and booked appointments back to their source, then report what moved and what we are doing next.' },
      { q: 'Do you require long contracts?', a: 'No. Our Happiness Guarantee lets you end a service contract early by paying half of the remaining term, and that payment is held for 12 months as a credit toward another 12-month service contract.' },
    ],
    process: {
      title: 'Your first 90 days',
      lead: 'A typical order of work. We adjust it to what your site and market need.',
      steps: [
        { name: 'Weeks 1–2: Look', text: 'Check the site, Search Console, your Google profile and the competitors who outrank you. Set up call and form tracking.' },
        { name: 'Weeks 3–4: Fix', text: 'Repair what holds you back: titles, speed, broken links, pages Google can’t read, and an incomplete Google profile.' },
        { name: 'Month 2: Build', text: 'Write or rebuild the pages closest to money: your main services and the areas you want calls from.' },
        { name: 'Month 3: Grow', text: 'Add reviews, listings and links, publish answers to buyer questions, and set the next quarter from real data.' },
      ],
    },
    sections: [
      {
        h: 'What SEO costs in Houston',
        html: `<p>There’s no official Houston price list, so treat national averages as a starting point. In an <a href="https://ahrefs.com/blog/seo-pricing/" target="_blank" rel="noopener">Ahrefs poll of 439 SEO providers</a>:</p>
<table><thead><tr><th>What you’re buying</th><th>Average price</th></tr></thead><tbody>
<tr><td>Local SEO, monthly, from an agency</td><td>$1,819</td></tr>
<tr><td>One-time project from a local provider</td><td>$5,724</td></tr>
<tr><td>Hourly, most common for local SEO</td><td>$75 to $100</td></tr>
</tbody></table>
<p>These are market averages, not our prices. Your number depends on how crowded your market is, how much of Houston you want to cover, the shape your website is in and how many new pages you need. Estimate yours with our <a href="/post/how-much-does-seo-cost">SEO cost calculator</a>.</p>`,
      },
      {
        h: 'How to choose an SEO company in Houston',
        html: `<p>Ask every company on your list the same questions, including us:</p>
<ol>
<li><strong>What will you do in the first 90 days?</strong> You should hear specific work, not “optimization.”</li>
<li><strong>Which searches will you go after, and why those?</strong> They should be searches your buyers use, not just big ones.</li>
<li><strong>How will I know it’s working?</strong> Look for calls, forms and booked jobs, not only rankings.</li>
<li><strong>Who owns the website, content and accounts?</strong> You should.</li>
<li><strong>How do you get links?</strong> Walk away from “we have a network.”</li>
<li><strong>What happens if I want to leave?</strong> Get the answer in writing.</li>
</ol>
<div class="callout"><strong>One red flag settles it:</strong> a guaranteed number-one ranking. Google’s own <a href="https://developers.google.com/search/docs/fundamentals/do-i-need-seo" target="_blank" rel="noopener">advice on hiring an SEO</a> is to find someone else.</div>
<p>There’s a longer list in <a href="/post/how-to-choose-an-seo-company-in-katy">10 questions to ask an SEO company</a>.</p>`,
      },
      {
        h: 'Local SEO around Houston',
        html: `<p>Local searches change from one side of town to the other, so we plan them by area. See how we approach <a href="/katy-marketing-agency#katy-seo">SEO in Katy, TX</a>, <a href="/pearland-marketing-agency#local-seo">Pearland</a>, <a href="/sugar-land-marketing-agency#local-seo">Sugar Land</a>, <a href="/league-city-marketing-agency#local-seo">League City</a>, <a href="/friendswood-marketing-agency#local-seo">Friendswood</a> and <a href="/the-woodlands-marketing-agency#local-seo">The Woodlands</a>, or find your part of town in the <a href="/houston-areas-we-serve">Houston areas we serve</a>. Run a plumbing company? See our <a href="/industries/plumbers">SEO for plumbers</a>.</p>`,
      },
    ],
    tool: { href: '/marketing-roi-calculator', label: 'What new leads are worth' },
    posts: ['how-much-does-seo-cost', 'how-long-does-seo-take', 'google-business-profile-checklist'],
  },
  {
    slug: 'social-media-marketing',
    film: { slug: 'social-media-explainer', kicker: 'Watch: 50 seconds', title: 'Is your page throwing a party <span class="fire-text">without you?</span>',
      text: 'You’re open and busy, but a quiet page makes people think you closed. Here’s what that costs you, and how we plan, create and post content that sounds like you.' },
    name: 'Social Media Marketing',
    title: 'Social Media Marketing & Management',
    description:
      'Social media that pays off. Because Marketing plans, creates and manages on-brand content, community and ads across Facebook, Instagram, LinkedIn, TikTok and YouTube.',
    kicker: 'Social Media',
    headline: 'Social media that pays off.',
    intro:
      'You don’t want to be a stream of consciousness. Your social channels should be on-message, on-brand and on purpose, with content people actually want to engage with and a path from follower to buyer.',
    deliverables: [
      { name: 'Content calendar', text: 'A monthly plan tied to your offers, seasons and goals.' },
      { name: 'Graphics, reels & video', text: 'Scroll-stopping creative in your brand standards.' },
      { name: 'Community management', text: 'Replies, comments and DMs handled so nobody waits.' },
      { name: 'Paid social', text: 'Lookalike audiences, retargeting and split-tested creative.' },
      { name: 'Reporting', text: 'Reach, engagement and leads, in a monthly report you will actually read.' },
    ],
    outcomes: ['Consistent brand presence', 'Engaged community', 'Leads from social, not just likes'],
    faqs: [
      { q: 'Which platforms should my business be on?', a: 'Wherever your buyers already spend time. Most local service businesses win on Facebook, Instagram and Google Business; B2B usually belongs on LinkedIn and YouTube.' },
      { q: 'How much does social media management cost?', a: 'It depends on platforms, posting frequency and whether video and ads are included. Use our social media calculator to see what doing it yourself costs, then compare.' },
      { q: 'Do you offer social media packages for small businesses?', a: 'Yes. Pick your platforms, posting pace and extras on our social media packages page and we’ll send a price built around your choices.' },
    ],
    sections: [
      {
        h: 'Social media packages',
        html: `<p>Know roughly what you need? Choose your platforms, how often to post and extras like video or ads, and we’ll price it for you. <a href="/services/social-media-packages">Build your social media package</a>.</p>`,
      },
    ],
    tool: { href: '/services/social-media-packages', label: 'Build a social package' },
  },
  {
    slug: 'marketing-automation',
    name: 'Marketing Automation',
    title: 'Marketing Automation & CRM Setup',
    description:
      'Follow-up that never forgets. Because Marketing sets up email drip campaigns, CRM workflows, lead routing and reporting so marketing runs consistently and measurably.',
    kicker: 'Automation',
    headline: 'Follow-up on autopilot.',
    intro:
      'The number one problem we see is letting leads slip. Automation makes your repetitive marketing tasks consistent and measurable, so every lead gets a timely, on-brand next step even when you’re busy running the business.',
    deliverables: [
      { name: 'Email drip campaigns', text: 'Welcome, nurture and re-engagement sequences that get people to raise their hand.' },
      { name: 'CRM workflows', text: 'Lead routing, task reminders and pipeline stages that match how you sell.' },
      { name: 'Forms & intake', text: 'Smart forms that qualify leads and push data where it belongs.' },
      { name: 'Reporting dashboards', text: 'One place to see what is working and what isn’t.' },
    ],
    outcomes: ['No more lost leads', 'Shorter sales cycles', 'Hours back every week'],
    clips: { kicker: 'In Brandon’s words', title: 'Let AI do <span class="fire-text">the heavy lifting.</span>', lead: 'Two short clips on what AI opens up for small businesses, and what your own customer list can tell you.', slugs: ['ai-is-the-new-equalizer', 'ask-your-data-who-to-target'] },
    faqs: [
      { q: 'Which tools do you work with?', a: 'Wix Automations, Mailchimp, Constant Contact, HubSpot and most mainstream CRMs. We recommend the simplest tool that does the job.' },
      { q: 'Is automation impersonal?', a: 'Done right, it’s the opposite. Automation makes sure the personal touch happens on time, every time.' },
    ],
  },
  {
    slug: 'pitch-decks-sales-materials',
    film: { slug: 'sales-materials-explainer', kicker: 'Watch: 50 seconds', title: 'Are you reading them a <span class="fire-text">bedtime story?</span>',
      text: 'You know your business inside and out, but forty slides of bullet points put people to sleep. Here’s what that costs you, and how we build a presentation that tells your story and helps you close.' },
    name: 'Pitch Decks & Sales Materials',
    title: 'Investor Pitch Decks & Sales Materials',
    description:
      'Pitch(ed) perfect. Investor pitch decks, go-to-market strategy, brochures and sales collateral from the team behind $20MM+ raised and $10MM in closed contracts.',
    kicker: 'Moonshots',
    headline: 'Pitch(ed) perfect.',
    intro:
      'Our clients have raised over $20MM in private equity and closed $10MM in contracts with materials we built. Whether it’s an investor deck, a go-to-market plan or the brochure your sales team hands over, we make the case impossible to ignore.',
    deliverables: [
      { name: 'Investor pitch decks', text: 'Story, numbers and design that answer the questions investors actually ask.' },
      { name: 'Go-to-market strategy', text: 'Who you sell to, how you reach them and what it costs.' },
      { name: 'Brand capital development', text: 'Positioning that makes your company worth more.' },
      { name: 'Brochures & presentations', text: 'Leave-behinds and decks for prospective clients.' },
      { name: 'Print & trade show', text: 'Business cards, flyers, door hangers and booth design, designed and procured.' },
    ],
    outcomes: ['Clear, confident story', 'Faster yeses', 'Materials your team is proud to send'],
    faqs: [
      { q: 'Can you help with the financial model in a deck?', a: 'We shape how the numbers are presented and make sure the story and the model agree. We work alongside your CFO or advisor on the model itself.' },
      { q: 'Do you make decks for real estate projects?', a: 'Yes. We build investor and lender decks for developers and investment firms, along with the website and renderings that go with them. See our real estate marketing page for examples.' },
      { q: 'How long does a pitch deck take?', a: 'Most decks take two to four weeks from kickoff, including a working session to pressure-test the story.' },
    ],
  },
  {
    slug: 'sales-training',
    clips: { kicker: 'In Brandon’s words', title: 'Listen first. <span class="fire-text">Then sell.</span>', lead: 'Three short clips on earning a customer’s trust before you ask for the sale.', slugs: ['first-seek-to-understand', 'dont-just-take-the-order', 'you-have-to-earn-the-customer'] },
    stephenClips: { kicker: 'In Stephen’s words', title: 'Hire drive. <span class="fire-text">Train to the top.</span>', lead: 'Our partner, Stephen Ferguson, was Mattress Firm’s number-one salesperson and has trained more than 40,000 others. Here’s how he interviews, trains and keeps good people.', slugs: ['never-train-to-the-bottom', 'the-interview-question', 'a-test-on-day-one', 'hire-people-who-waited-tables', 'teach-me', 'top-people-need-substance'] },
    film: { slug: 'sales-training-explainer', kicker: 'Watch: 44 seconds', title: 'Is your team throwing <span class="fire-text">the fish back?</span>',
      text: 'Your phone is ringing, but the sales aren’t coming in. Here’s what winging it costs you, and how we help your team ask, listen and close.' },
    name: 'Sales Training',
    title: 'Sales Training for Small Business Teams | Scripts, Process & Coaching',
    description:
      'Turn more leads into customers. Because Marketing trains small business sales teams with proven scripts, a clear sales process, objection handling, CRM habits and ongoing coaching.',
    kicker: 'Sales Training',
    headline: 'Leads are only half the job.',
    intro:
      'Marketing gets the phone to ring. What happens next decides whether you grow. We train your team to answer fast, ask better questions, handle objections and close with confidence, using a process built around how your customers actually buy.',
    deliverables: [
      { name: 'Sales process mapping', text: 'We map every step from first contact to signed deal, then tighten the gaps where good leads slip away.' },
      { name: 'Scripts & talk tracks', text: 'Phone, email and in-person scripts for first calls, follow-ups and closing, written in your voice.' },
      { name: 'Objection handling', text: 'The objections your team hears most, with clear, honest answers they can use without sounding canned.' },
      { name: 'Live workshops', text: 'Hands-on sessions with role-play, real call reviews and practice until it sticks.' },
      { name: 'CRM & follow-up habits', text: 'Simple routines so every lead gets a next step and nothing falls through the cracks.' },
      { name: 'Coaching & scorecards', text: 'Ongoing coaching and simple metrics, like close rate and speed to lead, so you can see the improvement.' },
    ],
    outcomes: ['Higher close rates', 'Faster follow-up', 'A team that sells with confidence'],
    faqs: [
      { q: 'Who is sales training for?', a: 'Owners and small teams who sell by phone, in person or online: service businesses, retail and showrooms, B2B and professional services. New hires and seasoned reps both benefit.' },
      { q: 'Is it in person or online?', a: 'Either. We run live workshops on site or over video, and back them up with written playbooks and recorded examples your team can revisit.' },
      { q: 'How does it connect to our marketing?', a: 'Directly. We look at the leads your marketing brings in and where they drop off, then train to fix those exact moments, so you get more return from the same ad spend.' },
    ],
    tool: { href: '/marketing-roi-calculator', label: 'See what a better close rate is worth' },
  },
  {
    slug: 'video-production',
    film: { slug: 'packaging-design-explainer', kicker: 'Watch: 47 seconds', title: 'Would you propose with a ring in a <span class="fire-text">sandwich bag?</span>',
      text: 'What’s inside the box is amazing, but the box makes people walk right by. Here’s what cheap packaging costs you, and how we design packaging that pops and render it in 3D before it’s even made.' },
    name: 'Video, 3D & Graphic Design',
    title: 'Houston Video Production Company | Video, 3D & Graphics | Because Marketing',
    description:
      'Houston video production for websites, ads and social: brand films, testimonials, product films, short-form social video, 3D product renderings and graphic design. Houston, TX, serving the US.',
    kicker: 'Houston video production',
    headline: 'Stop the scroll.',
    intro:
      'A genuine video testimonial is one of the most powerful forces in marketing. We handle pre- and post-production video, 3D renderings for product makers and the everyday graphic design that keeps your brand sharp.',
    deliverables: [
      { name: 'Video production', text: 'Planning, shooting direction, editing and motion graphics.' },
      { name: 'Video testimonials', text: 'Real customers, real stories, cut for web and social.' },
      { name: '3D renderings', text: 'Product visuals and illustrations before the first unit ships.' },
      { name: 'Graphic design', text: 'Ads, social graphics, iconography and print.' },
    ],
    outcomes: ['Higher engagement', 'More trust on your site', 'Assets you can reuse everywhere'],
    answer: {
      q: 'What is video marketing, and does a small business need it?',
      a: 'Video marketing is using video (brand films, testimonials, how-tos, product demos and short social clips) to attract and convince customers. For small businesses it is the fastest way to build trust online, because people can see your work and your team before they call. Because Marketing is a Houston video production company that plans, produces and edits video for websites, ads and social, and makes 3D product renderings for brands.',
      points: ['Brand films and website video', 'Testimonials and short social clips', '3D product renderings', 'Cut for every platform'],
    },
    sections: [
      {
        h: 'Video production in Houston, TX',
        html: `<p>We are a Houston video production team built for marketing, not just filming. Every project starts with where the video will run and what it needs to do (get the call, sell the product or build trust), then we plan the shoot, direct it, edit it and cut versions for your website, YouTube, Meta, TikTok, connected TV and your Google Business Profile.</p>
<p>Our product films, social campaigns and 3D animations have been made for brands like Suave, Skechers and Spring Air, many of them with our sister company, Bedhead Marketing. You can see that work in the gallery on this page.</p>
<p>We shoot across Greater Houston, including Katy, Sugar Land, Cypress and Fort Bend County, and direct remote shoots for clients across the US. Pair video with <a href="/services/content-marketing">content marketing</a> so every clip keeps working after launch, or put it in front of buyers with <a href="/services/paid-advertising">paid ads</a>. Want real people on camera instead? See <a href="/services/influencer-marketing">influencer marketing</a>.</p>`,
      },
      {
        h: 'Video marketing that earns its keep',
        html: `<p>We plan every video around one job: get the call, sell the product or build trust. Then we cut it for every place it will run, from your website hero to a 15-second social clip, a Google Business Profile post and a personal follow-up email from your sales team.</p>
<ul>
<li><strong>Brand and website video:</strong> who you are and why you’re different, in under two minutes.</li>
<li><strong>Explainer videos:</strong> how your product or process works, <a href="/services/explainer-videos">animated in the style that fits</a>.</li>
<li><strong>Testimonials:</strong> real customers, real stories. Still the most persuasive video there is.</li>
<li><strong>Short-form social:</strong> tips, behind the scenes and finished work, batched so you always have something to post.</li>
<li><strong>Ads:</strong> scroll-stopping creative for Meta, YouTube and connected TV. <a href="/commercials">Watch the commercials we’ve made</a>.</li>
</ul>
<p>Read <a href="/post/video-marketing-for-small-business">video marketing for business</a> for which video to make first, see our <a href="/services/explainer-videos">explainer videos</a>, or watch our <a href="/videos#film">client films</a>.</p>`,
      },
      {
        h: '3D renderings instead of reshoots',
        html: `<p>For product makers, 3D renderings show any color, angle or setting without another photo shoot, and they can be made before the first unit ships. We use them for launches, retailer presentations, ads and websites. Compare the options in <a href="/post/3d-product-rendering-vs-photography">3D product rendering vs. photography</a>.</p>`,
      },
    ],
    faqs: [
      { q: 'Are you a video production company in Houston?', a: 'Yes. Because Marketing is based in Houston, TX. We plan, shoot and edit marketing video for businesses across Greater Houston, and direct remote shoots for clients across the United States.' },
      { q: 'Do you shoot on location in Houston?', a: 'Yes. We coordinate shoots across the Houston area, including Katy, Sugar Land, Cypress and Fort Bend County, and can direct remote shoots elsewhere.' },
      { q: 'How much does video production cost in Houston?', a: 'It depends on the length, the number of shoot days, locations, talent and how much editing, motion graphics or 3D the video needs. Batching several videos into one shoot day lowers the cost of each. You get a clear quote before anything is scheduled.' },
      { q: 'How long should a marketing video be?', a: 'Social clips work best at 15 to 60 seconds. Website and brand videos usually run one to two minutes. Tutorials can be longer because viewers chose to watch.' },
      { q: 'What kinds of video do you make?', a: 'Brand and website films, customer testimonials, product films, explainer and how-to videos, short-form social clips, ads for Meta, YouTube and connected TV, and 3D product animations.' },
      { q: 'Can you make video for social media regularly?', a: 'Yes. We batch-shoot and edit a month or more of short video at a time, so you always have on-brand content ready to post.' },
    ],
    check: 'video',
    posts: ['video-marketing-for-small-business', 'short-form-video-for-small-business', 'how-to-plan-a-brand-video-on-a-budget'],
  },
  {
    slug: 'influencer-marketing',
    film: { slug: 'influencer-marketing-explainer', kicker: 'Watch: 46 seconds', title: 'Are you selling brisket at a <span class="fire-text">vegan cookout?</span>',
      text: 'You make a great product, but when you say it, people hear an ad. Here’s what the wrong creator costs you, and how we find the right ones, handle the contracts and track what works.' },
    name: 'Influencer Marketing',
    title: 'Influencer Marketing Agency in Houston | Because Marketing',
    description:
      'We build and run your influencer marketing program: marketing kits, creator search, outreach, contracts, payments, video, scheduling and reporting.',
    kicker: 'Influencer Marketing',
    headline: 'Get the right people <em>talking.</em>',
    intro:
      'People trust people more than they trust ads. We build your content creator program and run it from the first message to the final report, so you get real videos from the right creators without taking on another full-time job.',
    answer: {
      q: 'What does an influencer marketing agency do?',
      a: 'An influencer marketing agency plans your content creator program and manages the people in it. Because Marketing develops the program, creates the marketing kits, identifies the right creators, performs the outreach, negotiates the engagement, presents contracts, oversees the transaction, manages the video content, schedules the releases, and monitors and reports on the results.',
      points: ['Creators matched to your buyers', 'Contracts and payments handled', 'Every video reviewed before it posts', 'Results reported by creator'],
    },
    widget: 'creators',
    // Shown by CreatorProgram.astro (which adds the phases) and listed in this page's Service schema.
    deliverables: PHASES.flatMap((p) => p.steps),
    outcomes: ['Trust you can’t buy in an ad', 'Video you can use everywhere', 'Your time back'],
    sections: [
      {
        h: 'Why influencer marketing is worth doing right',
        html: `<p>A creator brings two things an ad can’t: an audience that chose to listen, and a real person using your product. Shoppers get to see it in a real home, in real hands, explained the way a friend would.</p>
<p>Bigger brands have already moved. The Interactive Advertising Bureau (IAB) projected U.S. creator ad spending at <strong>$37 billion for 2025, up 26% in a year</strong>, and 48% of the ad buyers it surveyed called creators a “must buy.” The top challenge they named was <strong>finding the right creators</strong>. <a href="https://www.iab.com/insights/2025-creator-economy-ad-spend-strategy-report" target="_blank" rel="noopener">See the IAB report</a>.</p>
<p>That’s the opening for a smaller company. You don’t need a celebrity. You need a handful of people your buyers believe, a clear plan and somebody making sure it all happens.</p>`,
      },
      {
        h: 'One video, many jobs',
        html: `<p>A creator’s post is only the first use. When the contract includes the right to reuse it, the same video can work across your marketing:</p>
<ul>
<li><strong>On your website:</strong> product pages, landing pages and reviews.</li>
<li><strong>In your ads:</strong> creator video as <a href="/services/paid-advertising">Meta, TikTok and YouTube ad creative</a>.</li>
<li><strong>In your feed:</strong> weeks of posts for your own <a href="/services/social-media-marketing">social media</a>.</li>
<li><strong>In your inbox:</strong> <a href="/services/email-marketing">email campaigns</a> and sales follow-up.</li>
</ul>
<p class="callout"><strong>Settle it before filming:</strong> where you can use the video, for how long and whether you can run it as an ad. Asking afterward usually costs more.</p>`,
      },
      {
        h: 'Which creators fit your business?',
        html: `<table><thead><tr><th>Creator</th><th>Good for</th><th>Watch for</th></tr></thead><tbody>
<tr><td><strong>Your customers</strong></td><td>Honest stories and reviews from people who already bought</td><td>They need simple direction on filming</td></tr>
<tr><td><strong>Local creators</strong></td><td>Showrooms, restaurants, events and home services</td><td>Followers who live outside your area</td></tr>
<tr><td><strong>Niche experts</strong></td><td>Products that need explaining</td><td>Deals with your competitors</td></tr>
<tr><td><strong>Video makers</strong></td><td>Content for your own ads and pages, with no post on their account</td><td>Usage rights and editing limits</td></tr>
<tr><td><strong>Large influencers</strong></td><td>Launches that need reach quickly</td><td>Higher fees and less personal engagement</td></tr>
</tbody></table>
<p>Most programs mix two or three of these. We recommend the mix after we know your buyer, your margins and what you want to happen next.</p>`,
      },
    ],
    compare: {
      title: 'Three ways to run a creator program',
      cols: ['Because Marketing', 'Do it yourself', 'Influencer software'],
      pick: 0,
      rows: [
        { label: 'Finding creators', cells: ['Shortlisted and vetted for you', 'Your nights and weekends', 'A database you search'] },
        { label: 'Outreach and rates', cells: ['We contact, follow up and negotiate', 'You message and haggle', 'Tools to send messages. You still negotiate'] },
        { label: 'Contracts and payments', cells: ['Prepared, presented and tracked', 'You write and chase them', 'Often included. You run them'] },
        { label: 'Video quality', cells: ['Kits, briefs and review on every video', 'Depends on your eye and your time', 'Usually up to you'] },
        { label: 'Your time', cells: ['Choose creators, approve videos', 'All of it', 'Less, but someone has to run it'] },
      ],
    },
    faqs: [
      { q: 'How much does influencer marketing cost?', a: 'There are two costs: what creators are paid (fees, free product or both) and what it takes to run the program. Creator fees depend on audience size, the number of videos and how you want to reuse them. We set a budget with you first, then recruit to fit it. You get a clear quote before we contact anyone.' },
      { q: 'What is a content creator program?', a: 'It’s a repeatable system for working with creators rather than a one-off post. It covers who you work with, what they receive, what they make, how they’re paid, when videos go live and how results are measured.' },
      { q: 'Does influencer marketing work for small and local businesses?', a: 'It can. A local creator whose followers live near you may be a better fit than a national name. Starting with a small group lets you see which people and messages work before you spend more.' },
      { q: 'What is a creator marketing kit?', a: 'A short package that tells creators what they need to represent you well: your brand story, product facts, talking points, what not to say, visual examples, required disclosures, links and discount codes.' },
      { q: 'Do influencers have to say they were paid?', a: 'Yes, when the connection would matter to viewers and isn’t obvious. Payment and free product both count. The FTC says disclosures must be clear and easy to notice, and that brands should give creators guidance and monitor what they post. We build disclosure into the brief, the contract and our review. This is general information, not legal advice.' },
      { q: 'Who owns the videos?', a: 'It depends on the contract, so we settle it up front. The agreement spells out who owns the video, where you can use it, for how long and whether you can run it as an ad.' },
      { q: 'How do you measure results?', a: 'We choose the measures before launch. That usually means reach, engagement, link clicks, discount code sales and cost per video, reported by creator so you know who to work with again. Some sales can’t be traced to a single post, and we’ll tell you that too.' },
      { q: 'Have you run creator content for a real brand?', a: 'Yes. With our sister company, Bedhead Marketing, we run the Instagram account for Suave, a mattress brand, and its creator reels feature six Texas lifestyle influencers filming the bed at home, in English and Spanish. You can see them on this page.' },
    ],
    tool: { href: '#program', label: 'See how it works' },
    work: ['elvae-sleep', 'bedhead-marketing', 'cowboy-jack'],
    related: ['social-media-marketing', 'video-production', 'paid-advertising'],
    posts: ['short-form-video-for-small-business', 'video-marketing-for-small-business', 'best-social-media-platforms-for-small-business'],
  },
  ...MORE_SERVICE_PAGES,
];
