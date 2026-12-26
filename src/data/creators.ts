// Content for /services/influencer-marketing (CreatorProgram.astro).
export const PAINS = [
  { t: 'The right person is hard to find', d: 'A big following tells you very little. You need the right audience, in the right place, who believe what this person says, and you have to spot bought followers before you pay for them.',
    fix: 'We vet audience, engagement, tone and past partnerships before a name reaches you.' },
  { t: 'Good creators don’t wait around', d: 'Messages go unanswered. Rates come back all over the map. A week of back and forth can end with nobody booked.',
    fix: 'We do the outreach and the follow-up, and negotiate price and deliverables for you.' },
  { t: 'A handshake isn’t a deal', d: 'Who owns the video? Can you run it as an ad? What happens if it never shows up? If it isn’t in writing, you find out the hard way.',
    fix: 'Every creator gets a written agreement covering deliverables, dates, usage rights and payment.' },
  { t: 'Off-brand videos cost you twice', d: 'You pay for the video, then pay again in reshoots, or post something that gets the product wrong.',
    fix: 'Creators start with a marketing kit and a brief. We review every video before it posts.' },
  { t: 'Disclosure is your problem too', d: 'When a creator is paid or gets free product, viewers have to be told. Under the FTC’s Endorsement Guides, the brand can be liable as well as the creator.',
    fix: 'Disclosure goes in the brief and the contract, and we check it on every post.' },
  { t: 'Views don’t pay the bills', d: 'A pile of screenshots doesn’t tell you who to hire again. Without links, codes and one report, you’re guessing.',
    fix: 'We track each creator and each video, so the next round goes to what worked.' },
];

export const PHASES = [
  { name: 'Build it', icon: 'target', line: 'Get the plan and the materials right before anyone is contacted.', steps: [
    { name: 'Develop the creator program', text: 'Goals, budget, platforms, creator types, offers and rules, written down as one plan you approve.' },
    { name: 'Create the marketing kits', text: 'Your story, product facts, talking points, do’s and don’ts, logos and sample shots, so creators know what to say and what not to.' },
  ] },
  { name: 'Recruit', icon: 'team', line: 'Find the people your buyers already listen to.', steps: [
    { name: 'Identify the right creators', text: 'A shortlist matched to your buyer, location, language and price point. You choose who represents you.' },
    { name: 'Perform the outreach', text: 'Personal invitations, follow-ups and answers to every question, sent on behalf of your brand.' },
    { name: 'Negotiate the engagement', text: 'Rates, free product, number of videos, deadlines, exclusivity and the right to reuse the content.' },
  ] },
  { name: 'Make it official', icon: 'handshake', line: 'Everybody knows what they owe and when they get paid.', steps: [
    { name: 'Present the contracts', text: 'Clear agreements sent, explained and signed before any product ships or filming starts.' },
    { name: 'Oversee the transaction', text: 'Product, deliverables and payments tracked for each creator, so money moves when the work is done.' },
  ] },
  { name: 'Publish and prove it', icon: 'chart', line: 'Turn finished videos into a steady campaign.', steps: [
    { name: 'Manage the video content', text: 'Briefs, reviews, revisions, captions and approvals, with every finished file organized in one place.' },
    { name: 'Schedule the releases', text: 'A release calendar across creator accounts and yours, timed to launches, sales and seasons.' },
    { name: 'Monitor and report', text: 'Comments, reach, engagement, clicks and code sales by creator, with a clear call on who to rebook.' },
  ] },
];

/** `video` files are short silent loops in public/creators/, cut from the creators' reels on suavemattress.com.
 * Quotes, names and places are as published there, where each person is listed as a lifestyle influencer. */
export type Reel = { img: string; alt: string; video: string; name: string; place: string; quote: string };
export const REELS: Reel[] = [
  { name: 'Rudy', place: 'San Antonio, TX', img: 'suave-rudy.jpg', video: 'suave-rudy.mp4', quote: 'Life with my Suave mattress went from 90 problems to zero.', alt: 'Rudy talking to the camera on a Suave mattress' },
  { name: 'Viviana', place: 'Houston, TX', img: 'suave-viviana.jpg', video: 'suave-viviana.mp4', quote: 'We just moved, used Sleep Select, and it finally feels like home.', alt: 'Viviana kneeling on a new Suave mattress with arms spread wide' },
  { name: 'Angela', place: 'San Antonio, TX', img: 'suave-angela.jpg', video: 'suave-angela.mp4', quote: 'I actually look forward to getting into bed now.', alt: 'Angela in bright pajamas standing on a Suave mattress, arms out' },
  { name: 'Cynthia', place: 'San Antonio, TX', img: 'suave-cynthia.jpg', video: 'suave-cynthia.mp4', quote: 'Soft, supportive, and cool.', alt: 'Cynthia sitting on a Suave mattress while redecorating a bedroom' },
  { name: 'David', place: 'Round Rock, TX', img: 'suave-david.jpg', video: 'suave-david.mp4', quote: 'This is my son’s first real bed.', alt: 'David talking to the camera about a first big bed for a child' },
  { name: 'Celeste', place: 'Round Rock, TX', img: 'suave-celeste.jpg', video: 'suave-celeste.mp4', quote: 'The kids’ room had everything except the most important thing: the bed.', alt: 'Celeste in a kids’ room explaining what was missing' },
];

export const SUAVE_SCOPE = 'brand and pattern design, art direction, the website, a TV commercial, a social campaign and a 3D film of the mattress being made, so every reel landed on a brand that looked the part.';
