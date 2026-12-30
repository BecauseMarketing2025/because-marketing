// Real work shown as image/video grids on inner pages (Gallery.astro).
// Images live in src/assets/gallery/, videos (short, silent loops) in public/gallery/.
// Only real work: never invent clients or results. Work made with our sister company is credited to Bedhead Marketing.
export type GalleryItem = {
  /** File in src/assets/gallery/. Leave out only for an animated chart tile. */
  img?: string;
  /** Animated chart in place of an image (EmberChart.astro holds the data). */
  chart?: 'search-value';
  alt: string;
  caption: string;
  /** File in public/gallery/, played muted on loop once the tile is on screen. */
  video?: string;
  /** Tile size on desktop's 6-column grid: std 2x2, wide 4x2, tall 2x3, big 4x3. full: a wide screenshot shown whole above the grid, caption below. */
  size?: 'std' | 'wide' | 'tall' | 'big' | 'full';
  /** contain: show the whole image (cut-out mockups). top: crop from the top (phones, emails, pages). */
  fit?: 'contain' | 'top';
  /** full: span both columns on phones (use on a last tile that would sit alone). */
  mobile?: 'full';
};
export type Gallery = { title: string; lead?: string; credit?: string; items: GalleryItem[]; /** Optional definition box above the work. */ note?: { title: string; text: string } };

const BEDHEAD = 'Some of this work was made with our sister company, Bedhead Marketing.';

export const GALLERIES: Record<string, Gallery> = {
  'content-marketing': {
    title: 'Search growth you can see',
    lead: 'SpyFu estimates of the free Google traffic earned by brands whose content and SEO we run, shown as monthly click value.',
    credit: 'Made with our sister company, Bedhead Marketing.',
    note: {
      title: 'What is click value?',
      text: 'It’s what you would have to spend on Google Ads each month to buy the same clicks these sites now get from organic search for free. SpyFu multiplies each keyword’s estimated clicks by what advertisers pay per click for it. So $21.9k in click value means about $21.9k a month in traffic you don’t have to pay Google for, and it keeps coming after the content is published.',
    },
    items: [
      { img: 'seo-growth-sml.jpg', size: 'full', alt: 'SpyFu chart: shopmattresslab.com organic click value rising to about $21.9k a month', caption: 'Shop Mattress Lab: 1,093 organic keywords, about $21.9k a month in click value' },
      { img: 'seo-growth-suave.jpg', size: 'full', alt: 'SpyFu chart: suavemattress.com organic click value rising click value click value from near zero to $4.25k a month since October 2026', caption: 'Suave: 677 keywords, click value from near zero to $4.25k a month since October' },
      { img: 'seo-growth-bedhead.jpg', size: 'full', alt: 'SpyFu chart: bedheadmarketing.com organic click value rising to $3.17k a month', caption: 'Bedhead Marketing: click value up from about $200 to $3.17k a month in 2026' },
    ],
  },
  'video-production': {
    title: 'Films, 3D & motion',
    lead: 'Product films, social cuts, 3D renderings and animated explainers, made to stop the scroll and sell the detail.',
    credit: BEDHEAD,
    items: [
      { img: 'suave-up-close.jpg', video: 'suave-up-close.mp4', size: 'big', alt: '3D film of a Suave mattress being built layer by layer', caption: 'Suave: 3D film, art direction and brand design' },
      { img: 'reel-suave.jpg', video: 'suave-see-it-everywhere.mp4', size: 'tall', alt: 'Vertical social video for Suave', caption: 'Suave: vertical social campaign' },
      { img: 'reel-skechers.jpg', video: 'skechers-comfort-tech.mp4', alt: 'Skechers comfort technology film', caption: 'Skechers: comfort technology film' },
      { img: 'reel-springair-copper.jpg', video: 'springair-why-copper.mp4', alt: 'Spring Air Copper product film', caption: 'Spring Air Copper: why copper' },
      { img: 'reel-inteligrid.jpg', video: 'inteligrid-layers.mp4', alt: '3D animation of IntelliGrid mattress layers', caption: 'IntelliGrid: 3D features animation' },
      { img: 'showroom-3d.jpg', video: 'interactive-showroom.mp4', alt: 'Interactive 3D showroom', caption: 'Interactive 3D showroom' },
      { img: 'layers-3d.jpg', fit: 'contain', alt: '3D rendering of a mattress with its layers pulled apart', caption: '3D rendering: layer-by-layer cutaway' },
      { img: 'dharma-3d.jpg', fit: 'contain', alt: '3D rendering of the PranaSleep Dharma mattress', caption: 'PranaSleep Dharma: 3D product render' },
      { img: 'reel-tumble-pillow.jpg', video: 'tumble-pillow.mp4', size: 'wide', alt: 'Animated explainer for the Tumble adjustable pillow', caption: 'Tumble: pillow explainer' },
      { img: 'qube-cooling-3d.jpg', mobile: 'full', alt: 'Illustration of cooling airflow through a mattress', caption: 'Qube: cooling technology graphic' },
    ],
  },
  'social-media-marketing': {
    title: 'Made for the feed',
    lead: 'Short video, paid social creative and branded pages that look like one brand everywhere they show up.',
    credit: BEDHEAD,
    items: [
      { img: 'reel-tumble-topper.jpg', video: 'tumble-topper.mp4', size: 'big', alt: 'Tumble mattress topper video ad', caption: 'Tumble: topper video ad' },
      { img: 'reel-suave.jpg', video: 'suave-see-it-everywhere.mp4', size: 'tall', alt: 'Vertical social video for Suave', caption: 'Suave: vertical social campaign' },
      { img: 'fb-ads.jpg', fit: 'contain', alt: 'Facebook ad on a phone', caption: 'Paid social: one idea, one image, one next step' },
      { img: 'feels-ad.jpg', alt: 'Social graphic showing a mattress feel scale', caption: 'Product graphic: the feel scale, made shareable' },
      { img: 'fb-page-imac.jpg', mobile: 'full', fit: 'contain', alt: 'A branded Facebook page on a desktop screen', caption: 'A Facebook page built out in brand' },
    ],
  },
  'lead-generation': {
    title: 'Found first',
    lead: 'Get found on Google, land on a page that sells, get the alert, know what it earned. Here is each step.',
    credit: BEDHEAD,
    items: [
      { chart: 'search-value', size: 'wide', alt: 'Chart of Shop Mattress Lab’s estimated monthly Google click value rising from near zero in early 2025 to $21.9k in December 2026, a pace of about $263k a year', caption: 'SpyFu estimate. Yearly = latest month × 12.' },
      { img: 'lead-gen-google-profile.jpg', alt: 'Because Marketing’s Google rating and a client review on a phone', caption: 'Found: 4.9 stars on Google' },
      { img: 'lead-gen-landing-page.jpg', alt: 'Truly Guided Plumbing website on a phone with Schedule Service and Get Emergency Plumbing Help buttons', caption: 'Clicked: Truly Guided Plumbing' },
      { img: 'lead-gen-alert-email.jpg', alt: 'New lead alert email with sample contact details', caption: 'Alerted: new-lead email (sample)' },
      { img: 'lead-gen-roi.jpg', alt: 'Because Marketing ROI calculator showing $3.80 back for every $1 spent, using sample numbers', caption: 'Measured: ROI calculator (sample)' },
    ],
  },
  'marketing-automation': {
    title: 'Running while you sleep',
    lead: 'The emails, alerts and dashboards behind a lead system. The first two are the ones our own website sends.',
    items: [
      { img: 'email-confirmation.jpg', size: 'tall', fit: 'top', alt: 'Branded confirmation email sent to a new lead', caption: 'Instant, on-brand confirmation for every new lead' },
      { img: 'email-lead-alert.jpg', size: 'tall', fit: 'top', alt: 'New lead alert email with the lead details', caption: 'New-lead alert with a one-tap call button' },
      { img: 'reputation-dashboard.jpg', mobile: 'full', size: 'tall', fit: 'contain', alt: 'Online reputation reporting dashboard', caption: 'Review and reputation reporting' },
    ],
  },
  'pitch-decks-sales-materials': {
    title: 'Materials that close',
    lead: 'Lookbooks, decks, brochures, booths and point-of-purchase pieces, designed to match the brand and printed right.',
    credit: BEDHEAD,
    items: [
      { img: 'lookbook-art-of-rest.jpg', size: 'wide', alt: 'Elvaé lookbook spread titled The Art of Rest', caption: 'Elvaé: The Art of Rest lookbook' },
      { img: 'deck-mad.jpg', fit: 'contain', alt: 'Pitch deck mockup', caption: 'Pitch deck' },
      { img: 'brochure-pool.jpg', fit: 'contain', alt: 'Brochure with process and testimonials', caption: 'Leave-behind with process and reviews' },
      { img: 'retail-toolkit.jpg', size: 'wide', alt: 'Elvaé retail toolkit with displays, lookbook and spec cards', caption: 'Elvaé: complete retail toolkit' },
      { img: 'booth-streamline.jpg', fit: 'contain', alt: 'Streamline Energy trade-show booth', caption: 'Streamline Energy: trade-show booth' },
      { img: 'brochure-kmr.jpg', alt: 'Brochure spread for KMR Home Innovations', caption: 'KMR Home Innovations: brochure spread' },
      { img: 'table-tents.jpg', fit: 'contain', alt: 'Printed table tents', caption: 'Table tents that point to free enrollment' },
      { img: 'lookbook-innerflex.jpg', size: 'wide', alt: 'Elvaé InnerFlex Core 3D lookbook spread', caption: 'Elvaé: InnerFlex Core 3D lookbook spread' },
      { img: 'guide-cover.jpg', fit: 'top', alt: 'Cover of The Marketing Strategy Guide', caption: 'Our own 45-page strategy guide' },
    ],
  },
  'sales-training': {
    title: 'Training that shows up on the floor',
    lead: 'Floor guides, certification and playbooks that give a sales team clear words and a simple process.',
    credit: 'Retail training shown here was built with our sister company, Bedhead Marketing.',
    items: [
      { img: 'on-the-floor.jpg', size: 'wide', alt: 'Retail training page titled Why this matters on the floor', caption: 'Elvaé: why this matters on the floor' },
      { img: 'education-seal.jpg', fit: 'contain', alt: 'Certified Bedhead Education seal', caption: 'Bedhead Education: certification for retail staff' },
      { img: 'guide-sales-tools.jpg', fit: 'top', alt: 'Strategy guide page about raising the close rate', caption: 'Playbook: raise the close rate before you buy more leads' },
      { img: 'guide-know-buyer.jpg', fit: 'top', alt: 'Strategy guide page about knowing the buyer', caption: 'Playbook: know the buyer better than they do' },
      { img: 'guide-offers.jpg', fit: 'top', alt: 'Strategy guide page about making an offer', caption: 'Playbook: make an offer they’d feel silly refusing' },
    ],
  },
  brand: {
    title: 'Brands we’ve built',
    lead: 'Logos, marks, patterns and product lines, carried onto signs, merch, booths and every screen.',
    credit: BEDHEAD,
    items: [
      { img: 'logos-wall.jpg', size: 'big', fit: 'contain', alt: 'Grid of logos designed by Because Marketing', caption: 'Logo work from the portfolio' },
      { img: 'brick.jpg', size: 'tall', fit: 'contain', alt: 'Because Marketing logo engraved in a brick', caption: 'A brand built to last' },
      { img: 'nuwave.jpg', alt: 'Nu Wave logo with a splash of liquid', caption: 'Nu Wave: brand mark' },
      { img: 'suave-pattern.jpg', alt: 'Suave brand pattern on a mattress', caption: 'Suave: brand pattern' },
      { img: 'elvae-lineup.jpg', alt: 'Elvaé collection lineup', caption: 'Elvaé: collection lineup and naming' },
      { img: 'woodlake.jpg', size: 'wide', fit: 'contain', alt: 'A client brand shown on desktop, tablet and phone', caption: 'One brand on every screen' },
      { img: 'crude-sign.jpg', alt: 'Crude Oilfield Solutions logo as a 3D wall sign', caption: 'Crude Oilfield Solutions: logo and signage' },
    ],
  },
};

/** Extra pictures on a case study page (/portfolio/<slug>), under the write-up. */
export const CASE_GALLERIES: Record<string, Gallery> = {
  'my-dog-can-preach': {
    title: 'Two books, one home',
    lead: 'The devotional that started it and the children’s book that followed.',
    items: [
      { img: 'mydog-books.jpg', size: 'wide', alt: 'Stack of My Dog Can Preach books with a black dog on the cover', caption: 'My Dog Can Preach, the first book' },
      { img: 'gift-books.jpg', alt: 'The Greatest Gift children’s book with a boy carrying a puppy in his backpack', caption: 'The Greatest Gift' },
      { img: 'gift-home.jpg', size: 'full', alt: 'The Greatest Gift home page with an illustrated boy, his puppy and the three wise men', caption: 'The children’s book gets its own illustrated home page' },
    ],
  },
  'etj-ministries': {
    title: 'More from the site',
    items: [
      { img: 'etjm-services.jpg', size: 'full', alt: 'ETJ Ministries services: standard operating procedures and comprehensive counseling program support', caption: 'Services, sorted by what churches ask for' },
      { img: 'etjm-involved.jpg', size: 'full', alt: 'ETJ Ministries Get Involved section with Give and Learn cards', caption: 'Give or learn: two clear ways in' },
    ],
  },
  'etj-consulting': {
    title: 'More from the site',
    items: [
      { img: 'etjc-journey.jpg', size: 'full', alt: 'Choose Your Journey section with buttons for mental health professionals, administrators, district leaders and partners', caption: 'Pick your role, get your steps' },
      { img: 'etjc-map.jpg', size: 'full', alt: 'Interactive map of the United States with colored pins for projects, education, employment and speaking', caption: 'An interactive map of national experience' },
      { img: 'etjc-expertise.jpg', size: 'full', alt: 'Areas of Expertise tabs for counseling, threat assessment, software and partner services', caption: 'Expertise in tabs, with detail when you want it' },
    ],
  },
  'safe-and-sound-schools': {
    title: 'More from the site',
    items: [
      { img: 'safe-framework.jpg', size: 'full', alt: 'Rethinking School Safety Together: six connected parts of the Safe and Sound Schools framework', caption: 'The school safety framework, on one screen' },
    ],
  },
  'averted-school-violence': {
    title: 'More from the site',
    items: [
      { img: 'asv-submit.jpg', size: 'full', alt: 'Submit an Incident page explaining the anonymous four-part form', caption: 'Reporting is anonymous and takes under 15 minutes' },
      { img: 'asv-register.jpg', size: 'full', alt: 'Register for ASV form asking for agency, job title and professional affiliation', caption: 'Access is free, and every request is reviewed' },
    ],
  },
  'my-place-early-learning': {
    title: 'More of the work',
    items: [
      { img: 'myplace-virtual-tour.jpg', size: 'full', alt: 'Hand holding a phone in front of the My Place building with the words Virtual Tour', caption: 'A 360° tour for parents who can’t visit during the day' },
      { img: 'myplace-panels.jpg', size: 'full', alt: 'Four panels: request a brochure, book a tour, get started and happiness guaranteed', caption: 'Four next steps for parents' },
      { img: 'myplace-aquarium.jpg', size: 'full', alt: 'My Place home page slide titled Explore the World with a coral aquarium', caption: 'The aquatic room, front and center' },
    ],
  },
  'austin-custom-pools': {
    title: 'More from the site',
    lead: 'Watch a pool get built, turn on the lights and see the first photo break into the services.',
    items: [
      { img: 'acp-build.jpg', size: 'big', alt: 'Finished 3D pool at night with fire bowls and a spa', caption: 'The pool that builds as you scroll' },
      { img: 'acp-night.jpg', size: 'tall', alt: 'Freeform pool with palms, lit after dark', caption: 'Flip the switch: day to night' },
      { img: 'acp-services.jpg', size: 'wide', alt: 'A lakeside pool photo splitting into five service tiles', caption: 'One photo becomes the menu of services' },
      { img: 'acp-phone.jpg', fit: 'top', alt: 'Austin Custom Pools home page on a phone', caption: 'Same water, on a phone' },
    ],
  },
  'elvae-sleep': {
    title: 'One brand, every touchpoint',
    lead: 'From the quilted “e” on the cover to the lookbook, the showroom and the screen.',
    credit: 'Made with our sister company, Bedhead Marketing.',
    items: [
      { img: 'showroom-render.jpg', size: 'big', alt: '3D render of an Elvaé showroom with branded beds, headboard panels and wall pattern', caption: 'Showroom concept in 3D' },
      { img: 'elvae-latex.jpg', size: 'tall', alt: 'Close-up of natural latex foam on the Elvaé website', caption: 'Website: inside every layer' },
      { img: 'elvae-lineup.jpg', alt: 'Elvaé e4.2, e3.2 and e3.1 collections with their nine comforts', caption: 'Collection lineup and naming' },
      { img: 'retail-toolkit.jpg', size: 'wide', alt: 'Elvaé retail toolkit with displays, lookbook and spec cards', caption: 'Complete retail toolkit' },
      { img: 'lookbook-art-of-rest.jpg', size: 'wide', alt: 'Elvaé lookbook spread titled The Art of Rest', caption: 'The Art of Rest lookbook' },
      { img: 'elvae-3d-bed.jpg', alt: 'Elvaé e4.2 mattress in the 3D viewer on elvaesleep.com', caption: 'Website: 3D bed viewer' },
    ],
  },
};

/** Hero visual for a service page when it should differ from its card image in src/assets/services/. */
export const HERO_IMAGES: Record<string, { img: string; caption?: string }> = {
  'video-production': { img: 'showroom-render.jpg', caption: 'Elvaé: 3D showroom render' },
  'influencer-marketing': { img: 'influencer-reels.jpg', caption: 'Creator reels for Suave' },
  'sales-training': { img: 'retail-floor.jpg' },
  'ai-search-optimization': { img: 'search-growth-hero.jpg', caption: 'Shop Mattress Lab: estimated monthly value of its free Google clicks (SpyFu)' },
  'content-marketing': { img: 'seo-growth-stack.jpg', caption: 'Click value (what the same Google traffic would cost in ads) climbing for Shop Mattress Lab, Suave and Bedhead Marketing (SpyFu)' },
  'paid-advertising': { img: 'fb-ads.jpg' },
  'email-marketing': { img: 'email-confirmation.jpg' },
  'website-redesign': { img: 'etx-mock.jpg', caption: 'East Texas Truck & Tire: one site on every screen' },
  'explainer-videos': { img: 'explainer-styles.jpg' },
  'website-maintenance': { img: 'elvae-website.jpg', caption: 'Elvaé Sleep: website by Because Marketing' },
  'wix-website-design': { img: 'truly-guided-plumbing-home.jpg', caption: 'Truly Guided Plumbing: built on Wix Studio' },
  'marketing-consulting': { img: 'guide-know-buyer.jpg' },
  'small-business-marketing': { img: 'logos-wall.jpg' },
  'marketing-packages': { img: 'truly-guided-plumbing-home.jpg', caption: 'Truly Guided Plumbing: website by Because Marketing' },
  'social-media-packages': { img: 'fb-page-imac.jpg' },
};
