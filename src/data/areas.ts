// Greater Houston service-area pages at /<slug>-marketing-agency (hub at /houston-areas-we-serve).
// Rules: every page must be about its own place (Google treats near-copies as doorway pages), the business stays
// "based in Houston, TX" (never imply an office in each area), no invented clients or results, and only facts we can stand behind.
// They are left out of the menu and footer on purpose; Google finds them through the sitemap, the hub and each other.
// Katy has its own page (src/pages/katy-marketing-agency.astro).

export type AreaPage = {
  slug: string;
  name: string;
  /** Short label for the map. */
  pin?: string;
  county: string;
  lat: number;
  lng: number;
  zips: string[];
  title: string;
  description: string;
  headline: string;
  lead: string;
  answer: string;
  /** What makes the place itself different. */
  local: { h: string; html: string }[];
  /** Local SEO in this place. Only for areas where people search for it; write each one from scratch. */
  seo?: { h: string; html: string };
  /** How we help businesses there. */
  plays: { name: string; text: string; href: string }[];
  /** A campaign that would only make sense in this place. */
  idea: { name: string; text: string; steps: string[] };
  /** Example searches a customer there might type. */
  searches: string[];
  faqs: { q: string; a: string }[];
  near: string[];
  industries: string[];
  posts: string[];
  work: string[];
};

const seo = '/services/seo', web = '/websites', ads = '/services/paid-advertising', social = '/services/social-media-marketing',
  content = '/services/content-marketing', email = '/services/email-marketing', video = '/services/video-production', brand = '/brand',
  leads = '/services/lead-generation', decks = '/services/pitch-decks-sales-materials', consult = '/services/marketing-consulting',
  auto = '/services/marketing-automation', ai = '/services/ai-search-optimization', redo = '/services/website-redesign', apps = '/services/app-development';

export const AREAS: AreaPage[] = [
  {
    slug: 'pearland', name: 'Pearland', county: 'Brazoria County', lat: 29.563, lng: -95.286, zips: ['77581', '77584', '77588'],
    title: 'Pearland SEO & Marketing Agency | Because Marketing',
    description: 'Marketing for Pearland, TX businesses: local SEO, websites, Google Ads and social media for Shadow Creek Ranch, Silverlake, Broadway and the 288 corridor.',
    headline: 'Pearland grew up fast. <em>Your marketing should too.</em>',
    lead: 'Websites, SEO and ads for businesses from Old Townsite to Shadow Creek Ranch, from a Houston team that knows Broadway is a very long street.',
    answer: 'Because Marketing helps Pearland businesses get found and chosen with local SEO, Google Business Profile work, fast websites, Google Ads and social media. We are based in Houston and serve Pearland on both sides of town, from the 288 corridor in 77584 to the original townsite in 77581.',
    local: [
      { h: 'One city, two very different customers', html: '<p>Pearland began as a railroad siding in 1882 and was platted as “Pear-Land” in 1894. Then Highway 288 opened in 1984, and the west side filled in with master-planned neighborhoods. By the 2020 census the city had 125,828 people, up from 91,252 ten years earlier.</p><p>That history still shapes how people buy. East of the tracks, near Highway 35 and Broadway, many customers have known the same shops for decades. Out in Shadow Creek Ranch, plenty of buyers are commuters who choose a dentist or a plumber on a phone, after work, from three search results. The same business often needs a different message for each side.</p>' },
      { h: 'A medical and manufacturing town in its own right', html: '<p>Pearland is a straight drive down 288 from the Texas Medical Center, and it has built its own base of healthcare, life sciences and manufacturing employers around the Lower Kirby district. For a B2B supplier, that means buyers who check your website before they return your call. For a clinic or a restaurant, it means shift workers who search at odd hours and need to see your real hours, not last year’s.</p>' },
    ],
    seo: {
      h: 'SEO in Pearland',
      html: `<p>Pearland is long and narrow for search. Google leans on distance when it picks the three businesses on the map, so a shop near the old townsite and one in Shadow Creek Ranch can see different results for the same words. We check where you show up on both sides of town before we change anything.</p>
<table><thead><tr><th>What we work on</th><th>Why it matters in Pearland</th></tr></thead><tbody>
<tr><td>One strong page per service</td><td>“AC repair Pearland” and “orthodontist Shadow Creek Ranch” are different searches and need different pages</td></tr>
<tr><td><a href="/post/google-business-profile-checklist">Google Business Profile</a></td><td>Correct evening hours and categories catch 288 commuters searching after work</td></tr>
<tr><td>Reviews that name the job</td><td>A review that mentions the service and the neighborhood helps the next customer choose</td></tr>
<tr><td>Listings that agree</td><td>Broadway is also FM 518, so addresses get written two ways. Pick one and use it everywhere</td></tr>
</tbody></table>
<p>Read how the work is priced and planned on our <a href="/services/seo">Houston SEO services</a> page.</p>`,
    },
    plays: [
      { name: 'Own the Broadway corridor', text: 'FM 518 carries much of the city’s retail. We set up your Google profile, categories, photos and reviews so you show up for people already driving it.', href: seo },
      { name: 'Websites for 288 commuters', text: 'Pages that load quickly on a phone, with tap-to-call, booking and evening hours up top.', href: web },
      { name: 'Ads split east and west', text: 'Separate Google Ads for 77581 and 77584, so you can see which side of town pays you back.', href: ads },
      { name: 'Lower Kirby B2B materials', text: 'Capability pages, line cards and decks for suppliers and manufacturers who sell to engineers.', href: decks },
    ],
    idea: { name: 'The “both sides of 288” test', text: 'Pearland customers rarely cross town for an everyday service. Find out where yours really come from before you spend on ads.', steps: ['Build one page for west Pearland and one for the original townsite, each with its own photos and reviews.', 'Run the same small ad budget to both for 30 days.', 'Track calls separately and move the money to the side that books.'] },
    searches: ['orthodontist shadow creek ranch', 'ac repair pearland tx', 'restaurants on broadway pearland', 'pediatrician 77584'],
    faqs: [
      { q: 'Do you serve both east and west Pearland?', a: 'Yes. We work with businesses across 77581 and 77584, including Shadow Creek Ranch, Silverlake and the area around the original townsite, plus neighbors in Friendswood, Manvel and south Houston.' },
      { q: 'Can a Pearland business rank in Houston searches too?', a: 'Often, for the south side of Houston. Google weighs distance heavily in map results, so we would start with Pearland itself, then build service pages for the nearby areas you actually travel to.' },
      { q: 'Do you work with medical practices in Pearland?', a: 'Yes. We build healthcare websites and local SEO with clear service pages, provider profiles and online booking, and we keep patient information out of marketing tools that shouldn’t have it.' },
    ],
    near: ['friendswood', 'league-city', 'missouri-city', 'pasadena'], industries: ['therapists-healthcare', 'home-services', 'b2b-industrial'],
    posts: ['google-business-profile-checklist', 'signs-your-website-is-costing-you-leads', 'google-ads-management-cost'], work: ['truly-guided-plumbing', 'rohmtek', 'know-your-worth-counseling'],
  },
  {
    slug: 'sugar-land', name: 'Sugar Land', county: 'Fort Bend County', lat: 29.62, lng: -95.635, zips: ['77478', '77479', '77498'],
    title: 'Sugar Land SEO & Marketing Agency | Because Marketing',
    description: 'Marketing agency serving Sugar Land, TX: SEO, website design, Google Ads and sales materials for practices, firms and retailers in Fort Bend County.',
    headline: 'Refined marketing for <em>Sugar Land.</em>',
    lead: 'SEO, websites and brand work for practices, firms and shops in a city where customers do their homework before they call.',
    answer: 'Because Marketing is a Houston-based agency that helps Sugar Land businesses win local search, look the part online and turn visits into appointments. We handle SEO, website design, Google Ads, branding and sales materials for medical practices, professional firms, restaurants and retailers across 77478, 77479 and 77498.',
    local: [
      { h: 'The city that sugar built', html: '<p>Sugar Land’s name is literal. A sugar mill went up here in 1843, it grew into the Imperial Sugar refinery, and sugar was made on the site until 2003. The brick Char House still stands as the landmark most people picture when they think of the old company town.</p><p>Few cities have a brand story that clear. It is a good lesson for a local business: people remember one specific thing about you, so choose it on purpose.</p>' },
      { h: 'Careful buyers, crowded categories', html: '<p>Today the city’s largest private employer is a hospital, Houston Methodist Sugar Land, and healthcare makes up a large share of local jobs. Around it sit dentists, specialists, law offices, tutoring centers, financial advisors and restaurants, often several in the same shopping center.</p><p>When a customer can compare six good options within a mile, the winner is usually the one with the clearest website, the best recent reviews and an easy way to book. Fort Bend County is also one of the most diverse counties in the country, so we ask early whether a second or third language would help your customers.</p>' },
    ],
    seo: {
      h: 'SEO in Sugar Land, where buyers compare',
      html: `<p>In a city full of specialists, being listed isn’t enough. People open three or four sites, read the reviews and then decide. Good SEO here gets you onto that short list and gives them a reason to stop looking.</p>
<table><thead><tr><th>When a customer asks</th><th>Your site should have</th></tr></thead><tbody>
<tr><td>“Do they handle my exact problem?”</td><td>A page for each specialty, not one long list of services</td></tr>
<tr><td>“Who would I be seeing?”</td><td>Real profiles with training, photos and languages spoken</td></tr>
<tr><td>“Do other people trust them?”</td><td>Recent reviews, answered politely, including the bad ones</td></tr>
<tr><td>“Can I book now?”</td><td>Online scheduling or a phone number at the top of every page</td></tr>
</tbody></table>
<p>If many of your customers read another language at home, properly translated pages can also reach searches your competitors ignore. More on how we work: <a href="/services/seo">Houston SEO services</a> and <a href="/post/how-much-does-seo-cost">what SEO costs</a>.</p>`,
    },
    plays: [
      { name: 'Websites that earn trust', text: 'Clear credentials, real photos, plain-language service pages and online booking for practices and firms.', href: web },
      { name: 'SEO for crowded categories', text: 'A page for each service you offer, built around the questions Sugar Land patients and clients ask.', href: seo },
      { name: 'Brand refreshes', text: 'A logo and look that hold their own next to national names at Town Square and First Colony.', href: brand },
      { name: 'Decks and proposals', text: 'Pitch and sales materials for firms selling to the corporate offices along US 59 and Highway 6.', href: decks },
    ],
    idea: { name: 'The event-night plan', text: 'Smart Financial Centre concerts and Space Cowboys games at Constellation Field bring in people who don’t live nearby. Restaurants and shops can plan for them.', steps: ['Put the season’s big dates on your content calendar.', 'Run a small mobile ad around the venue a few hours before doors open.', 'Give those visitors a reason to come back on a quiet Tuesday.'] },
    searches: ['best dentist in sugar land', 'estate planning attorney 77479', 'sugar land town square dinner', 'math tutoring near first colony'],
    faqs: [
      { q: 'Is Because Marketing based in Sugar Land?', a: 'We’re based in Houston and serve Sugar Land in person and over video. Fort Bend County is one of the areas we work in most often.' },
      { q: 'What kind of Sugar Land businesses do you help?', a: 'Medical and dental practices, professional services, home services, restaurants, retail and B2B companies. The common thread is that their customers compare options online first.' },
      { q: 'Can you make a multilingual website?', a: 'Yes. We can build sites with more than one language. We recommend having a fluent speaker on your team review the wording before it goes live.' },
    ],
    near: ['missouri-city', 'richmond-rosenberg', 'bellaire-west-university', 'energy-corridor'], industries: ['therapists-healthcare', 'retail-showrooms', 'b2b-industrial'],
    posts: ['brand-identity-more-than-a-logo', 'get-reviews-like-now', 'how-much-does-a-website-cost-in-houston'], work: ['know-your-worth-counseling', 'rohmtek', 'school-safety-solutions'],
  },
  {
    slug: 'conroe', name: 'Conroe', county: 'Montgomery County', lat: 30.312, lng: -95.456, zips: ['77301', '77302', '77303', '77304', '77306', '77384', '77385'],
    title: 'Conroe Marketing Agency | SEO & Web Design in Conroe, TX',
    description: 'Marketing for Conroe, TX and Lake Conroe businesses: local SEO, websites, ads and video for trades, builders, marinas, shops and downtown venues.',
    headline: 'Conroe is booming. <em>Be the name newcomers find.</em>',
    lead: 'Local SEO, websites and ads for a city that keeps adding rooftops, plus a lake that fills up every summer.',
    answer: 'Because Marketing helps Conroe and Lake Conroe businesses reach new residents and weekend visitors with local SEO, Google Business Profile work, websites, ads and video. We are a Houston agency serving Montgomery County, with plans built around Conroe’s growth and its lake season.',
    local: [
      { h: 'From sawmill to boomtown, twice', html: '<p>Conroe is named for Isaac Conroe, who opened a sawmill here in 1881. Fifty years later George Strake struck oil, and the Conroe field became, for a time, one of the largest in the world.</p><p>The second boom is people. The Census Bureau named Conroe the fastest-growing large city in the country in 2016, and its population has since passed 100,000. For a local business, every new subdivision is a few hundred households with no plumber, no dentist and no favorite taco place yet.</p>' },
      { h: 'Three markets in one', html: '<p>Downtown has the Crighton Theatre, live music and a walkable square. Lake Conroe has marinas, rentals, boat repair and second homes. And along I-45 and Loop 336 you find the everyday mix of builders, clinics, trades and industrial firms, including those at Conroe Park North.</p><p>Each group searches differently. Lake visitors plan on a Thursday night. Homeowners search the moment something breaks. Industrial buyers want specs and a quote form. We build for the one you serve.</p>' },
    ],
    plays: [
      { name: 'Reach new-build neighborhoods', text: 'Service-area pages and ads aimed at the subdivisions going up now, before habits form.', href: seo },
      { name: 'Lake season campaigns', text: 'Social, video and search ads that start before Memorial Day instead of after it.', href: ads },
      { name: 'Contractor websites', text: 'Before-and-after galleries, financing details and a quote form that texts you right away.', href: web },
      { name: 'Follow-up that runs itself', text: 'Automatic replies and reminders, so a lead that arrives while you’re on a roof still hears back.', href: auto },
    ],
    idea: { name: 'The new-neighbor welcome', text: 'In a city growing this quickly, the first business to say hello often keeps the customer.', steps: ['Pick the three newest communities within 15 minutes of you.', 'Make a simple “new to Conroe?” page with an offer and a checklist people will save.', 'Point local ads, mailers and your Google posts at that page.'] },
    searches: ['roofers in conroe tx', 'boat repair lake conroe', 'new patient dentist 77304', 'things to do downtown conroe'],
    faqs: [
      { q: 'Do you work with Lake Conroe and Montgomery businesses?', a: 'Yes. We serve Conroe, Lake Conroe, Montgomery, Willis and the communities along I-45, in person and over video.' },
      { q: 'When should a lake business start its summer marketing?', a: 'SEO work should start in the fall or winter, because rankings take months. Ads and social can ramp up in March and April, ahead of spring weekends and Memorial Day.' },
      { q: 'I’m a one-truck contractor. Is this too big for me?', a: 'No. We often start small: a tuned Google profile, a simple site and a way to ask every customer for a review. You add more when it pays for itself.' },
    ],
    near: ['the-woodlands', 'spring', 'tomball', 'kingwood'], industries: ['home-builders-remodelers', 'home-services', 'real-estate'],
    posts: ['how-to-start-marketing-a-new-business', 'speed-to-lead-lead-response-time', 'local-seo-for-plumbers-and-home-service-businesses'], work: ['truly-guided-plumbing', 'texas-pro-fleet', 'xtreme-living'],
  },
  {
    slug: 'spring', name: 'Spring', county: 'Harris County', lat: 30.08, lng: -95.417, zips: ['77373', '77379', '77386', '77388', '77389'],
    title: 'Spring, TX Marketing Agency | Local SEO & Web Design',
    description: 'Marketing agency for Spring, TX: local SEO, websites and social media for Old Town Spring shops, Klein services and companies near City Place.',
    headline: 'Old Town charm. <em>New-town competition.</em>',
    lead: 'Marketing for Spring businesses, whether you run a gift shop near the tracks or sell services to the corporate campuses up the road.',
    answer: 'Because Marketing serves Spring, TX with local SEO, websites, social media and ads. As a Houston-based agency, we help Old Town Spring shops, Klein-area services and B2B firms near City Place get found by the right customers, including the hard part: ranking for a town whose name is also a season.',
    local: [
      { h: 'A railroad town that reinvented itself', html: '<p>Spring was platted by the Houston and Great Northern Railroad in 1873 and boomed when the rail yard arrived in the early 1900s. When the yard moved to Houston in 1923, the town emptied out. Decades later, merchants restored the old houses, and Old Town Spring became the shopping village it is now, with well over 100 small businesses.</p><p>A few minutes away, City Place is a different world: ExxonMobil’s headquarters campus, HP and other large offices, with new restaurants and apartments around them.</p>' },
      { h: 'The “spring” problem in search', html: '<p>Type “spring cleaning” or “spring sale” and Google has to guess whether you mean a place or a time of year. Businesses here lose traffic to that confusion. The fix is precise wording: “Spring, TX” in titles, zip codes on the page, neighborhood names such as Klein, Gleannloch Farms and Old Town, and a Google profile that backs all of it up.</p>' },
    ],
    plays: [
      { name: 'SEO that says Spring, TX', text: 'Titles, pages and business data written so Google and AI assistants know you mean the town.', href: seo },
      { name: 'Old Town shops, online too', text: 'Simple online stores and event pages so weekend visitors can buy again from home.', href: web },
      { name: 'Social people plan around', text: 'Posts and short video for market weekends, holidays and new arrivals.', href: social },
      { name: 'City Place B2B', text: 'Websites and proposals that hold up when a corporate buyer checks you out.', href: decks },
    ],
    idea: { name: 'Turn day-trippers into regulars', text: 'Old Town draws visitors who may come twice a year. Their email address is worth more than their one purchase.', steps: ['Offer something small at the register in exchange for an email.', 'Send one friendly note before each festival weekend, with parking tips and what’s new.', 'Link to a few items they can order without the drive.'] },
    searches: ['gift shops old town spring', 'plumber spring tx 77379', 'lunch near city place spring', 'klein tx family dentist'],
    faqs: [
      { q: 'Why is it hard to rank for searches with “Spring” in them?', a: 'Because Google also sees the season. We solve it with consistent “Spring, TX” wording, neighborhood and zip code references, local business schema and a complete Google Business Profile.' },
      { q: 'Do you cover Klein and north Harris County?', a: 'Yes. We work across Spring, Klein, Champions and the communities up to The Woodlands.' },
      { q: 'Can you help a small shop in Old Town Spring?', a: 'Yes. A small shop usually needs three things first: a strong Google profile with current hours, a simple website that shows what you sell, and a steady habit of short social posts.' },
    ],
    near: ['the-woodlands', 'tomball', 'humble-atascocita', 'conroe'], industries: ['retail-showrooms', 'home-services', 'ecommerce-shopify'],
    posts: ['what-is-seo-small-business-guide', 'email-marketing-for-small-business', 'best-social-media-platforms-for-small-business'], work: ['cowboy-jack', 'truly-guided-plumbing', 'rohmtek'],
  },
  {
    slug: 'the-woodlands', name: 'The Woodlands', pin: 'Woodlands', county: 'Montgomery County', lat: 30.166, lng: -95.462, zips: ['77380', '77381', '77382', '77384', '77385', '77389'],
    title: 'The Woodlands SEO & Marketing Agency | Because Marketing',
    description: 'Marketing agency serving The Woodlands, TX: website design, SEO, branding, video and Google Ads for firms, practices, retailers and energy companies.',
    headline: 'Stand out <em>among the trees.</em>',
    lead: 'In The Woodlands your sign has to be modest. Your website doesn’t. We build brands, sites and search results that people notice.',
    answer: 'Because Marketing helps businesses in The Woodlands, TX stand out with website design, SEO, branding, video and Google Ads. We are based in Houston and serve companies across the villages, Town Center, Hughes Landing and the Research Forest corridor.',
    local: [
      { h: 'A town designed on purpose', html: '<p>George Mitchell opened The Woodlands in 1974 as a planned community that would keep the forest. It worked: 114,436 people lived in the township at the 2020 census, spread over nine villages, with a Waterway, Market Street and The Cynthia Woods Mitchell Pavilion at the center.</p><p>The same planning keeps buildings behind trees and signs small. It’s lovely to live in and tough on a business that depends on being seen from the road. Here, the search result is the storefront.</p>' },
      { h: 'High standards, short patience', html: '<p>Major local employers include hospitals, schools and energy and chemical companies, with about 40,000 jobs at the larger non-retail employers alone. Buyers are often professionals who judge a company by how well its website works. A dated site or a stock photo costs you more here than it would elsewhere.</p><p>That is why we usually start with brand and website, then add SEO and ads once the destination is worth the click.</p>' },
    ],
    seo: {
      h: 'SEO for The Woodlands',
      html: `<p>Trees hide your building, so your search result has to do the pointing. There’s also a wrinkle in the name. Customers type “The Woodlands,” “Woodlands TX” and village names, and some addresses nearby are written as Spring or Conroe. Google needs to see that they all lead to you.</p>
<ol>
<li><strong>Settle the address.</strong> Your website, Google profile and listings should show the same address, spelled the same way.</li>
<li><strong>Use the names people use.</strong> Mention your village, Town Center or Hughes Landing where it helps someone find the door, not in a long list at the bottom of the page.</li>
<li><strong>Write for professionals.</strong> Engineers, physicians and executives skim. Short answers, clear credentials and quick pages beat clever copy.</li>
<li><strong>Think past the township.</strong> Firms that sell to energy and chemical companies need pages for what those buyers search, which may have nothing to do with location. See our <a href="/industries/b2b-industrial">industrial marketing</a> page.</li>
</ol>
<p>Our <a href="/services/seo">SEO services</a> page explains costs, the first 90 days and how to choose a company.</p>`,
    },
    plays: [
      { name: 'Websites that match the zip code', text: 'Custom, fast and polished, for firms and practices whose clients expect it.', href: web },
      { name: 'Brand and logo design', text: 'A clear identity that works on a small sign, a phone screen and a boardroom slide.', href: brand },
      { name: 'Village-level SEO', text: 'Content that mentions the places people really say: Creekside, Sterling Ridge, Alden Bridge, Town Center.', href: seo },
      { name: 'Video and 3D', text: 'Short brand films and product renderings that explain technical work simply.', href: video },
    ],
    idea: { name: 'The hidden-storefront fix', text: 'If drivers can’t see you from the road, make sure they never have to look.', steps: ['Film a 20-second “how to find us” clip from the nearest main road to your door.', 'Add it to your Google profile and contact page, with parking and landmark notes.', 'Use the same landmarks in your ads and review replies.'] },
    searches: ['med spa the woodlands tx', 'wealth advisor near town center', 'creekside village pediatric dentist', 'web design the woodlands'],
    faqs: [
      { q: 'Do you have an office in The Woodlands?', a: 'No. We’re based in Houston and serve The Woodlands in person and over video. Most projects run on short calls, with visits for photo, video or planning days.' },
      { q: 'Do sign rules in The Woodlands affect marketing?', a: 'They can. Local covenants and standards limit many signs, so check the current rules for your property. Whatever they allow, strong search results and maps listings make up for what drivers can’t see.' },
      { q: 'Do you work with energy and technical companies?', a: 'Yes. We’ve built sites and sales materials for industrial and technical companies, including RohmTek, a Houston analytical instrument company.' },
    ],
    near: ['spring', 'conroe', 'tomball', 'kingwood'], industries: ['therapists-healthcare', 'b2b-industrial', 'real-estate'],
    posts: ['what-does-a-branding-agency-do', 'how-much-does-a-website-cost-in-houston', '3d-product-rendering-vs-photography'], work: ['rohmtek', 'xtreme-living', 'know-your-worth-counseling'],
  },
  {
    slug: 'river-oaks', name: 'River Oaks', county: 'Inner Loop Houston', lat: 29.754, lng: -95.433, zips: ['77019', '77027'],
    title: 'River Oaks Marketing Agency | Luxury Branding, Houston TX',
    description: 'Marketing and branding for River Oaks, Houston: refined websites, SEO, video and social for boutiques, designers, realtors, medspas and private practices.',
    headline: 'Quiet confidence, <em>loud results.</em>',
    lead: 'Brand, web and search work for the boutiques, designers, advisors and practices that serve Houston’s most particular clients.',
    answer: 'Because Marketing creates websites, branding, SEO and social media for River Oaks businesses that sell on taste and trust: designers, realtors, boutiques, medspas, builders and private practices. We are a Houston agency, and we keep luxury marketing simple, elegant and measurable.',
    local: [
      { h: 'A neighborhood that set the standard', html: '<p>Will and Mike Hogg and Hugh Potter began building River Oaks in the 1920s, and its planning became a model for neighborhoods around the country. Bayou Bend, the family home completed in the late 1920s, is now part of the Museum of Fine Arts, Houston, and its gardens are among the city’s best known.</p><p>River Oaks Shopping Center opened in 1937 as one of the first of its kind, and River Oaks District added a new generation of luxury names a short drive away. Taste is the local language.</p>' },
      { h: 'Luxury clients check, then call', html: '<p>High-end work still spreads by referral, but the referral now gets looked up. In about ten seconds a prospective client sees your website, your photography and your reviews, and decides whether the introduction was right.</p><p>So we put our effort there: restrained design, original photography, few words, and search results that show your name exactly as you want it seen. No pop-ups. No countdown timers.</p>' },
    ],
    plays: [
      { name: 'Portfolio-first websites', text: 'Large images, quiet type and a private inquiry form for designers, builders and galleries.', href: web },
      { name: 'Brand identity', text: 'Logos, type and print pieces that look right on heavy paper and on a phone.', href: brand },
      { name: 'Your name in search', text: 'We tidy what appears when a referred client looks you up, in Google and in AI answers.', href: ai },
      { name: 'Film and social', text: 'Short, beautifully shot clips of the work, the space and the people behind it.', href: video },
    ],
    idea: { name: 'The referral landing page', text: 'When most clients arrive by introduction, give the person who sends them something worth forwarding.', steps: ['Create one private-feeling page with three projects and a personal note.', 'Give the link to architects, realtors and past clients who refer you.', 'Track visits, so you know whose introductions turn into work.'] },
    searches: ['interior designer river oaks', 'river oaks realtor', 'medspa near river oaks district', 'custom home builder 77019'],
    faqs: [
      { q: 'What makes marketing for River Oaks different?', a: 'Volume matters less than fit. We focus on presentation, reputation and a small number of right-fit inquiries, rather than cheap clicks.' },
      { q: 'Can you keep client names and addresses private?', a: 'Yes. We can present projects without names, addresses or identifying details, and we get your approval on every image before it is published.' },
      { q: 'Have you done luxury work before?', a: 'Yes. Our Xtreme Luxury Living case study shows an immersive, dark-luxury website we designed for a Houston real estate program.' },
    ],
    near: ['montrose', 'galleria-uptown', 'houston-heights', 'bellaire-west-university'], industries: ['real-estate', 'consumer-brands', 'home-builders-remodelers'],
    posts: ['brand-identity-more-than-a-logo', 'how-much-does-a-logo-cost', 'how-to-show-up-in-ai-overviews-and-chatgpt'], work: ['xtreme-living', 'bedhead-marketing', 'know-your-worth-counseling'],
  },
  {
    slug: 'cypress', name: 'Cypress', county: 'Northwest Harris County', lat: 29.969, lng: -95.697, zips: ['77429', '77433'],
    title: 'Cypress, TX Marketing Agency | SEO & Web Design, Cy-Fair',
    description: 'Marketing agency for Cypress, TX and Cy-Fair: local SEO, websites, Google Ads and social media for Bridgeland, Towne Lake and the US 290 corridor.',
    headline: 'No city hall. <em>Plenty of customers.</em>',
    lead: 'Cypress isn’t officially a city, so nobody hands you a downtown. We help Cy-Fair businesses build their own following instead.',
    answer: 'Because Marketing helps Cypress, TX businesses get found across Cy-Fair with local SEO, websites, Google Ads and social media. We are based in Houston, serve Cypress in person, and build plans around how families in Bridgeland, Towne Lake, Fairfield and Coles Crossing really search.',
    local: [
      { h: 'A big place without borders', html: '<p>Cypress is an unincorporated part of Harris County, about 24 miles northwest of downtown along US 290. German families settled here in the 1840s, and you still drive their names on Huffmeister and Telge roads. It stayed mostly rural until master-planned communities arrived in the 1990s.</p><p>Since there’s no city limit, “Cypress” means different things to different people, and Google sometimes shows Houston, Tomball or Katy businesses to someone standing in Towne Lake. Clear location signals on your site and profile matter more here than in a city with a border.</p>' },
      { h: 'Growth is moving west', html: '<p>The Grand Parkway shifted the center of gravity toward 77433. Bridgeland had about 17,000 residents in 2023, and its developer expects around 70,000 when it’s finished, with new retail opening alongside. Businesses that build search visibility there now will be the established names later.</p><p>These are family neighborhoods, and recommendations travel quickly through schools, teams and community groups. Good reviews are the online version of that conversation.</p>' },
    ],
    plays: [
      { name: 'Community-by-community SEO', text: 'Useful pages for the master-planned neighborhoods you serve, not one vague “Houston area” page.', href: seo },
      { name: 'Family-friendly websites', text: 'Prices, hours, age ranges and booking where a busy parent can find them.', href: web },
      { name: 'Review habits', text: 'A simple text after each visit that invites every family to leave a review.', href: leads },
      { name: 'Local social', text: 'Posts about schools, seasons and people in Cy-Fair, not generic stock tips.', href: social },
    ],
    idea: { name: 'The school-calendar plan', text: 'Life in Cy-Fair runs on the school year. Your marketing can run on it too.', steps: ['Mark back-to-school, breaks, sports seasons and summer on one calendar.', 'Match an offer to each: checkups in July, tutoring in October, camps in February.', 'Schedule the posts, emails and ads a month ahead of each date.'] },
    searches: ['swim lessons bridgeland cypress', 'cypress tx hvac company', 'towne lake restaurants', 'pediatric dentist 77433'],
    faqs: [
      { q: 'Is Cypress, TX a city?', a: 'No. It is an unincorporated community in Harris County. For marketing, that means your website and Google profile have to make your service area clear, because there is no city boundary to do it for you.' },
      { q: 'Which parts of Cy-Fair do you serve?', a: 'All of it, including 77429 and 77433, Bridgeland, Towne Lake, Fairfield, Coles Crossing and the US 290 corridor toward Jersey Village and Waller.' },
      { q: 'What is the best first step for a new Cypress business?', a: 'Set up and verify your Google Business Profile, collect your first ten honest reviews, and launch a small website that names the neighborhoods you serve. Then test ads.' },
    ],
    near: ['tomball', 'energy-corridor', 'memorial', 'spring'], industries: ['home-services', 'therapists-healthcare', 'retail-showrooms'],
    posts: ['get-reviews-like-now', 'google-business-profile-checklist', 'marketing-ideas-for-small-business'], work: ['coach-laurie-golf', 'truly-guided-plumbing', 'cowboy-jack'],
  },
  {
    slug: 'tomball', name: 'Tomball', county: 'Harris County', lat: 30.097, lng: -95.616, zips: ['77375', '77377'],
    title: 'Tomball Marketing Agency | SEO & Web Design in Tomball, TX',
    description: 'Marketing for Tomball, TX businesses: local SEO, websites, event promotion and ads for Old Town shops, trades, clinics and companies along SH 249.',
    headline: 'Small-town handshake. <em>Big-league marketing.</em>',
    lead: 'Websites, SEO and event campaigns for a town that fills Main Street every time there’s a festival.',
    answer: 'Because Marketing helps Tomball, TX businesses get more from local search, festival crowds and the growth along SH 249. Our Houston-based team handles websites, SEO, Google Ads, social media and event promotion for Old Town shops, trades, clinics and industrial firms.',
    local: [
      { h: 'Named for a man who brought the train', html: '<p>The town took its name in 1907 from Thomas Henry Ball, the attorney who helped bring the railroad through. In 1933 oil was discovered, and Tomball made a famous deal: Humble Oil got drilling rights, and residents got free water and natural gas. It lasted until 1988.</p><p>That’s one of the best customer offers in Texas history. Simple, generous and easy to repeat to a neighbor, which is what we look for when we write yours.</p>' },
      { h: 'Old Town by weekend, 249 by weekday', html: '<p>The restored depot anchors Old Town, and events such as the spring German Heritage Festival and the December German Christmas Market bring in large crowds from all over the region. On weekdays, the business is along SH 249: medical offices, builders, suppliers and services for the neighborhoods filling in around town.</p><p>A Tomball business needs both plans. One turns a crowd into customers over a weekend. The other keeps the phone ringing in February.</p>' },
    ],
    plays: [
      { name: 'Festival-weekend campaigns', text: 'Event pages, social countdowns and local ads timed to the days Main Street is full.', href: social },
      { name: 'Local SEO', text: 'Show up for “Tomball” searches and for the Magnolia, Klein and Cypress customers just outside town.', href: seo },
      { name: 'Straightforward websites', text: 'Honest photos, clear services and a phone number that is never hard to find.', href: web },
      { name: 'Ads on the 249 corridor', text: 'Targeting by drive time, so you pay for people who can get to you.', href: ads },
    ],
    idea: { name: 'The Christmas market head start', text: 'Shoppers plan the German Christmas Market weeks ahead. Most local businesses post about it the day before.', steps: ['Publish a helpful guide in early November: parking, food, what to see and your shop’s hours.', 'Share it weekly and ask fellow merchants to link to it.', 'Collect emails at the counter, then send a January thank-you offer.'] },
    searches: ['old town tomball shops', 'tomball german christmas market parking', 'electrician tomball tx', 'urgent care 77375'],
    faqs: [
      { q: 'Can marketing really help on festival weekends?', a: 'Yes, if it starts early. People search for parking, food and hours before they arrive. A helpful page and an accurate Google profile put you in front of them at the right moment.' },
      { q: 'Do you serve Magnolia and Pinehurst too?', a: 'Yes. We work along the whole SH 249 corridor, from northwest Houston through Tomball to Magnolia and Pinehurst.' },
      { q: 'Do I need a new website or just SEO?', a: 'It depends on what you have. If your site is quick, clear and works on a phone, we keep it and improve its rankings. If it isn’t, SEO money is better spent after a redesign. We’ll tell you which on the first call.' },
    ],
    near: ['spring', 'cypress', 'the-woodlands', 'conroe'], industries: ['retail-showrooms', 'home-builders-remodelers', 'home-services'],
    posts: ['getting-noticed', 'creative-seo-ideas', 'website-redesign-seo-checklist'], work: ['truly-guided-plumbing', 'elvae-sleep', 'texas-pro-fleet'],
  },
  {
    slug: 'kingwood', name: 'Kingwood', county: 'Northeast Houston', lat: 30.05, lng: -95.185, zips: ['77339', '77345'],
    title: 'Kingwood Marketing Agency | SEO & Web Design, Kingwood TX',
    description: 'Marketing for Kingwood, TX businesses: local SEO, websites, reviews and social media for the Livable Forest, Lake Houston and Porter communities.',
    headline: 'Get found in <em>the Livable Forest.</em>',
    lead: 'Local SEO, websites and reputation work for a community where word of mouth travels the greenbelt faster than you do.',
    answer: 'Because Marketing helps Kingwood, TX businesses turn a strong local reputation into steady leads with local SEO, review programs, websites and social media. We are a Houston agency serving Kingwood, Porter, Atascocita and the Lake Houston area.',
    local: [
      { h: 'Trees, trails and long memories', html: '<p>Kingwood opened in 1971 as a joint venture between King Ranch and Friendswood Development Company, and it has called itself the Livable Forest ever since. About 75 miles of greenbelt trails connect its villages.</p><p>Houston annexed Kingwood at the end of 1996 over loud objections, and many people still say they live in Kingwood, not Houston. Your marketing should say it that way too. We use “Kingwood” first in titles, ads and page copy, since that’s what neighbors type.</p>' },
      { h: 'A community that shows up for its own', html: '<p>Hurricane Harvey flooded homes and businesses here in 2017, and residents remember who came back and who helped. Long-standing trust is a real advantage for a local company, but it’s invisible to a family that moved in last month.</p><p>We put it where they’ll look: years in business, neighbors’ reviews, familiar places in your photos and the faces of people who answer the phone.</p>' },
    ],
    plays: [
      { name: 'Reputation you can see', text: 'A steady review program and a site that shows how long you’ve served the area.', href: leads },
      { name: 'Village and lake SEO', text: 'Rank for Kingwood, Porter and Lake Houston searches, not only “Houston”.', href: seo },
      { name: 'A refreshed website', text: 'Many established businesses here have older sites. We rebuild them without losing their rankings.', href: redo },
      { name: 'Email for regulars', text: 'Seasonal reminders and news that keep long-time customers coming back.', href: email },
    ],
    idea: { name: 'Storm-season readiness', text: 'Every June, homeowners in the Lake Houston area think about water, trees and power. Helpful beats salesy.', steps: ['Publish a plain checklist for your trade: drainage, tree trimming, generators, insurance photos.', 'Share it in May and update it yearly, so it gains rank.', 'Offer a simple pre-season visit to past customers first.'] },
    searches: ['tree trimming kingwood tx', 'kingwood family law attorney', 'generator installation 77345', 'best breakfast kingwood'],
    faqs: [
      { q: 'Should my business say Kingwood or Houston?', a: 'Lead with Kingwood. It’s how locals search and speak. We mention Houston as well, because your address and some searches use it.' },
      { q: 'How do I get more reviews in a small community?', a: 'Ask every customer the same day, with a direct link, and reply to each review by name. Never pay for reviews or write your own.' },
      { q: 'Will a redesign hurt my Google rankings?', a: 'It can if pages disappear or addresses change without redirects. We keep a full list of your current pages and redirect every one, then check them after launch.' },
    ],
    near: ['humble-atascocita', 'spring', 'conroe', 'baytown'], industries: ['home-services', 'real-estate', 'therapists-healthcare'],
    posts: ['website-redesign-seo-checklist', 'get-reviews-like-now', 'email-automations-every-small-business-needs'], work: ['elvae-sleep', 'truly-guided-plumbing', 'school-safety-solutions'],
  },
  {
    slug: 'humble-atascocita', name: 'Humble & Atascocita', pin: 'Humble', county: 'Northeast Harris County', lat: 29.998, lng: -95.262, zips: ['77338', '77346', '77396'],
    title: 'Humble & Atascocita Marketing Agency | SEO & Websites, TX',
    description: 'Marketing for Humble and Atascocita, TX: local SEO, websites, Google Ads and lead follow-up for shops, trades, logistics and services near IAH.',
    headline: 'Stay Humble. <em>Market loudly.</em>',
    lead: 'SEO, websites and ads for businesses between the airport and Lake Houston, where a town name can confuse a search engine.',
    answer: 'Because Marketing works with Humble and Atascocita businesses on local SEO, websites, Google Ads and lead follow-up. We are based in Houston and help shops, trades, clinics and airport-area companies reach nearby households and travelers.',
    local: [
      { h: 'The small town behind a giant', html: '<p>Humble was named for Pleasant Smith Humble, who ran its first post office from his home. In 1905 its oil field was the most productive in Texas. The Humble Oil Company was named for the town, and it eventually became part of the business we now know as Exxon.</p><p>So one of the largest brands on earth traces back to a town of 16,795 people (2020 census). Good names travel. Locals drop the H when they say it, and we make sure your radio, video and voice ads do too.</p>' },
      { h: 'Airport traffic on one side, families on the other', html: '<p>Bush Intercontinental Airport sits just to the west, with hotels, freight and logistics firms around it. FM 1960 and US 59 carry the retail. To the east, Atascocita is mostly homes, schools and golf courses near Lake Houston.</p><p>A freight broker and a pet groomer five miles apart need different campaigns. We set up targeting that separates business buyers from households, so your budget isn’t spent on the wrong one.</p>' },
    ],
    plays: [
      { name: 'Two-audience advertising', text: 'Separate campaigns for airport-area companies and Atascocita households.', href: ads },
      { name: 'Local SEO', text: 'Pages that pair Humble, Atascocita and Lake Houston with each service you offer.', href: seo },
      { name: 'Logistics and B2B websites', text: 'Service lanes, capabilities and quote forms for freight, fleet and warehouse firms.', href: web },
      { name: 'Fast follow-up', text: 'Text and email replies within minutes, because the first company to answer usually wins.', href: auto },
    ],
    idea: { name: 'The layover offer', text: 'Travelers and flight crews need food, repairs, rides and rooms, often within the hour.', steps: ['Add “minutes from IAH” wording and exact directions to your site and Google profile.', 'Keep your hours correct, including holidays.', 'Run ads in a tight circle around the airport, with a call button.'] },
    searches: ['tire shop humble tx', 'lunch near iah airport', 'atascocita daycare', 'freight company 77338'],
    faqs: [
      { q: 'Does the name Humble cause problems in search?', a: 'Sometimes, since it’s also an everyday word. Writing “Humble, TX”, adding zip codes and using local business schema clears it up for Google and AI assistants.' },
      { q: 'Do you serve Atascocita and Fall Creek?', a: 'Yes, along with Kingwood, Porter, Huffman and the rest of the Lake Houston area.' },
      { q: 'Have you worked with fleet or transport businesses?', a: 'Yes. We built the website and customer tools for Texas Pro Fleet, a commercial fleet leasing company. You can read the case study on our site.' },
    ],
    near: ['kingwood', 'spring', 'baytown', 'houston-heights'], industries: ['b2b-industrial', 'home-services', 'retail-showrooms'],
    posts: ['speed-to-lead-lead-response-time', 'how-to-follow-up-with-leads', 'google-ads-vs-facebook-ads-for-small-business'], work: ['texas-pro-fleet', 'elvae-sleep', 'truly-guided-plumbing'],
  },
  {
    slug: 'baytown', name: 'Baytown', county: 'Harris & Chambers Counties', lat: 29.736, lng: -94.977, zips: ['77520', '77521', '77523'],
    title: 'Baytown Marketing Agency | SEO & Web Design in Baytown, TX',
    description: 'Marketing for Baytown, TX: websites, SEO, recruiting pages and sales materials for industrial contractors, trades, clinics and local shops.',
    headline: 'Built by hard work. <em>Found by good marketing.</em>',
    lead: 'Websites, SEO and sales materials for industrial contractors and neighborhood businesses east of the ship channel.',
    answer: 'Because Marketing helps Baytown, TX businesses win contracts, customers and job applicants with websites, SEO, sales materials and advertising. We’re a Houston agency with experience in industrial and technical companies as well as local trades and services.',
    local: [
      { h: 'Three oil towns became one', html: '<p>Goose Creek, Pelly and old Baytown grew up around the oil field and the refinery, then joined to form today’s city in January 1948. The ExxonMobil complex began here in 1919 and now covers roughly 3,400 acres along the ship channel. Chevron Phillips and Covestro are major employers too.</p><p>The 2020 census counted 83,701 residents. Add thousands of contractors who come and go with each project and turnaround, and the customer base changes with the calendar.</p>' },
      { h: 'Selling to plants takes proof', html: '<p>A plant buyer isn’t shopping on Instagram. They want your safety record, certifications, equipment list, service area and a contact who answers. Many good Baytown contractors have none of that online, which makes them look smaller than they are.</p><p>We gather it into a clean website and a one-page capability statement. For restaurants, clinics and shops, the plan is different: map rankings, reviews and hours that suit shift workers.</p>' },
    ],
    plays: [
      { name: 'Contractor websites', text: 'Capabilities, certifications, equipment and project photos that a plant buyer can check in two minutes.', href: web },
      { name: 'Capability statements', text: 'One-page PDFs and decks your team can send the same day they’re asked.', href: decks },
      { name: 'Hiring pages', text: 'Simple mobile applications and local ads that reach skilled trades.', href: ads },
      { name: 'Local search', text: 'Map rankings for the shops and services Baytown families and crews rely on.', href: seo },
    ],
    idea: { name: 'The turnaround calendar', text: 'When a plant turnaround brings in crews, they need meals, laundry, lodging, tires and urgent care, quickly.', steps: ['Ask your industrial customers when the busy windows are.', 'Update hours and add a “crews welcome” page with group ordering or fleet pricing.', 'Run mobile ads near the gates and hotels for those weeks only.'] },
    searches: ['industrial insulation contractor baytown', 'breakfast open early baytown tx', 'mechanic 77521', 'welding shop near ship channel'],
    faqs: [
      { q: 'Do you work with industrial contractors?', a: 'Yes. We’ve built websites and materials for industrial and technical companies, and we’re comfortable explaining complex services in plain English.' },
      { q: 'Can a website help us hire?', a: 'Yes. A clear jobs page with pay, schedule, location and a two-minute mobile application usually outperforms a PDF form. We can add local ads when you need to fill roles quickly.' },
      { q: 'Do you serve Mont Belvieu, Highlands and Crosby?', a: 'Yes. We work with businesses across east Harris County and into Chambers County.' },
    ],
    near: ['pasadena', 'humble-atascocita', 'clear-lake', 'kingwood'], industries: ['b2b-industrial', 'home-services', 'therapists-healthcare'],
    posts: ['b2b-marketing-cheat-codes', 'sales-deck-vs-pitch-deck', 'brochure-website-vs-lead-generation-website'], work: ['rohmtek', 'texas-pro-fleet', 'truly-guided-plumbing'],
  },
  {
    slug: 'pasadena', name: 'Pasadena', county: 'Harris County', lat: 29.691, lng: -95.209, zips: ['77502', '77503', '77504', '77505', '77506'],
    title: 'Pasadena, TX Marketing Agency | SEO, Websites & Ads',
    description: 'Marketing for Pasadena, Texas businesses: bilingual-ready websites, local SEO, Google Ads and sales materials for shops, trades and ship channel suppliers.',
    headline: 'The other Pasadena is in California. <em>Yours is here.</em>',
    lead: 'Local SEO, websites and ads for Pasadena, Texas, with extra care taken so Google never sends your customer to the Rose Bowl.',
    answer: 'Because Marketing helps businesses in Pasadena, Texas rank locally, build bilingual-ready websites and run ads that bring calls. We are based in Houston and serve everyone from family shops on Spencer Highway to suppliers working with the ship channel.',
    local: [
      { h: 'Strawberries first, then petrochemicals', html: '<p>After the 1900 hurricane ruined local farms, Clara Barton of the Red Cross helped provide strawberry plants, and Pasadena became known for its berries. The city still celebrates with the Strawberry Festival every May, giant shortcake included, and the proceeds fund student scholarships.</p><p>Then came the ship channel. Refining and chemicals built the modern city, now home to more than 150,000 people and thousands of small businesses that serve them.</p>' },
      { h: 'Sharing a name with a famous city', html: '<p>Pasadena, California is well known, and careless SEO here attracts visitors 1,500 miles away. We check for it: Texas in the titles, local zip codes, Houston-area directories, and ads limited to where you work.</p><p>Many local households speak Spanish at home, so we also plan for bilingual pages, ads and review replies where they’ll help. Translation should be done by a person who knows how your customers talk, not only by software.</p>' },
    ],
    plays: [
      { name: 'Pasadena, Texas SEO', text: 'Clear local signals, so you rank for the right Pasadena.', href: seo },
      { name: 'Bilingual-ready websites', text: 'Sites built so a full Spanish version can be added properly, not bolted on.', href: web },
      { name: 'Ads that stay in Texas', text: 'Tight location settings and negative keywords, so no budget leaks to California.', href: ads },
      { name: 'Supplier sales kits', text: 'Line cards, proposals and capability pages for ship channel vendors.', href: decks },
    ],
    idea: { name: 'The strawberry season special', text: 'Every May the city rallies around one flavor. A themed offer is an easy way to join in.', steps: ['Create a limited strawberry-season item, bundle or discount, even if you fix trucks.', 'Post the making of it in April, and tag it Pasadena, TX.', 'Donate a set amount to a local cause and report the total afterward.'] },
    searches: ['pasadena texas tax preparation', 'taqueria on spencer highway', 'ac repair 77504', 'industrial supply pasadena tx'],
    faqs: [
      { q: 'How do you keep my ads out of Pasadena, California?', a: 'We target people physically in your service area, exclude other states, and add negative keywords for California landmarks. Then we check the location report every month.' },
      { q: 'Can you build a website in English and Spanish?', a: 'Yes. We build both versions as real pages that Google can rank, and we recommend a fluent reviewer from your team before launch.' },
      { q: 'Do you serve Deer Park and La Porte?', a: 'Yes, along with South Houston, Deer Park, La Porte and the wider ship channel area.' },
    ],
    near: ['baytown', 'clear-lake', 'pearland', 'friendswood'], industries: ['b2b-industrial', 'home-services', 'retail-showrooms'],
    posts: ['google-ads-management-cost', 'cause-marketing-examples', 'local-seo-for-plumbers-and-home-service-businesses'], work: ['rohmtek', 'truly-guided-plumbing', 'texas-pro-fleet'],
  },
  {
    slug: 'league-city', name: 'League City', county: 'Galveston County', lat: 29.507, lng: -95.095, zips: ['77573'],
    title: 'League City SEO & Marketing Agency | Because Marketing',
    description: 'Marketing for League City, TX: local SEO, websites, social media and ads for practices, home services, marinas and shops between Houston and Galveston.',
    headline: 'Halfway to Galveston. <em>All the way to page one.</em>',
    lead: 'SEO, websites and social for League City businesses, from the Main Street oaks to the South Shore docks.',
    answer: 'Because Marketing helps League City, TX businesses get found by the families and boaters around them with local SEO, websites, reviews, social media and ads. We are based in Houston and serve League City, Dickinson, Kemah and the Bay Area.',
    local: [
      { h: 'Oak trees with a story', html: '<p>In 1907 J.C. League left two railroad flatcars of live oak trees beside the tracks for residents to plant. George Butler and his son Milby supervised the work, and many of the Butler Oaks still shade Main Street.</p><p>It may be the best long-term marketing on the bay: a modest investment, planted early, that people still talk about more than a century later. SEO works the same way. Plant it before you need the shade.</p>' },
      { h: 'Big enough to compete, busy enough to be missed', html: '<p>League City had 114,392 residents in the 2020 census, making it the largest city in Galveston County. Families commute north to Clear Lake and Houston or south to Galveston, and they do their errands in between.</p><p>That commute matters. People may search for you from an office 20 miles away, then stop on the way home. We plan ads around where customers work as well as where they sleep, and make directions and hours impossible to miss.</p>' },
    ],
    seo: {
      h: 'SEO for League City businesses',
      html: `<p>League City sits between two bigger names. Search for a dentist or a boat mechanic here and Google may mix in Clear Lake, Kemah, Dickinson and Webster. The first job is making it plain, on your site and your Google profile, that League City is home.</p>
<ul>
<li><strong>Claim your city first.</strong> Your main service pages should say League City in the title, the heading and the first few lines, in normal sentences.</li>
<li><strong>Then add neighbors you really serve.</strong> A page for Kemah or Dickinson earns its place only if it has its own photos, jobs or directions. Copies with the name swapped can hurt you.</li>
<li><strong>Plan for the season.</strong> Boat, pool and storm-related searches come in waves. Pages need time to settle in Google, so we write spring pages in winter.</li>
<li><strong>Help commuters stop by.</strong> Hours, parking and a tap-to-call button matter most to someone searching from an office up I-45.</li>
</ul>
<p>Curious what a map spot could be worth? Try the <a href="/local-map-pack-calculator">map pack calculator</a>, or see our <a href="/services/seo">SEO services</a>.</p>`,
    },
    plays: [
      { name: 'One-zip-code dominance', text: 'Most of the city shares 77573, so focused SEO and reviews can go a long way.', href: seo },
      { name: 'Commuter-timed ads', text: 'Search and social ads weighted to lunch and the drive home.', href: ads },
      { name: 'Waterfront and hospitality sites', text: 'Photo-led websites with booking for marinas, charters, venues and restaurants.', href: web },
      { name: 'Social with local color', text: 'Oaks, boats, ballfields and the people behind your counter.', href: social },
    ],
    idea: { name: 'Plant your own oak', text: 'Start one useful local resource now and keep adding to it, the way the city’s oaks were planted.', steps: ['Choose a question you answer every week, such as salt-air AC care or summer camp options.', 'Write the best League City guide to it, with real photos.', 'Update it each season for a year, and link to it everywhere.'] },
    searches: ['league city orthodontist', 'boat detailing south shore harbour', 'fence company 77573', 'brunch league city tx'],
    faqs: [
      { q: 'Can I rank in both League City and Clear Lake?', a: 'Often, since they’re next to each other. We build your League City presence first, then add a page for Clear Lake if you really serve customers there.' },
      { q: 'How long does local SEO take in League City?', a: 'Profile and website fixes can show results in weeks. Competitive services usually take three to six months of steady work, and we report progress monthly.' },
      { q: 'Do you help seasonal waterfront businesses?', a: 'Yes. We build a plan with a slow-season job (SEO, website, email list) and a busy-season job (ads and social), so you aren’t starting over every spring.' },
    ],
    near: ['clear-lake', 'friendswood', 'pearland', 'pasadena'], industries: ['therapists-healthcare', 'home-services', 'retail-showrooms'],
    posts: ['how-long-does-seo-take', 'grow-your-blog-community', 'best-social-media-platforms-for-small-business'], work: ['truly-guided-plumbing', 'know-your-worth-counseling', 'coach-laurie-golf'],
  },
  {
    slug: 'clear-lake', name: 'Clear Lake & the Bay Area', pin: 'Clear Lake', county: 'Southeast Houston', lat: 29.565, lng: -95.07, zips: ['77058', '77059', '77062', '77565', '77586', '77598'],
    title: 'Clear Lake Marketing Agency | SEO & Web Design, Houston TX',
    description: 'Marketing for Clear Lake, Webster, Kemah, Seabrook and Nassau Bay: websites, SEO, video and sales decks for aerospace, medical, marine and tourism.',
    headline: 'Houston, <em>we have your marketing.</em>',
    lead: 'From NASA contractors to boat charters, we help Bay Area businesses explain what they do and get found doing it.',
    answer: 'Because Marketing serves Clear Lake, Webster, Nassau Bay, Seabrook and Kemah with websites, SEO, video, sales decks and advertising. We are based in Houston and work with technical, medical, marine and tourism businesses across the Bay Area.',
    local: [
      { h: 'Rocket scientists and sailboats', html: '<p>NASA’s Johnson Space Center made this corner of Houston famous, and dozens of aerospace and engineering firms grew up around it. A few minutes away, Clear Lake holds one of the largest concentrations of recreational boats and marinas in the country, and the Kemah Boardwalk draws visitors to the bay.</p><p>It’s hard to name another place where a propulsion engineer, a charter captain and a dermatologist share a parking lot. No template fits all three.</p>' },
      { h: 'Smart buyers want substance', html: '<p>Technical customers read the details. They notice vague claims, and they’ll forgive a plain page before they forgive a wrong one. For aerospace and engineering firms, we turn dense capabilities into clear pages, diagrams and short 3D animations that a program manager can forward.</p><p>Visitors want the opposite: a photo, a price, a map and a button. We build for each on purpose, and we never publish anything about restricted work without your approval.</p>' },
    ],
    plays: [
      { name: 'Technical storytelling', text: 'Explainer pages, diagrams and 3D renderings for engineering and aerospace firms.', href: video },
      { name: 'Pitch and proposal decks', text: 'Presentations that make a complex idea clear to the people who fund it.', href: decks },
      { name: 'Tourism and marine sites', text: 'Booking-first websites for charters, rentals, venues and restaurants.', href: web },
      { name: 'Search across six small cities', text: 'SEO that covers Clear Lake, Webster, Kemah, Seabrook, Nassau Bay and El Lago without repeating itself.', href: seo },
    ],
    idea: { name: 'The mission-day post', text: 'When a launch, landing or spacewalk is in the news, the whole Bay Area is paying attention.', steps: ['Watch NASA’s public schedule and mark the big dates.', 'Prepare a friendly, on-topic post or special a week ahead. Don’t use NASA’s logo or imply its endorsement.', 'Have a backup date, because launches slip.'] },
    searches: ['sunset cruise kemah', 'engineering firm near nasa jsc', 'dermatologist webster tx', 'boat slip repair seabrook'],
    faqs: [
      { q: 'Do you work with aerospace and engineering companies?', a: 'We work with technical and industrial companies and we’re comfortable with complex subjects. You review and approve everything before it’s public.' },
      { q: 'Should I target Clear Lake, Webster or Kemah?', a: 'Start with the city in your address, because that is where Google Maps will rank you most easily. Then add the neighbors your customers come from.' },
      { q: 'Can you create 3D animations?', a: 'Yes. We produce 3D renderings and short animations that show how a product or process works, which is often clearer than photography.' },
    ],
    near: ['league-city', 'friendswood', 'pasadena', 'baytown'], industries: ['b2b-industrial', 'therapists-healthcare', 'consumer-brands'],
    posts: ['pitch-deck-slide-by-slide', '3d-product-rendering-vs-photography', 'video-marketing-for-small-business'], work: ['rohmtek', 'isa-handicap-app', 'school-safety-solutions'],
  },
  {
    slug: 'friendswood', name: 'Friendswood', county: 'Galveston & Harris Counties', lat: 29.529, lng: -95.201, zips: ['77546'],
    title: 'Friendswood SEO & Marketing Agency | Because Marketing',
    description: 'Marketing for Friendswood, TX businesses: local SEO, websites, reviews and email for family-run shops, practices, home services and builders in 77546.',
    headline: 'Marketing with <em>good manners.</em>',
    lead: 'Friendswood was founded by Quakers and still runs on trust. We help local businesses earn it online, one honest review at a time.',
    answer: 'Because Marketing helps Friendswood, TX businesses grow through trust: local SEO, honest reviews, clear websites and helpful email. We are a Houston-based agency serving family-run companies, practices and home services in and around 77546.',
    local: [
      { h: 'The town the Friends founded', html: '<p>Friendswood began in 1895 as a Quaker colony, started by Frank J. Brown and Thomas H. Lewis, and it’s described as the only permanent town in Texas with that origin. Figs became the local crop, and a preserving plant opened around 1910.</p><p>The Fourth of July celebration remains the event of the year. With 41,213 residents in the 2020 census, it’s large enough to support a business and small enough that a bad experience gets around by dinnertime.</p>' },
      { h: 'In a town like this, reputation is the plan', html: '<p>Hard selling backfires here. What works is being useful, being consistent and being easy to recommend. That doesn’t mean staying quiet. It means your website sounds like you, your reviews are real, and your emails are worth opening.</p><p>We’ll also tell you what to skip. A Friendswood bakery probably doesn’t need five social platforms and a podcast. It needs good photos, correct hours and an order button.</p>' },
    ],
    seo: {
      h: 'SEO for a word-of-mouth town',
      html: `<p>In Friendswood, many customers hear your name before they search it. So local SEO has two jobs: look right when someone checks up on a recommendation, and show up when nobody has recommended anyone yet.</p>
<ul>
<li><strong>Win your own name.</strong> Search your business. The website, Google profile, hours and photos on that page are your real first impression.</li>
<li><strong>Turn thanks into reviews.</strong> Ask every customer the same way, soon after the job. Our free <a href="/google-review-link-generator">Google review link maker</a> gives you a link and a counter card.</li>
<li><strong>Own the small searches.</strong> “Local SEO Friendswood” and “website company in Friendswood” are tiny searches, and so are the ones for your trade. A handful of the right people is plenty for a family business.</li>
<li><strong>Be clear about where you go.</strong> The city crosses the Galveston and Harris county line, with Pearland and League City next door. List the places you serve, and only those.</li>
</ul>
<p>See what’s involved on our <a href="/services/seo">SEO services</a> page.</p>`,
    },
    plays: [
      { name: 'Review and referral system', text: 'Kind, well-timed requests that make it easy for neighbors to vouch for you.', href: leads },
      { name: 'Friendly, clear websites', text: 'Your story, your people, your prices or process, and a simple way to get in touch.', href: web },
      { name: 'Focused local SEO', text: 'Strong rankings in 77546 before we spend a dollar anywhere else.', href: seo },
      { name: 'Email neighbors open', text: 'Short monthly notes with news, tips and the occasional treat.', href: email },
    ],
    idea: { name: 'Fourth of July, done right', text: 'The parade is the town’s biggest day. Join in without shouting over it.', steps: ['Photograph your team’s part in it: a float, a water station or decorated windows.', 'Thank people by name afterward (with their permission) instead of running a sale that day.', 'Turn the photos into a page about your place in the community, and keep adding to it each year.'] },
    searches: ['friendswood bakery custom cakes', 'veterinarian 77546', 'kitchen remodel friendswood tx', 'piano lessons near friendswood'],
    faqs: [
      { q: 'Is Friendswood too small for SEO?', a: 'No. Smaller cities are often easier to win. Fewer businesses compete for each search, so a complete profile, good pages and steady reviews can move you up quickly.' },
      { q: 'What if I don’t like being salesy?', a: 'Good. We don’t either. We write in your own voice and focus on answering questions, showing real work and making it easy to contact you.' },
      { q: 'What does it cost to get started?', a: 'It depends on what you need, so we quote after a free 15-minute call. Our spend calculator can give you a sensible budget range before we talk.' },
    ],
    near: ['pearland', 'league-city', 'clear-lake', 'pasadena'], industries: ['home-builders-remodelers', 'therapists-healthcare', 'retail-showrooms'],
    posts: ['the-transference-theory-of-consumer-loyalty', 'email-marketing-for-small-business', 'how-much-should-a-small-business-spend-on-marketing'], work: ['know-your-worth-counseling', 'elvae-sleep', 'truly-guided-plumbing'],
  },
  {
    slug: 'missouri-city', name: 'Missouri City', county: 'Fort Bend & Harris Counties', lat: 29.605, lng: -95.525, zips: ['77459', '77489'],
    title: 'Missouri City, TX Marketing Agency | SEO & Web Design',
    description: 'Marketing for Missouri City, Texas: local SEO, websites, branding and ads for businesses in Sienna, Quail Valley, Riverstone and along Texas Parkway.',
    headline: 'Welcome to Mo City. <em>Show me the leads.</em>',
    lead: 'SEO, brands and websites for the Show Me City, where the first job is reminding Google that you’re in Texas.',
    answer: 'Because Marketing helps businesses in Missouri City, Texas with local SEO, websites, branding and ads. We are based in Houston and serve Sienna, Quail Valley, Riverstone, Fresno and the Texas Parkway and Highway 6 corridors.',
    local: [
      { h: 'A Texas city with a Midwest name', html: '<p>Missouri City sits along the route of the first railroad to operate in Texas. Developers in the 1890s picked the name to attract buyers from the Midwest, which may make it one of the area’s earliest naming campaigns. It became a town in 1894, and locals call it Mo City.</p><p>The name still causes mix-ups. Search engines and national directories sometimes confuse the city with the state, so we check your listings for wrong addresses, missing “TX” labels and stray map pins.</p>' },
      { h: 'Established and brand new at once', html: '<p>Quail Valley was built around golf in the late 1960s and 1970s, and some families have been there ever since. Sienna, to the south, is still adding streets. The 2020 census counted 74,259 residents, and the community is among the most diverse in the region, with large Black, Asian, Hispanic and white populations.</p><p>Marketing here should look like Mo City. We use your real team and real customers in photos, not a stock family from somewhere else.</p>' },
    ],
    plays: [
      { name: 'Listings cleanup', text: 'We fix the directories and map data that confuse the city with the state.', href: seo },
      { name: 'Brands for new ventures', text: 'Logos and launch kits for founders turning a side business into a storefront.', href: brand },
      { name: 'Sienna and Highway 6 ads', text: 'Targeting that follows new rooftops and the roads people take home.', href: ads },
      { name: 'Real-people photo and video', text: 'Short clips of your actual staff and customers, ready for web and social.', href: video },
    ],
    idea: { name: 'The “show me” challenge', text: 'The city’s motto is a ready-made marketing idea: prove it on camera.', steps: ['Pick the claim customers doubt most, such as “same-day service”.', 'Film a one-minute “show me” clip that proves it, with a clock on screen.', 'Post one a month and put the best on your homepage.'] },
    searches: ['sienna tx hair salon', 'missouri city texas lawn service', 'quail valley realtor', 'catering 77459'],
    faqs: [
      { q: 'How do I stop my listing being confused with the state of Missouri?', a: 'Use “Missouri City, TX” the same way everywhere, fix any directory with a wrong state or map pin, and add local business schema to your website. We can audit and correct it for you.' },
      { q: 'Do you help brand-new businesses?', a: 'Yes. For a new business we usually begin with a name check, logo, one strong web page and a Google profile, then add marketing as revenue grows.' },
      { q: 'Do you serve Sienna and Fresno?', a: 'Yes, along with Riverstone, Quail Valley, Stafford and the rest of eastern Fort Bend County.' },
    ],
    near: ['sugar-land', 'pearland', 'richmond-rosenberg', 'bellaire-west-university'], industries: ['consumer-brands', 'home-services', 'real-estate'],
    posts: ['how-to-start-marketing-a-new-business', 'one-page-brand-strategy-worksheet', 'short-form-video-for-small-business'], work: ['cowboy-jack', 'know-your-worth-counseling', 'truly-guided-plumbing'],
  },
  {
    slug: 'richmond-rosenberg', name: 'Richmond & Rosenberg', pin: 'Richmond', county: 'Fort Bend County', lat: 29.57, lng: -95.77, zips: ['77406', '77407', '77469', '77471'],
    title: 'Richmond & Rosenberg Marketing Agency | SEO & Web, TX',
    description: 'Marketing for Richmond and Rosenberg, TX: websites, local SEO, ads and branding for downtown shops, trades, farms, venues and new Fort Bend communities.',
    headline: 'Deep roots. <em>Fresh leads.</em>',
    lead: 'Websites, SEO and ads for the twin towns on the Brazos, where a historic main street and a brand-new subdivision can share a zip code.',
    answer: 'Because Marketing helps Richmond and Rosenberg, TX businesses reach both longtime locals and new Fort Bend residents through websites, local SEO, ads and branding. We are based in Houston and serve both cities plus Pecan Grove, Greatwood, Aliana and nearby communities.',
    local: [
      { h: 'Older than most of Texas', html: '<p>Richmond’s town site was laid out in 1837, during the Republic of Texas, and the domed courthouse still marks the Fort Bend County seat. A short drive south, George Ranch Historical Park recreates a century of ranch life. Rosenberg, next door, grew up as the railroad town.</p><p>That mix gives local businesses something newer suburbs can’t buy: real history. We use it in photography, names and copy when it’s truly yours to tell.</p>' },
      { h: 'The county is growing around you', html: '<p>Fort Bend County had 822,779 people in the 2020 census and has kept climbing. Many new neighbors have a Richmond mailing address but live in Aliana, Harvest Green or Long Meadow Farms, well outside the old city limits. They may never have been downtown.</p><p>So a search for “Richmond, TX” can come from someone 15 minutes away from you. We build pages that explain exactly where you are, how far you travel and why the drive is worth it.</p>' },
    ],
    plays: [
      { name: 'Two-town SEO', text: 'Separate, useful pages for Richmond and Rosenberg searches when you serve both.', href: seo },
      { name: 'Heritage branding', text: 'Logos and storytelling that respect an old family name and still look current.', href: brand },
      { name: 'Venue and event websites', text: 'Galleries, date checks and inquiry forms for barns, halls and ranch venues.', href: web },
      { name: 'New-resident campaigns', text: 'Ads and mailers that introduce you to Aliana, Harvest Green and Long Meadow Farms.', href: ads },
    ],
    idea: { name: 'Then and now', text: 'Few suburbs can show what stood on their corner a hundred years ago. You might be able to.', steps: ['Look for an old photo of your building, street or family. Ask the owner or archive for permission to use it.', 'Shoot the same view today and post them together.', 'Turn a set of them into wall art, a web page and a story for local media.'] },
    searches: ['wedding venue richmond tx', 'downtown rosenberg antiques', 'septic service fort bend county', 'aliana family doctor'],
    faqs: [
      { q: 'Should I target Richmond, Rosenberg or both?', a: 'If you serve both, yes to both, with a page for each that says something different. Your Google Maps ranking will be strongest near your address, so we start there.' },
      { q: 'Does Richmond, Virginia affect my search results?', a: 'It can in national searches. We use “Richmond, TX”, Fort Bend County and zip codes across your site and listings, and limit ads to your service area.' },
      { q: 'Do you also serve Katy and Fulshear?', a: 'Yes. We have a separate page about our work around Katy, Fulshear and Cinco Ranch.' },
    ],
    near: ['sugar-land', 'missouri-city', 'energy-corridor', 'cypress'], industries: ['home-services', 'real-estate', 'home-builders-remodelers'],
    posts: ['link-building-ideas-for-small-business', 'brand-identity-more-than-a-logo', 'do-you-need-a-local-marketing-agency'], work: ['truly-guided-plumbing', 'xtreme-living', 'coach-laurie-golf'],
  },
  {
    slug: 'houston-heights', name: 'Houston Heights', pin: 'Heights', county: 'Inner Loop Houston', lat: 29.798, lng: -95.398, zips: ['77007', '77008', '77009'],
    title: 'Houston Heights Marketing Agency | Web Design, SEO & Brand',
    description: 'Marketing for Houston Heights businesses: websites, branding, local SEO and social media for 19th Street shops, restaurants, studios and home pros.',
    headline: 'Raise your brand <em>to new Heights.</em>',
    lead: 'Branding, websites and social for independent shops, restaurants and studios in Houston’s original streetcar suburb.',
    answer: 'Because Marketing is a Houston agency that helps Heights businesses stand out with branding, websites, local SEO and social media. We work with independent shops, restaurants, studios, realtors and home pros across 77007, 77008 and 77009.',
    local: [
      { h: 'Higher ground since 1891', html: '<p>Developers bought the land in 1891 and sold a simple benefit: it sits about 23 feet above downtown, away from the floods and mosquitoes. Then they electrified the streetcar line so people could commute. The Heights was its own city until Houston annexed it in the late 1910s.</p><p>It also kept its own rules. Parts of the neighborhood stayed dry for more than a century, until voters loosened the law in 2016 and 2017 and new restaurants followed.</p>' },
      { h: 'Independent is the point', html: '<p>People come to 19th Street for places they can’t find at a mall. That’s your advantage and your challenge, because the shop next door is charming too. A clear identity, a consistent look and photos that feel like the real place do more here than a discount.</p><p>For contractors and designers, the bungalows matter. Historic districts have their own approval process for exterior changes, and homeowners look for someone who knows it. If you do, your website should say so on the first screen.</p>' },
    ],
    plays: [
      { name: 'Brand identity', text: 'Logos, signs, packaging and menus with some personality in them.', href: brand },
      { name: 'Websites with character', text: 'Custom design, online ordering or booking, and your own photos.', href: web },
      { name: 'Social that feels local', text: 'Short video, neighbor collaborations and weekend posts for the walk-in crowd.', href: social },
      { name: 'Search for home pros', text: 'Pages about bungalow remodels, historic districts and pier-and-beam work.', href: seo },
    ],
    idea: { name: 'The neighbor swap', text: 'Heights shoppers like to wander. Help them find their next stop and ask the next stop to do the same.', steps: ['Team up with three shops that share your customers but not your products.', 'Make a small printed map and a matching web page that all four link to.', 'Trade one Instagram post a month and compare what it brings in.'] },
    searches: ['vintage shops 19th street heights', 'bungalow renovation houston heights', 'heights coffee shop with patio', 'pilates studio 77008'],
    faqs: [
      { q: 'What works best for a small Heights shop?', a: 'A memorable brand, an accurate Google profile with fresh photos, and regular short videos. A simple website with your hours, story and best sellers supports all three.' },
      { q: 'Can you help a restaurant opening soon?', a: 'Yes. We can build the brand, website and pre-opening social so you have a following before the first plate goes out. Eight to twelve weeks ahead is a comfortable start.' },
      { q: 'Do you serve Garden Oaks and Oak Forest?', a: 'Yes, plus Timbergrove, Washington Avenue and the rest of the near northwest side.' },
    ],
    near: ['montrose', 'downtown-midtown', 'river-oaks', 'memorial'], industries: ['retail-showrooms', 'home-builders-remodelers', 'consumer-brands'],
    posts: ['how-to-win-followers-influence-buyers', 'how-much-does-a-logo-cost', 'short-form-video-for-small-business'], work: ['cowboy-jack', 'bedhead-marketing', 'elvae-sleep'],
  },
  {
    slug: 'montrose', name: 'Montrose', county: 'Inner Loop Houston', lat: 29.742, lng: -95.391, zips: ['77006', '77019', '77098'],
    title: 'Montrose Marketing Agency | Branding & Web Design, Houston',
    description: 'Marketing for Montrose, Houston: bold branding, websites, video, social and SEO for restaurants, galleries, salons, studios and creative businesses.',
    headline: 'Normal is <em>bad for business here.</em>',
    lead: 'Brand, web and video for Montrose restaurants, galleries, salons and studios that would rather be interesting than safe.',
    answer: 'Because Marketing builds brands, websites, video and social media for Montrose businesses in Houston. We help restaurants, salons, galleries, studios and shops turn a strong personality into search rankings, bookings and regulars.',
    local: [
      { h: 'Planned to be proper, famous for the opposite', html: '<p>J.W. Link laid out Montrose in 1911 as an elegant streetcar suburb with wide boulevards. His own mansion is now part of the University of St. Thomas. Over the following decades artists, students and musicians moved in, and since the 1970s the neighborhood has been the center of Houston’s LGBTQ+ community.</p><p>The Menil Collection adds a world-class museum that’s free to enter. Next door you might find a tattoo studio, a tasting menu and a bungalow full of plants.</p>' },
      { h: 'You can’t fake it in Montrose', html: '<p>Customers here have good radar for borrowed style. A brand that copies whatever is trending will look tired in a year. We start with what’s true about you, find the sharpest way to say it, and carry it through the sign, the menu, the website and the first line of your Instagram bio.</p><p>Then we do the unglamorous part, because even the most original place on Westheimer still needs its hours, menu and reservation link to be right on Google.</p>' },
    ],
    plays: [
      { name: 'Brands with a point of view', text: 'Naming, logos, voice and visual systems that look like nobody else’s.', href: brand },
      { name: 'Short-form video', text: 'The kitchen, the chair, the kiln. We film the process people love to watch.', href: video },
      { name: 'Menus and bookings that work', text: 'Fast sites with readable menus, not PDFs, plus reservations and events.', href: web },
      { name: 'Social media', text: 'A steady rhythm of posts in your voice, including replies.', href: social },
    ],
    idea: { name: 'The one-night-only', text: 'Montrose shows up for things that won’t happen twice.', steps: ['Invite a local artist, chef or maker for a single evening with limited spots.', 'Announce it to your email list first, then on social, so subscribers feel like insiders.', 'Film it, and use the clips for the next month of posts.'] },
    searches: ['montrose restaurants open late', 'hair colorist 77006', 'art gallery near the menil', 'tattoo studio westheimer'],
    faqs: [
      { q: 'Will you tone our brand down?', a: 'No. Our job is to make it clear, not quiet. We’ll tell you when something is confusing customers, and the personality stays yours.' },
      { q: 'Is Instagram enough for a Montrose business?', a: 'It’s a great start, but you don’t own it. A website and email list protect you when an algorithm changes, and most people still check Google for hours and directions.' },
      { q: 'Do you work with artists and creators?', a: 'Yes. Our founder, Brandon Bain, is a songwriter as well as a marketer, and we have a page about marketing for authors and creators.' },
    ],
    near: ['river-oaks', 'downtown-midtown', 'houston-heights', 'bellaire-west-university'], industries: ['authors-creators', 'consumer-brands', 'retail-showrooms'],
    posts: ['how-to-win-followers-influence-buyers', 'brand-identity-more-than-a-logo', 'video-marketing-for-small-business'], work: ['cowboy-jack', 'bedhead-marketing', 'xtreme-living'],
  },
  {
    slug: 'galleria-uptown', name: 'Galleria & Uptown', pin: 'Galleria', county: 'Houston', lat: 29.739, lng: -95.464, zips: ['77027', '77056', '77057'],
    title: 'Galleria Area Marketing Agency | Uptown Houston SEO & Web',
    description: 'Marketing for Uptown and Galleria-area businesses in Houston: websites, SEO, Google Ads, branding and pitch decks for firms, retail, hotels and medspas.',
    headline: 'Be the first choice <em>on Post Oak.</em>',
    lead: 'Websites, search and sales materials for the firms, clinics and retailers sharing a skyline with Williams Tower.',
    answer: 'Because Marketing helps Uptown Houston and Galleria-area businesses compete with premium websites, SEO, Google Ads, branding and pitch decks. We are a Houston agency serving professional firms, medspas, retailers, restaurants and hospitality around Post Oak and Westheimer.',
    local: [
      { h: 'A second downtown, with better shopping', html: '<p>The Galleria turned a stretch of west Houston into an international shopping destination, and the 64-story Williams Tower, finished in the early 1980s, gave it a landmark you can see for miles. At its foot, the 64-foot Gerald D. Hines Waterwall is one of the most photographed places in the city.</p><p>Offices, hotels, condos and restaurants now fill the blocks around them. Few areas in Texas put this many well-funded competitors within walking distance.</p>' },
      { h: 'Three audiences, all in a hurry', html: '<p>Office workers want lunch, a trainer and a dentist close by. Visitors, many of them international, want directions and an open table. Residents want someone excellent they can keep.</p><p>Clicks for medical, legal and cosmetic services are expensive in this part of town, so sending paid traffic to a generic homepage wastes money. We build a specific landing page for each offer, test it, then raise the budget only when the numbers support it.</p>' },
    ],
    plays: [
      { name: 'Google Ads with real landing pages', text: 'One offer, one page, one action, tracked through to the booking.', href: ads },
      { name: 'Premium websites', text: 'Design that looks at home beside national luxury brands and loads faster than they do.', href: web },
      { name: 'Pitch decks', text: 'Investor and sales presentations for the firms upstairs.', href: decks },
      { name: 'Show up in AI answers', text: 'Content structured so assistants can recommend you to visitors who ask.', href: ai },
    ],
    idea: { name: 'The concierge kit', text: 'Hotel staff and building managers get asked for recommendations all day. Make yours the easy answer.', steps: ['Create a single page with your hours, map, parking, price range and a direct booking link.', 'Print a small card with a QR code to that page.', 'Drop it off in person at nearby hotels and towers, and refresh it each quarter.'] },
    searches: ['botox near the galleria houston', 'business lunch post oak blvd', 'immigration lawyer 77056', 'hotel near waterwall'],
    faqs: [
      { q: 'Are Google Ads worth it in such a competitive area?', a: 'They can be, if your average sale supports the click cost. We work out your break-even first with your own numbers. If it doesn’t work on paper, we recommend SEO or another channel instead.' },
      { q: 'Can you help us compete with national brands?', a: 'Yes. You won’t outspend them, so we focus on what they do badly: local detail, quick replies, real people and specific pages.' },
      { q: 'Do you meet clients in Uptown?', a: 'Yes. We’re based in Houston and can meet in person when it helps. Most ongoing work happens on short video calls.' },
    ],
    near: ['river-oaks', 'memorial', 'bellaire-west-university', 'montrose'], industries: ['therapists-healthcare', 'retail-showrooms', 'real-estate'],
    posts: ['landing-pages-that-convert', 'how-to-calculate-marketing-roi', 'pitch-deck-slide-by-slide'], work: ['xtreme-living', 'rohmtek', 'bedhead-marketing'],
  },
  {
    slug: 'memorial', name: 'Memorial', county: 'West Houston', lat: 29.775, lng: -95.53, zips: ['77024', '77043', '77079'],
    title: 'Memorial Houston Marketing Agency | SEO & Web Design',
    description: 'Marketing for the Memorial area of Houston: websites, SEO, branding and ads for practices, home pros and retailers in the Villages, CityCentre and Memorial City.',
    headline: 'Six villages. <em>One name they remember.</em>',
    lead: 'Websites, SEO and brand work for businesses serving the Memorial Villages, Memorial City and CityCentre.',
    answer: 'Because Marketing helps Memorial-area businesses in Houston attract high-value local clients with websites, SEO, branding and targeted ads. We serve the Memorial Villages, Memorial City, CityCentre and Town & Country from our Houston base.',
    local: [
      { h: 'Small cities inside the big one', html: '<p>Bunker Hill, Hedwig, Hilshire, Hunters Creek, Piney Point and Spring Valley are separate villages surrounded by Houston, tucked under tall pines along Buffalo Bayou. Residents may say Memorial, a village name or just Houston, and their mail says Houston 77024.</p><p>Google has the same trouble. Someone searching for “Bunker Hill landscaper” can be shown businesses from Baytown to Sugar Land. Mentioning the villages naturally on a well-built page helps the right customer find you.</p>' },
      { h: 'Where the errands happen', html: '<p>The daily center of gravity is along I-10: Memorial City with its mall and medical center, and CityCentre, which replaced the old Town & Country Mall and opened its first phase in 2009. There’s plenty of foot traffic, but rents are high, and a store needs customers who return.</p><p>Homes here are large and often older, so remodelers, landscapers, pool companies and designers do well when they show finished projects at the right scale. We photograph the work and organize it by the kind of house it is.</p>' },
    ],
    plays: [
      { name: 'Project-gallery websites', text: 'Organized portfolios for remodelers, landscapers, pool builders and designers.', href: web },
      { name: 'Village-aware SEO', text: 'Content that covers the six villages and 77024 without thin copycat pages.', href: seo },
      { name: 'Medical practice marketing', text: 'Service pages, reviews and booking for practices near Memorial City.', href: leads },
      { name: 'Neighborhood ads', text: 'Search and social campaigns limited to the zip codes that match your ideal client.', href: ads },
    ],
    idea: { name: 'The yard-sign follow-through', text: 'One good project on a Memorial street gets noticed by every neighbor who walks past.', steps: ['Put a short web address or QR code on the job-site sign.', 'Send it to a page with that project’s style of work, not your homepage.', 'After completion, mail nearby homes a photo card, with the owner’s permission.'] },
    searches: ['pool builder memorial villages', 'orthopedic doctor memorial city', 'citycentre date night', 'landscape design 77024'],
    faqs: [
      { q: 'Should I make a page for every Memorial Village?', a: 'Usually not. Six near-identical pages can hurt you. One strong Memorial page that covers the villages, with real projects from each, works better.' },
      { q: 'Do you cover Spring Branch too?', a: 'Yes. Spring Branch, Memorial and the I-10 corridor out to the Energy Corridor are all in our service area.' },
      { q: 'How do you reach homeowners without wasting ad money?', a: 'We limit ads to selected zip codes, use searches that signal a real project, and send people to a page about that project type. Then we track which calls become jobs.' },
    ],
    near: ['energy-corridor', 'galleria-uptown', 'houston-heights', 'river-oaks'], industries: ['home-builders-remodelers', 'therapists-healthcare', 'real-estate'],
    posts: ['landing-pages-that-convert', 'how-to-track-marketing-results', 'how-long-does-seo-take'], work: ['xtreme-living', 'know-your-worth-counseling', 'elvae-sleep'],
  },
  {
    slug: 'energy-corridor', name: 'Energy Corridor', pin: 'Energy Corridor', county: 'West Houston', lat: 29.777, lng: -95.63, zips: ['77077', '77079', '77094'],
    title: 'Energy Corridor Marketing Agency | B2B Web & SEO, Houston',
    description: 'B2B marketing for the Energy Corridor in Houston: technical websites, pitch decks, 3D video, SEO and lead generation for energy and professional firms.',
    headline: 'Energy buyers don’t browse. <em>They shortlist.</em>',
    lead: 'Technical websites, sales decks and B2B search for companies selling into one of the largest energy districts in the country.',
    answer: 'Because Marketing helps Energy Corridor companies win B2B work with technical websites, sales decks, 3D product video, SEO and lead generation. We are a Houston agency with industrial clients such as RohmTek, and we also help the restaurants, clinics and services that support the district’s workforce.',
    local: [
      { h: 'Global headquarters, local lunch rush', html: '<p>ConocoPhillips, Shell, BP and Citgo all have major operations here, and so do Sysco and Gulf States Toyota, which are headquartered in the district. The Energy Corridor District counts about 71,000 jobs with more than 2,800 employers along I-10.</p><p>That number matters. For every household name there are hundreds of suppliers, consultants, labs and software firms trying to get on the same approved vendor lists.</p>' },
      { h: 'What a technical buyer needs from you', html: '<p>Long sales cycles involve several people: an engineer who checks specs, a manager who checks risk and a buyer who checks price. Most never fill in a form. They read, save a PDF and pass it along.</p><p>So we give each of them something to find. Clear application pages, downloadable data sheets, case studies with real numbers you’ve approved, and a deck your salesperson isn’t embarrassed to open. Our work for RohmTek includes an instrument finder that leads a field engineer to the right rental.</p>' },
    ],
    plays: [
      { name: 'Technical websites', text: 'Product finders, spec sheets and quote requests, organized the way engineers think.', href: web },
      { name: 'Sales decks and proposals', text: 'Clear, persuasive slides for bids, vendor days and boardrooms.', href: decks },
      { name: '3D and process video', text: 'Show the inside of equipment that no camera can reach.', href: video },
      { name: 'Portals and tools', text: 'Custom web apps for customers, field teams and distributors.', href: apps },
    ],
    idea: { name: 'The engineer’s shortcut', text: 'The most useful page on an industrial website is often a small tool.', steps: ['Ask your sales engineers which calculation or comparison they do on every call.', 'Turn it into a simple calculator or selector on your site.', 'Let people use it freely, and offer to email the results with your contact details.'] },
    searches: ['gas analyzer rental houston', 'process safety consultant energy corridor', 'corporate catering 77079', 'industrial web design houston'],
    faqs: [
      { q: 'Do you have oil and gas or industrial experience?', a: 'Yes. RohmTek, a Houston analytical instrument rental and lab services company, is one of our case studies, and past clients include Lone Star Industrial Materials and Moore Control Systems.' },
      { q: 'Does SEO work for B2B companies?', a: 'Yes. Search volumes are smaller, but one right visitor can be worth a year of retail traffic. We target specific applications and part types rather than broad terms.' },
      { q: 'I run a restaurant near the offices. Is this page for me?', a: 'Yes. We help restaurants, gyms, clinics and services reach the weekday crowd with map rankings, catering pages and lunchtime ads.' },
    ],
    near: ['memorial', 'cypress', 'sugar-land', 'galleria-uptown'], industries: ['b2b-industrial', 'therapists-healthcare', 'consumer-brands'],
    posts: ['b2b-marketing-cheat-codes', 'does-your-business-need-a-custom-web-app', 'power-of-a-great-pitch-deck'], work: ['rohmtek', 'texas-pro-fleet', 'bednet'],
  },
  {
    slug: 'downtown-midtown', name: 'Downtown & Midtown', pin: 'Downtown', county: 'Central Houston', lat: 29.754, lng: -95.366, zips: ['77002', '77004', '77006', '77010'],
    title: 'Downtown Houston Marketing Agency | Midtown Web & SEO',
    description: 'Marketing for Downtown and Midtown Houston: websites, SEO, pitch decks, video and social for startups, firms, restaurants, venues and event companies.',
    headline: 'Get seen above ground, <em>and in the tunnels.</em>',
    lead: 'Websites, decks and local search for the firms, founders, restaurants and venues in the middle of it all.',
    answer: 'Because Marketing helps Downtown and Midtown Houston businesses with websites, SEO, pitch decks, video and social media. We’re a Houston agency working with professional firms, startups, restaurants and venues from the Theater District to the Ion.',
    local: [
      { h: 'A city with a second layer', html: '<p>Houston began at Allen’s Landing in 1836. Today Downtown covers under two square miles, yet it has a second city below it: about six miles of air-conditioned tunnels linking 95 blocks, mostly open on weekdays.</p><p>That creates an odd marketing problem. A lunch counter can have thousands of people walking past at noon and be nearly invisible on a map at street level. Your listing has to explain which building, which level and which hours.</p>' },
      { h: 'Weekdays, game nights and opening nights', html: '<p>Office workers arrive by day. After five, the crowd changes: the Theater District’s nine resident arts organizations, ballgames, conventions at the George R. Brown and concerts at Discovery Green. Midtown, on the light rail line, brings apartments, nightlife and startups around the Ion innovation hub.</p><p>We plan by time as well as place. The right ad at 11 a.m. on Tuesday is the wrong ad at 6 p.m. on Friday, even on the same block.</p>' },
    ],
    plays: [
      { name: 'Pitch decks for founders', text: 'Our clients have raised more than $20 million with materials we helped make.', href: decks },
      { name: 'Websites for firms and startups', text: 'Clear positioning, quick launch and room to grow.', href: web },
      { name: 'Time-of-day ads', text: 'Lunch, happy hour, pre-show and convention campaigns that switch on when they matter.', href: ads },
      { name: 'Maps for tricky locations', text: 'Entrances, levels, parking and photos, so people can truly find you.', href: seo },
    ],
    idea: { name: 'The convention calendar', text: 'Big conventions bring thousands of people with badges, budgets and no dinner plans.', steps: ['Check the public event calendar for the George R. Brown each quarter.', 'Pick the three events whose attendees suit you best.', 'Run ads inside a short walk of the center on those dates, with a page written for that crowd.'] },
    searches: ['tunnel lunch downtown houston', 'startup pitch deck designer houston', 'pre theater dinner downtown', 'midtown houston coworking'],
    faqs: [
      { q: 'How do I show up on Google Maps if I’m in the tunnels?', a: 'Use the building’s street address with the level or suite, add photos of the route, list your real weekday hours and describe the nearest entrance. We set this up and test it by walking the directions.' },
      { q: 'Do you help startups raise money?', a: 'We design and write pitch decks and supporting materials. We don’t raise funds or give investment advice, but our clients have raised over $20 million with materials we helped create.' },
      { q: 'Can you handle events and venues?', a: 'Yes. We build event pages, promotional video, email and social campaigns, and set up tracking so you know what sold the tickets.' },
    ],
    near: ['montrose', 'houston-heights', 'river-oaks', 'galleria-uptown'], industries: ['b2b-industrial', 'nonprofits', 'authors-creators'],
    posts: ['pitch-deck-slide-by-slide', 'the-problem-with-perfect-the-minimally-viable-product', 'how-to-choose-a-marketing-agency'], work: ['bednet', 'rohmtek', 'school-safety-solutions'],
  },
  {
    slug: 'bellaire-west-university', name: 'Bellaire & West University', pin: 'Bellaire', county: 'Harris County', lat: 29.706, lng: -95.458, zips: ['77005', '77401'],
    title: 'Bellaire & West University Marketing Agency | SEO & Web',
    description: 'Marketing for Bellaire, West University Place and Rice Village: websites, SEO, reviews and content for practices, tutors, home pros and boutiques.',
    headline: 'Do your homework. <em>Your customers will.</em>',
    lead: 'Websites, content and local SEO for businesses in the City of Homes, West U and Rice Village, where buyers read everything twice.',
    answer: 'Because Marketing helps businesses in Bellaire and West University Place earn local trust with clear websites, helpful content, SEO and reviews. We are based in Houston and serve practices, tutors, home professionals and boutiques in 77401, 77005 and Rice Village.',
    local: [
      { h: 'Two small cities with strong opinions', html: '<p>Bellaire was founded in 1908 and picked up its “City of Homes” nickname in 1947. West University Place sold its first lots in 1917, close to the new Rice Institute, and a Rice English major named many of its streets, which is why you can drive from Shakespeare to Chaucer to Dryden.</p><p>Both are separate cities surrounded by Houston, with 17,202 and 14,955 residents in the 2020 census. Small numbers, but these households plan carefully and stay for years.</p>' },
      { h: 'Educated buyers reward good answers', html: '<p>With Rice University and the Texas Medical Center nearby, many of your customers are doctors, researchers and teachers. They look for qualifications, compare options and notice typos. Thin content does more harm than no content.</p><p>So this is the area where we lean hardest on writing: detailed service pages, honest pricing guidance, articles that answer the second question as well as the first, and proof for every claim. It pays twice, because the same content is what AI assistants like to quote.</p>' },
    ],
    plays: [
      { name: 'Content worth reading', text: 'Well-researched articles and service pages written for people who’ll check.', href: content },
      { name: 'AI and search visibility', text: 'Structured, sourced answers that Google and assistants can cite.', href: ai },
      { name: 'Websites for practices and tutors', text: 'Credentials, process, scheduling and forms, laid out clearly.', href: web },
      { name: 'Rice Village retail', text: 'Local SEO and simple online stores for shops near campus.', href: seo },
    ],
    idea: { name: 'Shakespeare Street specials', text: 'West U may be the only place in Houston where a literary joke doubles as a location ad.', steps: ['Write a short series of ads or window signs in the style of the authors on the street signs. They’re long out of copyright.', 'Post one a week, and let customers vote on the next author.', 'Collect them on a page about your West U store, so the fun also helps you rank.'] },
    searches: ['sat tutor west university', 'teardown home builder bellaire tx', 'rice village boutiques', 'child psychologist 77401'],
    faqs: [
      { q: 'Are Bellaire and West U part of Houston for SEO?', a: 'They’re separate cities, but many addresses and searches say Houston. We use both names on your site and keep your official address the same everywhere.' },
      { q: 'Do you market therapists, tutors and medical practices?', a: 'Yes. We run SEO for Know Your Worth Counseling, a Texas telehealth practice, and we write healthcare content carefully, with your clinical review.' },
      { q: 'How often should we publish articles?', a: 'One excellent article a month beats four average ones. We pick topics from real searches and the questions your customers ask you.' },
    ],
    near: ['galleria-uptown', 'montrose', 'river-oaks', 'sugar-land'], industries: ['therapists-healthcare', 'home-builders-remodelers', 'retail-showrooms'],
    posts: ['seo-for-therapists-and-counselors', 'what-is-aeo-answer-engine-optimization', 'what-is-content-marketing'], work: ['know-your-worth-counseling', 'school-safety-solutions', 'elvae-sleep'],
  },
];

export const AREAS_HUB = '/houston-areas-we-serve';
export const areaHref = (slug: string) => `/${slug}-marketing-agency`;
export const KATY = { slug: 'katy', name: 'Katy', county: 'West of Houston', lat: 29.786, lng: -95.824 };

/** Real photos of each place, all free to reuse. Files are in src/assets/areas/<slug>.jpg; credit is required by most licenses. */
export type AreaPhoto = { alt: string; caption: string; author: string; license: string; licenseUrl?: string; source: string; pos?: string };
export const AREA_PHOTOS: Record<string, AreaPhoto> = {
  'pearland': { alt: 'Red Southern Pacific caboose beside the restored railroad depot in Pearland, Texas', caption: 'Pearland’s old railroad depot.', author: 'Patrick Feller', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', source: 'https://commons.wikimedia.org/wiki/File:GCSF_depot_Pearland_Texas.jpg', pos: '60% 55%' },
  'sugar-land': { alt: 'The Imperial Sugar silos and brick Char House in Sugar Land, Texas', caption: 'The Imperial Sugar refinery, where Sugar Land got its name.', author: 'Jim Evans', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:The_Sugar_Land_Refinery.jpg', pos: '58% 50%' },
  'conroe': { alt: 'Lake Conroe at sunset, seen from a boat', caption: 'Lake Conroe on the Fourth of July.', author: 'Trey Perry', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0', source: 'https://commons.wikimedia.org/wiki/File:Lake_Conroe_on_July_4th.jpg', pos: '50% 45%' },
  'spring': { alt: 'Yellow storefronts along the street in Old Town Spring, Texas', caption: 'Old Town Spring.', author: 'Renelibrary', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Old_Town_Spring_Wiki_1.jpg', pos: '40% 60%' },
  'the-woodlands': { alt: 'Crowd at the Cynthia Woods Mitchell Pavilion lit in blue in The Woodlands, Texas', caption: 'The Cynthia Woods Mitchell Pavilion.', author: 'Woodlands Pavilion', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Pavilion_Blue.jpg' },
  'cypress': { alt: 'Orange sunset over tall pines and a walking path in Cypress, Texas', caption: 'A sunset over Cypress.', author: 'Michael Martin', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0', source: 'https://commons.wikimedia.org/wiki/File:Cypress_sunset_-_Flickr_-_pinemikey.jpg', pos: '40% 70%' },
  'tomball': { alt: 'The Griffin House, a cream wooden home with a long porch, in Tomball, Texas', caption: 'The Griffin House in Tomball.', author: 'Michael Martin', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0', source: 'https://commons.wikimedia.org/wiki/File:Griffin_House_-_Flickr_-_pinemikey.jpg', pos: '55% 55%' },
  'humble-atascocita': { alt: 'Green Welcome to the City of Humble sign in front of trees', caption: 'Welcome to Humble.', author: 'WhisperToMe', license: 'public domain', source: 'https://commons.wikimedia.org/wiki/File:HumbleTXSign.JPG', pos: '48% 45%' },
  'pasadena': { alt: 'Armand Bayou near Pasadena, Texas', caption: 'Armand Bayou, on Pasadena’s south side.', author: 'Jim Evans', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Armand_Bayou.jpg' },
  'clear-lake': { alt: 'The red Kemah Boardwalk entrance arch in Kemah, Texas', caption: 'The Kemah Boardwalk, just down the bay.', author: 'Tony Webster', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', source: 'https://commons.wikimedia.org/wiki/File:Kemah_Boardwalk_in_Kemah,_Texas_(47557130751).jpg', pos: '50% 80%' },
  'friendswood': { alt: 'Friendswood City Hall with three flags flying out front, Friendswood, Texas', caption: 'Friendswood City Hall.', author: 'Nsaum75', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Friendswood_Texas_City_Hall_77546.jpg', pos: '60% 60%' },
  'missouri-city': { alt: 'Brick clock tower at Township Square in Missouri City, Texas', caption: 'Township Square in Missouri City.', author: 'Adavyd', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Township_Square_Missouri_City_Texas_DSC_3256_ad.JPG', pos: '55% 35%' },
  'houston-heights': { alt: 'Palms and the brick Heights sign on Heights Boulevard in Houston', caption: 'The Heights Boulevard esplanade.', author: 'Ed Uthman', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0', source: 'https://commons.wikimedia.org/wiki/File:Heights_Boulevard_Esplanade_(HDR).jpg', pos: '60% 60%' },
  'montrose': { alt: 'Black and white photo of the Link-Lee Mansion and University of St. Thomas sign in Montrose, Houston', caption: 'The Link-Lee Mansion, home of Montrose’s founder.', author: 'Ruizda', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Link_Lee_Mansion,_the_University_of_Saint_Thomas.jpg', pos: '70% 60%' },
  'galleria-uptown': { alt: 'Williams Tower rising over Uptown Houston', caption: 'Williams Tower and Uptown Houston in 2013.', author: 'Agsftw', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:BBVA_Compass_Plaza_and_Williams_Tower_-_Dec_2013.JPG', pos: '100% 30%' },
  'downtown-midtown': { alt: 'Discovery Green and the Downtown Houston skyline', caption: 'Discovery Green, Downtown Houston.', author: '2013hcmj', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:Panoramic_View_of_Discover_Green_Park_in_Houston.JPG', pos: '92% 40%' },
  'baytown': { alt: 'The Fred Hartman Bridge seen across the water from a marina dock in Baytown, Texas', caption: 'The Fred Hartman Bridge over the ship channel.', author: 'Patrick Feller', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', source: 'https://commons.wikimedia.org/wiki/File:Fred_Hartman_Bridge,_Baytown,_Texas_1209261519.jpg', pos: '55% 50%' },
  'kingwood': { alt: 'Aerial view of Lake Houston and lakeside neighborhoods', caption: 'Lake Houston from the air.', author: 'Famartin', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:2025-09-12_15_17_08_Aerial_view_south_across_Lake_Houston_in_Houston,_Harris_County,_Texas,_from_an_aircraft_heading_towards_George_Bush_Intercontinental_Airport.jpg' },
  'river-oaks': { alt: 'The Bayou Bend mansion and gardens in River Oaks, Houston', caption: 'Bayou Bend, the Hogg family home in River Oaks.', author: 'Carol M. Highsmith', license: 'public domain', source: 'https://commons.wikimedia.org/wiki/File:Mansion_at_the_Bayou_Bend_Collection_and_Gardens_in_the_River_Oaks_neighborhood_of_Houston,_Texas_LCCN2014630973.tif' },
  'memorial': { alt: 'Plaza Way at CityCentre in west Houston', caption: 'Plaza Way at CityCentre.', author: 'JAGarcia', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0', source: 'https://commons.wikimedia.org/wiki/File:Plaza_Way_-_panoramio.jpg' },
  'energy-corridor': { alt: 'Trail and trees at Terry Hershey Park with an office building behind, west Houston', caption: 'Terry Hershey Park, near Eldridge Parkway.', author: 'TheDarthEgg', license: 'public domain', source: 'https://commons.wikimedia.org/wiki/File:Terry_Hershey_Panorama.jpg', pos: '18% 50%' },
  'bellaire-west-university': { alt: 'Green and yellow historic streetcar at Paseo Park in Bellaire, Texas', caption: 'Bellaire’s old streetcar at Paseo Park.', author: 'i_am_jim', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0', source: 'https://commons.wikimedia.org/wiki/File:BellaireTexasStreetcar.jpg', pos: '55% 60%' },
  'league-city': { alt: 'Bridge and lily pond in League Park, League City, Texas', caption: 'League Park in League City.', author: 'Patrick Feller', license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0', source: 'https://commons.wikimedia.org/wiki/File:LeagueCityTX_LeaguePark_Bridge%26LilyPond.jpg' },
  'richmond-rosenberg': { alt: 'The domed Fort Bend County Courthouse in Richmond, Texas', caption: 'The Fort Bend County Courthouse in Richmond.', author: 'Adavyd', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Fort_Bend_County_Courthouse_Richmond_Texas_DSC_6372_ad.JPG' },
  'katy': { alt: 'The white J.V. Cardiff & Sons rice drier beside the railroad tracks in Katy, Texas', caption: 'The old Cardiff rice drier, from Katy’s rice-farming days.', author: 'Chday', license: 'public domain', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', source: 'https://commons.wikimedia.org/wiki/File:Dryer_Silo,_Katy_Texas.jpg', pos: '42% 50%' },
};
