// Search-result titles and descriptions, kept apart from on-page copy so they can be tuned for Google
// (titles about 60 characters, descriptions about 150-160) without changing what visitors read on the page.
// Keys are production paths. Base.astro uses these when present.
export const SEO: Record<string, { title?: string; description?: string }> = {
  '/': {
    title: 'Because Marketing | Houston Web Design & Marketing Agency',
    description: 'Websites, branding, SEO and lead generation for small and mid-sized businesses. Wix Legend Partner with 200+ sites launched. Based in Houston, TX.',
  },
  '/about': { description: 'Meet founder Brandon Bain and the Houston, TX team behind 200+ websites, $20MM+ raised by clients and the only Happiness Guarantee in marketing.' },
  '/blog': { description: 'Marketing Cheat Codes: plain-talk strategy, sales psychology, reviews and social media advice for small business owners from founder Brandon Bain.' },
  '/brand': {
    title: 'Branding Agency in Houston | Brand & Logo Design | Because Marketing',
    description: 'Houston branding agency: brand strategy, logo design, visual identity and brand guidelines that define what makes you different, applied everywhere.',
  },
  '/free-resources': { description: 'Free marketing tools: ROI, spend, website ROI, social media, SEO and map pack calculators, an AEO score, a channel finder, a strategy guide and a free 15-minute consultation.' },
  '/happiness-guarantee': { description: 'Paid a 50% deposit? Walk away after the website concept and owe nothing more. End a service contract early for half the remaining term, held 12 months as credit toward a new service.' },
  '/marketing-channel-finder': { description: 'Answer nine quick questions and get a ranked plan across SEO, Google Ads, social, email, direct mail and billboards, with a suggested budget split.' },
  '/marketing-roi-calculator': {
    title: 'Marketing ROI Calculator (Free): ROI, ROAS & Break-Even',
    description: 'Free marketing ROI calculator. Enter spend, leads, close rate and margin to see ROI, ROAS, break-even and customer lifetime value, with formulas and worked examples.',
  },
  '/portfolio': { description: 'Case studies from Because Marketing: websites, brands, apps and SEO for Lakeside Floors To Go, Texas Pro Fleet, RohmTek, Bedhead Marketing and more.' },
  '/portfolio/bedhead-marketing': { description: 'Bedhead Marketing is our sister company, focused on building bedding brands. We designed and built its scroll-driven site for mattress industry buyers.' },
  '/portfolio/bednet': {
    title: 'BedNet Industry Network App Case Study | Because Marketing',
    description: 'BedNet is a members-only network for mattress and furniture pros. We built the web app: verified applications, LinkedIn sign-in and member approvals.',
  },
  '/portfolio/coach-laurie-golf': { description: 'A private hours portal for a junior golf program: players and parents log practice, the coach tracks weekly goals, and every semester stays on record.' },
  '/portfolio/cowboy-jack': { description: 'A kid-friendly, parent-approved website for Cowboy Jack: episodes, a merch shop, a rewards program and partner pages in one bright, playful brand.' },
  '/portfolio/isa-handicap-app': { description: 'A handicap app prototype for sports shooting: verified scores, discipline handicaps, a leaderboard, training courses and member profiles for ISA.' },
  '/portfolio/know-your-worth-counseling': { description: 'How Because Marketing runs SEO for Know Your Worth Counseling: statewide telehealth visibility across Texas, service-page structure and local signals.' },
  '/portfolio/lakeside': { description: 'How we rebuilt the homepage for Lakeside Floors To Go, a family-owned Huffman, TX flooring showroom, with a cinematic hero and live sale countdown.' },
  '/portfolio/rohmtek': { description: 'A website redesign for RohmTek, a Houston analytical instrument rental and lab services company, with an instrument finder for every field job.' },
  '/portfolio/school-safety-solutions': { description: 'School Safety Solutions helps K-12 schools with safety assessments, training and support. We built a calm, credible Wix Studio site for school leaders.' },
  '/portfolio/texas-pro-fleet': { description: 'Texas Pro Fleet got a scroll-story website, an industries library, a fleet report builder and a customer portal, built on Wix Studio with Velo code.' },
  '/portfolio/truly-guided-plumbing': { description: 'A website for Truly Guided Plumbing, a family-owned Greater Houston plumber: emergency help up front, every service explained and easy online booking.' },
  '/portfolio/xtreme-living': { description: 'An immersive dark-luxury website for Xtreme Luxury Living’s self-funded rental program: architectural storytelling and an eligibility flow.' },
  '/project-submit-form': { description: 'Tell us about your project: websites, branding, lead generation, social media or pitch decks. We reply within one business day. Houston, TX.' },
  '/services': {
    title: 'Marketing Services: Web, Branding & SEO | Because Marketing',
    description: 'Website design, branding, app development, SEO and lead generation, social media, automation, pitch decks, sales training and video for small business.',
  },
  '/services/app-development': {
    title: 'Custom Web App Development | Because Marketing',
    description: 'Custom web apps built right: member portals, private networks, dashboards, booking and quoting tools, with sign-in, approvals and integrations.',
  },
  '/services/lead-generation': { description: 'Get found and turn clicks into clients with measurable lead generation: local SEO, Google Business, paid ads, landing pages and call tracking.' },
  '/services/marketing-automation': { description: 'Follow-up that never forgets: email drip campaigns, CRM workflows, lead routing and reporting so your marketing runs consistently and measurably.' },
  '/services/sales-training': {
    title: 'Sales Training for Small Business | Because Marketing',
    description: 'Turn more leads into customers with proven scripts, a clear sales process, objection handling, CRM habits and ongoing coaching for your team.',
  },
  '/services/social-media-marketing': { description: 'Social media that pays off: on-brand content, community management and ads across Facebook, Instagram, LinkedIn, TikTok and YouTube.' },
  '/services/video-production': { title: 'Houston Video Production Company | Because Marketing', description: 'Houston video production for websites, ads and social: brand films, testimonials, product films, short-form video and 3D product renderings that win calls and sales.' },
  '/site-design-estimator': { title: 'Website Estimator: Cost Ranges & Website ROI Calculator', description: 'Free website estimator: see typical website cost ranges, then estimate what your site earns today and what a redesign could add in leads and revenue.' },
  '/site-features': { description: 'What goes into every Because Marketing website: custom, interactive, fast, built to rank and built to sell, at 30–40% less than comparable agencies.' },
  '/social-media-management-estimator': {
    title: 'Social Media Time & Cost Calculator | Because Marketing',
    description: 'See how many hours a month your business spends on social media and what that time really costs, based on platforms, posting and your hourly value.',
  },
  '/seo-traffic-value-calculator': { description: 'Free SEO calculator: see the visitors, leads and revenue a higher Google ranking brings, adjusted for AI Overviews, and what that traffic would cost in Google Ads.' },
  '/aeo-readiness-score': { description: 'Free AEO readiness score: see how likely ChatGPT, Google AI Overviews and Perplexity are to cite your business, with your top fixes.' },
  '/local-map-pack-calculator': { description: 'Free local map pack calculator: the calls and revenue a top 3 Google Maps spot brings, and the reviews it takes to get there.' },
  '/spend-calculator': { title: 'Marketing Budget Calculator: How Much to Spend on Marketing', description: 'How much should you spend on marketing? Estimate a budget from revenue, growth goals, competition and business age, with a suggested channel split.' },
  '/post/what-does-a-marketing-consultant-do': {
    title: 'Marketing Consultant: What They Do, Cost & When to Hire',
    description: 'What a marketing consultant does, what one costs, the questions to ask before you hire and when you don’t need one. A plain guide for small business owners.',
  },
  '/post/small-business-marketing-packages': {
    title: 'Marketing Package Pricing: What Small Businesses Pay For',
    description: 'How small business marketing packages are priced, what each level usually includes, what to ask before you sign and the red flags to avoid.',
  },
  '/post/website-redesign-seo-checklist': {
    title: 'Website Redesign SEO Checklist (Free & Printable)',
    description: 'Free website redesign SEO checklist you can tick off and print: URL mapping, 301 redirects, content, launch day and the first month, so you keep your Google rankings.',
  },
  '/shop/marketing-strategy-guide': { description: 'Get the free Because Marketing strategy guide: how we plan budgets, pick channels, build websites that sell and measure marketing ROI.' },
  '/websites': {
    title: 'Houston Web Design Company | Small Business Websites | Because Marketing',
    description: 'Houston web design for small businesses: custom Wix, WordPress and Shopify websites that rank on Google and turn visitors into calls. Wix Legend Partner, 200+ sites launched.',
  },
};
