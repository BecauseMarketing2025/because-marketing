// Service pages added Dec 2026 from Search Console keyword gaps (content marketing, paid ads, email, consulting,
// small business marketing). Same shape as SERVICE_PAGES in services.ts, with the richer optional fields.
import type { ServicePage } from './services';

export const MORE_SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'content-marketing',
    name: 'Content Marketing',
    title: 'Content Marketing Agency | SEO Content Services in Houston & Katy',
    description:
      'Content marketing services that turn search into customers: SEO articles, service pages, video and email content planned around what your buyers ask Google and AI assistants. Houston and Katy content marketing agency.',
    kicker: 'Content Marketing',
    headline: 'Content that keeps <em>catching fire.</em>',
    intro:
      'Ads stop the day you stop paying. Good content keeps working. We plan, write, design and publish the articles, pages and videos your buyers are already searching for, then link it all to the pages that make you money.',
    answer: {
      q: 'What does a content marketing agency do?',
      a: 'A content marketing agency researches what your customers search for, then plans, writes and publishes useful content (articles, service pages, videos, emails and social posts) that ranks in Google, gets quoted by AI assistants and moves readers toward a call or a sale. Because Marketing handles the whole loop: keyword research, writing, design, SEO, publishing, promotion and reporting.',
      points: ['Answers real buyer questions, not filler', 'Built to rank in Google and AI search', 'Every piece links to a page that sells', 'Reported in leads, not just traffic'],
    },
    widget: 'content',
    deliverables: [
      { name: 'Keyword & question research', text: 'We pull the searches you already show up for, the questions buyers ask and the topics competitors own, then rank them by value.' },
      { name: 'Content calendar', text: 'A 90-day plan: what we’ll publish, which keyword each piece targets and which service page it supports.' },
      { name: 'SEO articles & guides', text: 'Plain-English articles that answer the question in the first paragraph, then go deeper than anyone else ranking for it.' },
      { name: 'Service & location pages', text: 'Pages for every service and every city you serve, because one “Services” page can’t rank for twenty searches.' },
      { name: 'Video & visuals', text: 'Custom graphics, short video and 3D visuals that make content easier to read and more likely to be shared.' },
      { name: 'Promotion & repurposing', text: 'Each piece becomes social posts, an email and a sales-team handout, so one idea works five ways.' },
    ],
    outcomes: ['Traffic you don’t rent', 'Answers AI tools quote', 'Leads that arrive pre-sold'],
    sections: [
      {
        h: 'Why content marketing works for small businesses',
        html: `<p>People research before they buy. They search “how much does a new roof cost,” “best flooring for pets” or “do I need a therapist or a psychiatrist” long before they search for a company name. The business that answers those questions well gets found first and trusted first.</p>
<p>Content marketing is how you show up for those early questions. A useful article can bring in visitors for years, which makes it one of the few marketing costs that gets cheaper over time. Paid ads work the opposite way: the moment you stop paying, the traffic stops.</p>
<p class="callout"><strong>The simple rule:</strong> every piece of content should answer one real question and point to one page where the reader can take the next step.</p>`,
      },
      {
        h: 'Content for AI search, not just Google',
        html: `<p>More buyers now ask ChatGPT, Google’s AI Overviews, Perplexity and Copilot instead of scrolling ten blue links. Those tools quote pages that answer clearly, are well structured and come from a business they can verify.</p>
<p>So every piece we write follows the same pattern:</p>
<ul>
<li><strong>Answer first.</strong> The direct answer sits in the first two sentences, so it can be quoted.</li>
<li><strong>Structured.</strong> Clear headings, short lists, tables and FAQ sections with matching schema markup.</li>
<li><strong>Specific.</strong> Real ranges, real steps and local details that generic AI-written content can’t fake.</li>
<li><strong>Connected.</strong> Linked to your service pages, your Google Business Profile and your reviews, so the AI can tell who you are.</li>
</ul>
<p>Read more in <a href="/post/how-to-show-up-in-ai-overviews-and-chatgpt">how to show up in Google’s AI Overviews and ChatGPT</a> and <a href="/post/what-is-geo-generative-engine-optimization">what GEO means</a>.</p>`,
      },
      {
        h: 'What we publish',
        html: `<table><thead><tr><th>Content type</th><th>What it does</th><th>Typical pace</th></tr></thead><tbody>
<tr><td>How-to and cost articles</td><td>Catch buyers early, while they’re researching</td><td>2 to 8 a month</td></tr>
<tr><td>Service pages</td><td>Rank for “[service] near me” and “[service] company” searches</td><td>One per service</td></tr>
<tr><td>Location pages</td><td>Rank in each city and zip code you serve</td><td>One per area</td></tr>
<tr><td>Comparison pages</td><td>Win the “X vs. Y” searches buyers make right before deciding</td><td>As needed</td></tr>
<tr><td>Short video</td><td>Builds trust and feeds social and YouTube</td><td>2 to 4 a month</td></tr>
<tr><td>Email newsletter</td><td>Brings past customers and leads back</td><td>Monthly</td></tr>
</tbody></table>`,
      },
      {
        h: 'Content marketing in Houston, Katy and beyond',
        html: `<p>We’re based in Houston and work with businesses across Katy, Cypress, Sugar Land, Fulshear and the rest of Fort Bend and Harris counties, plus clients across the country. Local content is where small businesses win fastest: a plumber in Katy doesn’t have to outrank the whole internet, only the other plumbers in 77494.</p>
<p>For local clients we pair content with <a href="/services/lead-generation">local SEO and Google Business Profile work</a>, so articles, service pages and your map listing all point the same direction. See how that works for a <a href="/portfolio/know-your-worth-counseling">statewide telehealth counseling practice</a>.</p>`,
      },
    ],
    process: {
      title: 'From blank page to booked calls',
      steps: [
        { name: 'Research', text: 'Search Console data, competitor gaps and the questions your sales team hears every week.' },
        { name: 'Plan', text: 'A 90-day calendar tied to the services you most want to sell.' },
        { name: 'Create', text: 'Writing, design, video and SEO, reviewed by you before anything goes live.' },
        { name: 'Publish & promote', text: 'Schema, internal links, social posts and email for every piece.' },
        { name: 'Measure', text: 'Rankings, AI mentions, leads and revenue per piece, then more of what works.' },
      ],
    },
    compare: {
      title: 'Content marketing vs. paid ads',
      lead: 'You usually want both. Here’s how they differ.',
      cols: ['Content marketing', 'Paid ads'],
      pick: 0,
      rows: [
        { label: 'Speed', cells: ['Builds over 3 to 12 months', 'Leads in the first week'] },
        { label: 'Cost over time', cells: ['Falls per lead as content ages', 'Stays the same or rises'] },
        { label: 'When you stop', cells: ['Traffic keeps coming', 'Traffic stops the same day'] },
        { label: 'Trust', cells: ['High: you’re the expert who answered', 'Lower: people know it’s an ad'] },
        { label: 'Best for', cells: ['Long-term growth and authority', 'Fast tests and seasonal pushes'] },
      ],
    },
    faqs: [
      { q: 'How much do content marketing services cost?', a: 'It depends mostly on how much you publish. A light plan of a few articles a month costs far less than a full program with video, location pages and email. Every Because Marketing plan is scoped to your goals and budget after a free 15-minute call, and you can estimate a total marketing budget with our free spend calculator.' },
      { q: 'What is click value in SEO?', a: 'Click value is what the organic clicks a site gets from Google would cost if you bought them with Google Ads instead. Tools like SpyFu estimate it by multiplying the clicks each keyword sends by what advertisers pay per click for that keyword. It’s a simple way to put a dollar figure on content and SEO: traffic you earn rather than rent, which keeps coming without a monthly ad bill.' },
      { q: 'How long does content marketing take to work?', a: 'New articles usually take three to six months to rank well, faster for local and niche topics. Traffic compounds as more pieces go live, which is why most programs look slow for a quarter and then speed up.' },
      { q: 'Do you write the content or use AI?', a: 'People write and edit everything. We use AI tools for research and outlines, but every piece is checked for accuracy, written in your voice and built around real experience, which is what Google and AI assistants reward.' },
      { q: 'What is the difference between content marketing and SEO?', a: 'SEO is making your site easy for search engines to find, understand and trust. Content marketing is creating the pages and articles worth finding. They work best together, so we do both.' },
      { q: 'Do you offer content marketing near me in Katy and Houston?', a: 'Yes. Because Marketing is based in Houston and serves Katy, Cypress, Sugar Land, Fulshear and the surrounding area in person, and clients anywhere in the United States remotely.' },
    ],
    tool: { href: '/spend-calculator', label: 'Find your budget' },
    work: ['know-your-worth-counseling', 'truly-guided-plumbing', 'elvae-sleep'],
    posts: ['what-is-content-marketing', 'how-long-does-seo-take', 'how-to-show-up-in-ai-overviews-and-chatgpt'],
  },
  {
    slug: 'paid-advertising',
    film: { slug: 'advertising-explainer', kicker: 'Watch: 49 seconds', title: 'Are you throwing cash out of a <span class="fire-text">moving truck?</span>',
      text: 'You’re spending good money on ads, but your phone isn’t ringing. Here’s what guessing costs you, and how we build ads that reach the right people and show you what’s working.' },
    name: 'Paid Advertising & PPC',
    title: 'Google Ads & PPC Management Agency | Paid Advertising in Houston',
    description:
      'Paid advertising that pays for itself: Google Ads, Local Services Ads, Meta and retargeting campaigns managed by a Houston advertising agency that tracks every click to a call, lead and sale.',
    kicker: 'Paid Advertising',
    headline: 'Ads that <em>pay their own way.</em>',
    intro:
      'Most small-business ad accounts leak money: broad keywords, no negative keywords, traffic sent to the home page and no idea which clicks became customers. We build lean campaigns, send every click to a page built to convert and report cost per customer, not just clicks.',
    answer: {
      q: 'What does a PPC or advertising agency do?',
      a: 'A pay-per-click (PPC) advertising agency plans, builds and manages paid campaigns on Google, Bing, Facebook, Instagram and other platforms. It picks keywords and audiences, writes the ads, builds landing pages, sets bids and budgets, tracks calls and forms, and cuts what doesn’t make money. Because Marketing manages Google Ads, Local Services Ads, Meta ads and retargeting for small and mid-sized businesses.',
      points: ['Google Ads, Local Services Ads and Meta', 'Landing pages built for each campaign', 'Call and form tracking to the keyword', 'Small tests first, then scale the winners'],
    },
    widget: 'ads',
    deliverables: [
      { name: 'Google Search Ads', text: 'Tight keyword groups, negative-keyword lists and ad copy that matches what people typed.' },
      { name: 'Local Services Ads', text: 'Google’s pay-per-lead ads with the “Google Guaranteed” badge, set up and managed for home service businesses.' },
      { name: 'Meta & social ads', text: 'Facebook and Instagram campaigns for awareness, offers and retargeting, with creative made to stop the scroll.' },
      { name: 'Landing pages', text: 'One page per offer, built to load fast and convert, because the home page is where ad budgets go to die.' },
      { name: 'Retargeting', text: 'Bring back visitors who looked but didn’t call, at a fraction of the cost of a new click.' },
      { name: 'Tracking & reporting', text: 'Calls, forms and sales tied to the campaign and keyword that produced them, reported in plain English.' },
    ],
    outcomes: ['Leads from week one', 'Known cost per customer', 'No wasted clicks'],
    sections: [
      {
        h: 'Which ad platform should you use?',
        html: `<p>Start where buyers already are. If people search for what you sell (“emergency plumber,” “family therapist near me,” “commercial flooring installer”), start with <strong>Google Search Ads</strong>. You pay to appear at the moment of intent.</p>
<p>If people don’t search for it yet, because it’s new, visual or an impulse buy, start with <strong>Meta (Facebook and Instagram)</strong> to create demand. Home service businesses should also test <strong>Google Local Services Ads</strong>, which charge per lead instead of per click.</p>
<table><thead><tr><th>Platform</th><th>Best for</th><th>You pay for</th></tr></thead><tbody>
<tr><td>Google Search</td><td>People actively looking</td><td>Clicks</td></tr>
<tr><td>Local Services Ads</td><td>Home services, legal, some health</td><td>Leads</td></tr>
<tr><td>Google Performance Max & Shopping</td><td>Online stores</td><td>Clicks and conversions</td></tr>
<tr><td>Facebook & Instagram</td><td>Visual products, local awareness, offers</td><td>Impressions or clicks</td></tr>
<tr><td>LinkedIn</td><td>B2B and high-ticket services</td><td>Clicks or impressions</td></tr>
</tbody></table>
<p>More detail: <a href="/post/google-ads-vs-facebook-ads-for-small-business">Google Ads vs. Facebook Ads: where your first $1,000 should go</a>.</p>`,
      },
      {
        h: 'The bake-off method',
        html: `<p>We don’t guess. Every new account starts with a small, fixed test budget split across two or three approaches: different keywords, offers or audiences. After a few weeks, the data picks the winner and the budget follows it.</p>
<p>This protects you from the most common small-business ad mistake: spending a big budget on the first idea and calling the whole channel a failure when that one idea didn’t work.</p>
<p class="callout"><strong>The number that matters:</strong> cost per customer compared to what a customer is worth. Run yours in the <a href="/marketing-roi-calculator">marketing ROI calculator</a>.</p>`,
      },
      {
        h: 'What PPC management costs',
        html: `<p>Paid advertising has two costs: the <strong>ad spend</strong> you pay the platform, and the <strong>management</strong> you pay for strategy, setup, creative, landing pages and ongoing optimization. Small local campaigns often start with a few hundred to a few thousand dollars a month in ad spend; competitive industries need more to get enough data.</p>
<p>We scope management to your goals after a free call, and our <a href="/happiness-guarantee">Happiness Guarantee</a> means you’re never locked into a contract that isn’t working. Read <a href="/post/google-ads-management-cost">how much Google Ads management costs</a> for typical pricing models.</p>`,
      },
    ],
    process: {
      steps: [
        { name: 'Audit', text: 'We review any existing account, your offers and your numbers: margin, close rate and average sale.' },
        { name: 'Build', text: 'Campaigns, keywords, negatives, ads, tracking and a landing page for each offer.' },
        { name: 'Test', text: 'Small budgets across two or three approaches for the first few weeks.' },
        { name: 'Scale', text: 'Move budget to the winners, cut the losers and add retargeting.' },
        { name: 'Report', text: 'Monthly results in calls, leads, customers and return on ad spend.' },
      ],
    },
    faqs: [
      { q: 'How much should a small business spend on Google Ads?', a: 'Enough to get meaningful data, usually enough for at least 100 to 200 clicks a month in your market. Work backward from your cost per click and how many leads you need. Our ad budget calculator on this page and the marketing spend calculator can help you set a starting number.' },
      { q: 'How fast do paid ads work?', a: 'Search ads can produce calls in the first week. It usually takes four to eight weeks of data to optimize a campaign properly and find a cost per lead you can scale.' },
      { q: 'Do you manage Facebook and Instagram ads too?', a: 'Yes. We run Meta campaigns for awareness, offers and retargeting, and we make the creative, including video and graphics.' },
      { q: 'Do I own my ad account?', a: 'Always. Your ad accounts, tracking and landing pages belong to you. If you ever leave, everything stays with you.' },
      { q: 'Are you an advertising agency near me?', a: 'Because Marketing is a Houston-based advertising and marketing agency serving Katy, Cypress, Sugar Land and Fort Bend County in person, and businesses across the U.S. remotely.' },
    ],
    tool: { href: '/marketing-roi-calculator', label: 'Find your break-even' },
    work: ['truly-guided-plumbing', 'elvae-sleep', 'texas-pro-fleet'],
    posts: ['google-ads-management-cost', 'google-ads-vs-facebook-ads-for-small-business', 'landing-pages-that-convert'],
  },
  {
    slug: 'email-marketing',
    film: { slug: 'email-marketing-explainer', kicker: 'Watch: 46 seconds', title: 'Are you sitting on a <span class="fire-text">gold mine?</span>',
      text: 'You have a list full of customers, but they haven’t heard from you in months. Here’s what staying quiet costs you, and how we turn one-time buyers into regulars.' },
    name: 'Email Marketing',
    title: 'Email Marketing Services for Small Business | Houston & Katy',
    description:
      'Email marketing services for small businesses: newsletters, automated follow-up, welcome series, review requests and win-back campaigns that turn the list you already have into repeat sales.',
    kicker: 'Email Marketing',
    headline: 'The list you have is <em>worth more</em> than you think.',
    intro:
      'Your past customers, quote requests and newsletter sign-ups already know you. Email is the cheapest way to bring them back. We design, write and automate the emails, so follow-up happens every time without anyone remembering to send it.',
    answer: {
      q: 'What do email marketing services include?',
      a: 'Email marketing services cover strategy, list setup and cleanup, email design and writing, automated sequences (welcome, lead follow-up, review requests, win-back) and regular campaigns such as a monthly newsletter, plus reporting on opens, clicks and sales. Because Marketing sets up and runs all of it on platforms like Mailchimp, Klaviyo, HubSpot and your CRM.',
      points: ['Newsletters people actually open', 'Automations that follow up for you', 'Review and referral requests', 'Reported in bookings and sales'],
    },
    widget: 'email',
    deliverables: [
      { name: 'Platform & list setup', text: 'We pick or clean up your email platform, import and tag your contacts and fix deliverability settings (SPF, DKIM, DMARC).' },
      { name: 'Branded templates', text: 'Mobile-first templates in your brand that look good in Gmail, Outlook and Apple Mail.' },
      { name: 'Welcome & nurture series', text: 'New leads get an instant reply and a short series that answers objections and books the call.' },
      { name: 'Monthly newsletter', text: 'Useful, short and on schedule, written for you, so past customers remember who to call.' },
      { name: 'Review & referral emails', text: 'Automatic asks after every finished job, which feed your Google reviews and referrals.' },
      { name: 'Reporting', text: 'Opens, clicks, bookings and revenue by email, with a list-growth plan for next month.' },
    ],
    outcomes: ['Repeat customers on autopilot', 'Faster follow-up than competitors', 'More reviews and referrals'],
    sections: [
      {
        h: 'The five emails every business should automate',
        html: `<ol>
<li><strong>Instant lead reply.</strong> Sent the second a form comes in, so the lead hears from you before your competitor.</li>
<li><strong>Welcome series.</strong> Three to five emails that introduce you, answer common questions and invite the next step.</li>
<li><strong>Appointment or quote follow-up.</strong> A nudge when a quote goes quiet.</li>
<li><strong>Review request.</strong> Sent after the job is done, with a direct link to your Google review form.</li>
<li><strong>Win-back.</strong> A friendly check-in for customers you haven’t seen in a year.</li>
</ol>
<p>The full playbook is in <a href="/post/email-automations-every-small-business-needs">the 5 emails every small business should automate</a>.</p>`,
      },
      {
        h: 'Email marketing for local businesses',
        html: `<p>For a local business, email is mostly about timing. Homeowners in Katy don’t need an HVAC tune-up every week, but they do need a reminder each spring and fall. Patients need a reminder to rebook. Showroom shoppers need to hear about the sale before it ends.</p>
<p>We build send calendars around your seasons and service cycles, and segment lists by area and service so a customer in Cinco Ranch doesn’t get an offer meant for Sugar Land.</p>`,
      },
      {
        h: 'Staying out of spam',
        html: `<p>Since 2024, Gmail and Yahoo require bulk senders to authenticate their email and make unsubscribing easy. We set up SPF, DKIM and DMARC on your domain, keep lists clean and send only to people who asked to hear from you, so your emails land in the inbox, not the promotions graveyard or spam.</p>`,
      },
    ],
    process: {
      steps: [
        { name: 'Audit', text: 'Where your contacts live today and what (if anything) they’re receiving.' },
        { name: 'Set up', text: 'Platform, domain authentication, list import, tags and templates.' },
        { name: 'Automate', text: 'Lead reply, welcome, follow-up, review and win-back sequences.' },
        { name: 'Send', text: 'A steady campaign calendar written and designed for you.' },
        { name: 'Grow', text: 'Sign-up forms, lead magnets and reporting on revenue per email.' },
      ],
    },
    faqs: [
      { q: 'Is email marketing still worth it for small businesses?', a: 'Yes. You own your email list, unlike social followers, and sending to it costs very little. For businesses with repeat customers or long sales cycles, it is often the highest-return channel.' },
      { q: 'How often should a small business send marketing emails?', a: 'Most do well with one to four campaign emails a month, plus automated emails triggered by actions such as a quote request or a finished job. Consistency matters more than frequency.' },
      { q: 'Which email platform should I use?', a: 'It depends on what you sell and the tools you already use. Online stores often fit Klaviyo; service businesses often fit Mailchimp, HubSpot or the email built into their CRM. We recommend one after looking at your setup.' },
      { q: 'Can you write the emails for us?', a: 'Yes. We write, design and schedule every email in your voice, and you approve before anything sends.' },
    ],
    tool: { href: '/marketing-channel-finder', label: 'Find your best channels' },
    work: ['elvae-sleep', 'truly-guided-plumbing', 'school-safety-solutions'],
    posts: ['email-marketing-for-small-business', 'email-automations-every-small-business-needs', 'speed-to-lead-lead-response-time'],
  },
  {
    slug: 'marketing-consulting',
    clips: { kicker: 'In Brandon’s words', title: 'Good ideas need <span class="fire-text">a date and an owner.</span>', lead: 'Three short clips on getting the idea done, staying ahead of the competition and getting the right people talking.', slugs: ['never-leave-the-scene-of-a-good-idea', 'what-would-put-us-out-of-business', 'the-power-of-networking'] },
    film: { slug: 'marketing-consulting-explainer', kicker: 'Watch: 46 seconds', title: 'Are you throwing darts <span class="fire-text">with a blindfold on?</span>',
      text: 'You’re doing a lot of marketing, but you can’t tell what’s working. Here’s what guessing costs you, and how we build a plan and run it with you.' },
    name: 'Marketing Consulting',
    title: 'Small Business Marketing Consultant | 90-Day Plan & Help',
    description:
      'A small business marketing consultant who finds what’s wasted, writes a one-page 90-day plan and helps you carry it out. See a sample plan. Houston-based, serving the U.S.',
    kicker: 'Small business marketing consultant',
    headline: 'A plan before <em>the spend.</em>',
    intro:
      'You run the business. You also run the marketing, usually at 9 p.m. A small business marketing consultant gives you a second pair of eyes: what’s working, what’s wasted and what to do next. We write the plan with you, then your team or ours carries it out.',
    answer: {
      q: 'What does a small business marketing consultant do?',
      a: 'A small business marketing consultant audits how a business gets customers today, finds what’s working and what’s wasted, then builds a plan: who to target, what to say, which channels to use, how much to spend and how to measure it. Some consultants stop at the plan; a fractional CMO stays on to lead it. Because Marketing offers both, and can carry out the plan with its own team.',
      points: ['Marketing audit and 90-day plan', 'Budget and channel recommendations', 'Fractional CMO leadership', 'Coaching for your in-house team'],
    },
    widget: 'consult',
    check: 'marketing',
    checkFirst: true,
    deliverables: [
      { name: 'Marketing audit', text: 'Website, Google presence, ads, social, email, reviews and sales follow-up, scored with what to fix first.' },
      { name: '90-day plan', text: 'A one-page plan with goals, channels, budget, owners and the numbers to watch each week.' },
      { name: 'Brand & message', text: 'Who you’re for, why you’re different and how to say it in one line. Your BECAUSE.' },
      { name: 'Budget & channel mix', text: 'Where each dollar should go, based on your margins, market and goals, not on what an agency wants to sell you.' },
      { name: 'Fractional CMO', text: 'Ongoing leadership: monthly strategy sessions, vendor management and reporting to owners or investors.' },
      { name: 'Team coaching', text: 'Training for the person or team running your marketing, so the plan survives after we step back.' },
    ],
    outcomes: ['Clarity on what to do next', 'Budget spent on what works', 'A team that knows the plan'],
    sections: [
      {
        h: 'When a small business should hire a marketing consultant',
        art: 'mc-signs', html: `<ul>
<li>You’re spending on marketing but can’t say what it returns.</li>
<li>You’ve tried a few agencies or freelancers and nothing stuck.</li>
<li>You have one in-house marketer who needs direction and backup.</li>
<li>You’re about to launch, raise money or enter a new market.</li>
<li>Growth has stalled and you can’t tell if it’s a marketing problem or a sales problem.</li>
</ul>
<p>If two or more of those sound familiar, a short engagement usually pays for itself by stopping waste alone.</p>`,
      },
      {
        h: 'Consultant, agency or fractional CMO?',
        art: 'mc-who', html: `<p>A <strong>consultant</strong> diagnoses and plans. An <strong>agency</strong> executes. A <strong>fractional CMO</strong> leads, part-time, for a monthly fee instead of an executive salary. Many small businesses need a bit of all three, which is why we do all three under one roof.</p>
<p>Not sure which you need? Use the picker above, or read <a href="/post/what-does-a-marketing-consultant-do">what a marketing consultant does</a> and <a href="/post/marketing-agency-vs-freelancer-vs-in-house">agency vs. freelancer vs. in-house</a>.</p>`,
      },
      {
        h: 'What a marketing consultant costs',
        art: 'mc-cost', html: `<p>MarketerHire’s 2026 rate guide puts marketing consultants at $100 to $300 an hour, $3,000 to $15,000 a month or $5,000 to $50,000 and up for a project. Those are market figures, not our prices. Where you land depends on three things:</p>
<ul>
<li><strong>Scope.</strong> A second opinion costs less than someone leading your marketing every week.</li>
<li><strong>Who does the work.</strong> A plan is one price. A plan plus the website, ads and emails to carry it out is another.</li>
<li><strong>How clear your numbers are.</strong> If nobody knows where calls come from, that gets fixed first.</li>
</ul>
<p>We agree on the scope and price before any work starts. For your whole budget, try the <a href="/spend-calculator">marketing spend calculator</a>.</p>`,
      },
      {
        h: 'Sales strategy, not just marketing',
        art: 'mc-sales', html: `<p>Founder Brandon Bain is a sales strategist first. That matters, because a lot of “marketing problems” are really follow-up problems: leads that wait two days for a callback, quotes nobody chases, a website that never asks for the sale. Our consulting looks at the whole path from first click to signed contract, including <a href="/services/sales-training">sales process and training</a>.</p>`,
      },
    ],
    process: {
      steps: [
        { name: 'Discovery call', text: 'Free, 15 minutes. Goals, numbers and what’s been tried.' },
        { name: 'Audit', text: 'We review every channel and your sales follow-up.' },
        { name: 'Plan', text: 'A one-page 90-day plan with budget and owners.' },
        { name: 'Lead or hand off', text: 'We run it, your team runs it, or we split it.' },
      ],
    },
    compare: {
      title: 'Ways to get marketing help',
      cols: ['Consultant', 'Agency', 'Fractional CMO', 'Full-time hire'],
      rows: [
        { label: 'What you get', cells: ['A plan and advice', 'Execution by a team', 'Ongoing leadership, part-time', 'One person, full-time'] },
        { label: 'Commitment', cells: ['A project', 'Monthly', 'Monthly', 'Salary and benefits'] },
        { label: 'Best for', cells: ['A clear direction', 'Skilled hands', 'Strategy plus accountability', 'Large, steady workloads'] },
        { label: 'Watch out for', cells: ['Plans that sit in a drawer', 'Doing the wrong things well', 'Needs someone to execute', 'One person can’t do everything'] },
      ],
    },
    faqs: [
      { q: 'How much does a marketing consultant cost?', a: 'Consultants typically charge by the project, by the hour or as a monthly retainer. MarketerHire’s 2026 rate guide lists $100 to $300 an hour or $3,000 to $15,000 a month across the market. Those aren’t our prices. We scope every engagement after a free 15-minute call so you know the cost before any work starts.' },
      { q: 'What is a fractional CMO?', a: 'A fractional chief marketing officer is an experienced marketing leader who works with your business part-time for a monthly fee. You get senior strategy, planning and team leadership without a full-time executive salary.' },
      { q: 'Do you only consult, or also do the work?', a: 'Both. Some clients want a plan their team carries out; others want us to run it. Because Marketing has designers, developers, writers and ad specialists in-house, so the plan never has to change hands.' },
      { q: 'Do you offer marketing consulting near me in Katy or Houston?', a: 'Yes. We meet in person across the Houston area, including Katy, Cypress and Sugar Land, and work remotely with clients across the country.' },
    ],
    tool: { href: '#sample-plan', label: 'See a sample plan' },
    work: ['rohmtek', 'school-safety-solutions', 'texas-pro-fleet'],
    posts: ['what-does-a-marketing-consultant-do', 'marketing-agency-vs-freelancer-vs-in-house', 'how-to-choose-a-marketing-agency'],
  },
  {
    slug: 'ai-search-optimization',
    name: 'AI Search Optimization',
    film: { slug: 'the-great-seo-reset', kicker: 'Watch: 84 seconds', title: 'SEO just hit the <span class="fire-text">reset button.</span>',
      text: 'If you’ve never ranked on Google, that’s great news for you. See why, and three things you can do to show up in AI answers.' },
    title: 'AI Search Optimization (AEO & GEO) Agency | Because Marketing',
    description:
      'AI search optimization services: AEO and GEO that help ChatGPT, Google AI Overviews, Gemini, Copilot and Perplexity find, quote and recommend your business. Houston, TX, serving the US.',
    kicker: 'AI search optimization',
    headline: 'Be the answer <em>AI gives.</em>',
    intro:
      'More buyers now ask ChatGPT, Google’s AI Overviews or Perplexity who to hire before they ever click a link. We make your business the one those tools understand, trust and recommend, with answer-first pages, schema, listings and mentions that AI pulls from.',
    answer: {
      q: 'What is AI search optimization?',
      a: 'AI search optimization is making your business easy for AI tools like ChatGPT, Google AI Overviews, Gemini, Copilot and Perplexity to find, understand, quote and recommend. It combines AEO (answer engine optimization: clear, quotable answers on your pages) and GEO (generative engine optimization: being cited across the sources AI tools trust) on top of solid SEO. Because Marketing is a Houston, TX agency that does all three as one program.',
      points: ['AEO: answer-first pages and FAQs', 'GEO: citations, listings and mentions', 'Schema AI can read', 'Tracking of AI traffic and leads'],
    },
    deliverables: [
      { name: 'AI visibility audit', text: 'We ask ChatGPT, Google AI Overviews, Gemini, Copilot and Perplexity the questions your buyers ask and record who gets recommended, who gets cited and where you are missing.' },
      { name: 'Answer-first pages (AEO)', text: 'Service, location and FAQ pages rewritten so each opens with a clear, quotable answer that an AI tool can lift and credit to you.' },
      { name: 'Schema & technical setup', text: 'Organization, service, FAQ, review and local business structured data, plus crawl access, sitemaps and fast pages, so machines read your site correctly.' },
      { name: 'Citations & mentions (GEO)', text: 'Consistent listings, Google Business Profile, directories, reviews and articles on the sites AI tools pull from, so you show up as a trusted source.' },
      { name: 'Content AI quotes', text: 'Guides, comparisons and answers to the real questions buyers ask, written by people, in the formats AI tools like to cite.' },
      { name: 'AI traffic tracking', text: 'Analytics set up to separate visits and leads from ChatGPT, Perplexity, Copilot and Gemini, with a monthly report in plain English.' },
    ],
    outcomes: ['Recommended in AI answers', 'Cited as a source, with a link', 'Leads tracked back to AI search'],
    sections: [
      {
        h: 'Why AI search matters for leads',
        html: `<p>AI answers sit above the regular results, and they usually name only a few businesses. If your competitors are the ones being quoted, they get the call before a buyer ever scrolls to your site. AI tools build those answers from pages they can understand, structured data, reviews and what other trusted sites say about you.</p>
<p>The good news: most of that work also helps your regular Google rankings, so AI search optimization and <a href="/services/seo">SEO</a> pay off together. Start with the free <a href="/aeo-readiness-score">AEO Readiness Score</a> to see where you stand, then read <a href="/post/how-to-show-up-in-ai-overviews-and-chatgpt">how to show up in AI Overviews and ChatGPT</a>.</p>`,
      },
    ],
    process: {
      title: 'How we get you into AI answers',
      steps: [
        { name: 'Audit', text: 'Test the questions your buyers ask across the major AI tools and score your site with our AEO checklist.' },
        { name: 'Fix the foundation', text: 'Schema, crawl access, Google Business Profile and listings cleaned up and made consistent.' },
        { name: 'Answer the questions', text: 'Rewrite key pages answer-first and publish the guides and FAQs AI tools are looking for.' },
        { name: 'Earn citations', text: 'Reviews, directories, articles and mentions on sites AI tools trust.' },
        { name: 'Measure & repeat', text: 'Track AI referrals, mentions and leads monthly, and keep improving what moves.' },
      ],
    },
    compare: {
      title: 'SEO vs. AEO vs. GEO',
      lead: 'Three names for overlapping work. We run them as one program.',
      cols: ['SEO', 'AEO', 'GEO'],
      rows: [
        { label: 'Goal', cells: ['Rank and get the click', 'Be the direct answer', 'Be cited and recommended by AI'] },
        { label: 'Where it shows', cells: ['Google results and Maps', 'Featured snippets, voice, AI Overviews', 'ChatGPT, Perplexity, Gemini, Copilot'] },
        { label: 'Main levers', cells: ['Keywords, pages, links', 'Answer-first copy, FAQs, schema', 'Mentions, reviews, listings, trusted sources'] },
      ],
    },
    faqs: [
      { q: 'What is the difference between AEO and GEO?', a: 'AEO, answer engine optimization, focuses on being the direct answer to a specific question in featured snippets, voice search and AI Overviews. GEO, generative engine optimization, is broader: being cited and recommended in AI-written answers from tools like ChatGPT, Perplexity and Gemini. They overlap heavily, so we run them together.' },
      { q: 'Can you guarantee ChatGPT will recommend my business?', a: 'No one can guarantee what an AI tool will say, and anyone who promises it is guessing. What we can do is fix the things AI tools rely on (clear answers, structured data, reviews and trusted mentions) and track how often you appear and how many leads come from AI search.' },
      { q: 'Does AI search optimization replace SEO?', a: 'No. AI tools lean heavily on pages that already rank and on sites they trust, so strong SEO is the foundation. AI search optimization adds the answer formatting, schema and citations that make you the source those tools quote.' },
      { q: 'How long does it take to show up in AI answers?', a: 'Technical and schema fixes are picked up as pages are recrawled, often within weeks. Earning citations and becoming a recommended source takes longer, usually a few months of consistent content, reviews and mentions.' },
      { q: 'Do you work with businesses outside Houston?', a: 'Yes. We are based in Houston, TX and serve businesses across the United States. AI search is national by default, and we also optimize for local questions like “best plumber near me”.' },
      { q: 'How do I know if AI is sending me traffic?', a: 'Visits from ChatGPT, Perplexity, Copilot and Gemini show up as referrals in Google Analytics. We set up reports that separate them and tie them to calls and form fills. Our guide to tracking traffic from AI search shows how.' },
    ],
    tool: { href: '/aeo-readiness-score', label: 'Get your AEO score' },
    work: ['know-your-worth-counseling', 'rohmtek', 'truly-guided-plumbing'],
    posts: ['what-is-aeo-answer-engine-optimization', 'what-is-geo-generative-engine-optimization', 'how-to-show-up-in-ai-overviews-and-chatgpt', 'schema-markup-for-ai-search', 'how-to-track-traffic-from-ai-search', 'how-ai-is-changing-seo'],
  },
  {
    slug: 'small-business-marketing',
    stephenClips: { kicker: 'In Stephen’s words', title: 'Small is <span class="fire-text">the advantage.</span>', lead: 'Three short clips from our partner, Stephen Ferguson, on getting started, outserving the big companies and talking like your customers do.', slugs: ['small-companies-win-on-service', 'start-now', 'speak-your-customers-language'] },
    name: 'Small Business Marketing',
    title: 'Small Business Marketing Company | Because Marketing',
    description:
      'Full-service small business marketing: website, brand, Google, SEO, ads, social and email, planned and run by one team. Houston-based small business marketing company serving the U.S.',
    kicker: 'Small Business Marketing',
    headline: 'Small business. <em>Big results.</em>',
    intro:
      'You don’t need ten vendors. You need one team that knows your numbers and gets the basics right in the right order: a brand people remember, a website that converts, a Google presence that gets calls and follow-up that never forgets.',
    answer: {
      q: 'What is the best marketing for a small business?',
      a: 'The best marketing for most small businesses is a short list done well, in order: a clear brand and website that converts, a complete Google Business Profile with steady reviews, local SEO and useful content, targeted ads for people already searching, and automated follow-up by email and text. Because Marketing plans and runs all of it as one program, sized to your budget.',
      points: ['One team, one plan, one report', 'Built in the order that pays fastest', 'Sized to your budget', 'No long-term lock-in'],
    },
    widget: 'plan',
    deliverables: [
      { name: 'Brand & website', text: 'A logo, look and website that make you look like the obvious choice. 200+ sites launched.' },
      { name: 'Google & local SEO', text: 'Google Business Profile, reviews, service pages and local content that win the map.' },
      { name: 'Paid ads', text: 'Google and Meta campaigns with small tests first and tracking on every lead.' },
      { name: 'Social media', text: 'Consistent, on-brand posting on the one or two platforms your buyers use.' },
      { name: 'Email & automation', text: 'Instant lead replies, review requests and a newsletter that brings customers back.' },
      { name: 'Reporting', text: 'One monthly report on what you spent, what came in and what we’re doing next.' },
    ],
    outcomes: ['More calls', 'Less guesswork', 'One team accountable'],
    sections: [
      {
        h: 'What a small business marketing package includes',
        html: `<p>Packages are a starting point, not a cage. Most small businesses fit one of three shapes:</p>
<table><thead><tr><th>Package shape</th><th>Usually includes</th><th>Good fit when</th></tr></thead><tbody>
<tr><td><strong>Foundation</strong></td><td>Brand refresh, website, Google Business Profile, tracking</td><td>You’re new, or your site is holding you back</td></tr>
<tr><td><strong>Growth</strong></td><td>Local SEO and content, Google Ads, review system, email follow-up</td><td>The basics are solid and you want more leads</td></tr>
<tr><td><strong>Full stack</strong></td><td>Everything above plus social, video and a fractional CMO</td><td>You want one team to run all of marketing</td></tr>
</tbody></table>
<p><a href="/services/marketing-packages">Compare the marketing packages and build your own</a>. We price each one around what you choose. Only need social? <a href="/services/social-media-packages">Build a social media package</a>. Read <a href="/post/small-business-marketing-packages">what’s in a small business marketing package and what it costs</a>.</p>`,
      },
      {
        h: 'How much should a small business spend on marketing?',
        html: `<p>A common guideline is a single-digit to low-double-digit percentage of revenue, higher when you’re new or growing fast and lower when most work comes from referrals. The right number depends on your margins, your market and your goals.</p>
<p>Get a personal range in a minute with the <a href="/spend-calculator">marketing budget calculator</a>, then read <a href="/post/how-much-should-a-small-business-spend-on-marketing">how much a small business should spend on marketing in 2027</a>.</p>`,
      },
      {
        h: 'Marketing ideas you can start this week',
        html: `<p>Not ready for a full program? Start with the free stuff: finish your Google Business Profile, ask your last ten customers for a review, add a click-to-call button to every page of your site and answer the five questions you hear most in a short article.</p>
<p>We keep a running list of more than 50 ideas, filterable by budget, time and goal: <a href="/post/marketing-ideas-for-small-business">marketing ideas for small businesses</a>.</p>`,
      },
      {
        h: 'Who we work with',
        html: `<p>Home service pros, therapists and clinics, builders, showrooms, product brands, B2B and industrial companies, nonprofits and authors, mostly in the Houston area and across the U.S. See <a href="/industries">industries we serve</a> or the <a href="/portfolio">case studies</a>.</p>`,
      },
    ],
    compare: {
      title: 'One team vs. a pile of vendors',
      cols: ['Because Marketing', 'Separate vendors', 'Doing it yourself'],
      pick: 0,
      rows: [
        { label: 'Who owns results', cells: ['One team, one report', 'Everyone points at someone else', 'You'] },
        { label: 'Consistency', cells: ['Brand, site, ads and email match', 'Often mismatched', 'Depends on your week'] },
        { label: 'Your time', cells: ['A monthly check-in', 'Managing several vendors', 'Nights and weekends'] },
        { label: 'Cost', cells: ['Scoped to your budget', 'Several minimums add up', 'Cheapest in dollars, not in time'] },
      ],
    },
    faqs: [
      { q: 'What marketing services do small businesses need most?', a: 'Most need a website that converts, a complete Google Business Profile with reviews, local SEO, and a way to follow up with every lead quickly. Ads, social media and email are added as the budget allows.' },
      { q: 'Do you offer small business marketing packages?', a: 'Yes. Plans are built from the services you need, usually starting with a foundation of brand, website and Google presence and adding growth services over time. Every plan is quoted after a free 15-minute call.' },
      { q: 'Do I have to sign a long contract?', a: 'No. Our Happiness Guarantee lets you end a service contract early by paying half of what’s left, and that payment is held for 12 months as a credit toward another 12-month service.' },
      { q: 'Are you a small business marketing company near me?', a: 'Because Marketing is based in Houston, Texas, and serves Katy, Cypress, Sugar Land and the rest of the area in person. We work with small businesses across the United States remotely.' },
    ],
    tool: { href: '/spend-calculator', label: 'Find your budget' },
    check: 'marketing',
    work: ['truly-guided-plumbing', 'elvae-sleep', 'know-your-worth-counseling'],
    posts: ['marketing-ideas-for-small-business', 'small-business-marketing-packages', 'how-much-should-a-small-business-spend-on-marketing'],
  },
  {
    slug: 'marketing-packages',
    name: 'Marketing Packages',
    title: 'Marketing Packages for Small Business | Because Marketing',
    description:
      'Compare small business marketing packages side by side: Foundation, Growth and Full-service. Pick what you need, build your package and get a price for exactly that.',
    kicker: 'Marketing Packages',
    headline: 'Marketing packages <em>built around you.</em>',
    intro:
      'Three starting points, one team. See what each package covers, swap in what you need and leave out what you don’t. Then send it over and we’ll price that exact package.',
    answer: {
      q: 'What is included in a small business marketing package?',
      a: 'A small business marketing package bundles the services you need at your stage. A Foundation package usually covers your brand, website, Google Business Profile and tracking. A Growth package adds SEO, content, reviews and email follow-up. A Full-service package adds social media, video and ongoing strategy, so one team runs all of it.',
      points: ['Compare three packages side by side', 'Swap services in or out', 'Priced around your choices', 'One team, one monthly report'],
    },
    widget: 'packages',
    compare: {
      title: 'Compare the three packages',
      lead: 'Use these as a starting point. The builder below lets you mix them.',
      cols: ['Foundation', 'Growth', 'Full-service'],
      rows: [
        { label: 'Good fit when', cells: ['You’re new, or your website is holding you back', 'The basics are solid and you want more leads', 'You want one team to run all of your marketing'] },
        { label: 'Brand and website', cells: ['Logo or brand refresh and a website', 'Landing pages and website improvements', 'Ongoing design and website updates'] },
        { label: 'Google and local search', cells: ['Google Business Profile set up', 'Local SEO and a review system', 'Local SEO, reviews and AI search'] },
        { label: 'Content', cells: ['Your main website pages', 'Regular articles and service pages', 'Articles, social media and video'] },
        { label: 'Lead follow-up', cells: ['Forms that reach you right away', 'Email follow-up', 'Email, text and CRM automation'] },
        { label: 'Reporting', cells: ['Call and form tracking', 'Monthly report', 'Monthly report and strategy call'] },
        { label: 'How it’s usually billed', cells: ['One-time project', 'Monthly', 'Monthly, plus projects'] },
      ],
    },
    deliverables: [
      { name: 'Brand & website', text: 'A look people remember and a site built to turn visitors into calls.' },
      { name: 'Google Business Profile & reviews', text: 'A complete profile and a steady way to ask every customer for a review.' },
      { name: 'SEO & content', text: 'Service pages, local pages and articles that answer what your buyers search.' },
      { name: 'Social media & video', text: 'On-brand posts and short video for the platforms your buyers use.' },
      { name: 'Email & automation', text: 'Fast replies to new leads and follow-up that doesn’t depend on your memory.' },
      { name: 'Tracking & reporting', text: 'Calls, forms and leads by source, in a report written in plain English.' },
    ],
    outcomes: ['A clear plan', 'No services you won’t use', 'One team accountable'],
    sections: [
      {
        h: 'How much do marketing packages cost?',
        html: `<p>It depends on what’s inside, so we price the package you build instead of posting a number that won’t fit. These move the price most:</p>
<ul>
<li><strong>How many services you choose.</strong> Fewer done well beats many done thinly.</li>
<li><strong>How much is new.</strong> A new brand and website is a bigger start than improving what you have.</li>
<li><strong>How competitive your market is.</strong> More rivals means more content and SEO work.</li>
<li><strong>How hands-on we are.</strong> We can set it up for you, run it with you or run all of it.</li>
</ul>
<p>Websites can be paid with a 50% deposit and the rest on delivery, or over 6 or 12 months at 0% interest. If you add ads, the ad spend is separate and goes straight to the platform.</p>
<p>Want a budget first? Try the <a href="/spend-calculator">marketing budget calculator</a>, or read our guide to <a href="/post/small-business-marketing-packages">small business marketing packages</a>, with 2026 market prices and examples for seven kinds of business.</p>`,
      },
      {
        h: 'Which package should you start with?',
        html: `<ul>
<li><strong>People can’t find you, or your site looks dated.</strong> Start with Foundation. Sending traffic to a weak website wastes money.</li>
<li><strong>Your site is good but the phone is quiet.</strong> Choose Growth. SEO, reviews and follow-up build on what you have.</li>
<li><strong>You’re doing marketing at night and on weekends.</strong> Look at Full-service, and hand over the whole list.</li>
</ul>
<p>Still not sure? The <a href="/marketing-channel-finder">marketing channel finder</a> shows which channels suit your business in nine quick questions.</p>`,
      },
      {
        h: 'Only need one part?',
        html: `<p>You don’t have to buy a bundle. Start with <a href="/services/social-media-packages">social media packages</a>, <a href="/websites">website design</a>, <a href="/services/seo">SEO</a> or <a href="/brand">branding</a>, and add more later.</p>`,
      },
    ],
    process: {
      title: 'From pick list to plan',
      steps: [
        { name: 'Build it', text: 'Choose your services in the builder and send it to us.' },
        { name: 'Talk it through', text: 'We reply within one business day and ask about your goals.' },
        { name: 'Get your price', text: 'One quote for your exact package, with the scope in writing.' },
        { name: 'Start', text: 'We begin with the pieces everything else depends on.' },
      ],
    },
    faqs: [
      { q: 'How much does a marketing package cost for a small business?', a: 'It depends on the services, your market and how much we run for you. Build your package on this page and we’ll send a price for that exact list. There’s no charge for the quote.' },
      { q: 'Can I customize a marketing package?', a: 'Yes. Foundation, Growth and Full-service are starting points. Add or remove any service in the package builder.' },
      { q: 'What is the best marketing package for a new business?', a: 'Usually Foundation: a clear brand, a website that turns visitors into calls, a complete Google Business Profile and tracking. Add growth services once those are working.' },
      { q: 'Am I locked into a contract?', a: 'You can end a service contract early under our Happiness Guarantee by paying half of what’s left. That payment is held for 12 months as a credit toward another 12-month service.' },
      { q: 'Do you work with businesses outside Houston?', a: 'Yes. We’re based in Houston, TX and work with businesses across the United States.' },
    ],
    tool: { href: '/services/marketing-packages#package-builder', label: 'Build my package' },
    work: ['truly-guided-plumbing', 'rohmtek', 'bedhead-marketing'],
    posts: ['small-business-marketing-packages', 'how-much-should-a-small-business-spend-on-marketing', 'marketing-agency-vs-freelancer-vs-in-house'],
  },
  {
    slug: 'social-media-packages',
    name: 'Social Media Packages',
    title: 'Social Media Marketing Packages for Small Business',
    description:
      'Social media marketing packages for small business: Basic, Standard and Premium, with platforms, posts, video and engagement spelled out. Houston-based, serving the U.S.',
    kicker: 'Social Media Packages',
    headline: 'Social media packages <em>that fit.</em>',
    intro:
      'You shouldn’t pay for five platforms when your buyers use two. Compare Basic, Standard and Premium, unlock the pricing with a free account, or build your own.',
    answer: {
      q: 'What is included in a social media marketing package?',
      a: 'A social media marketing package usually includes a content calendar, designed posts and captions, scheduling and a monthly report. Larger packages add short video, replies to comments and messages, and paid ads. The right size depends on how many platforms your buyers use, how often you post and whether you need video.',
      points: ['Only the platforms your buyers use', 'Content made in your brand', 'Reported in leads, not just likes', 'Ad spend kept separate'],
    },
    widget: 'social-packages',
    deliverables: [
      { name: 'Content calendar', text: 'A monthly plan tied to your offers, seasons and goals.' },
      { name: 'Posts & captions', text: 'Graphics and copy made to match your brand.' },
      { name: 'Reels & short video', text: 'In Standard and Premium: vertical clips for Instagram, Facebook, TikTok and YouTube.' },
      { name: 'Engagement', text: 'In Premium: comments and messages answered, so no lead sits waiting.' },
      { name: 'Paid social ads', text: 'An add-on: targeted campaigns and retargeting on Facebook and Instagram.' },
      { name: 'Monthly report', text: 'What went out, how it did and what comes next, in a report you’ll actually read.' },
    ],
    outcomes: ['Pages that look alive', 'Hours back every week', 'Leads from social'],
    sections: [
      {
        h: 'How much do social media packages cost?',
        html: `<p>Across the market, Sprout Social puts small business packages at about <strong>$500 to $3,000 a month from freelancers</strong> and <strong>$2,000 to $10,000 or more from agencies</strong> (<a href="https://sproutsocial.com/insights/social-media-packages-small-business/" target="_blank" rel="noopener">source</a>). Those are market ranges, not our prices.</p>
<p>What moves the price most:</p>
<ul>
<li><strong>Video.</strong> Filming and editing take more time than graphics.</li>
<li><strong>Platforms.</strong> Each one needs its own format, not a copied post.</li>
<li><strong>Posting pace.</strong> More posts mean more design and writing.</li>
<li><strong>Replies.</strong> Answering comments and messages is daily work.</li>
</ul>
<p>Ad spend is separate and goes straight to the platform. To see what doing it yourself costs in time, use the <a href="/social-media-management-estimator">social media time calculator</a>.</p>`,
      },
      {
        h: 'Social media management packages: what’s different?',
        html: `<p>People use the two names for the same thing, but there’s a useful difference. Ask which one you’re being quoted.</p>
<table><thead><tr><th></th><th>Management</th><th>Marketing</th></tr></thead><tbody>
<tr><td><strong>The job</strong></td><td>Keep your pages active, on brand and answered</td><td>Bring in leads or sales from social</td></tr>
<tr><td><strong>Usually includes</strong></td><td>Calendar, posts, scheduling, comments and messages</td><td>All of that, plus offers, landing pages, video and often paid ads</td></tr>
<tr><td><strong>Judge it by</strong></td><td>Consistency and response time</td><td>Calls, forms, bookings and orders</td></tr>
</tbody></table>
<p>Good management comes first. Ads that send people to a page nobody has touched since spring don’t do you any favors.</p>`,
      },
      {
        h: 'Examples by type of business',
        html: `<p>Same three sizes, very different content. These are ideas to borrow, not client results.</p>
<table><thead><tr><th>Business</th><th>Platforms to start with</th><th>Posts that make sense</th></tr></thead><tbody>
<tr><td><strong><a href="/industries/real-estate">Real estate</a></strong></td><td>Instagram and Facebook</td><td>Listing walk-throughs, neighborhood guides, what a buyer’s first week looks like, just-sold stories with permission</td></tr>
<tr><td><strong><a href="/industries/home-services">Home services</a></strong></td><td>Facebook and Instagram</td><td>Before and after photos, seasonal reminders, meet the crew, one quick fix a week</td></tr>
<tr><td><strong>Restaurants and shops</strong></td><td>Instagram and TikTok</td><td>How it’s made, today’s special, staff picks, what’s new on the shelf</td></tr>
<tr><td><strong><a href="/industries/therapists-healthcare">Practices and clinics</a></strong></td><td>Facebook and Instagram</td><td>Common questions answered, meet the provider, what to expect at a first visit. Never patient details</td></tr>
<tr><td><strong><a href="/industries/b2b-industrial">B2B and industrial</a></strong></td><td>LinkedIn and YouTube</td><td>Problems solved, shop floor clips, how to specify a part, trade show follow-up</td></tr>
</tbody></table>`,
      },
      {
        h: 'How to pick the right package',
        html: `<ol>
<li><strong>Start with your buyers.</strong> Two platforms done well beat five done badly. Not sure which? Read <a href="/post/best-social-media-platforms-for-small-business">the best social media platforms for small business</a>.</li>
<li><strong>Choose a pace you can keep for a year.</strong> Steady beats a busy month followed by silence.</li>
<li><strong>Ask who makes the content.</strong> You should know who writes, designs and films it.</li>
<li><strong>Ask how leads are counted.</strong> Likes are nice. Calls and forms pay the bills.</li>
<li><strong>Read the exit terms.</strong> Our <a href="/happiness-guarantee">Happiness Guarantee</a> spells ours out in plain English.</li>
</ol>`,
      },
    ],
    faqs: [
      { q: 'How much does a social media package cost for a small business?', a: 'Sprout Social puts typical packages at $500 to $3,000 a month from freelancers and $2,000 to $10,000 or more from agencies. Ours come in three sizes: Basic, Standard and Premium. Sign in to your free member hub on this page to see each price, or build your own package and we’ll price it.' },
      { q: 'What’s the difference between social media management and social media marketing packages?', a: 'Management keeps your pages active: a calendar, posts, scheduling and replies. Marketing adds the parts that bring in leads, such as offers, video, landing pages and paid ads. Many agencies use the names loosely, so compare the monthly to-do list.' },
      { q: 'Can I see a sample social media package?', a: 'Yes. This page has a sample month for the Basic, Standard and Premium packages, with the posts for each week. You can print any of them.' },
      { q: 'How many times a week should a small business post?', a: 'Pick a pace you can keep up all year. For many small businesses that’s a few good posts a week on one or two platforms. Quality and consistency matter more than volume.' },
      { q: 'Does the package price include ads?', a: 'No. Managed ads can be added to any package. The ad spend itself is separate and is paid to the platform, such as Meta or LinkedIn.' },
      { q: 'Can I change my package later?', a: 'Yes. Many businesses start with Basic and move up once they see what works.' },
      { q: 'Do you only work with Houston businesses?', a: 'No. We’re based in Houston, TX and run social media for businesses across the United States.' },
    ],
    tool: { href: '/services/social-media-packages#package-builder', label: 'Build my package' },
    posts: ['best-social-media-platforms-for-small-business', 'how-much-time-does-social-media-take', 'small-business-marketing-packages'],
  },
  {
    slug: 'website-redesign',
    grader: { title: 'Does your site need a redesign?', text: 'Grade the site you have now. You’ll see what’s holding it back, and what to fix first, in about 30 seconds.' },
    name: 'Website Redesign',
    title: 'Website Redesign Services Built to Protect Your SEO',
    description:
      'Website redesign services for small and mid-sized businesses: a modern, faster site with your URLs, redirects and ranking content planned before launch. Houston-based, serving the U.S.',
    kicker: 'Website Redesign',
    headline: 'New site. <em>Same rankings plan.</em>',
    intro:
      'A redesign should bring in more business, not erase years of Google rankings. We rebuild your site around what buyers need, and we plan every URL, redirect and page of copy before anything goes live.',
    answer: {
      q: 'How do you redesign a website without losing SEO?',
      a: 'Keep the same URLs wherever you can, send every changed URL to its closest new page with a 301 redirect, and carry over the titles, headings and copy that already rank. Then submit the new sitemap and watch Search Console after launch. Google says to expect some temporary ranking movement while it recrawls the site, so the goal is to give it as few surprises as possible.',
      points: ['Every old URL accounted for', 'Ranking copy carried over', 'Tested before and after launch', 'Search Console watched after launch'],
    },
    check: 'redesign',
    showcase: {
      title: 'A redesign, start to finish',
      lead: 'RohmTek’s catalog is deeply technical. The redesign helps experts move fast and walks newcomers to the right instrument.',
      slugs: ['rohmtek'],
    },
    deliverables: [
      { name: 'Site & rankings review', text: 'Which pages and searches bring you traffic today, so we know what must be protected.' },
      { name: 'URL & redirect map', text: 'Every old address matched to its new home, page by page, and tested.' },
      { name: 'New design', text: 'A custom look built around your offer and your buyer, on desktop and phone.' },
      { name: 'Copy that sells and ranks', text: 'We keep the words that bring people in and sharpen the ones that should turn them into customers.' },
      { name: 'Launch checks', text: 'Forms, tracking, speed, sitemap and redirects checked on launch day.' },
      { name: 'After-launch watch', text: 'We follow Search Console for errors and missed redirects, then fix what shows up.' },
    ],
    outcomes: ['A site you’re proud to send', 'Rankings planned for, not hoped for', 'More calls from the same traffic'],
    sections: [
      {
        h: 'Signs it’s time for a redesign',
        html: `<ul>
<li>It’s hard to read or use on a phone.</li>
<li>Visitors show up, but few of them call or fill in a form.</li>
<li>Your services, prices or brand have changed and the site hasn’t.</li>
<li>You can’t update it yourself, or you’re afraid to touch it.</li>
<li>You hesitate before giving someone the address.</li>
</ul>
<p>Already on Wix? See <a href="/services/wix-website-design">Wix website design and repairs</a>. Sometimes a few fixes are enough. Read <a href="/post/signs-your-website-is-costing-you-leads">the signs your website is costing you leads</a> before you commit to a full rebuild.</p>`,
      },
      {
        h: 'Where redesigns lose rankings',
        html: `<table><thead><tr><th>What goes wrong</th><th>What we do instead</th></tr></thead><tbody>
<tr><td>Old URLs lead to “page not found”</td><td>Keep the URL, or redirect it to the closest matching page</td></tr>
<tr><td>Every old page redirects to the home page</td><td>Match page to page. Google advises against sending many old URLs to one unrelated page</td></tr>
<tr><td>Copy gets cut to make the design cleaner</td><td>Keep the content that answers what people search for</td></tr>
<tr><td>A “noindex” setting is left on from testing</td><td>Check it on launch day</td></tr>
<tr><td>Redirects are removed after a few months</td><td>Keep them at least a year, which is Google’s general advice</td></tr>
</tbody></table>
<p>Google covers this in its <a href="https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes" target="_blank" rel="noopener">guide to moving a site</a>. Doing it yourself? Use our printable <a href="/post/website-redesign-seo-checklist">website redesign SEO checklist</a>.</p>`,
      },
      {
        h: 'We did it to our own site first',
        html: `<p>We rebuilt becausemarketing.net and moved it off a website builder. Every blog post kept its original address. Read <a href="/post/we-rebuilt-our-own-website">how and why we rebuilt our own website</a>.</p>`,
      },
    ],
    process: {
      title: 'How a redesign works',
      steps: [
        { name: 'Review', text: 'What ranks, what sells and what gets in the way today.' },
        { name: 'Plan', text: 'Pages, URLs, redirects and copy agreed before design starts.' },
        { name: 'Design & build', text: 'You approve the concept, then we build and test it.' },
        { name: 'Launch & watch', text: 'We go live, submit the sitemap and follow the first weeks.' },
      ],
    },
    clips: { kicker: 'In Brandon’s words', title: 'Give it room. <span class="fire-text">It feels worth more.</span>', lead: 'Two short clips on what people notice when they walk in. The same goes for the people who land on your site.', slugs: ['space-makes-it-feel-worth-more', 'shoppers-want-it-solved-today'] },
    faqs: [
      { q: 'Will a website redesign hurt my SEO?', a: 'It can, if URLs change without redirects or ranking content disappears. Google says to expect temporary ranking movement with any significant change to a site. Careful URL mapping, redirects and preserved content lower the risk, but no one can honestly promise zero movement.' },
      { q: 'How long does Google take to pick up a redesigned site?', a: 'Google says a medium-sized site can take a few weeks or more to show new URLs in place of old ones, and larger sites take longer. If your URLs stay the same, there is less for Google to relearn.' },
      { q: 'How much does a website redesign cost?', a: 'It depends on the number of pages, features and how much copy needs work. You get a clear quote before work starts. You can pay 50% to start and 50% on delivery, or spread it over 6 or 12 months at 0% interest.' },
      { q: 'Can you move my site to a different platform?', a: 'Yes. We build on Wix, Wix Studio, WordPress and Shopify, and we plan the redirects when a move changes your URLs.' },
      { q: 'My traffic dropped after a redesign. Can you help?', a: 'Yes. Send us the site with the form above. We’ll look for missing redirects, blocked pages and lost content first, because those are common causes.' },
      { q: 'What if I don’t like the new design?', a: 'With the 50% deposit option, our Happiness Guarantee lets you walk away after the design concept and owe nothing more. It doesn’t apply to monthly payment plans.' },
    ],
    posts: ['website-redesign-seo-checklist', 'signs-your-website-is-costing-you-leads', 'how-much-does-a-website-cost-in-houston'],
  },
  {
    slug: 'explainer-videos',
    name: 'Explainer Videos',
    title: 'Explainer Video Company in Houston | Because Marketing',
    description:
      'We write, design and animate explainer videos that make your product, program or process easy to understand. Watch ones we’ve built in six styles and plan yours.',
    kicker: 'Explainer videos',
    headline: 'Make it <em>click.</em>',
    intro:
      'If it takes you ten minutes to explain what you do, most people will leave before you finish. An explainer video says it clearly in a minute or two, the same way every time, on your website, in your emails and before your sales calls.',
    answer: {
      q: 'What is an explainer video?',
      a: 'An explainer video is a short video that shows what a product, service or process is, how it works and why it matters. Most run one to two minutes and use animation, motion graphics or 3D with narration or on-screen text. Because Marketing is a Houston company that writes, designs and animates explainer videos for businesses across the United States.',
      points: ['Usually one to two minutes', 'Script, design, animation and sound', 'Six styles you can watch below', 'Made to match your brand'],
    },
    widget: 'explainers',
    check: 'video',
    deliverables: [
      { name: 'Script', text: 'We find the one thing viewers need to understand, then write it in plain words that sound like you.' },
      { name: 'Storyboard', text: 'You see every scene as a picture and ask for changes before we animate anything.' },
      { name: 'Design in your brand', text: 'Your colors, type and logo, so the video looks like it belongs with your website.' },
      { name: 'Animation or 3D', text: 'Line drawings, motion graphics, illustration or 3D, chosen for what you need to show.' },
      { name: 'Voice, music & captions', text: 'Narration or on-screen text, music and captions, so it works with the sound on or off.' },
      { name: 'Cuts for every place', text: 'The full video for your website, plus shorter or vertical versions for social and ads when you need them.' },
    ],
    outcomes: ['People get it faster', 'Fewer repeat questions', 'Better sales calls'],
    compare: {
      title: 'Which explainer style should you choose?',
      lead: 'Start with what’s hard to understand. That usually picks the style for you.',
      cols: ['Line-drawn or motion graphics', 'Illustrated story', '3D product or cutaway'],
      rows: [
        { label: 'Best when', cells: ['You sell a service, a program or software', 'You want people to recognize themselves', 'You sell something physical'] },
        { label: 'What it shows', cells: ['Steps, numbers and sample screens', 'A person, a problem and what changes', 'How a product works, fits or is made inside'] },
        { label: 'What we need from you', cells: ['Your process and any real screens', 'Your customer’s story', 'Drawings, samples or CAD files'] },
        { label: 'Examples above', cells: ['Xtreme Luxury Living, Texas Pro Fleet', 'Busy Doing What?, Open for Business', 'PTI, Hickory Springs'] },
      ],
    },
    process: {
      title: 'How we make an explainer video',
      steps: [
        { name: 'Find the hard part', text: 'We ask what customers get wrong or ask about most. That becomes the job of the video.' },
        { name: 'Write the script', text: 'Problem first, then the answer, then what to do next. You approve the words.' },
        { name: 'Show you the storyboard', text: 'Every scene as a picture, in your brand, while changes are still easy.' },
        { name: 'Animate and add sound', text: 'We build the motion, then add the voice, music and captions.' },
        { name: 'Put it to work', text: 'We cut the versions you need and can place it on your website, in emails and in ads.' },
      ],
    },
    sections: [
      {
        h: 'Where an explainer video earns its keep',
        html: `<ul>
<li><strong>Your home page or a service page.</strong> Visitors can watch instead of reading. We build <a href="/websites">websites</a> too, so the video and the page can be planned together.</li>
<li><strong>Before a sales call.</strong> Send it with the calendar invite, so the call starts with better questions.</li>
<li><strong>In a pitch.</strong> It pairs well with <a href="/services/pitch-decks-sales-materials">pitch decks and sales materials</a> when the idea is complicated.</li>
<li><strong>At a trade show.</strong> A version with on-screen text works on a loud floor with no sound.</li>
<li><strong>In ads and social posts.</strong> A short cut can bring people to the full video.</li>
</ul>`,
      },
      {
        h: 'What affects the cost of an explainer video',
        html: `<ul>
<li><strong>Length.</strong> Every extra scene has to be written, designed and animated.</li>
<li><strong>Style.</strong> Clean motion graphics usually take less work than detailed illustration or 3D.</li>
<li><strong>What already exists.</strong> A finished brand, product drawings or CAD files save time.</li>
<li><strong>Versions.</strong> Shorter cuts, vertical formats and other languages add to the job.</li>
</ul>
<p>You get a clear quote before work starts. For planning help, read <a href="/post/how-to-plan-a-brand-video-on-a-budget">how to plan a brand video on a budget</a>, or see our full <a href="/services/video-production">Houston video production</a> services.</p>`,
      },
    ],
    faqs: [
      { q: 'How long should an explainer video be?', a: 'One to two minutes suits most explainers. The ones on this page run from just under a minute to a little over two. If the subject needs more, a short series is often better than one long video.' },
      { q: 'What styles of explainer video do you make?', a: 'Line-drawn animation, motion graphics, illustrated stories, cartoon hosts, 3D product videos and 3D cutaways. You can watch an example of each on this page. We can also film real people or combine footage with graphics.' },
      { q: 'How much does an explainer video cost?', a: 'It depends on the length, the style, how much of the artwork already exists and how many versions you need. You get a clear quote before any work starts.' },
      { q: 'Do you write the script?', a: 'Yes. We write it with you and you approve it before we design anything. You know your customers’ questions, and we turn the answers into something short and clear.' },
      { q: 'Does an explainer video need a voiceover?', a: 'No. Several of the videos on this page tell the story with music and on-screen text. Narration helps when there are many steps or details to follow. We add captions either way when there’s speech.' },
      { q: 'Do you only work with Houston businesses?', a: 'No. We’re based in Houston, TX, and work with clients across the United States. Animated and 3D explainers can be made entirely remotely.' },
    ],
    related: ['video-production', 'websites', 'pitch-decks-sales-materials'],
    work: ['xtreme-living', 'texas-pro-fleet'],
    posts: ['video-marketing-for-small-business', 'how-to-plan-a-brand-video-on-a-budget', '3d-product-rendering-vs-photography'],
  },
  {
    slug: 'wix-website-design',
    grader: { title: 'How is your Wix site doing?', text: 'Check its phone speed, search basics and ease of use. You’ll get a grade and your top fixes in about 30 seconds.' },
    name: 'Wix Website Design',
    title: 'Wix Website Design by a Wix Legend Partner | Because Marketing',
    description:
      'Hire a Wix website designer who does it every day. Because Marketing is a Wix Legend Partner that designs, redesigns and fixes Wix and Wix Studio websites for businesses across the U.S.',
    kicker: 'Wix website design',
    headline: 'Wix, without the <em>template look.</em>',
    intro:
      'Wix makes it easy to put up a website. Making one that looks like your brand, shows up on Google and gets people to call is a different job. We’re a Wix Legend Partner, the top level of Wix’s partner program, and we design, redesign and fix Wix sites for small and mid-sized businesses.',
    answer: {
      q: 'Should I hire a Wix website designer or do it myself?',
      a: 'Do it yourself if you need a simple site, have a free weekend and don’t depend on the website for customers. Hire a Wix designer when the site has to bring in business, look different from a template, or do something extra, like booking, member logins, a large store or a custom quote tool. You can still edit a professionally built Wix site yourself afterward.',
      points: ['Wix Legend Partner', '200+ websites launched', 'Wix, Wix Studio and Velo code', 'Built so you can edit it'],
    },
    check: 'wix',
    showcase: {
      title: 'Built on Wix Studio',
      lead: 'A leasing company with a customer portal, a school safety firm and a family plumbing company. Same platform, three very different sites.',
      slugs: ['texas-pro-fleet', 'school-safety-solutions', 'truly-guided-plumbing'],
    },
    deliverables: [
      { name: 'Custom design', text: 'A look made for your brand and your buyer, not a template with your logo dropped in.' },
      { name: 'Copy that sells', text: 'Clear headlines, services and calls to action, so visitors know what you do and what to do next.' },
      { name: 'Phone layout', text: 'Designed for small screens on purpose, with buttons people can tap and text they can read.' },
      { name: 'SEO setup', text: 'Titles, descriptions, headings, structured data and Google Search Console connected before launch.' },
      { name: 'Bookings, stores & forms', text: 'Wix Bookings, Wix Stores, payments, automations and lead forms set up and tested.' },
      { name: 'Custom features', text: 'Portals, calculators, report builders and databases with Velo, Wix’s own coding tools.' },
    ],
    outcomes: ['A site that looks like you', 'More calls and form fills', 'Updates you can make yourself'],
    compare: {
      title: 'New site, redesign or repair?',
      lead: 'You may not need to start over. Here’s how we usually tell.',
      cols: ['New Wix site', 'Wix redesign', 'Fix what you have'],
      rows: [
        { label: 'Best when', cells: ['You have no website, or you’re moving from another platform', 'The site works but looks dated or doesn’t bring leads', 'You like the design, but something is broken or slow'] },
        { label: 'What changes', cells: ['Everything, planned from your offer up', 'Design, copy and structure', 'Only the problem pages or settings'] },
        { label: 'What stays', cells: ['Your domain and any pages that already rank', 'Your domain, content worth keeping and page addresses where possible', 'Almost everything'] },
        { label: 'Watch out for', cells: ['Old page addresses that need redirects', 'Cutting copy that ranks on Google', 'Repairs that cost more than a redesign'] },
      ],
    },
    sections: [
      {
        h: 'Wix or Wix Studio?',
        html: `<p><strong>Wix</strong> is the classic drag-and-drop editor. It suits owners who want to build or edit a simple site themselves. <strong>Wix Studio</strong> is Wix’s platform for agencies and freelancers, with finer control over how a page adapts to each screen size.</p>
<p>We work in both. For a new custom site we usually pick Wix Studio, and the finished site still has a dashboard your team can use to update text, photos, products and posts.</p>
<p>Still comparing platforms? Read <a href="/post/wix-vs-squarespace-vs-custom-website">Wix vs. Squarespace vs. a custom website</a>.</p>`,
      },
      {
        h: 'What affects the cost of a Wix website',
        html: `<ul>
<li><strong>Number of pages.</strong> A five-page site takes far less design and writing than a thirty-page one.</li>
<li><strong>Copy and photos.</strong> Ready-to-use words and pictures save time. We can write and design what’s missing.</li>
<li><strong>Features.</strong> Booking is simple to add. A store with hundreds of products, or a customer portal, is not.</li>
<li><strong>Moving an old site.</strong> Posts, products and redirects all need a plan.</li>
<li><strong>Wix’s own plan.</strong> You pay Wix a subscription for hosting and features, separate from design work.</li>
</ul>
<p>You get a clear quote before work starts. Pay 50% to start and 50% on delivery, or spread it over 6 or 12 months at 0% interest. For general price ranges, see <a href="/post/how-much-does-a-website-cost-in-houston">how much a website costs</a>.</p>`,
      },
      {
        h: 'Problems we see on Wix sites',
        html: `<ul>
<li>A desktop design that was never checked on a phone.</li>
<li>Huge photos and videos that make the first screen slow.</li>
<li>Every page with the same title, or titles like “Home” and “Services.”</li>
<li>A contact form that emails an address nobody reads.</li>
<li>One “Services” page trying to rank for ten different services.</li>
<li>No connection to Google Search Console, so nobody knows what’s working.</li>
</ul>
<p>Most of these can be fixed without a new website, and regular <a href="/services/website-maintenance">website maintenance</a> keeps them from coming back. <a href="#wix-check">Send us your site</a> and we’ll tell you which kind you have.</p>`,
      },
      {
        h: 'When Wix isn’t the right choice',
        html: `<p>We’ll tell you if it isn’t. A large, complex online store often does better on Shopify. A publisher with thousands of articles may prefer WordPress. And if you want to host the site’s code yourself, know that sites made in the standard Wix editor <a href="https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere" target="_blank" rel="noopener">can’t be exported to another host</a>. We build <a href="/websites">websites on WordPress and Shopify</a> too.</p>`,
      },
    ],
    process: {
      steps: [
        { name: 'Talk', text: 'Free, 15 minutes. Your goals, your current site and what you like.' },
        { name: 'Concept', text: 'We design the look and the main page first, so you can react early.' },
        { name: 'Build', text: 'Pages, copy, features and SEO, on desktop and phone.' },
        { name: 'Launch', text: 'We connect your domain, test every form and submit the site to Google.' },
      ],
    },
    faqs: [
      { q: 'What is a Wix Legend Partner?', a: 'Legend is the highest of the four levels in Wix’s partner program. Partners move up by earning points, mostly for building premium Wix websites and earning certifications. Because Marketing is a Legend Partner.' },
      { q: 'How much does it cost to hire a Wix website designer?', a: 'It depends on the number of pages, the copy and photos you already have, and features like booking, a store or a member area. Prices across the market vary widely. We give you a clear quote before any work starts.' },
      { q: 'Can you redesign my existing Wix website?', a: 'Yes. We can redesign it in place, rebuild it in Wix Studio or fix only the parts that need work. We keep page addresses where we can and redirect the rest, so Google and your customers can still find you.' },
      { q: 'Is Wix good for SEO?', a: 'Yes, when it’s set up well. Wix lets you edit titles, descriptions, page addresses, redirects and structured data, and connects to Google Search Console. What usually holds a Wix site back is thin copy, one page for many services, or heavy images.' },
      { q: 'Can I update the website myself?', a: 'Yes. You can change text, photos, products and blog posts from your Wix dashboard without code. If you’d rather not, our website maintenance plan covers small changes for you.' },
      { q: 'Do you only work with Houston businesses?', a: 'No. We’re based in Houston, TX and build Wix websites for businesses across the United States.' },
    ],
    tool: { href: '/site-design-estimator', label: 'What’s my site worth?' },
    related: ['websites', 'seo', 'app-development'],
    posts: ['wix-vs-squarespace-vs-custom-website', 'how-much-does-a-website-cost-in-houston', 'signs-your-website-is-costing-you-leads'],
  },
  {
    slug: 'website-maintenance',
    grader: { title: 'When did someone last check your site?', text: 'Grade its phone speed, search basics and ease of use. You’ll get your top fixes in about 30 seconds.' },
    name: 'Website Maintenance',
    title: 'Website Maintenance Services | Updates, Fixes & Backups',
    description:
      'Website maintenance services for small and mid-sized businesses: small changes, health checks, updates, backups and a monthly report. Wix, WordPress and Shopify sites, month to month or one fix at a time.',
    kicker: 'Website maintenance',
    headline: 'Your website, <em>looked after.</em>',
    intro:
      'Hours change. Forms break. Photos go stale. We keep your website current, working and backed up, so you never have to wonder who to call. Pick a month-to-month plan, or send us one problem at a time.',
    answer: {
      q: 'What do website maintenance services include?',
      a: 'Website maintenance keeps a site current, working and safe after it launches. It usually covers small content changes, software and app updates, backups, form and link checks, speed checks and a regular report. Our plan is month to month and includes small changes, health checks, updates, backups and a monthly report. You can also pay for a single fix without a plan.',
      points: ['Small changes made for you', 'Forms, links and speed checked', 'Updates and backups', 'A plain-English monthly report'],
    },
    check: 'care',
    deliverables: [
      { name: 'Small changes', text: 'New hours, prices, photos, staff or a holiday notice. Send a message and we make the change.' },
      { name: 'Health checks', text: 'We test forms, links and pages on a phone and a computer, before a customer finds the problem.' },
      { name: 'Updates', text: 'Apps, plugins and platform changes handled, then checked so nothing breaks.' },
      { name: 'Backups', text: 'A recent copy of your site, so a bad day doesn’t become a rebuild.' },
      { name: 'Monthly report', text: 'What we did, how the site is doing and what we’d fix next, on one page.' },
      { name: 'One-time fixes', text: 'No plan? Send us a single change or problem and get a price for it before we start.' },
    ],
    outcomes: ['Nothing quietly broken', 'Information people can trust', 'One person to call'],
    compare: {
      title: 'Plan, one-time fix or do it yourself?',
      lead: 'Some sites barely change. Others need something every week. Here’s how to choose.',
      cols: ['Monthly plan', 'One-time fix', 'Do it yourself'],
      rows: [
        { label: 'Best when', cells: ['The site brings in business and changes often', 'Something broke, or you need one change', 'You have a simple site and enjoy the work'] },
        { label: 'Who notices problems', cells: ['We check regularly', 'You do, then you tell us', 'You do'] },
        { label: 'What you pay', cells: ['The same amount each month', 'A price for that job', 'Your own time'] },
        { label: 'Watch out for', cells: ['Paying for a plan you never use', 'Costs that add up if you need a lot', 'Updates and backups that get skipped'] },
      ],
    },
    sections: [
      {
        h: 'Signs your website needs maintenance',
        art: 'care-signs', html: `<ul>
<li>The hours, prices or staff photos are out of date.</li>
<li>You haven’t tested your contact form this month.</li>
<li>Pages load slowly on a phone.</li>
<li>You see update warnings and don’t know if it’s safe to click.</li>
<li>Nobody can tell you when the last backup was made.</li>
<li>The person who built it stopped answering.</li>
</ul>
<p>Start with the form. Fill it out yourself today and see if the email arrives. Not sure about the rest? <a href="#care-check">Ask for a health check</a>.</p>`,
      },
      {
        h: 'A simple website maintenance checklist',
        art: 'care-calendar', html: `<p>Doing it yourself? This is a good routine for a small business site.</p>
<table><thead><tr><th>How often</th><th>What to do</th></tr></thead><tbody>
<tr><td>Every week</td><td>Check that new form messages and orders are reaching you</td></tr>
<tr><td>Every month</td><td>Test every form, install updates, make sure a backup ran, and look at the site on your phone</td></tr>
<tr><td>Every three months</td><td>Review hours, prices, staff and photos. Check speed and broken links. Look for errors in Google Search Console</td></tr>
<tr><td>Every year</td><td>Renew the domain, remove old logins, refresh your best pages and decide what the site should do next year</td></tr>
</tbody></table>
<p>Take a backup before you update anything. If an update breaks the site, you’ll want a way back.</p>`,
      },
      {
        h: 'Wix, WordPress and Shopify need different care',
        art: 'care-platforms', html: `<ul>
<li><strong>Wix.</strong> Wix looks after the hosting and security. Your part is the content, the apps, the forms and how it looks on phones.</li>
<li><strong>WordPress.</strong> WordPress, its theme and every plugin get their own updates, and they don’t always get along. It needs the most regular attention of the three.</li>
<li><strong>Shopify.</strong> Shopify runs the platform. You look after products, apps, shipping rules and the theme.</li>
</ul>
<p>We’re a <a href="/services/wix-website-design">Wix Legend Partner</a> and work on WordPress and Shopify sites too.</p>`,
      },
      {
        h: 'What does website maintenance cost?',
        art: 'care-cost', html: `<p>Across the market, <a href="https://www.godaddy.com/resources/skills/website-maintenance-cost" target="_blank" rel="noopener">GoDaddy’s 2026 averages</a> are $50 to $500 a month for a small or medium business site and $300 to $1,000 a month for an online store. Those are market ranges, not our prices. Hosting may or may not be part of a quote, so ask. With us, hosting is separate and paid through your own platform plan, which keeps the account in your name.</p>
<p>Three things move the price: how often you need changes, what the site is built on and whether it sells online. For the cost of the site itself, try the <a href="/website-cost-calculator">website cost calculator</a>.</p>`,
      },
      {
        h: 'We didn’t build it? That’s fine.',
        art: 'care-keys', html: `<p>We’ll look at the site first. You’ll need to give us access through your own account, so you stay the owner. We’ll tell you what’s healthy, what needs attention and what we’d leave alone. If the site is too far gone to be worth fixing, we’ll say so and explain what a <a href="/services/website-redesign">redesign</a> would solve.</p>`,
      },
    ],
    process: {
      steps: [
        { name: 'Look', text: 'We go through your site and note what’s broken, old or slow.' },
        { name: 'Agree', text: 'You see the list and choose a plan or a single fix, with the price up front.' },
        { name: 'Fix', text: 'The urgent things come first, with a backup before we touch anything.' },
        { name: 'Look after', text: 'On a plan, we keep checking, make your changes and send a report each month.' },
      ],
    },
    faqs: [
      { q: 'What is website maintenance?', a: 'It’s the regular work that keeps a website current and working after launch: content changes, updates, backups, checking forms and links, and watching speed and search errors.' },
      { q: 'Do I have to sign a long contract?', a: 'No. Website management is month to month. You can also skip the plan and pay for one fix at a time.' },
      { q: 'Can you maintain a website you didn’t build?', a: 'Usually, yes. We look at how it was built first and tell you what we can take on. We work with Wix, WordPress and Shopify.' },
      { q: 'What counts as a small change?', a: 'Swapping a photo, editing text, updating hours or prices, or adding a notice. New pages, new features and new designs are bigger jobs, so we price those separately before starting.' },
      { q: 'Is hosting included?', a: 'No. You pay for hosting or your website platform directly, so the account stays in your name. We handle the setup and look after the site itself.' },
      { q: 'Is SEO part of website maintenance?', a: 'Maintenance keeps the site healthy, which helps. Moving up on Google takes ongoing work on content, local listings and links, so SEO is its own service.' },
      { q: 'Do you offer website maintenance near me?', a: 'We’re based in Houston, TX and look after websites for businesses across the United States. The work happens online, so you don’t need to be nearby.' },
    ],
    tool: { href: '/website-grader', label: 'Grade my website' },
    related: ['websites', 'seo', 'marketing-automation'],
    posts: ['signs-your-website-is-costing-you-leads', 'how-much-does-a-website-cost-in-houston', 'ways-to-use-your-website-to-grow-your-business'],
  },
  {
    slug: 'contractor-website-design',
    grader: { title: 'Already have a website?', text: 'Check its phone speed, search basics and ease of use. You’ll get a grade and your top fixes in about 30 seconds.' },
    name: 'Contractor Website Design',
    title: 'Contractor Website Design That Wins Quote Requests',
    description:
      'Contractor website design for general contractors, remodelers and trades: real project photos, a page for each kind of job and a quote form people finish. Houston-based, serving the U.S.',
    kicker: 'Contractor website design',
    headline: 'Built to get you <em>the bid.</em>',
    intro:
      'Your work is solid. Your website should prove it before you ever shake hands. We design websites for general contractors, remodelers and trades that show the work, answer the first questions and make it easy to ask for a quote.',
    answer: {
      q: 'What should a contractor website have?',
      a: 'A contractor website should say what you build and where you work in the first screen, show real photos of finished jobs, give each main service its own page, and put your license, insurance and reviews where people can see them. Every page needs a phone number to tap and a short quote form. Most visitors are comparing a few companies, so the site has to answer their questions faster than the next one.',
      points: ['Real photos of your own jobs', 'One page for each kind of work', 'License, insurance and reviews in view', 'Tap to call, or a short quote form'],
    },
    check: 'contractor',
    showcase: {
      title: 'Two we’ve built',
      lead: 'A custom pool builder and a family plumbing company. One sells a big project people think about for months. The other gets the call when water is on the floor.',
      slugs: ['austin-custom-pools', 'truly-guided-plumbing'],
    },
    deliverables: [
      { name: 'Project pages', text: 'Your best jobs with photos, the problem, what you did and where. They sell better than any slogan.' },
      { name: 'Service pages', text: 'A page for each kind of work you want more of, so Google and homeowners both find the right one.' },
      { name: 'Quote form', text: 'A short form that asks what you need to know: the job, the place, the timing and a few photos.' },
      { name: 'Copy that sounds like you', text: 'We interview you and write it. No “quality craftsmanship since” filler.' },
      { name: 'Phone-first layout', text: 'Big buttons, quick pages and a number to tap, for people standing in the room they want to change.' },
      { name: 'Search setup', text: 'Titles, service areas, structured data and Google Search Console connected before launch.' },
    ],
    outcomes: ['Better quote requests', 'Fewer tire kickers', 'Proof you can send anyone'],
    sections: [
      {
        h: 'What homeowners check before they call',
        art: 'ct-visit', html: `<p>People hiring a contractor are nervous. They’re about to hand a stranger their house and a large check. They look for the same few things:</p>
<ul>
<li><strong>Do you do this kind of job?</strong> “General contracting” is too vague. “Kitchen remodels in Cypress” is an answer.</li>
<li><strong>Have you done it before?</strong> They want photos of your work, not stock photos of somebody in a clean hard hat.</li>
<li><strong>Can I trust you?</strong> License, insurance, reviews and the names of the people who will show up.</li>
<li><strong>What happens after I call?</strong> A visit? A quote by email? How soon? Tell them.</li>
<li><strong>What will it cost?</strong> You don’t have to list prices. Explain what moves the price, and they’ll arrive with a better idea.</li>
</ul>
<p>Look at your own site on your phone. If you can’t answer all five in a minute, neither can they. <a href="#contractor-check">Ask us to look with you</a>.</p>`,
      },
      {
        h: 'General contractor, trade or outdoor work?',
        art: 'ct-trades', html: `<p>One layout doesn’t fit every contractor. The site should match how people hire you.</p>
<table><thead><tr><th>You are</th><th>How people decide</th><th>What the site leads with</th></tr></thead><tbody>
<tr><td>A general contractor or remodeler</td><td>Slowly, comparing two or three companies</td><td>Project pages, your process and what affects the budget</td></tr>
<tr><td>A trade, such as plumbing, electrical or roofing</td><td>Quickly, often on a phone</td><td>A number to tap, services, areas you cover and reviews</td></tr>
<tr><td>Outdoor work, such as pools, decks and land clearing</td><td>By picturing the result</td><td>Before-and-after photos, video and design ideas</td></tr>
<tr><td>A commercial contractor</td><td>By checking whether you qualify</td><td>Capabilities, safety record, equipment and past clients</td></tr>
</tbody></table>
<p>We’ve also built sites for <strong>TRACON &amp; Bella Olivia</strong>, a luxury home builder, and <strong>Brown Land Services</strong>, a dirt contractor in Leon County, Texas. Building homes? Start with our <a href="/industries/home-builders-remodelers">home builder marketing</a> page. We have pages for <a href="/industries/plumbers">plumbers</a> and <a href="/industries/hvac">HVAC companies</a> too.</p>`,
      },
      {
        h: 'Your photos do most of the selling',
        art: 'ct-photos', html: `<p>You don’t need a film crew. You need a habit. Ask your crew lead to take four photos on every job:</p>
<ol>
<li>The space before anyone touches it.</li>
<li>The part nobody sees later: framing, waterproofing, wiring.</li>
<li>The finished job from the same spot as the first photo.</li>
<li>One close detail you’re proud of.</li>
</ol>
<p>Turn the phone sideways, wipe the lens and move the trash can. Get the owner’s OK before you post it. In a year you’ll have a library no competitor can copy, and we can help you turn it into <a href="/services/video-production">short videos</a>.</p>`,
      },
      {
        h: 'What affects the cost of a contractor website',
        art: 'ct-cost', html: `<ul>
<li><strong>How many pages.</strong> Each service, area and project page takes design and writing.</li>
<li><strong>Photos and words.</strong> Good job photos save time. We write the copy either way.</li>
<li><strong>Quote tools.</strong> A short form is simple. A calculator or a design tool, like the 3D pool designer we built for Austin Custom Pools, takes more work.</li>
<li><strong>Your old site.</strong> Pages that already rank need redirects, so you don’t lose the calls they bring.</li>
</ul>
<p>For market ranges, try the <a href="/website-cost-calculator">website cost calculator</a> or read <a href="/post/how-much-does-a-website-cost-in-houston">how much a website costs</a>. You get a clear quote from us before any work starts.</p>`,
      },
      {
        h: 'You should own all of it',
        art: 'ct-own', html: `<p>Some companies rent contractors a website. Stop paying and it’s gone, along with the pages that brought in calls. Before you sign with anyone, ask who owns the domain, the website, the photos and the Google profile, and what happens if you leave.</p>
<p>With us, the accounts are in your name. If you want someone to keep the site current after launch, there’s <a href="/services/website-maintenance">website maintenance</a>, month to month.</p>`,
      },
    ],
    process: {
      steps: [
        { name: 'Talk', text: 'Free, 15 minutes. The jobs you want, where you work and what your site does today.' },
        { name: 'Concept', text: 'We design the main page first, with your photos, so you can react early.' },
        { name: 'Build', text: 'Service pages, project pages, the quote form and search setup, on phone and desktop.' },
        { name: 'Launch', text: 'We connect your domain, test every form and submit the site to Google.' },
      ],
    },
    faqs: [
      { q: 'How much does a contractor website cost?', a: 'It depends on the number of service and project pages, the photos and copy you already have, and tools such as a quote calculator. Prices across the market vary widely. We give you a clear quote after a free 15-minute call.' },
      { q: 'Do contractors really need a website if they get work from referrals?', a: 'Yes, because people look up the name they were given. A referral who finds no website, or an old one, may call the next name on the list. A good site makes the referral stick.' },
      { q: 'Can I use my own job photos?', a: 'Please do. Real photos from your own jobs beat stock photos. We’ll tell you which ones work, clean them up and give your crew a short list of shots to take next time.' },
      { q: 'Will my website show up on Google?', a: 'We build in the basics: a page for each service, clear service areas, fast pages and structured data. Moving up in a busy market also takes a complete Google Business Profile, reviews and ongoing SEO.' },
      { q: 'Should I put my prices on my website?', a: 'You don’t have to. Explaining what changes the price, such as size, materials, access and permits, helps people budget and cuts down on calls that were never going to work out.' },
      { q: 'Do you only work with contractors in Houston?', a: 'No. We’re based in Houston, TX and build contractor websites for companies across the United States.' },
    ],
    tool: { href: '/website-cost-calculator', label: 'Website cost calculator' },
    related: ['websites', 'seo', 'lead-generation'],
    posts: ['signs-your-website-is-costing-you-leads', 'home-builder-marketing-ideas', 'local-seo-for-plumbers-and-home-service-businesses'],
  },
  {
    slug: 'small-business-website-design',
    grader: { title: 'Already have a website?', text: 'Check its phone speed, search basics and ease of use. You’ll get a grade and your top fixes in about 30 seconds.' },
    name: 'Small Business Website Design',
    title: 'Small Business Website Design That Brings In Calls',
    description:
      'Small business website design with your words written for you, a phone layout people can use and search setup built in. Houston-based, serving small companies across the U.S.',
    kicker: 'Small business website design',
    headline: 'Small business. <em>Big first impression.</em>',
    intro:
      'You answer the phone, do the work and send the invoices. Your website should be the one employee you never have to manage. We design it, write it and set it up to bring you calls, bookings and quote requests.',
    answer: {
      q: 'What makes a good small business website?',
      a: 'A good small business website says what you do, where you do it and who it’s for before anyone scrolls. It gives each main service its own page, shows real photos and reviews, and puts a phone number or short form on every page. It loads quickly on a phone, and you can update it without calling a developer.',
      points: ['What you do, in plain words', 'A page for each main service', 'Real photos and real reviews', 'One clear next step on every page'],
    },
    check: 'small',
    showcase: {
      title: 'Three small companies, three different jobs',
      lead: 'One needs the phone to ring today. One sells a project people think about for months. One has to earn a committee’s trust. So no two of these sites work the same way.',
      slugs: ['truly-guided-plumbing', 'austin-custom-pools', 'school-safety-solutions'],
    },
    deliverables: [
      { name: 'A plan before pixels', text: 'We ask what you sell, who buys it and what you want more of. The pages come from those answers.' },
      { name: 'The words', text: 'We interview you and write the copy, so you aren’t staring at a blank page for three months.' },
      { name: 'Custom design', text: 'A look built around your brand and your photos, for phones and computers.' },
      { name: 'Ways to reach you', text: 'Tap to call, short forms and booking, sent to the person who will answer.' },
      { name: 'Search setup', text: 'Titles, service pages, structured data and Google Search Console connected before launch.' },
      { name: 'Keys and a lesson', text: 'The accounts are yours, and we show you how to change hours, photos and text.' },
    ],
    outcomes: ['More of the right calls', 'Fewer repeat questions', 'A site you’re proud to send'],
    sections: [
      { h: 'The four jobs of a small business website', art: 'sb-jobs', html: `<p>A big company can afford a website that just looks nice. You need yours to work. It has four jobs:</p>
<ol>
<li><strong>Get found.</strong> A page for each service and each place you work gives Google something to show.</li>
<li><strong>Make sense.</strong> “Solutions for modern living” means nothing. “We install fences in Spring” does.</li>
<li><strong>Earn trust.</strong> Your face, your work and your reviews beat any stock photo.</li>
<li><strong>Ask.</strong> One clear next step: call, book or get a quote.</li>
</ol>
<p>Try it with a friend who doesn’t know your business. Hand them your site on a phone, count to ten and take it back. Can they tell you what you sell? If not, <a href="#small-business-check">ask us what we’d change</a>.</p>` },
      { h: 'What happens, week by week', art: 'sb-weeks', html: `<p>Here’s how eight weeks might look for a home page and about ten more pages. That size usually takes 6 to 10 weeks. A single page usually takes 2 to 4.</p>
<table><thead><tr><th>When</th><th>What we do</th><th>What we need from you</th></tr></thead><tbody>
<tr><td>Week 1</td><td>Plan the pages and interview you</td><td>About an hour, your logo and your photos</td></tr>
<tr><td>Weeks 2 and 3</td><td>Design the home page and write its words</td><td>An honest reaction</td></tr>
<tr><td>Weeks 4 to 6</td><td>Write and build the other pages</td><td>Quick checks that we got the facts right</td></tr>
<tr><td>Week 7</td><td>Test forms, phones, speed and links</td><td>One last read</td></tr>
<tr><td>Week 8</td><td>Launch, redirect old pages and tell Google</td><td>A short lesson on making changes</td></tr>
</tbody></table>
<p>The step that stretches most projects is waiting for photos and words. That’s why we write the words and give you a short photo list.</p>` },
      { h: 'How to choose who builds it', art: 'sb-choose', html: `<p>A do-it-yourself builder can be enough when you’re testing an idea and have the evenings to spare. Once the site has to bring in customers, get help. Ask anyone you’re considering:</p>
<ul>
<li>Who writes the words, you or me?</li>
<li>Can I see small company sites you built that are live today?</li>
<li>Will my domain, website and Google profile be in my name?</li>
<li>What will I pay every month after launch?</li>
<li>What happens to the pages that already bring me calls?</li>
<li>If I don’t like the design, what then?</li>
</ul>
<p>Here’s our answer to the last one: if you pay 50% to start and don’t love the design concept, you can walk away and owe nothing more. Read the full <a href="/happiness-guarantee">Happiness Guarantee</a>. It doesn’t apply to monthly payment plans.</p>` },
      { h: 'What changes the price', art: 'sb-cost', html: `<ul>
<li><strong>Pages.</strong> Each one has to be planned, written, designed and tested.</li>
<li><strong>Words and photos.</strong> Good photos you already own save time.</li>
<li><strong>Special features.</strong> Booking is a small job. An online store or customer login is a big one.</li>
<li><strong>Your old site.</strong> Moving content and redirecting old addresses takes care.</li>
</ul>
<p>Not everything has to launch on day one. Start with the pages that bring in money and add the rest later. You can also spread the cost over 6 or 12 months at 0% interest, depending on the package.</p>
<p>See market ranges with the <a href="/website-cost-calculator">website cost calculator</a>, or read <a href="/post/how-much-does-a-website-cost-in-houston">how much a website costs</a>. Then look at <a href="/websites">our website packages</a>.</p>` },
      { h: 'Your website can’t do it alone', art: 'sb-found', html: `<p>A new site gives people somewhere good to land. They still need a way to find it. For most local companies, three things come next:</p>
<ol>
<li>A complete Google Business Profile. Use our <a href="/post/google-business-profile-checklist">checklist</a>.</li>
<li>A steady trickle of reviews. Our free <a href="/google-review-link-generator">review link generator</a> makes asking easy.</li>
<li>Regular work on <a href="/services/seo">SEO</a>, so you show up for more of what you sell.</li>
</ol>
<p>In Houston? See <a href="/websites">Houston web design</a>. In the trades? We have a page on <a href="/services/contractor-website-design">contractor website design</a>.</p>` },
    ],
    faqs: [
      { q: 'How much does a small business website cost?', a: 'It depends on the number of pages, who writes the words and features such as booking or a store. Our free website cost calculator shows what the U.S. market usually charges. We give you a clear quote after a free 15-minute call.' },
      { q: 'How long does it take to build a small business website?', a: 'A single custom page usually takes 2 to 4 weeks. A home page with about ten more pages usually takes 6 to 10 weeks. Having your photos ready and answering questions quickly keeps it moving.' },
      { q: 'How many pages does a small business website need?', a: 'Enough to give each main service its own page, plus home, about and contact. For many small companies that’s 5 to 12 pages. A focused single page can work if you sell one thing.' },
      { q: 'Can I update the website myself?', a: 'Yes. We build sites your team can edit and show you how. If you’d rather not, our website management plan covers small changes, health checks, updates and backups.' },
      { q: 'Which platform do you use?', a: 'Wix and Wix Studio most often, and WordPress or Shopify when they fit better. We’re a Wix Legend Partner, and we recommend a platform based on what you need to do with it.' },
      { q: 'Do you work with small businesses outside Houston?', a: 'Yes. We’re based in Houston, TX and build websites for small businesses across the United States. We plan, review and launch by phone and video.' },
    ],
    tool: { href: '/website-cost-calculator', label: 'Website cost calculator' },
    related: ['websites', 'seo', 'brand'],
    posts: ['signs-your-website-is-costing-you-leads', 'how-much-does-a-website-cost-in-houston', 'ways-to-use-your-website-to-grow-your-business'],
  },
  {
    slug: 'school-website-design',
    grader: { title: 'Check your school’s website', text: 'See its phone speed, search basics and ease of use. You’ll get a grade and your top fixes in about 30 seconds.' },
    name: 'School Website Design',
    title: 'School Website Design for Preschools & Private Schools',
    description:
      'School website design for preschools, private schools and school organizations: easy tour booking, real photos, clear enrollment steps and pages your office can update.',
    kicker: 'School website design',
    headline: 'Help parents picture <em>their kid there.</em>',
    intro:
      'Parents look at your website at night, long after the office closes. We design sites for preschools, private schools and school organizations that answer their questions and make it easy to book a visit.',
    answer: {
      q: 'What should a school website include?',
      a: 'A school website should show the ages or grades you serve, where you are, what a day looks like and how to visit, all within a tap or two on a phone. Add real photos, tuition or how to ask about it, enrollment steps and dates, staff, a calendar and a clear place for current families. The most important button is the one that books a tour.',
      points: ['Ages, grades and location up front', 'A tour button on every page', 'Real photos, with permission', 'Separate paths for new and current families'],
    },
    check: 'school',
    showcase: {
      title: 'Education work we’ve done',
      lead: 'One preschool with two campuses, and two organizations that help schools stay safe. Parents, principals and districts each needed something different.',
      slugs: ['my-place-early-learning', 'safe-and-sound-schools', 'school-safety-solutions'],
    },
    deliverables: [
      { name: 'Tour booking', text: 'Parents pick a time or ask for one. The request goes to the person who gives the tour.' },
      { name: 'Program pages', text: 'A page for each age group, grade level or campus, so parents find their child’s place fast.' },
      { name: 'Enrollment steps', text: 'What to do, in order, with dates and forms. Fewer calls that start with “Where do I find…?”' },
      { name: 'Photos and virtual tours', text: 'A shot list for your photographer, or help planning a 360° tour parents can take from the couch.' },
      { name: 'A home for current families', text: 'Calendar, lunch menus, closings and forms in one spot, out of the way of new parents.' },
      { name: 'Easy updates', text: 'We show your office how to change dates, staff and news without calling us.' },
    ],
    outcomes: ['More tours booked', 'Fewer calls to the front desk', 'Parents who arrive already sold'],
    sections: [
      { h: 'What parents look for first', art: 'sc-parents', html: `<p>A parent is trying to imagine dropping off the person they love most. Your site has to help them do that:</p>
<ul>
<li><strong>Is it right for my child’s age?</strong> Put ages or grades in the first screen.</li>
<li><strong>Who will be with them?</strong> Show names, faces and a sentence about each teacher.</li>
<li><strong>What is a day like?</strong> Walk through one, from drop-off to pickup.</li>
<li><strong>Are they safe?</strong> Explain check-in, licensing and who can pick up. Keep private security details off the site.</li>
<li><strong>Can we afford it?</strong> List tuition, or tell them how to ask and when they’ll hear back.</li>
<li><strong>Can I see it?</strong> Offer the tour on every page.</li>
</ul>
<p>Most of them will read this on a phone. <a href="#school-check">We’ll look at yours on one too</a>.</p>` },
      { h: 'Preschool, private school or school organization?', art: 'sc-types', html: `<table><thead><tr><th>You are</th><th>Who decides</th><th>What the site leads with</th></tr></thead><tbody>
<tr><td>A preschool or child care center</td><td>A parent, often within weeks</td><td>Ages, location, hours, photos and a tour button</td></tr>
<tr><td>A private school</td><td>A family, over an application season</td><td>What makes you different, a day in the life, dates and how to apply</td></tr>
<tr><td>A nonprofit or company that serves schools</td><td>Principals, districts and boards</td><td>Programs by role, resources, proof and a request form</td></tr>
</tbody></table>
<p>For <a href="/portfolio/my-place-early-learning">My Place Early Learning Centers</a>, we gave each campus its own phone number and tour button, so nobody calls the wrong one. For <a href="/portfolio/safe-and-sound-schools">Safe and Sound Schools</a>, we built a speakers directory event planners can filter.</p>
<p>More on the rest of the job: <a href="/industries/education">marketing for schools and education companies</a>.</p>` },
      { h: 'Make the tour easy to book', art: 'sc-tour', html: `<p>Families who visit get to meet you, and that’s hard to do on a screen. So every page should lead to the tour:</p>
<ol>
<li>Use the same button everywhere, with the same words: “Book a tour.”</li>
<li>Ask for only what you need: a name, a way to reply, the child’s age and a good time.</li>
<li>Say what happens next, and who will call.</li>
<li>Send a reminder the day before, with parking and the front door to use.</li>
</ol>
<p>A <strong>virtual tour</strong> helps the parents who can’t get away from work. It’s a first look, and it gives them a reason to come in person. Want the follow-up to run on its own? See <a href="/services/marketing-automation">marketing automation</a>.</p>` },
      { h: 'Plan it around the school year', art: 'sc-year', html: `<p>A school website goes out of date faster than most. Decide now who changes what, and when:</p>
<ul>
<li><strong>Before enrollment opens:</strong> new dates, tuition, forms and fresh photos.</li>
<li><strong>Spring:</strong> tours, open houses and waitlist news.</li>
<li><strong>Summer:</strong> staff changes, supply lists and the new calendar.</li>
<li><strong>First weeks of school:</strong> drop-off directions and who to call.</li>
<li><strong>Bad weather days:</strong> one spot on the home page for closings.</li>
</ul>
<p>Planning a new site? Launch it well before enrollment opens, not in the middle of it. If nobody in the office has time for updates, we offer <a href="/services/website-maintenance">website maintenance</a>.</p>` },
      { h: 'Accessible, and careful with children’s photos', art: 'sc-access', html: `<p>Some of your parents and grandparents use screen readers, large text or a keyboard instead of a mouse. We check color contrast, picture descriptions, form labels and keyboard use against the <a href="https://www.w3.org/TR/WCAG22/" target="_blank" rel="noopener">Web Content Accessibility Guidelines</a>. Ask your attorney which accessibility and privacy rules apply to your school.</p>
<p>For photos, a few habits help:</p>
<ul>
<li>Get written permission for every child you show, and keep the list current.</li>
<li>Don’t put a child’s full name next to their picture.</li>
<li>Show hands, projects and backs of heads when you’re not sure.</li>
<li>Take a photo down quickly when a family asks.</li>
</ul>` },
    ],
    process: {
      steps: [
        { name: 'Talk', text: 'Free, 15 minutes. Who you serve, when enrollment opens and what parents keep asking.' },
        { name: 'Concept', text: 'We design the home page first, with your photos, so your team can react early.' },
        { name: 'Build', text: 'Program pages, tour booking, enrollment steps and a place for current families.' },
        { name: 'Launch', text: 'We test every form, redirect old pages and show your office how to make changes.' },
      ],
    },
    faqs: [
      { q: 'How much does a school website cost?', a: 'It depends on the number of pages and campuses, the photos and words you have, and tools such as tour booking or online forms. Our free website cost calculator shows typical market ranges, and we give you a clear quote after a free 15-minute call.' },
      { q: 'Do you build websites for preschools and daycares?', a: 'Yes. We built the website, virtual tour, photography and printed materials for My Place Early Learning Centers, a preschool with two campuses in Katy, TX.' },
      { q: 'Do you work with public school districts?', a: 'Our education work so far is for a preschool and for organizations that serve schools. Districts often have their own buying process and platform. If you need a site for a program or foundation, talk to us.' },
      { q: 'Can parents apply or pay tuition on the website?', a: 'They can start there. We can build inquiry and application forms, and link to the enrollment or payment system you already use. Student records should stay in a system made for them.' },
      { q: 'Can our staff update the website?', a: 'Yes. We build it so your office can change dates, staff, news and photos, and we show them how. If you want us to do it, we offer a monthly management plan.' },
      { q: 'When should we start a new school website?', a: 'Count back from the day enrollment opens. A home page with about ten more pages usually takes 6 to 10 weeks, so leave a few extra weeks for photos and approvals.' },
    ],
    tool: { href: '/website-cost-calculator', label: 'Website cost calculator' },
    related: ['websites', 'marketing-automation', 'video-production'],
    posts: ['signs-your-website-is-costing-you-leads', 'google-business-profile-checklist', 'landing-pages-that-convert'],
  },
];
