// Website packages and services on /websites. Prices are NOT here on purpose: this code is public. They sit in the member hub's HubGifts
// list, row "website-packages", which only signed-in members can read (Brandon, Dec 31 2026). A package's `id` is its key in that row.
export const PACKAGES = [
  { id: 'basic', name: 'Basic', best: 'Launch fast', size: 'One custom home page', time: '2 to 4 weeks',
    text: 'One page that does the work of a whole website.',
    points: ['Strategy, copywriting and custom graphics', 'Animated opening and scroll effects', '30 days of website management'] },
  { id: 'standard', name: 'Standard', best: 'Most popular', hot: true, size: 'Home page + 10 pages', time: '6 to 10 weeks',
    text: 'A page for each thing you sell, plus a tool that turns visitors into leads.',
    points: ['1 interactive tool, such as a calculator', '1 connection, such as booking or your CRM', '6 months of website management'] },
  { id: 'premium', name: 'Premium', best: 'Built to dominate', size: 'Home page + 25 pages', time: '8 to 12 weeks',
    text: 'An interactive site people remember, looked after for a year.',
    points: ['Scroll-through story and 2 interactive tools', '12 months of website management', '12 months of Basic SEO'] },
];

export const COMPARE = {
  cols: ['Basic', 'Standard', 'Premium'],
  rows: [
    { label: 'Pages', cells: ['Home page', 'Home page + 10', 'Home page + 25'] },
    { label: 'Strategy', cells: ['Goals and page plan', 'Plus site map and search research', 'Plus competitor review and a 12-month plan'] },
    { label: 'Copywriting', cells: ['Full home page', 'Every page', 'Every page, each planned around a search'] },
    { label: 'Custom graphics and icons', cells: ['Up to 5', 'Up to 12', 'Up to 20'] },
    { label: 'Animation', cells: ['Animated opening and scroll effects', 'Plus effects on every page', 'Plus a scroll-through story'] },
    { label: 'Interactive tools', cells: ['Add-on', '1 included', '2 included'] },
    { label: 'Booking, CRM and other connections', cells: ['Add-on', '1 included', '2 included'] },
    { label: 'Google Business Profile', cells: ['Linked to your site', 'Set up or cleaned up', 'Set up or cleaned up'] },
    { label: '301 redirects from your old site', cells: ['Up to 10', 'Up to 25', 'Up to 100'] },
    { label: 'Rounds of changes', cells: ['2', '2', '3'] },
    { label: 'Website management', cells: ['First 30 days', '6 months', '12 months'] },
    { label: 'Search engine optimization', cells: ['Setup', 'Setup', 'Setup + 12 months of Basic SEO'] },
    { label: 'Typical timeline', cells: ['2 to 4 weeks', '6 to 10 weeks', '8 to 12 weeks'] },
  ],
};

// Each item is [name, text, link]. Items without a link are waiting for a blog post: add its address here when the post goes live.
export const SERVICE_LIST = [
  { icon: 'check', title: 'In every website', lead: 'Standard, whichever package you pick.', items: [
    ['Strategy and page plan', 'Who the site is for, what it should say and what visitors should do next.'],
    ['Copywriting', 'We write it. You approve it.'],
    ['Custom design and graphics', 'Made for your brand, on desktop and phone.', '/post/wix-vs-squarespace-vs-custom-website'],
    ['Search setup', 'Titles, descriptions, structured data and Google Search Console.', '/post/what-is-seo-small-business-guide'],
    ['AI search setup', 'Clear answers and markup that AI tools can read and quote.', '/post/how-to-show-up-in-ai-overviews-and-chatgpt'],
    ['Accessibility check', 'Color contrast, keyboard use, picture descriptions and form labels.'],
    ['Lead tracking', 'See which calls, forms and bookings came from your site.', '/post/how-to-track-marketing-results'],
    ['Security and spam protection', 'Secure connection, protected forms and backups.'],
    ['Privacy setup', 'Cookie notice and a home for your privacy policy and terms.'],
    ['30-day review', 'We look at how real visitors use the site, then improve it.'],
    ['Handoff kit', 'Your logins, a how-to video and who owns what, in writing.'],
    ['301 redirects from your old site', 'Old page addresses lead to the right new pages, so visitors and Google can find them.', '/post/website-redesign-seo-checklist'],
  ] },
  { icon: 'plus', title: 'Add to any website', lead: 'Pick what your business needs.', items: [
    ['Online store', 'Products, payments, shipping and sales tax settings.'],
    ['Online booking', 'Services, calendar and reminders.'],
    ['Payments and deposits', 'Take a deposit or a full payment on your site.'],
    ['Interactive tools', 'Calculators, quizzes and product finders.'],
    ['AI chat assistant', 'Answers questions day and night, using your own information.'],
    ['Lead follow-up', 'Your CRM connected, with emails that go out on their own.', '/post/how-to-follow-up-with-leads'],
    ['Missed-call text back', 'A quick text to callers you couldn’t answer.'],
    ['Reviews', 'Ask every customer, then show the best ones on your site.', '/post/get-reviews-like-now'],
    ['Photo and video', 'Real pictures of your team, your work and your place.'],
    ['Logo and brand guide', 'Logo, colors and fonts, ready before design starts.', '/post/brand-identity-more-than-a-logo'],
    ['Customer or member login', 'Private pages, files and accounts.'],
    ['Domain and business email', 'you@yourbusiness.com, set up to reach the inbox.'],
    ['Blog and articles', 'Set up, with first articles written.', '/post/what-is-content-marketing'],
    ['Second language', 'Translated pages your customers can switch to.'],
    ['Extra pages', 'Services, locations, team members or landing pages for ads.'],
  ] },
  { icon: 'rocket', title: 'After launch', lead: 'Keep it working, then grow it.', items: [
    ['Website management', 'Small changes, health checks, updates, backups and a monthly report. Month to month.', '/services/website-maintenance'],
    ['One-time fixes', 'No plan? Send us a single change or problem and get a price for it.', '/services/website-maintenance'],
    ['Basic SEO', 'Keeps a healthy site tuned, with a monthly report.'],
    ['Standard SEO', 'Adds new content, Google profile posts and listings.'],
    ['Premium SEO', 'Adds more content, outreach for links and a monthly call.'],
    ['Conversion testing', 'Test headlines, buttons and forms to get more leads from the same visitors.'],
  ] },
];
