// The seven stages of what we do. Used by the home page film section (FilmStory.astro) and the build story (BuildStory.astro).
export const STAGES = [
  { name: 'Brand strategy', short: 'Strategy', line: 'We find what makes you different and put it in one sentence your whole company can repeat.',
    bullets: ['Positioning and messaging', 'Audience and competitor research', 'Brand story and voice'], href: '/brand', more: 'brand strategy' },
  { name: 'Brand identity', short: 'Identity', line: 'A look people remember: logo, color and type that carry the story everywhere it shows up.',
    bullets: ['Logo design and refreshes', 'Color palette and typography', 'Brand standards guide'], href: '/brand', more: 'brand and logo design' },
  { name: 'Sales materials', short: 'Materials', line: 'Everything your team hands a buyer, in one voice and one look.',
    bullets: ['Pitch and investor decks', 'Brochures and one-pagers', 'Business cards and print'], href: '/services/pitch-decks-sales-materials', more: 'pitch decks and sales materials' },
  { name: 'Sales training', short: 'Training', line: 'Scripts, process and coaching so your people close what marketing brings in.',
    bullets: ['Talk tracks and scripts', 'Objection handling', 'Sales process and coaching'], href: '/services/sales-training', more: 'sales training' },
  { name: 'Website', short: 'Website', line: 'A fast, interactive site built to rank and built to sell, on every screen.',
    bullets: ['Custom design on Wix, WordPress or Shopify', 'SEO and speed built in', 'Every call and form tracked'], href: '/websites', more: 'website design' },
  { name: 'Demand generation', short: 'Demand', line: 'Get found, get clicked, get calls, with every lead traced back to where it came from.',
    bullets: ['Local SEO and Google Business', 'Google and Meta ads', 'Social media content'], href: '/services/lead-generation', more: 'lead generation and SEO' },
  { name: 'Automation & growth', short: 'Growth', line: 'Follow-up that never forgets and reporting that shows what every dollar did.',
    bullets: ['CRM and email automation', 'Lead tracking and reporting', 'Monthly tests to scale what works'], href: '/services/marketing-automation', more: 'marketing automation' },
];
