// All calculator assumptions live here so they can be tuned without touching page code.
// These are general planning tools built on common benchmarks, not Because Marketing pricing.

export const SPEND = {
  // Share of revenue businesses typically put into marketing, by stage.
  ages: [
    { id: 'startup', label: 'Under 2 years', pct: [10, 16] },
    { id: 'growing', label: '2–5 years', pct: [7, 11] },
    { id: 'established', label: '5+ years', pct: [4, 7] },
  ],
  saturation: [
    { id: 'low', label: 'Wide open', mult: 0.85 },
    { id: 'medium', label: 'Competitive', mult: 1 },
    { id: 'high', label: 'Saturated', mult: 1.25 },
  ],
  wordOfMouth: [
    { id: 'most', label: 'Most of it', mult: 0.8 },
    { id: 'some', label: 'Some', mult: 1 },
    { id: 'little', label: 'Very little', mult: 1.15 },
  ],
  // Growth target scales the budget: 0% growth ≈ maintenance spend, 20% ≈ the benchmark, more costs more.
  growth: { atZero: 0.6, perPoint: 0.025, maxMult: 2.6 },
  maxPct: 35,
  split: {
    startup: { 'Brand & website': 30, 'Search (SEO + Google)': 25, 'Paid social & ads': 20, 'Content & social': 15, 'Email, CRM & tools': 10 },
    growing: { 'Brand & website': 15, 'Search (SEO + Google)': 30, 'Paid social & ads': 27, 'Content & social': 18, 'Email, CRM & tools': 10 },
    established: { 'Brand & website': 12, 'Search (SEO + Google)': 28, 'Paid social & ads': 28, 'Content & social': 17, 'Email, CRM & tools': 15 },
  } as Record<string, Record<string, number>>,
};

// ---------- Where should my marketing dollars go? ----------
export const CHANNELS: Record<string, { name: string; what: string }> = {
  seo: { name: 'SEO', what: 'Rank for what people already search. Slow to start, cheapest leads long term.' },
  ppc: { name: 'Google Ads', what: 'Show up the moment someone searches, starting tomorrow.' },
  gbp: { name: 'Google Business & reviews', what: 'Win the map pack with a complete profile and steady reviews.' },
  social: { name: 'Organic social', what: 'Stay top of mind and give people a reason to share you.' },
  socialAds: { name: 'Social ads (Meta, TikTok)', what: 'Put your offer in front of the right people before they search.' },
  mail: { name: 'Direct mail', what: 'Postcards to the exact neighborhoods you serve.' },
  billboard: { name: 'Billboards & outdoor', what: 'Big local awareness. Best when you already convert well.' },
  email: { name: 'Email & SMS', what: 'Turn past customers into repeat and referral business.' },
  referral: { name: 'Referral program', what: 'Reward the customers who already love you for bringing friends.' },
  video: { name: 'Video & YouTube', what: 'Show the product, the process and the people. Builds trust fast.' },
  linkedin: { name: 'LinkedIn & outbound', what: 'Reach decision makers directly with content and outreach.' },
  website: { name: 'Website upgrade', what: 'Every other channel lands here. Fix the bucket before pouring.' },
};

type Q = { id: string; q: string; options: { label: string; w: Record<string, number>; why?: string }[] };
export const FINDER: Q[] = [
  { id: 'sell', q: 'What do you sell?', options: [
    { label: 'Local service', w: { gbp: 4, seo: 3, ppc: 3, mail: 1, referral: 1 }, why: 'Local service buyers search and pick from the map.' },
    { label: 'Storefront or restaurant', w: { gbp: 4, social: 3, socialAds: 2, mail: 2, billboard: 1, email: 1 }, why: 'Walk-in businesses win on maps, social proof and nearby awareness.' },
    { label: 'B2B', w: { linkedin: 4, seo: 3, email: 2, video: 1, website: 1 }, why: 'Business buyers research, so content and direct reach matter.' },
    { label: 'Online store', w: { socialAds: 4, email: 4, seo: 2, ppc: 2, social: 1 }, why: 'E-commerce lives on paid social, search and repeat email.' },
    { label: 'High-ticket project', w: { seo: 3, video: 3, referral: 3, ppc: 2, website: 2 }, why: 'Big purchases need trust: proof, video and referrals.' },
  ] },
  { id: 'buy', q: 'How do customers decide?', options: [
    { label: 'Urgent: they need it now', w: { ppc: 4, gbp: 3, seo: 2 }, why: 'Urgent buyers call whoever shows up first in search.' },
    { label: 'They compare options', w: { seo: 3, website: 2, video: 2, gbp: 1, email: 1 }, why: 'Comparison shoppers read reviews, pages and videos.' },
    { label: 'Impulse or discovery', w: { socialAds: 4, social: 3, video: 1 }, why: 'Discovery purchases start in the feed, not the search bar.' },
    { label: 'Long relationship', w: { email: 3, linkedin: 2, referral: 3, video: 1 }, why: 'Long sales cycles are won by staying in touch.' },
  ] },
  { id: 'area', q: 'Where are your customers?', options: [
    { label: 'A few miles around me', w: { gbp: 3, mail: 3, social: 1 }, why: 'A tight radius is perfect for maps and postcards.' },
    { label: 'Across the metro', w: { ppc: 2, billboard: 2, seo: 1, socialAds: 1, mail: 1 } },
    { label: 'Statewide or regional', w: { seo: 2, ppc: 2, socialAds: 2 } },
    { label: 'Nationwide', w: { seo: 3, socialAds: 2, email: 1, video: 1, mail: -3, billboard: -4, gbp: -2 }, why: 'National reach rewards search content and targeted ads.' },
  ] },
  { id: 'who', q: 'Who is your typical customer?', options: [
    { label: 'Under 35', w: { social: 2, socialAds: 3, video: 2, mail: -1 } },
    { label: '35 to 55', w: { ppc: 1, socialAds: 1, seo: 1, email: 1 } },
    { label: 'Over 55', w: { mail: 3, gbp: 1, email: 1, social: -1 }, why: 'Older buyers still open, keep and act on mail.' },
    { label: 'Other businesses', w: { linkedin: 3, email: 1, social: -1 } },
  ] },
  { id: 'visual', q: 'How visual is what you sell?', options: [
    { label: 'Very: people want to see it', w: { social: 3, video: 3, socialAds: 1 }, why: 'Visual products sell themselves on video and social.' },
    { label: 'Somewhat', w: { social: 1, video: 1 } },
    { label: 'Not really', w: { seo: 1, ppc: 1, social: -1 } },
  ] },
  { id: 'speed', q: 'How fast do you need results?', options: [
    { label: 'This month', w: { ppc: 4, socialAds: 2, mail: 1, seo: -2 }, why: 'Paid search is the fastest lead source you can turn on.' },
    { label: 'This quarter', w: { ppc: 1, gbp: 1, socialAds: 1 } },
    { label: 'Building for the long run', w: { seo: 4, social: 1, video: 1, email: 1, ppc: -1 }, why: 'Long horizons favor SEO, which compounds every month.' },
  ] },
  { id: 'base', q: 'How many past customers do you have?', options: [
    { label: 'Hundreds or more', w: { email: 3, referral: 3 }, why: 'Your customer list is the cheapest marketing you own.' },
    { label: 'A handful', w: { referral: 1 } },
    { label: 'Just getting started', w: { email: -2, referral: -2 } },
  ] },
  { id: 'site', q: 'How is your website?', options: [
    { label: 'Fast and converts well', w: { ppc: 1, seo: 1, website: -6 } },
    { label: 'It’s okay', w: { website: 2 } },
    { label: 'Outdated or none', w: { website: 6 }, why: 'Ads and SEO leak money until the website converts.' },
  ] },
  { id: 'budget', q: 'Monthly marketing budget?', options: [
    { label: 'Under $1,000', w: { gbp: 2, social: 1, referral: 1, billboard: -6, video: -2, ppc: -1 }, why: 'Small budgets go furthest on free and owned channels.' },
    { label: '$1,000–$3,000', w: { billboard: -3 } },
    { label: '$3,000–$10,000', w: { billboard: 1, video: 1 } },
    { label: '$10,000+', w: { billboard: 2, video: 2, socialAds: 1, ppc: 1 } },
  ] },
];
export const FINDER_BUDGETS = [700, 2000, 6000, 15000]; // midpoint of each budget answer, for dollar amounts
