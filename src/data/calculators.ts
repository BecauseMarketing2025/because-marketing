// All calculator assumptions live here so they can be tuned without touching page code.
// These produce estimates only; every page says an official quote comes from a call.

export const SPEND = {
  ages: [
    { id: 'startup', label: 'Under 2 years', pct: [12, 20] },
    { id: 'growing', label: '2–5 years', pct: [8, 12] },
    { id: 'established', label: '5+ years', pct: [5, 8] },
  ],
  saturation: [
    { id: 'low', label: 'Few competitors', mult: 0.85 },
    { id: 'medium', label: 'Some', mult: 1 },
    { id: 'high', label: 'Crowded market', mult: 1.2 },
  ],
  goals: [
    { id: 'maintain', label: 'Hold steady', mult: 0.85 },
    { id: 'grow', label: 'Grow', mult: 1 },
    { id: 'dominate', label: 'Dominate', mult: 1.25 },
  ],
  split: {
    startup: { 'Brand & creative': 22, 'Website & SEO': 28, 'Paid ads': 25, 'Social & content': 17, 'Tools & automation': 8 },
    growing: { 'Brand & creative': 12, 'Website & SEO': 25, 'Paid ads': 33, 'Social & content': 20, 'Tools & automation': 10 },
    established: { 'Brand & creative': 10, 'Website & SEO': 22, 'Paid ads': 35, 'Social & content': 20, 'Tools & automation': 13 },
  } as Record<string, Record<string, number>>,
};

export const SITE_EST = {
  platforms: [
    { id: 'wix', label: 'Wix / Wix Studio', add: 0 },
    { id: 'wordpress', label: 'WordPress', add: 800 },
    { id: 'shopify', label: 'Shopify', add: 1000 },
  ],
  base: 2400, // home page + 4 pages, design, build, mobile, speed
  includedPages: 5,
  perPage: 175,
  features: [
    { id: 'copy', label: 'Copywriting', note: 'We write every page', perPage: 90 },
    { id: 'seo', label: 'SEO launch package', note: 'Keyword map, schema, Search Console', add: 600 },
    { id: 'interactive', label: 'Custom animations & interactive tools', note: 'Calculators, sliders, scroll effects', add: 1200 },
    { id: 'blog', label: 'Blog', note: 'Set up, categories, first post', add: 400 },
    { id: 'booking', label: 'Online booking', note: 'Appointments or classes', add: 500 },
    { id: 'forms', label: 'Custom forms & automations', note: 'Quote forms, routing, email drips', add: 350 },
    { id: 'members', label: 'Member / client portal', note: 'Logins, gated content', add: 900 },
    { id: 'logo', label: 'Logo design', note: 'New logo + mini brand guide', add: 750 },
    { id: 'multilingual', label: 'Multilingual', note: 'Second language', add: 700 },
  ],
  ecommerce: { add: 1500, perProduct: 15 },
  rush: 0.2,
  range: [0.9, 1.15],
  plans: [
    { name: 'Basic', price: 99, note: '1 hr live edits / mo' },
    { name: 'Standard', price: 199, note: '2 hrs live edits / mo' },
    { name: 'Premium', price: 349, note: 'Priority edits + monthly report' },
  ],
};

export const SOCIAL = {
  perPlatform: 150,
  perPost: 35, // per post, per month (posts/week x 4.33)
  mixes: [
    { id: 'graphics', label: 'Graphics', mult: 1 },
    { id: 'mixed', label: 'Graphics + reels', mult: 1.3 },
    { id: 'video', label: 'Video-first', mult: 1.7 },
  ],
  community: 250,
  adsPct: 0.15,
  adsMin: 300,
  setup: 350,
  platforms: ['Facebook', 'Instagram', 'LinkedIn', 'TikTok', 'YouTube', 'Google Business', 'X', 'Pinterest'],
};
