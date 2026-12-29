// The interactive strategy guide (/strategy-guide-live): the PDF guide's seven stages as short reads with our videos and
// a small tool each. For people who got the guide from the shop. Words follow the PDF, so change both together.
export interface Stage {
  id: string; n: string; short: string; title: string; line: string;
  /** Slugs from data/videos.ts. The first one leads. */
  videos: string[];
  points: [string, string][];
  /** Heading over the stage's tool (components/guide/Tool.astro has one per stage id). */
  tool: string;
  /** The one thing to do this week. */
  action: string;
  sheets: string;
  more?: { href: string; label: string };
}

export const GUIDE_LIVE = '/strategy-guide-live';
/** SHA-256 of the password after `unlockKey()`. The password itself is only in the email, because this repo is public. */
export const GUIDE_LOCK = 'e8fb5ddc988f6a156cbe96a51375bceed3b2012fa21619cee6dc7ce5057196cd';

export const STAGES: Stage[] = [
  { id: 'purpose', n: '1', short: 'Purpose', title: 'Purpose & goals', line: 'Know why you exist, where you’re headed and what the trip is worth.',
    videos: ['purpose-and-goals-explainer', 'work-on-your-business-not-in-it', 'how-i-define-success'],
    points: [
      ['Find your because', 'Ask “why?” five times. “We fix leaks” turns into “we make sure no family is surprised.” That second one is why customers stay.'],
      ['Set goals that steer', '“Get more customers” can’t be planned. “Book 20 new service contracts by June 30” can.'],
      ['Work backward from revenue', 'Your average sale and your close rate tell you how many leads you need. Then you can set a budget.'],
    ],
    tool: 'How many leads do you need?', action: 'Write your because in one sentence, then set one goal with a number and a date.', sheets: 'Worksheets 1 and 2',
    more: { href: '/spend-calculator', label: 'Fine-tune your budget' } },
  { id: 'customer', n: '2', short: 'Customer', title: 'Customer & positioning', line: 'Get specific about who you serve and why you’re the obvious choice.',
    videos: ['customer-and-positioning-explainer', 'how-to-find-your-usp', 'why-customers-trust-the-specialist'],
    points: [
      ['Start with your best five customers', 'The ones who pay well, refer others and are a pleasure to serve. What they have in common is your profile.'],
      ['Know the job they’re hiring you for', 'A homeowner with water on the floor isn’t shopping for plumbing. They want the panic to stop, fairly and fast.'],
      ['Pass the “only we” test', '“We’re the only ___ that ___.” If a competitor could say it too, keep going.'],
    ],
    tool: 'Write your positioning statement', action: 'Call five customers. Ask what almost stopped them, and why they picked you.', sheets: 'Worksheets 3 and 4' },
  { id: 'brand', n: '3', short: 'Brand', title: 'Brand identity', line: 'Make your position visible, consistent and hard to forget.',
    videos: ['brand-design-explainer', 'packaging-design-explainer'],
    points: [
      ['A brand is a system, not a logo', 'Logo versions, colors, fonts, voice and photo style, written down so every flyer isn’t a new interpretation.'],
      ['Pick a few things and repeat them', 'A color, a shape, a phrase. You’ll get bored of them long before your customers do.'],
      ['Fix the right amount', 'Blurry file? Recreate it. Looks dated? Refresh it. New direction? That’s when you redesign.'],
    ],
    tool: 'How solid is your brand?', action: 'Put your card, website, social profiles and last invoice side by side. Fix the one that doesn’t match.', sheets: 'Worksheet 5' },
  { id: 'sales', n: '4', short: 'Sales', title: 'Sales tools', line: 'Build the tools that close before you pay to find more people to talk to.',
    videos: ['sales-materials-explainer', 'sales-training-explainer'],
    points: [
      ['Give every buyer something to keep', 'A deck, a one-pager, a case study with a real name. They keep selling after you leave the room.'],
      ['Follow the same steps every time', 'Prepare, connect, qualify, demonstrate, resolve, close, follow up. Write it down so anyone can do it.'],
      ['Answer first', 'The first business to respond often wins. Set a standard in minutes, not days.'],
    ],
    tool: 'What’s a better close rate worth?', action: 'Write honest answers to your three most common objections and share them with everyone who sells.', sheets: 'Worksheet 6' },
  { id: 'infrastructure', n: '5', short: 'Website & CRM', title: 'Marketing infrastructure', line: 'Build the bucket before you pour. It decides how much of every marketing dollar turns into revenue.',
    videos: ['website-design-explainer', 'app-development-explainer', 'email-marketing-explainer'],
    points: [
      ['Be clear in five seconds', 'What you do, who it’s for and what to do next, before anyone scrolls.'],
      ['Follow up without fail', 'Put every lead in one system. Automate the thank-you, the reminder and the check-in so nobody slips through.'],
      ['Ask every customer for a review', 'Send a direct link right after a job well done. Ask everyone: picking only the happy ones breaks Google’s rules.'],
    ],
    tool: 'Where is your bucket leaking?', action: 'Fill out your own website form from your phone. Time how long it takes to hear back.', sheets: 'Worksheet 7',
    more: { href: '/website-grader', label: 'Grade your website free' } },
  { id: 'demand', n: '6', short: 'Demand', title: 'Demand generation', line: 'With the bucket in place, pour. Pick the right channels and make an offer worth answering.',
    videos: ['seo-explainer', 'social-media-explainer', 'advertising-explainer', 'influencer-marketing-explainer'],
    points: [
      ['Some buyers find you. Some you must find.', 'Search, maps and AI answers reach people already looking. Social, video and mail reach people who aren’t looking yet.'],
      ['Make an offer they’d feel silly refusing', '“Free estimates” becomes “Inspection today, written price before we start, workmanship guaranteed.”'],
      ['Start with one or two channels', 'Prove the ones closest to buying, then add reach. Never depend on a single source of leads.'],
    ],
    tool: 'Which channels should you start with?', action: 'Rewrite your main offer so it’s faster, easier or safer to say yes to.', sheets: 'Worksheets 8 and 9',
    more: { href: '/marketing-channel-finder', label: 'Go deeper with the channel finder' } },
  { id: 'measure', n: '7', short: 'Measure', title: 'Measure & grow', line: 'Measure what comes back, move money toward what works and turn customers into fans.',
    videos: ['marketing-consulting-explainer'],
    points: [
      ['Judge by leads, customers and profit', 'Followers and likes are useful signals. They aren’t the goal.'],
      ['Review once a month', 'What worked? Give it more. What didn’t? Fix it or cut it. Then pick one test for next month.'],
      ['Keep the customers you’ve won', 'Research by Frederick Reichheld of Bain & Company found that keeping 5% more customers can raise profits by 25% to 95%.'],
    ],
    tool: 'Did last month’s marketing pay?', action: 'Pick one day a month for your scorecard and put it on the calendar through December.', sheets: 'Worksheets 10 and 11',
    more: { href: '/marketing-roi-calculator', label: 'Count repeat buyers and referrals too' } },
];

export const BRAND_CHECKS: [string, string][] = [
  ['Our logo exists as a vector file (SVG, AI or EPS)', 'Get your logo rebuilt as a vector file'],
  ['We have light, dark and icon-only versions', 'Make light, dark and icon-only logo versions'],
  ['Our colors and fonts are written down', 'Write down your exact colors and fonts'],
  ['Website, social and print look like one company', 'Make your website, social and print match'],
  ['We look different from our top three competitors', 'Find one look your top three competitors don’t have'],
  ['Someone could recognize us with the name covered', 'Pick one color, shape or phrase and use it every time'],
  ['We can describe our voice in three words', 'Choose three words for how you sound'],
  ['Anyone on the team can find the right logo file', 'Put your logo files in one shared folder'],
];

/** Each check plugs one hole in the bucket. Listed in the order to fix them. */
export const LEAKS: [string, string][] = [
  ['A stranger gets what we do in five seconds', 'Rewrite the top of your home page'],
  ['Our site works well on a phone, with tap-to-call', 'Fix your site on phones and add tap-to-call'],
  ['Every page has one clear next step', 'Give every page one clear next step'],
  ['New leads hear back within minutes', 'Set up an instant reply to every lead'],
  ['Every lead lands in one system', 'Put every lead in one CRM'],
  ['Our Google Business Profile is complete', 'Complete your Google Business Profile'],
  ['We ask every customer for a review', 'Ask every customer for a review, with a direct link'],
  ['We know where each lead came from', 'Turn on call, form and source tracking'],
];

// The PDF's channel map. cost 1 to 3 is the lowest budget it can start on.
type Speed = 'fast' | 'medium' | 'slow';
export interface Channel { name: string; buyers: ('looking' | 'new')[]; best: string; speed: Speed; cost: 1 | 2 | 3; costLabel: string }
export const CHANNELS: Channel[] = [
  { name: 'Google Search and Local Services Ads', buyers: ['looking'], best: 'Urgent and high-value local services', speed: 'fast', cost: 2, costLabel: 'Medium to high' },
  { name: 'SEO, map listings and AI search', buyers: ['looking'], best: 'Lasting visibility that builds on itself', speed: 'slow', cost: 2, costLabel: 'Medium' },
  { name: 'Facebook and Instagram ads', buyers: ['new'], best: 'Local consumers, offers and reminders', speed: 'fast', cost: 1, costLabel: 'Low to medium' },
  { name: 'TikTok and YouTube Shorts', buyers: ['new'], best: 'Awareness through short video', speed: 'medium', cost: 1, costLabel: 'Low' },
  { name: 'YouTube', buyers: ['looking', 'new'], best: 'Education, demos and how-to searches', speed: 'medium', cost: 1, costLabel: 'Low to medium' },
  { name: 'LinkedIn', buyers: ['new'], best: 'B2B relationships and thought leadership', speed: 'medium', cost: 1, costLabel: 'Low to high' },
  { name: 'Email and text messages', buyers: ['new'], best: 'Repeat sales, nurture and referrals from people who already know you', speed: 'fast', cost: 1, costLabel: 'Low' },
  { name: 'Referral partners', buyers: ['new'], best: 'Trust passed on by someone they know', speed: 'medium', cost: 1, costLabel: 'Low' },
  { name: 'Networking, events and sponsorships', buyers: ['new'], best: 'Community and relationship-driven brands', speed: 'medium', cost: 1, costLabel: 'Low to medium' },
  { name: 'Direct mail, signs, radio and TV', buyers: ['new'], best: 'Local reach, new movers and big launches', speed: 'medium', cost: 2, costLabel: 'Medium to high' },
  { name: 'Webinars and workshops', buyers: ['looking', 'new'], best: 'Complex or considered purchases', speed: 'medium', cost: 1, costLabel: 'Low' },
];
