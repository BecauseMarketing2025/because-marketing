// Video watch pages (/videos and /videos/<slug>). Each video gets its own page so Google can index it as a
// video result: a page counts as a "watch page" only when the video is its main content.
// Kinds:
//  - short:   Brandon's podcast clips on the Because Marketing YouTube channel (@BecauseMarketing).
//             Only add a clip once it is public on YouTube (ids read from the channel's Shorts tab),
//             or self-host it (the BE Growth Driven and Nothing Else Mattress clips, My First Client Quit).
//             Stephen Ferguson's podcast and speaking clips are also this kind, with person: 'stephen'.
//  - episode: full podcast interviews on other shows' YouTube channels (from data/press.ts).
//  - explainer: explainer videos we built, self-hosted in public/gallery/explainers/. Also shown, grouped by style, on
//             /services/explainer-videos (data/explainers.ts). The first ones there lead the page.
//  - commercial: ads, self-hosted in public/gallery/commercials/ and shown on /commercials. COMMERCIALS are for our own shop (vertical,
//             so each needs a tall poster). CLIENT_COMMERCIALS are wide ones for client brands, made with Bedhead Marketing (`sister`). Never name that folder "ads": ad blockers would hide it.
//  - film:    client films from the galleries, self-hosted in public/gallery/ (made with Bedhead Marketing).
// Only real facts: summaries come from the clip's own words, the episode's title and show, or the gallery caption.
import { EPISODES } from './press';

export type VideoKind = 'short' | 'episode' | 'film' | 'explainer' | 'commercial';
export interface Video {
  slug: string;
  kind: VideoKind;
  title: string;
  /** One or two sentences, shown under the title and used as the VideoObject description. */
  summary: string;
  /** Short takeaways shown as a list. */
  points?: string[];
  /** YouTube id (short, episode) or file in public/gallery/ (film, explainer). A file starting with / is a path from the site root. */
  youtube?: string;
  file?: string;
  /** Captions file, from the site root. */
  captions?: string;
  /** Made with Bedhead Marketing (all films are, and client commercials). */
  sister?: boolean;
  /** Thumbnail in public/videos/thumbs/ (films). Episodes use i.ytimg.com; podcast clips use their title card (see cardImg). */
  thumb?: string;
  /** Tall poster in public/videos/thumbs/ for a vertical self-hosted video. */
  poster?: string;
  /** Upload date, YYYY-MM-DD. */
  date: string;
  seconds: number;
  /** Width/height of the player (vertical for Shorts). */
  vertical?: boolean;
  /** Where to go next. */
  next: { href: string; label: string };
  show?: string;
  host?: string;
  /** Who is talking in a podcast clip. Brandon unless it says otherwise. */
  person?: 'stephen';
}

const GBS = 'Genuine Business Stories';
const GBS_HOST = 'Clint Strahm, Lone Star Community Radio';
const FULL_GBS = 'genuine-business-stories-episode-13';

const SHORTS: Video[] = [
  // Self-hosted: the same file /social plays.
  { slug: 'my-first-client-quit', file: '/social/2026-12-28-clip.mp4', poster: 'podcast-my-first-client-quit-tall.jpg', seconds: 57, title: 'My First Client Quit in Week One',
    summary: 'Brandon started a marketing agency with no marketing background and one client, a friend who canceled in the first week. Six months of grinding later, he had about six customers paying every month. There wasn’t a plan. It was just “don’t die, get out there and get busy.”',
    points: ['The first client canceled in week one.', 'Six months of grinding brought in about six paying customers.', 'There wasn’t a plan, just “don’t die.”'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'give-your-kids-the-struggle', youtube: '6qsiNhn3ytw', seconds: 32, title: 'Give Your Kids the Struggle, Not Just the Stuff',
    summary: 'We give our kids everything we didn’t have. The mistake is forgetting to give them what we did have: struggle. That’s what builds the character and the muscle to go out and earn.',
    points: ['Comfort doesn’t build work ethic. Struggle does.', 'Let the next generation earn something the hard way.'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'work-on-your-business-not-in-it', youtube: 'Y8YKNF42FBE', seconds: 50, title: 'Stop Working IN Your Business. Work ON It.',
    summary: 'If you’re buried in the daily details, you aren’t growing the company. Learn to delegate, hire the right people and give them the right tools.',
    points: ['Daily details crowd out growth work.', 'Delegate, hire well and equip your team.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'be-authentic-and-accessible', youtube: 'aj07TnPfLCE', seconds: 43, title: 'Be Authentic and Accessible: 2 Rules for Marketing',
    summary: 'Two rules we teach every client who wants to do well in marketing: be authentic and be accessible. The moment you decide to be your genuine self is the moment you unlock an advantage.',
    points: ['Rule 1: be authentic.', 'Rule 2: be accessible.', 'Your genuine self is a competitive advantage.'],
    next: { href: '/brand', label: 'Brand & logo design' } },
  { slug: 'learn-to-say-no', youtube: 'LPW09MWJiRQ', seconds: 64, title: 'The First Lesson in Business: Learn to Say No',
    summary: 'Say yes to everything and you run out of time, money and expertise. The first thing we had to learn was saying no to anything outside our category.',
    points: ['Every yes costs time, money and focus.', 'Say no to work outside your category.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'what-got-you-here', youtube: 'jii2G_pBh5s', seconds: 83, title: 'What Got You Here Won’t Get You There',
    summary: 'The skills that start a business aren’t the skills that scale it. Scaling takes process, people, follow-up, culture, and handing off work you’ve done yourself for years.',
    points: ['Starting and scaling need different skills.', 'Scale with process, people, follow-up and culture.', 'Hand off the work you’ve always done yourself.'],
    next: { href: '/services/marketing-automation', label: 'Marketing automation' } },
  { slug: 'doership-vs-stewardship', youtube: 'kwlBOj5VCSc', seconds: 45, title: 'Doership vs. Stewardship: How to Stop Micromanaging',
    summary: 'Don’t hand someone a mowing schedule. Show them the green lawn, call it theirs, and be there to help. That’s the difference between doership and stewardship, an idea Brandon picked up from The 7 Habits of Highly Effective People.',
    points: ['Doership: telling people every step.', 'Stewardship: sharing the result and handing over ownership.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'how-i-define-success', youtube: 'My-v_Vg0l34', seconds: 70, title: 'How I Define Success Now',
    summary: 'It used to be get rich, retire young and golf every day. Now it’s this: did I do what I loved, with everything I had, and did I take people along for the ride?',
    points: ['Success used to mean money and early retirement.', 'Now: do what you love, all in, and bring people with you.'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'why-customers-trust-the-specialist', youtube: 'wBhSLmdVIzY', seconds: 48, title: 'Why Customers Trust the Specialist (20 Feet a Day)',
    summary: 'A podiatrist told me he sees 20 to 30 feet a day. The other guy sees 20 to 30 a year. Who are you going to trust? Reps are the best argument for specializing.',
    points: ['Reps build trust.', 'Specialists win because they’ve seen it all before.'],
    next: { href: '/industries', label: 'Industries we serve' } },
  { slug: 'how-to-find-your-usp', youtube: 'z-g3RnIzPG8', seconds: 60, title: 'How to Find Your USP: Go Narrow, Then Go Deep',
    summary: 'You can serve one industry with deep service, or serve every industry with the one service you do best. Pick your unique sales proposition, then lean into it hard.',
    points: ['Option 1: one industry, deep service.', 'Option 2: every industry, one service you do best.', 'Pick one and commit.'],
    next: { href: '/brand', label: 'Brand & logo design' } },
  { slug: 'why-generalist-agencies-compete-on-price', youtube: 'jB6x5CrTfhw', seconds: 45, title: 'Why Generalist Agencies Compete on Price (Red Ocean)',
    summary: 'If you’re a general marketing agency, there are a million of you. So why you? Without a niche it becomes a red ocean and a fight to the bottom on price. Be different, and be unashamed of what you charge.',
    points: ['No niche means a red ocean.', 'A red ocean means competing on price.', 'Be different and charge what you’re worth.'],
    next: { href: '/post/how-to-choose-a-marketing-agency', label: 'How to choose a marketing agency' } },
].map((v) => ({ ...v, kind: 'short' as const, vertical: true, date: '2026-12-25', show: GBS, host: GBS_HOST }));

// Clips from BE Growth Driven with Joel Buhr. Self-hosted (public/gallery/podcast/), with their own poster for the tall player.
const BGD: Video[] = [
  { slug: '10x-is-easier-than-2x', file: 'podcast/10x-is-easier-than-2x.mp4', poster: 'podcast-10x-is-easier-than-2x-tall.jpg', seconds: 36, title: '10x Is Easier Than 2x',
    summary: 'Jason Friedman told us it’s easier to 10x your business than to 2x it. Small changes get small results. A 10x goal makes you do things in a massively different way, which is why you’re more likely to hit it.',
    points: ['2x thinking leads to small, incremental changes.', 'A 10x goal forces fundamentally different choices.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'what-did-you-fail-at-this-week', file: 'podcast/what-did-you-fail-at-this-week.mp4', poster: 'podcast-what-did-you-fail-at-this-week-tall.jpg', seconds: 44, title: 'What Did You Fail at This Week?',
    summary: 'Spanx founder Sara Blakely’s dad asked it at the dinner table once a week. It taught her to get excited about trying hard things, and to treat failure as feedback.',
    points: ['Reward trying something hard, even when it doesn’t work.', 'Failure is feedback.'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'learn-ai-or-lose-your-job', file: 'podcast/learn-ai-or-lose-your-job.mp4', poster: 'podcast-learn-ai-or-lose-your-job-tall.jpg', seconds: 41, title: 'Learn AI, or Lose Your Job to Someone Who Did',
    summary: 'People said the internet would take all the jobs, and it created more entrepreneurs instead. AI is similar: it’s a tool. If you won’t learn it, someone who did will take your marketing job.',
    points: ['AI is a tool, like the internet was.', 'The risk is refusing to learn new skills.'],
    next: { href: '/services/marketing-automation', label: 'Marketing automation' } },
  { slug: 'number-one-networking-mistake', file: 'podcast/number-one-networking-mistake.mp4', poster: 'podcast-number-one-networking-mistake-tall.jpg', seconds: 50, title: 'The Number One Networking Mistake',
    summary: 'You come home with a stack of business cards, get buried in urgent work and never follow up. All the gold is in the networking, so have a process for following up. Otherwise, don’t go.',
    points: ['The number one problem is failing to follow up.', 'Have a follow-up process before you go.'],
    next: { href: '/services/marketing-automation', label: 'Marketing automation' } },
  { slug: 'tell-me-i-suck-to-my-face', file: 'podcast/tell-me-i-suck-to-my-face.mp4', poster: 'podcast-tell-me-i-suck-to-my-face-tall.jpg', seconds: 40, title: '“Tell Me I Suck to My Face”: How to Keep a Team Aligned',
    summary: 'Keeping people aligned takes open communication with no penalty for the hard truth, conversations with a purpose, and a clear action plan everyone can be held accountable for.',
    points: ['Don’t penalize people for telling you the truth.', 'Be intentional about the conversation.', 'Never leave without a clear action plan.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'two-ways-to-learn', file: 'podcast/two-ways-to-learn.mp4', poster: 'podcast-two-ways-to-learn-tall.jpg', seconds: 13, title: 'Two Ways to Learn in Life',
    summary: 'From your own mistakes, or from someone else’s. Which one do you think hurts less?',
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'pick-a-niche-and-clients-come-to-you', file: 'podcast/pick-a-niche-and-clients-come-to-you.mp4', poster: 'podcast-pick-a-niche-and-clients-come-to-you-tall.jpg', seconds: 44, title: 'Pick a Niche and Clients Come to You',
    summary: 'Niche down into something you’re an expert at, the way Big Fig and Pillow Cube did. People seek out the expert, and the cost of winning each new client drops.',
    points: ['Find a market where you have a unique value.', 'Experts get sought out, so each client costs less to win.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'the-pressure-tank', file: 'podcast/the-pressure-tank.mp4', poster: 'podcast-the-pressure-tank-tall.jpg', seconds: 47, title: 'The Pressure Tank: How We Get to the Right Answer',
    summary: 'When a client asks where their brand fits, we get on a Zoom and argue it out until we get to the right result. We call it the pressure tank.',
    points: ['You need people willing to disagree with you.', 'Say the unpopular idea out loud.', 'Watch out for “we’ve always done it this way.”'],
    next: { href: '/brand', label: 'Brand & logo design' } },
  { slug: 'shoppers-want-it-solved-today', file: 'podcast/shoppers-want-it-solved-today.mp4', poster: 'podcast-shoppers-want-it-solved-today-tall.jpg', seconds: 27, title: 'Shoppers Want It Solved Today',
    summary: 'Everyone who walks in wants to solve the problem right now and get back to their day. If they don’t buy, they weren’t convinced they had the right value, the right product or the right time.',
    points: ['Shoppers don’t want to visit another store.', 'No sale usually means they weren’t convinced, or were confused.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'we-help-first', file: 'podcast/we-help-first.mp4', poster: 'podcast-we-help-first-tall.jpg', seconds: 32, title: 'We Don’t Advertise. We Help First.',
    summary: 'Instead of advertising our own company, we make videos that share what we know, go to industry events and report back. When people are ready, they know they can trust us.',
    points: ['Share insights, tips and what you saw.', 'Help first, and trust follows.'],
    next: { href: '/services/video-production', label: 'Video, 3D & graphic design' } },
].map((v) => ({ ...v, kind: 'short' as const, vertical: true, date: '2026-12-27', show: 'BE Growth Driven', host: 'Joel Buhr' }));

// Clips from Nothing Else Mattress with Kelly Charles. Self-hosted like the BE Growth Driven clips.
const NEM: Video[] = [
  { slug: 'my-first-client-lost-his-only-client', file: 'podcast/my-first-client-lost-his-only-client.mp4', poster: 'podcast-my-first-client-lost-his-only-client-tall.jpg', seconds: 40, title: 'My First Client Lost His Only Client',
    summary: 'A buddy promised Brandon several grand a month to be his first marketing client. The week Brandon opened the business, that buddy lost his only account. Brandon never got one paycheck from him, had never held a marketing job and said, “I can do it.”',
    points: ['The first client was gone the week the business opened.', 'No marketing class, no marketing job, just “I can do it.”'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'dont-just-take-the-order', file: 'podcast/dont-just-take-the-order.mp4', poster: 'podcast-dont-just-take-the-order-tall.jpg', seconds: 38, title: 'Don’t Just Take the Order',
    summary: 'When someone walks in asking for something by name, you can ring it up, or you can first make sure they’re getting it for the right reasons. Brandon explains why we run our agency the second way.',
    points: ['Make sure it’s right for them before you sell it.', 'Know your expertise well enough to do more than take an order.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'newborn-twins-and-a-6m-deal-gone', file: 'podcast/newborn-twins-and-a-6m-deal-gone.mp4', poster: 'podcast-newborn-twins-and-a-6m-deal-gone-tall.jpg', seconds: 44, title: 'Newborn Twins and a $6 Million Deal, Gone',
    summary: 'Newborn twins, a more expensive house and a $6 million a year account Brandon had worked on for four months. When the first order came in, the company he worked for was insolvent and couldn’t fill it.',
    points: ['Four months of work went into landing the account.', 'The company became insolvent and couldn’t fill the first order.', '“How are we going to feed the babies?”'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'first-seek-to-understand', file: 'podcast/first-seek-to-understand.mp4', poster: 'podcast-first-seek-to-understand-tall.jpg', seconds: 28, title: 'First Seek to Understand, Then to Be Understood',
    summary: 'Salespeople want to be understood first: how smart they are, and why you need to listen. Take the opposite approach and customers feel heard, feel like you care, and trust you.',
    points: ['Understand your customer before you explain yourself.', 'People who feel heard are more likely to trust you.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'you-only-have-to-work-half-days', file: 'podcast/you-only-have-to-work-half-days.mp4', poster: 'podcast-you-only-have-to-work-half-days-tall.jpg', seconds: 18, title: 'You Only Have to Work Half Days',
    summary: 'However long you think it’s going to take, double it, triple it, quadruple it. Brandon says entrepreneurship is great because you only have to work half days: any 12 hours of the day you want.',
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'what-would-put-us-out-of-business', file: 'podcast/what-would-put-us-out-of-business.mp4', poster: 'podcast-what-would-put-us-out-of-business-tall.jpg', seconds: 31, title: 'What Would Put Us Out of Business?',
    summary: 'Brandon is always asking what the next company that could put us out of business would look like, what they’d be doing, and how we do it first. It’s how we look for the next big way to support our partners.',
    points: ['Picture the company that could beat you.', 'Ask what they’d be doing, then how you can do it.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'the-good-kind-of-stress', file: 'podcast/the-good-kind-of-stress.mp4', poster: 'podcast-the-good-kind-of-stress-tall.jpg', seconds: 35, title: 'The Good Kind of Stress',
    summary: 'Overwhelmed with orders? Brandon remembers when it was stressful because there weren’t any. Having your back against the wall isn’t just character building, it’s character revealing, and it gives you a reference point for the next hard thing.',
    points: ['Hard times give you a reference point.', 'Getting through something difficult builds the muscle for what’s next.'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'never-leave-the-scene-of-a-good-idea', file: 'podcast/never-leave-the-scene-of-a-good-idea.mp4', poster: 'podcast-never-leave-the-scene-of-a-good-idea-tall.jpg', seconds: 18, title: 'Never Leave the Scene of a Good Idea',
    summary: 'Not without some action toward getting it done. Write it down, put a date on it and make it somebody’s job.',
    points: ['Write it down.', 'Set a date you want it done by.', 'Assign it to somebody.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
].map((v) => ({ ...v, kind: 'short' as const, vertical: true, date: '2026-12-30', show: 'Nothing Else Mattress', host: 'Kelly Charles' }));

// Clips from The FAM Podcast with Mark Kinsley (2024 Vegas Market episode). Self-hosted like the BE Growth Driven clips.
const FAM: Video[] = [
  { slug: 'ai-is-the-new-equalizer', file: 'podcast/ai-is-the-new-equalizer.mp4', poster: 'podcast-ai-is-the-new-equalizer-tall.jpg', seconds: 41, title: 'AI Is the New Equalizer',
    summary: 'Everyone thought the internet would put them out of business. Instead, it created more entrepreneurs, and 14-year-olds started selling on eBay. Brandon explains why AI is even bigger: you don’t have to learn to code, you just have to know how to ask.',
    points: ['The internet opened the door for new entrepreneurs.', 'AI skips the long learning curve.', 'The skill that matters is giving it the right prompt.'],
    next: { href: '/services/marketing-automation', label: 'Marketing automation' } },
  { slug: 'ask-your-data-who-to-target', file: 'podcast/ask-your-data-who-to-target.mp4', poster: 'podcast-ask-your-data-who-to-target-tall.jpg', seconds: 41, title: 'Ask Your Data Who to Target',
    summary: 'You already have a list of customers. Brandon explains how AI can use it to suggest what to sell and point out a market you didn’t realize you needed to target, so your ad spend goes to people who want what you make money on.',
    points: ['Your customer list can shape what you sell and who you sell it to.', 'Better targeting can change your return on ad spend.', 'Take out names and personal details before you give any list to an AI tool.'],
    next: { href: '/services/paid-advertising', label: 'Paid advertising' } },
  { slug: 'you-have-to-earn-the-customer', file: 'podcast/you-have-to-earn-the-customer.mp4', poster: 'podcast-you-have-to-earn-the-customer-tall.jpg', seconds: 28, title: 'You Have to Earn the Customer',
    summary: 'There was a time you could stand up a store and customers came in. That’s not the case anymore. Brandon explains why you have to earn the customer, and why it starts with a product you’re clearly committed to.',
    points: ['Opening the doors isn’t enough anymore.', 'If you look committed to the product, customers can trust it.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'space-makes-it-feel-worth-more', file: 'podcast/space-makes-it-feel-worth-more.mp4', poster: 'podcast-space-makes-it-feel-worth-more-tall.jpg', seconds: 25, title: 'Space Makes It Feel Worth More',
    summary: 'Target gives its customers more space and each product more reverence, so it feels like a better experience. When everything isn’t butted up next to each other, people feel like they’re getting more value. The same goes for a web page.',
    points: ['Room around a product makes it feel more important.', 'A better experience feels like better value.'],
    next: { href: '/services/website-redesign', label: 'Website redesign' } },
  { slug: 'the-power-of-networking', file: 'podcast/the-power-of-networking.mp4', poster: 'podcast-the-power-of-networking-tall.jpg', seconds: 34, title: 'The Power of Networking',
    summary: 'Put a bunch of people who know the industry and want to help each other in one place, and good things happen. Two business owners told Brandon they changed their entire business model just from conversations they had with him.',
    points: ['One conversation can change how you run your business.', 'You can’t predict it, but you can expect it.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
].map((v) => ({ ...v, kind: 'short' as const, vertical: true, date: '2026-12-30', show: 'The FAM Podcast', host: 'Mark Kinsley' }));

// Clips of our partner, Stephen Ferguson: his interview on Genuine Business Stories (episode 12) and his talk at Sleep Summit 2023.
// The FAM, who ran the event, said we can post the talk. Their full recording is unlisted, so don't link or embed it.
const STEPHEN = { kind: 'short' as const, vertical: true, date: '2027-01-01', person: 'stephen' as const };
const SF_GBS: Video[] = [
  { slug: 'im-not-going-to-sugarcoat-it', file: 'podcast/im-not-going-to-sugarcoat-it.mp4', poster: 'podcast-im-not-going-to-sugarcoat-it-tall.jpg', seconds: 57, title: 'I’m Not Going to Sugarcoat It',
    summary: 'Stephen says corporate life is fake, and a startup doesn’t have time for that. His team reviews creative work every day, and the criticism comes fast and straight. Then they go get a beer.',
    points: ['Fast, honest feedback saves time.', 'Creative review happens every day.', 'Hire people who can handle it.'],
    next: { href: '/about/stephen-ferguson', label: 'Meet Stephen Ferguson' } },
  { slug: 'stop-trying-to-be-the-best', file: 'podcast/stop-trying-to-be-the-best.mp4', poster: 'podcast-stop-trying-to-be-the-best-tall.jpg', seconds: 46, title: 'Stop Trying to Be the Best',
    summary: 'Stephen’s grandmother told him there would always be a better baseball player and a better artist. Her advice was to stop trying to be the best at something and be great at everything. He says it’s why he’s so diverse.',
    points: ['There’s always somebody better at one thing.', 'Being great at many things is its own advantage.'],
    next: { href: '/about/stephen-ferguson', label: 'Meet Stephen Ferguson' } },
  { slug: 'small-companies-win-on-service', file: 'podcast/small-companies-win-on-service.mp4', poster: 'podcast-small-companies-win-on-service-tall.jpg', seconds: 58, title: 'Small Companies Win on Service',
    summary: 'Big companies lose something when they scale. A small company can overserve and make every customer feel special. Stephen’s measure: would someone take a picture with you, post it, tag you and brag about you?',
    points: ['Service and uniqueness are how a startup beats a big company.', 'If customers brag about you, you’re doing it right.'],
    next: { href: '/services/small-business-marketing', label: 'Small business marketing' } },
  { slug: 'the-sunday-bar-shift', file: 'podcast/the-sunday-bar-shift.mp4', poster: 'podcast-the-sunday-bar-shift-tall.jpg', seconds: 53, title: 'The Shift Nobody Wanted',
    summary: 'At Outback Steakhouse, Stephen asked for the Sunday bar shift because nobody came in to drink on Sundays. He filled 10 tables and a full bar himself, with a line of people waiting for his section, because he took care of them.',
    points: ['The shift nobody wants can be the best one.', 'Treat people better than they expect, and they come back.'],
    next: { href: '/about/stephen-ferguson', label: 'Meet Stephen Ferguson' } },
  { slug: 'tulips-grow-in-it', file: 'podcast/tulips-grow-in-it.mp4', poster: 'podcast-tulips-grow-in-it-tall.jpg', seconds: 35, title: 'It’s Not All Daisies and Tulips',
    summary: 'You need mentors, you need counsel and you need a little God in your life. Stephen on finding your path, moving toward it every day and remembering what tulips grow in.',
    points: ['Find people who will give you counsel.', 'The hard part is often what makes it grow.'],
    next: { href: '/about/stephen-ferguson', label: 'Meet Stephen Ferguson' } },
  { slug: 'start-now', file: 'podcast/start-now.mp4', poster: 'podcast-start-now-tall.jpg', seconds: 46, title: 'You Just Need to Start',
    summary: 'You don’t have to jump all in on day one, but you do have to start. Make a mood board, have AI chat organize your thoughts, and block time on your own calendar so nobody else can take it.',
    points: ['Start with something small today.', 'Get the idea out of your head and written down.', 'Protect your time on the calendar.'],
    next: { href: '/services/small-business-marketing', label: 'Small business marketing' } },
  { slug: 'write-the-goal-down', file: 'podcast/write-the-goal-down.mp4', poster: 'podcast-write-the-goal-down-tall.jpg', seconds: 30, title: 'He Wrote It Down. Then It Happened.',
    summary: 'Stephen writes down his goals every year. One year he wrote that he wanted to be on QVC. He says he never asked anybody, and it happened. It sold a million dollars over one weekend.',
    points: ['Write your goals down every year.', 'Say them out loud.'],
    next: { href: '/about/stephen-ferguson', label: 'Meet Stephen Ferguson' } },
  { slug: 'speak-your-customers-language', file: 'podcast/speak-your-customers-language.mp4', poster: 'podcast-speak-your-customers-language-tall.jpg', seconds: 37, title: 'Speak Your Customer’s Language',
    summary: 'Merchandising, marketing, logistics and sales each have a language of their own. Stephen learned to translate between them. The one to remember is your customer’s, because they don’t know yours.',
    points: ['Every department speaks its own language.', 'Customers don’t know your industry’s words, so use theirs.'],
    next: { href: '/services/small-business-marketing', label: 'Small business marketing' } },
  { slug: 'talent-and-drive', file: 'podcast/talent-and-drive.mp4', poster: 'podcast-talent-and-drive-tall.jpg', seconds: 35, title: 'Two Words Define Success',
    summary: 'Kobe couldn’t jump as high as Michael, and he wasn’t as big as LeBron. Stephen says he and Jerry Rice had enough talent to get there, and their drive took them farther.',
    points: ['Talent gets you in the door.', 'Drive takes you farther.'],
    next: { href: '/about/stephen-ferguson', label: 'Meet Stephen Ferguson' } },
  { slug: 'why-do-i-exist', file: 'podcast/why-do-i-exist.mp4', poster: 'podcast-why-do-i-exist-tall.jpg', seconds: 36, title: 'Ask Yourself: Why Do I Exist?',
    summary: 'Before the logo and the ads, Stephen says a small company has to answer one question: why do I exist? There’s a problem, and you’re a solution. Once you can finish “I exist because,” you can work out your brand.',
    points: ['Name the problem, then say how you solve it.', 'Purpose comes before the brand.'],
    next: { href: '/brand', label: 'Brand and logo design' } },
  { slug: 'be-memorable', file: 'podcast/be-memorable.mp4', poster: 'podcast-be-memorable-tall.jpg', seconds: 55, title: 'I Don’t Want to Be Like Anybody',
    summary: 'Stephen calls himself a blue ocean strategist: whatever you make or do, he wants to find what’s unique about you. He does the same with his work, his yard and even the way he painted his house.',
    points: ['Look for what’s unique about you.', 'If everyone else is doing it, do something else.'],
    next: { href: '/brand', label: 'Brand and logo design' } },
  { slug: 'bring-it-back-brandon', file: 'podcast/bring-it-back-brandon.mp4', poster: 'podcast-bring-it-back-brandon-tall.jpg', seconds: 27, title: 'Brandon, Bring It Back, Bro',
    summary: 'Stephen on working with Brandon: he finds things nobody else would have thought of, and now and then he has to be reminded that he just went 20 years into the future. Between them, they speak everybody’s language.',
    points: ['One looks 20 years ahead, and one brings it back to what sells now.', 'Working back and forth is how the ideas get made.'],
    next: { href: '/about', label: 'Meet the team' } },
].map((v) => ({ ...v, ...STEPHEN, show: GBS, host: GBS_HOST }));
const SF_SUMMIT: Video[] = [
  { slug: 'pay-your-best-people-more', file: 'podcast/pay-your-best-people-more.mp4', poster: 'podcast-pay-your-best-people-more-tall.jpg', seconds: 53, title: 'Pay Your Best People More',
    summary: 'You look at the P&L and see the salesperson took home more than you did. Stephen’s answer isn’t to claw it back. It’s the one expense that should go up. Help your people make more money, and they stop leaving.',
    points: ['Sales pay is the line that should go up while the others go down.', 'Keep them, help them, teach them.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'your-best-person-will-hit-a-wall', file: 'podcast/your-best-person-will-hit-a-wall.mp4', poster: 'podcast-your-best-person-will-hit-a-wall-tall.jpg', seconds: 48, title: 'Your Best Person Will Hit a Wall',
    summary: 'Your top salesperson calls out of nowhere and says they’re done. Most owners either beg or say “I can replace you.” Stephen’s advice is to get there first: stay in touch, get to know who your people really are, and they’ll tell you what’s coming.',
    points: ['Begging and “you’re replaceable” both come too late.', 'People tell you what’s wrong when you actually know them.', 'You’re in a people business.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'the-interview-question', file: 'podcast/the-interview-question.mp4', poster: 'podcast-the-interview-question-tall.jpg', seconds: 35, title: 'The One Interview Question to Ask',
    summary: 'Ask what their last boss told them to work on. Then ask what they did about it. Stephen explains how the second answer shows you whether someone is self-aware, coachable and trying to grow.',
    points: ['“What has your boss told you to work on?”', '“What’d you do about it?” is the real question.', 'If they bring it up before you ask, that’s a good sign.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'a-test-on-day-one', file: 'podcast/a-test-on-day-one.mp4', poster: 'podcast-a-test-on-day-one-tall.jpg', seconds: 47, title: 'Give New Hires a Test on Day One',
    summary: 'When Stephen started at Outback Steakhouse, you had to know the entire menu on your first day. He still likes the idea: send new hires home with something to study. It shows them you take training seriously, and it shows you who’s driven.',
    points: ['Send them home with something to learn.', 'It could be a short write-up on every competitor.', 'Driven people will say yes.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'a-team-of-jerry-rices', file: 'podcast/a-team-of-jerry-rices.mp4', poster: 'podcast-a-team-of-jerry-rices-tall.jpg', seconds: 51, title: 'I Want a Team of Jerry Rices',
    summary: 'Stephen tells his kids it takes two things to be successful: a level of talent, and drive. Jerry Rice wasn’t the most talented, but he was driven, self-aware, coachable and a team player. That’s who Stephen wants on his team.',
    points: ['You need some talent in whatever you choose.', 'Drive is the more powerful half.', 'Look for self-aware, coachable and trustworthy.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'send-them-home-early', file: 'podcast/send-them-home-early.mp4', poster: 'podcast-send-them-home-early-tall.jpg', seconds: 45, title: 'Send Them Home Early. Close It Yourself.',
    summary: 'Stop trying to visit as many stores as possible. Spend one whole day working beside one person, send them home early to have dinner with their family, then close the store yourself and put your sales in their name.',
    points: ['One full day with one person beats ten quick visits.', 'Show them you can still close.', 'Give a little love back, and they’ll love you more.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'hire-better-than-your-number-one', file: 'podcast/hire-better-than-your-number-one.mp4', poster: 'podcast-hire-better-than-your-number-one-tall.jpg', seconds: 46, title: 'Hire Better Than Your Number One',
    summary: '“They’ll fit right in here” isn’t a high enough bar. Stephen’s minimum is someone as good as the top person on the team, because he wants his number one challenged.',
    points: ['Don’t hire to match your average.', 'As good as your number one is the minimum.', 'A new star gives your current star someone to beat.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'hire-people-who-waited-tables', file: 'podcast/hire-people-who-waited-tables.mp4', poster: 'podcast-hire-people-who-waited-tables-tall.jpg', seconds: 32, title: 'Hire People Who Waited Tables',
    summary: 'Customers pay for service, so Stephen hires people who’ve worked in it. Someone who has waited tables is humble, willing to get dirty and used to taking care of several people at once.',
    points: ['Hire for service first.', 'Waiting tables teaches hustle and multitasking.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'top-people-need-substance', file: 'podcast/top-people-need-substance.mp4', poster: 'podcast-top-people-need-substance-tall.jpg', seconds: 42, title: 'Top People Don’t Need Motivation',
    summary: 'The people in the middle need motivation. The people at the top are already driven, and a pep talk won’t keep them. Teach them something they don’t know, or they’ll go and grow somewhere else.',
    points: ['Save the motivational speech for the middle.', 'Keep changing what you teach and how you teach it.', 'Substance and relationship are what keep your best.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'never-train-to-the-bottom', file: 'podcast/never-train-to-the-bottom.mp4', poster: 'podcast-never-train-to-the-bottom-tall.jpg', seconds: 30, title: 'Never Train to the Bottom',
    summary: 'Stephen was told to train for the most basic person in the room. He does the opposite. He teaches at the highest level, because everyone in the room deserves the chance to learn it.',
    points: ['Teach to your top people.', 'Everyone deserves the chance to learn at the highest level.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'money-is-your-oxygen', file: 'podcast/money-is-your-oxygen.mp4', poster: 'podcast-money-is-your-oxygen-tall.jpg', seconds: 46, title: 'Money Is Oxygen. Who Are Your Lungs?',
    summary: 'You can go three weeks without food and three days without water, but only three minutes without oxygen. In business, money is the oxygen. Stephen asks who your lungs are. His answer is the people who work for you.',
    points: ['Money keeps the business alive.', 'Your people are the ones who bring it in.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'teach-me', file: 'podcast/teach-me.mp4', poster: 'podcast-teach-me-tall.jpg', seconds: 26, title: 'Want Them to Learn It? Have Them Teach It.',
    summary: 'Stephen’s favorite way to teach is to have you teach him. Give your advanced and mid-level people a section of the training to run. They learn it deeper, and the rest of the team sees what they can do.',
    points: ['Hand over a section of the training.', 'People learn a thing better when they have to teach it.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
].map((v) => ({ ...v, ...STEPHEN, show: 'Sleep Summit 2023', host: 'The FAM' }));

const slugify = (s: string) => s.toLowerCase().replace(/[’'.!()&]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const EP_SLUGS: Record<string, string> = {
  twgPHRou8wk: FULL_GBS,
  DK_17kZUBms: 'pete-primeau-show-bootstrapping-your-market',
  CJKZbNbBU7Y: 'the-fam-hidden-mattress-mistake',
  T3BAfFNCLZg: 'bedding-news-now-strategic-marketing',
  GIwJ6sBqCWo: 'nothing-else-mattress-brandon-bain',
  jRul8kyRx4g: 'be-growth-driven-niche-marketing',
  'viC-hqRPtmk': 'the-fam-2024-vegas-market',
  XHEjmUCNhFI: 'pete-primeau-show-expert-mattress-marketer',
};
// Extra copy for episodes whose topics we know from their published clips.
const EP_EXTRA: Record<string, Partial<Video>> = {
  twgPHRou8wk: {
    title: 'Genuine Business Stories, Episode 13: Brandon Bain',
    summary: 'Brandon Bain sits down with Clint Strahm on Genuine Business Stories (Lone Star Community Radio) for 72 minutes on starting an agency from nothing, finding a niche, pricing, delegation and what success means now. Our Genuine Business Stories clips are cut from this episode.',
    points: ['Why generalist agencies end up competing on price', 'Finding your USP: go narrow, then go deep', 'Saying no, delegating and stewardship over micromanaging', 'Being authentic and accessible in your marketing'],
  },
  jRul8kyRx4g: {
    host: 'Joel Buhr',
    summary: 'Brandon Bain joins Joel Buhr on BE Growth Driven for 38 minutes on picking a niche, keeping a team aligned, AI in marketing, networking and why 10x is easier than 2x. Our BE Growth Driven clips are cut from this episode.',
    points: ['Why a clear niche brings clients to you', 'Open communication and action plans that stick', 'AI as a tool for marketers', 'Following up after networking events'],
  },
  'viC-hqRPtmk': {
    host: 'Mark Kinsley',
    summary: 'Brandon Bain joins Mark Kinsley on The FAM for 37 minutes on the 2024 Las Vegas Market, earning a customer’s trust, what AI opens up for small businesses and why space makes a product feel worth more. Our FAM Podcast clips are cut from this episode.',
    points: ['Why you have to earn the customer now', 'AI as the new equalizer', 'Using your customer data to decide who to target', 'What happens when the right people get in a room'],
  },
  GIwJ6sBqCWo: {
    host: 'Kelly Charles',
    summary: 'Brandon Bain joins Kelly Charles on Nothing Else Mattress for 46 minutes on losing his first client, a $6 million deal that fell apart, earning a customer’s trust and planning for what’s next. Our Nothing Else Mattress clips are cut from this episode.',
    points: ['Starting an agency with no marketing background', 'Why you shouldn’t just take the order', 'Seeking to understand before being understood', 'Asking what would put you out of business'],
  },
};
const EPISODE_VIDEOS: Video[] = EPISODES.filter((e) => e.youtube).map((e) => ({
  slug: EP_SLUGS[e.youtube!] ?? slugify(`${e.show} ${e.title}`).slice(0, 70).replace(/-$/, ''),
  kind: 'episode' as const,
  youtube: e.youtube,
  title: `${e.show}: ${e.title}`,
  summary: `Brandon Bain${e.note ? ` (${e.note.toLowerCase()})` : ''} joins ${e.show}${e.host ? ` (${e.host})` : ''} for a ${e.minutes}-minute conversation: “${e.title}”.`,
  date: e.date,
  seconds: e.minutes * 60,
  show: e.show,
  host: e.host,
  next: { href: '/about#press', label: 'All press & podcasts' },
  ...EP_EXTRA[e.youtube!],
}));

const VP = { href: '/services/video-production', label: 'Video, 3D & graphic design' };
const FILMS: Video[] = [
  { slug: 'suave-3d-mattress-film', file: 'suave-up-close.mp4', thumb: 'suave-up-close.jpg', seconds: 13, title: 'Suave: 3D Mattress Film',
    summary: '3D film of a Suave mattress being built layer by layer, with art direction and brand design.', next: VP },
  { slug: 'suave-vertical-social-campaign', file: 'suave-see-it-everywhere.mp4', thumb: 'reel-suave.jpg', seconds: 8, vertical: true, title: 'Suave: Vertical Social Campaign',
    summary: 'Vertical social video for Suave, cut for Reels, TikTok and Shorts.', next: { href: '/services/social-media-marketing', label: 'Social media marketing' } },
  { slug: 'skechers-comfort-technology-film', file: 'skechers-comfort-tech.mp4', thumb: 'reel-skechers.jpg', seconds: 8, title: 'Skechers: Comfort Technology Film',
    summary: 'Product film explaining Skechers comfort technology.', next: VP },
  { slug: 'spring-air-copper-product-film', file: 'springair-why-copper.mp4', thumb: 'reel-springair-copper.jpg', seconds: 8, title: 'Spring Air Copper: Why Copper',
    summary: 'Spring Air Copper product film on why the mattress uses copper.', next: VP },
  { slug: 'intelligrid-3d-features-animation', file: 'inteligrid-layers.mp4', thumb: 'reel-inteligrid.jpg', seconds: 8, title: 'IntelliGrid: 3D Features Animation',
    summary: '3D animation of IntelliGrid mattress layers and features.', next: VP },
  { slug: 'tumble-pillow-explainer', file: 'tumble-pillow.mp4', thumb: 'reel-tumble-pillow.jpg', seconds: 8, title: 'Tumble: Adjustable Pillow Explainer',
    summary: 'Animated explainer for the Tumble adjustable pillow.', next: VP },
  { slug: 'interactive-3d-showroom', file: 'interactive-showroom.mp4', thumb: 'showroom-3d.jpg', seconds: 10, vertical: true, title: 'Interactive 3D Showroom',
    summary: 'Walkthrough of an interactive 3D showroom, where shoppers explore products in 3D.', next: { href: '/services/app-development', label: 'App development' } },
].map((v) => ({ ...v, kind: 'film' as const, date: '2026-12-20' }));

const COMMERCIALS: Video[] = [
  { slug: 'eight-tumblers-commercial', file: 'commercials/eight-tumblers.mp4', thumb: 'commercial-eight-tumblers.jpg', poster: 'commercial-eight-tumblers-tall.jpg', seconds: 28, title: 'Eight Tumblers. Which One Are You?',
    summary: 'The romantic, the sunshine, the mystery, the flirt, the show-off, the troublemaker, the one who walks in, and the one who owns the place. In 28 seconds, all eight of our tumblers get a personality, and you get to pick yours.',
    points: ['It opens with a question, so people stay to find their answer.', 'Every design gets one short line. Nobody has to remember a list of features.', 'All eight stand side by side at the end, right above the address.'], next: { href: '/shop#tumblers', label: 'Find your tumbler' } },
  { slug: 'your-brand-on-fire-tumbler-commercial', file: 'commercials/your-brand-on-fire-tumbler.mp4', thumb: 'commercial-your-brand-on-fire-tumbler.jpg', poster: 'commercial-your-brand-on-fire-tumbler-tall.jpg', seconds: 22, title: 'Most Tumblers Just Hold Your Coffee',
    summary: 'This one does the talking. A 22-second commercial for the Your Brand On Fire tumbler: set it on the conference table, and let them ask. The code in the video, TUMBLER15, works through January 31, 2027.',
    points: ['It starts with what every other tumbler does, then breaks the rule.', 'It shows where you’d use it, not what it’s made of.', 'One offer, one code and one address close it out.'], next: { href: '/shop/your-brand-on-fire-tumbler', label: 'See the tumbler' } },
  { slug: 'cant-ignore-a-fire-commercial', file: 'commercials/cant-ignore-a-fire.mp4', thumb: 'commercial-cant-ignore-a-fire.jpg', poster: 'commercial-cant-ignore-a-fire-tall.jpg', seconds: 21, title: 'Some Mornings Need a Fire',
    summary: 'Some mornings need coffee. Some mornings need a fire. A 21-second commercial for the Can’t Ignore a Fire pajamas and matching mug, with a reveal that lights up out of the dark.',
    points: ['Two short lines set the mood before you see a product name.', 'The products start as dark outlines, so you wait to see them.', 'It sells the pajamas and the mug together, as a set.'], next: { href: '/shop/lines/cant-ignore-a-fire', label: 'See the whole line' } },
].map((v) => ({ ...v, kind: 'commercial' as const, vertical: true, date: '2026-12-30' }));

const CLIENT_COMMERCIALS: Video[] = [
  { slug: 'suave-mattress-commercial', file: 'commercials/suave-my-bed-everywhere.mp4', captions: '/gallery/commercials/suave-my-bed-everywhere.vtt', thumb: 'commercial-suave-my-bed-everywhere.jpg', seconds: 25, title: 'Suave Mattress: “Still Thinking About It?”',
    summary: 'She can’t get her new bed off her mind. In this 25-second Suave commercial, the mattress pattern turns up on a coat and then on a school bus, until she’s finally back in the bedroom.',
    points: ['The mattress pattern does the acting, so you know the product before anyone names it.', 'Nobody speaks for almost 13 seconds, and that makes you wonder why.', 'It sells a feeling: a bed you can’t wait to get back into.'], next: VP },
  { slug: 'skechers-mattress-commercial', file: 'commercials/skechers-mattress.mp4', captions: '/gallery/commercials/skechers-mattress.vtt', thumb: 'commercial-skechers-mattress.jpg', seconds: 25, title: 'Skechers: From Your Feet to Your Bed',
    summary: 'People know Skechers for shoes. This 25-second commercial for the Skechers Sleep System starts on a morning run, takes the shoe apart in 3D, then opens up the mattress the same way.',
    points: ['It starts with what people already trust: the shoe.', 'The shoe and the mattress come apart the same way, so the idea carries over.', 'Each layer gets one name and one job.'], next: VP },
  { slug: 'spring-air-copper-commercial', file: 'commercials/spring-air-copper.mp4', captions: '/gallery/commercials/spring-air-copper.vtt', thumb: 'commercial-spring-air-copper.jpg', seconds: 35, title: 'Copper by Spring Air: Copper Isn’t a Color',
    summary: 'Plenty of mattresses say copper. This 35-second commercial for Copper by Spring Air shows where the copper is, and ends on a line shoppers can take to the store: “Don’t settle for copper-colored. Demand copper-powered.”',
    points: ['It opens on what the other mattresses do, then draws the line.', 'You see the copper in the fabric instead of taking anyone’s word for it.', 'The key words are on screen, so it works with the sound off.'], next: VP },
].map((v) => ({ ...v, kind: 'commercial' as const, sister: true, date: '2026-12-30' }));

const EXP = { href: '/services/explainer-videos', label: 'See all our explainer videos' };
const EXPLAINERS: Video[] = [
  { slug: 'the-so-what-game', file: 'explainers/the-so-what-game.mp4', captions: '/gallery/explainers/the-so-what-game.vtt', thumb: 'explainer-the-so-what-game.jpg', seconds: 87, title: 'So What? The Question That Grows a Business',
    summary: 'You got a new client. So what? In 87 seconds, a cartoon Stephen Ferguson plays the “So what?” game, names the seven deadliest words in business and shows why everything you do should be open to question.',
    points: ['Ask “So what?” after good news and bad news. Got a client? Make them happy. Lost one? Say what you learned.', 'Put every idea in a pressure tank. It gets scrutinized and criticized before anyone gives a high five.', '“We have always done it that way” are the seven deadliest words in business. If you hear them, you’ve got a problem.', 'Become the company that will put your company out of business.'], next: { href: '/post/we-have-always-done-it-that-way', label: 'Learn how to play it with your team' } },
  { slug: 'why-we-are-a-faith-based-marketing-company', file: 'explainers/why-we-are-a-faith-based-marketing-company.mp4', captions: '/gallery/explainers/why-we-are-a-faith-based-marketing-company.vtt', thumb: 'explainer-why-we-are-a-faith-based-marketing-company.jpg', seconds: 43, title: 'Why We’re a Faith-Based Marketing Company',
    summary: 'People know us for our results. Behind the work is something much bigger. In 43 seconds, a cartoon Brandon Bain shares the spiritual values our Because is built on.',
    points: ['We help businesses amplify their core purpose, and we have one too.', 'Our Because is built on our spiritual values: treat everyone with kindness, be honest, be fair and do what you promise.', 'When you treat people this way, you end up with clients for life.', 'Whatever drives you, you’ll be treated with the same care that we treat everyone.'], next: { href: '/post/why-we-are-a-faith-based-marketing-company', label: 'Read the story behind our Because' } },
  { slug: 'why-were-called-because-marketing', file: 'explainers/why-were-called-because-marketing.mp4', captions: '/gallery/explainers/why-were-called-because-marketing.vtt', thumb: 'explainer-why-were-called-because-marketing.jpg', seconds: 63, title: 'Why We’re Called Because Marketing',
    summary: 'Anyone can ask why. In about a minute, a cartoon Brandon Bain explains why the answer matters more than the question, and how a shop owner finds the superpower she’s been wearing all along.',
    points: ['Why is a question, and any kid in the back seat can ask it. A question is only the beginning. To win, you have to answer it.', 'Your Because is your purpose, your mission, your vision and your values, said so clearly that people know exactly why to pick you.', 'Every business owner has a superpower. Most can’t see it, because they’re standing too close.', 'We help you find it, put it into words and put it everywhere people meet you.'], next: { href: '/about', label: 'Meet the people behind the name' } },
  { slug: 'is-it-okay-to-use-ai-for-seo', file: 'explainers/is-it-okay-to-use-ai-for-seo.mp4', captions: '/gallery/explainers/is-it-okay-to-use-ai-for-seo.vtt', thumb: 'explainer-is-it-okay-to-use-ai-for-seo.jpg', seconds: 56, title: 'Is It Okay to Use AI for Your SEO?',
    summary: 'Yes, and Google says so. It’s how you use it that gets you in trouble. In 56 seconds, a cartoon Brandon Bain and a robot sort the jobs you can hand to AI with a stoplight: green, yellow and red.',
    points: ['Green: let AI sort your keywords, outline your page and clean up your grammar.', 'Yellow: first drafts, facts and prices. AI sounds just as sure when it’s wrong, so check every word.', 'Red: fake reviews, made-up results and hundreds of pages that only change the city. Google calls that spam, and it can drop you out of search.', 'AI is only as good as the person directing it. We aim it, feed it what only you know, cut what’s wrong and watch for calls, not just clicks.'], next: { href: '/post/is-ai-okay-to-use-for-seo', label: 'Read what’s safe to hand to AI' } },
  { slug: 'your-brand-is-more-than-a-logo', file: 'explainers/your-brand-is-more-than-a-logo.mp4', captions: '/gallery/explainers/your-brand-is-more-than-a-logo.vtt', thumb: 'explainer-your-brand-is-more-than-a-logo.jpg', seconds: 108, title: 'Your Brand Is More Than a Logo. Here’s How to Tell.',
    summary: 'Cover up the logos on your last ad, your homepage and an estimate. Can you tell they came from the same company? A cartoon Brandon Bain runs the test, then opens our actual brand guidelines to show what keeps a brand recognizable.',
    points: ['Put your last ad, your homepage and an estimate side by side, then cover the logos. If they look like three companies, that’s what your customers see too.', 'Brand guidelines settle which logo goes where, which fonts to use, how much of each color and even how you talk.', 'Our logo has a gradient, so we also made a solid version for hats, thread and anything else that only takes one color.', 'In a 2025 Edelman survey, 88% said trust was important or a deal breaker when choosing a brand, the same score as quality and value.'], next: { href: '/brand', label: 'See how we build brands' } },
  { slug: 'freelancer-agency-or-big-firm', file: 'explainers/freelancer-agency-or-big-firm.mp4', captions: '/gallery/explainers/freelancer-agency-or-big-firm.vtt', thumb: 'explainer-freelancer-agency-or-big-firm.jpg', seconds: 45, title: 'Freelancer, Agency or Big Firm: Who Should Do Your Marketing?',
    summary: 'Think of it like building a house. In 45 seconds, a cartoon Brandon Bain explains when a freelancer is the right call, when you need an agency and when a big firm makes sense.',
    points: ['A freelancer is your electrician: usually one person, and really good at a few things.', 'An agency is the builder: one plan, one crew and one number to call. It costs more than one freelancer, but you get your time back.', 'A big firm builds stadiums. If you’ve got one location, you could be the smallest client in the building.', 'One thing? Hire a great freelancer. Fifty states? Call the big firm. Everything in between is where we fit.'], next: { href: '/post/marketing-agency-vs-freelancer-vs-in-house', label: 'Compare your options side by side' } },
  { slug: 'the-great-seo-reset', file: 'explainers/the-great-seo-reset.mp4', captions: '/gallery/explainers/the-great-seo-reset.vtt', thumb: 'explainer-great-seo-reset.jpg', seconds: 84, title: 'The Great SEO Reset: 3 Ways to Show Up in AI Answers',
    summary: 'SEO just hit the reset button, and if you’ve never ranked on Google, that’s great news for you. In 84 seconds, a cartoon Brandon Bain explains why AI answers open the door for more businesses, and three things you can do to show up in them.',
    points: ['68% of US Google searches ended without a click from January to April 2026, according to SparkToro and Similarweb.', '45% of consumers used AI to find a local business, up from 6% a year earlier, according to BrightLocal’s 2026 survey.', 'Only about 8% of the pages ChatGPT and Gemini cite also rank in Google’s top ten, according to an August 2025 Ahrefs study.', 'Get your baseline, show up where AI is already looking and answer one real question per page.'], next: { href: '/aeo-readiness-score', label: 'Get your free AI readiness score' } },
  { slug: 'website-grader-explainer', file: 'explainers/website-grader-toilet-paper.mp4', captions: '/gallery/explainers/website-grader-toilet-paper.vtt', thumb: 'explainer-website-grader.jpg', seconds: 47, title: 'Toilet Paper on Your Shoe: Is Your Website Scaring Off Customers?',
    summary: 'Your website could be scaring off customers, and nobody’s telling you. In 47 seconds, this illustrated explainer shows what a slow, hard-to-read website costs you, and how our free grader tells you what to fix first.',
    points: ['53% of phone visits are likely to be abandoned if a page takes longer than three seconds to load, according to Google’s 2016 study of 3,700 mobile sites.', 'Type in your web address, and in about 30 seconds you’ll get a letter grade, plus scores for speed, search, ease of use and security.', 'Knowing your grade is only the first step. You need to fix what’s on the list.'], next: { href: '/website-grader', label: 'Grade your website free' } },
  { slug: 'marketing-calculators-explainer', file: 'explainers/calculators-wedding-cake.mp4', captions: '/gallery/explainers/calculators-wedding-cake.vtt', thumb: 'explainer-calculators.jpg', seconds: 41, title: 'Baking a Wedding Cake Without Measuring: Is Your Marketing Working?',
    summary: 'You’re spending money on marketing, but you have no idea if it’s working. In 41 seconds, this illustrated explainer shows what guessing costs you, and how our four free calculators tell you how much to spend, where to spend it and what comes back.',
    points: ['73% of small businesses lack confidence that their marketing strategy is working, according to Constant Contact’s 2024 survey of more than 1,300 small businesses.', 'Four free calculators: how much to spend, where to spend it, what every dollar brings back, and what your website is leaving on the table.', 'Knowing your numbers is only the first step. You need to do something about them.'], next: { href: '/spend-calculator', label: 'Run your numbers free' } },
  { slug: 'email-signature-designer-explainer', file: 'explainers/email-signature-love-letter.mp4', captions: '/gallery/explainers/email-signature-love-letter.vtt', thumb: 'explainer-email-signature.jpg', seconds: 44, title: 'The Unsigned Love Letter: Does Your Email Say Who You Are?',
    summary: 'You send emails all day long, but nobody can tell who you are. In 44 seconds, this illustrated explainer shows what a missing signature costs you, and how our free designer turns every email you send into a chance to win business.',
    points: ['45% of people look for full contact details to tell if an email is genuine, according to a 2026 OnePoll survey of 2,000 UK and US adults for Exclaimer.', 'Pick a design, add your details and paste it into your email. It’s free, with no sign-up needed.', 'Having a signature is only the first step. You need to give people a reason to click it.'], next: { href: '/email-signature-designer', label: 'Design your signature free' } },
  { slug: 'local-seo-audit-explainer', file: 'explainers/local-seo-wrong-party.mp4', captions: '/gallery/explainers/local-seo-wrong-party.vtt', thumb: 'explainer-local-seo-audit.jpg', seconds: 44, title: 'Wrong Address on the Invitation: Can Your Neighbors Find You?',
    summary: 'You’re great at what you do, but when your neighbors search for it, they find somebody else. In 44 seconds, this illustrated explainer shows what an old address or missing hours costs you, and how our free local SEO audit tells you what to fix first.',
    points: ['62% of people would avoid a business if they found incorrect information online, according to BrightLocal’s 2023 survey of 1,138 US consumers.', 'Type in your website, answer a few quick questions and get a score out of 100.', 'Knowing your score is only the first step. You need to fix what’s on the list.'], next: { href: '/local-seo-audit', label: 'Get your score free' } },
  { slug: 'qr-code-generator-explainer', file: 'explainers/qr-old-house-keys.mp4', captions: '/gallery/explainers/qr-old-house-keys.vtt', thumb: 'explainer-qr-code.jpg', seconds: 45, title: 'Keys to the Old House: Does Your QR Code Go Anywhere?',
    summary: 'You want people to scan your QR code, but you have no idea if anyone does. In 45 seconds, this illustrated explainer shows what a dead code costs you, and how our free generator lets you count scans and change the link after you print.',
    points: ['70% of people scan a QR code at least once a month, according to Uniqode’s State of QR Codes 2026 survey of 1,000 US customers.', 'With a free account, you can count every scan and change where the code goes without printing it again.', 'Making the code is only the first step. You need to give people a reason to scan it.'], next: { href: '/qr-code-generator', label: 'Make your QR code free' } },
  { slug: 'free-marketing-hub-explainer', file: 'explainers/hub-junk-drawer.mp4', captions: '/gallery/explainers/hub-junk-drawer.vtt', thumb: 'explainer-hub.jpg', seconds: 47, title: 'Business Out of a Junk Drawer: One Free Place for Your Marketing',
    summary: 'You want to market your business, but you can’t find anything when you need it. In 47 seconds, this illustrated explainer shows what the digging costs you, and what’s waiting in our free marketing hub.',
    points: ['56% of small businesses have an hour or less a day for marketing, according to Constant Contact’s 2024 survey of more than 1,300 small businesses in four countries.', 'The hub keeps your email signature, free tools, Fire Insights videos and strategy guide in one place.', 'Signing up is only the first step. You need to put it to work.'], next: { href: '/hub', label: 'Create your free account' } },
  { slug: 'phone-number-tool-explainer', file: 'explainers/phone-locker-combination.mp4', captions: '/gallery/explainers/phone-locker-combination.vtt', thumb: 'explainer-phone-number.jpg', seconds: 41, title: 'Shouting a Locker Combination: Why Nobody Remembers Your Number',
    summary: 'You want people to call you, but nobody remembers your phone number. In 41 seconds, this illustrated explainer shows why ten digits don’t stick, and how our free tool finds the words hiding in yours.',
    points: ['Most people can hold only about four things in mind at once, according to psychologist Nelson Cowan’s 2001 review in Behavioral and Brain Sciences.', 'Type in your number to see what it spells, or start with a word and get the number to ask for.', 'Finding the word is only the first step. You need to put it everywhere.'], next: { href: '/what-does-my-phone-number-spell', label: 'See what your number spells' } },
  { slug: 'purpose-and-goals-explainer', file: 'explainers/strategy-guide-stage-1.mp4', captions: '/gallery/explainers/strategy-guide-stage-1.vtt', thumb: 'explainer-stage-1.jpg', seconds: 43, title: 'Jumping Out of the Airplane: Did You Start With a Plan?',
    summary: 'Brandon Bain didn’t start with a plan either. In 43 seconds, he talks about building the parachute on the way down, what five years can do and how he knows he’s succeeding. His own words, with illustrations cutting in.',
    points: ['We expect too much from one year and too little from five.', 'Success is less about hitting a particular number.', 'Ask whether you did what you loved, gave it everything and took people along for the ride.'], next: { href: '/shop/marketing-strategy-guide', label: 'Get the strategy guide free' } },
  { slug: 'customer-and-positioning-explainer', file: 'explainers/strategy-guide-stage-2.mp4', captions: '/gallery/explainers/strategy-guide-stage-2.vtt', thumb: 'explainer-stage-2.jpg', seconds: 46, title: 'Nobody Shows Off Their Mattress: Know Your Customer and Your USP',
    summary: 'You can show off your grill. Nobody shows off their bed. In 46 seconds, Brandon Bain explains why you need to get into your customer’s head, and why being all things to all people doesn’t work. His own words, with illustrations cutting in.',
    points: ['Some things people buy because they have to, not because they want to. Know which one you sell.', 'The better you understand your customer’s problem, the better your business gets.', 'Your unique sales proposition is what makes you different. Find it, then lean into it hard.'], next: { href: '/shop/marketing-strategy-guide', label: 'Get the strategy guide free' } },
  { slug: 'strategy-guide-explainer', file: 'explainers/strategy-guide-swing-set.mp4', captions: '/gallery/explainers/strategy-guide-swing-set.vtt', thumb: 'explainer-strategy-guide.jpg', seconds: 43, title: 'Swing Set Without the Instructions: Why You Need a Marketing Plan',
    summary: 'You want to grow your business, but you don’t know where to start. In 43 seconds, this illustrated explainer shows what guessing costs you, and how our free strategy guide helps you build a plan.',
    points: ['Half of small businesses had no marketing plan, according to Outbound Engine’s 2019 survey of 350 US small and medium business owners.', 'Our strategy guide gives you seven stages, in the right order.', 'Reading it is only the first step. You need to put it to work.'], next: { href: '/shop/marketing-strategy-guide', label: 'Get the strategy guide free' } },
  { slug: 'sales-training-explainer', file: 'explainers/sales-training-fish.mp4', captions: '/gallery/explainers/sales-training-fish.vtt', thumb: 'explainer-sales-training.jpg', seconds: 44, title: 'Throwing the Fish Back: Why Your Leads Aren’t Turning Into Sales',
    summary: 'Your phone is ringing, but the sales aren’t coming in. In 44 seconds, this illustrated explainer shows what winging it costs you, and what a trained team does differently.',
    points: ['23% of companies never answered an online lead, according to a 2011 Harvard Business Review study that tested 2,241 US companies.', 'A good salesperson isn’t pushy. They ask good questions, and they listen.', 'Getting the lead is only the first step. You need to reel it in.'], next: { href: '/services/sales-training', label: 'See our sales training services' } },
  { slug: 'marketing-consulting-explainer', file: 'explainers/consulting-darts-blindfold.mp4', captions: '/gallery/explainers/consulting-darts-blindfold.vtt', thumb: 'explainer-consulting.jpg', seconds: 46, title: 'Darts With a Blindfold On: Why Your Marketing Needs a Plan',
    summary: 'You’re doing a lot of marketing, but you can’t tell what’s working. In 46 seconds, this illustrated explainer shows what guessing costs you, and what a one-page plan can do.',
    points: ['Only 16% of small businesses are confident they’re using the right marketing channels, according to Constant Contact’s 2024 survey of more than 1,300 small businesses.', 'A good plan fits on one page: who you’re talking to, what you’re saying, and where every dollar goes.', 'Having a plan is only the first step. Somebody has to run it.'], next: { href: '/services/marketing-consulting', label: 'See our marketing consulting services' } },
  { slug: 'packaging-design-explainer', file: 'explainers/packaging-ring-sandwich-bag.mp4', captions: '/gallery/explainers/packaging-ring-sandwich-bag.vtt', thumb: 'explainer-packaging.jpg', seconds: 47, title: 'Diamond Ring in a Sandwich Bag: Why Packaging Design Matters',
    summary: 'What’s inside the box is amazing, but the box makes people walk right by. In 47 seconds, this illustrated explainer shows what cheap packaging costs you, and what packaging that pops can do.',
    points: ['72% of consumers say packaging design influences what they buy, according to a 2018 Ipsos survey for the Paper and Packaging Board.', 'Your package is a salesperson. It works every aisle, every day.', 'Getting noticed is only the first step. You need to end up in the cart.'], next: { href: '/services/video-production', label: 'See our 3D and graphic design services' } },
  { slug: 'influencer-marketing-explainer', file: 'explainers/influencer-vegan-cookout.mp4', captions: '/gallery/explainers/influencer-vegan-cookout.vtt', thumb: 'explainer-influencer.jpg', seconds: 46, title: 'Brisket at a Vegan Cookout: Is Your Influencer the Right Fit?',
    summary: 'You make a great product, but when you say it, people hear an ad. In 46 seconds, this illustrated explainer shows what the wrong creator costs you, and what the right one can do.',
    points: ['49% of consumers buy something at least once a month because of an influencer, according to Sprout Social’s 2024 survey of 2,000 consumers.', 'The right creator is a friend at the table. When they talk, people listen.', 'Getting the post is only the first step. You need to know if it worked.'], next: { href: '/services/influencer-marketing', label: 'See our influencer marketing services' } },
  { slug: 'email-marketing-explainer', file: 'explainers/email-gold-mine.mp4', captions: '/gallery/explainers/email-gold-mine.vtt', thumb: 'explainer-email.jpg', seconds: 46, title: 'Gold Mine Without a Shovel: Why Your Email List Matters',
    summary: 'You have a list full of customers, but they haven’t heard from you in months. In 46 seconds, this illustrated explainer shows what staying quiet costs you, and how email brings people back.',
    points: ['Half of consumers bought something from an email in the past year, according to Marigold’s 2024 survey of 10,394 people worldwide.', 'On social media, you rent your audience. Your email list, you own.', 'Getting them to open it is only the first step. You need to bring them back.'], next: { href: '/services/email-marketing', label: 'See our email marketing services' } },
  { slug: 'app-development-explainer', file: 'explainers/app-pool-with-a-spoon.mp4', captions: '/gallery/explainers/app-pool-with-a-spoon.vtt', thumb: 'explainer-app.jpg', seconds: 49, title: 'Swimming Pool With a Spoon: When Your Business Needs an App',
    summary: 'Your business has grown, but you’re still running it on spreadsheets and sticky notes. In 49 seconds, this illustrated explainer shows what doing it all by hand costs you, and what the right app can do.',
    points: ['More than 40% of office workers spend at least a quarter of their week on repetitive tasks, according to a 2017 Smartsheet survey of about 1,000 workers.', 'The right app is your hardest-working employee. It never sleeps, never forgets and never calls in sick.', 'Building it is only the first step. People need to love using it.'], next: { href: '/services/app-development', label: 'See our app development services' } },
  { slug: 'advertising-explainer', file: 'explainers/advertising-moving-truck.mp4', captions: '/gallery/explainers/advertising-moving-truck.vtt', thumb: 'explainer-advertising.jpg', seconds: 49, title: 'Cash Out of a Moving Truck: Do You Know Which Ad Works?',
    summary: 'You’re spending good money on ads, but your phone isn’t ringing. In 49 seconds, this illustrated explainer shows what guessing costs you, and how the right ads turn clicks into customers.',
    points: ['Only 18% of small business owners feel very confident their marketing works, according to Constant Contact’s 2025 survey of more than 1,800 owners.', 'Advertising is fuel. In the right engine, you take off. Poured on the ground, it’s gone.', 'Getting the click is only the first step. You need to turn that click into a customer.'], next: { href: '/services/paid-advertising', label: 'See our paid advertising services' } },
  { slug: 'sales-materials-explainer', file: 'explainers/sales-bedtime-story.mp4', captions: '/gallery/explainers/sales-bedtime-story.vtt', thumb: 'explainer-sales.jpg', seconds: 50, title: 'Bedtime Story: Is Your Presentation Putting People to Sleep?',
    summary: 'You know your business inside and out, but your presentation puts people to sleep. In 50 seconds, this illustrated explainer shows what forty slides of bullet points cost you, and what a presentation that tells your story can do.',
    points: ['In a Stanford classroom exercise with one-minute speeches, 63% of listeners remembered the stories and only 5% remembered a statistic, according to Chip and Dan Heath’s book Made to Stick.', 'Your presentation works the room when you’re there, and gets passed around when you’re not.', 'Getting the meeting is only the first step. You need to walk out with a yes.'], next: { href: '/services/pitch-decks-sales-materials', label: 'See our pitch decks and sales materials' } },
  { slug: 'social-media-explainer', file: 'explainers/social-nobodys-home.mp4', captions: '/gallery/explainers/social-nobodys-home.vtt', thumb: 'explainer-social.jpg', seconds: 50, title: 'Is Anybody Home? What a Quiet Social Media Page Costs You',
    summary: 'You’re open and busy, but your social media makes people think you closed. In 50 seconds, this illustrated explainer shows what a quiet page costs you, and how to turn followers into customers.',
    points: ['59% of consumers say a social post or video made them a customer of a local business, according to SOCi’s 2026 survey of more than 1,000 US consumers.', 'Your page is your front porch. It’s where people see your work, meet your team and decide if they like you.', 'Likes are only the first step. Followers have to turn into customers.'], next: { href: '/services/social-media-marketing', label: 'See our social media services' } },
  { slug: 'brand-design-explainer', file: 'explainers/brand-flip-flops-at-a-black-tie.mp4', captions: '/gallery/explainers/brand-flip-flops-at-a-black-tie.vtt', thumb: 'explainer-brand.jpg', seconds: 46, title: 'Flip-Flops at a Black-Tie Dinner: What Your Brand Says First',
    summary: 'You do great work, but your brand makes people think otherwise. In 46 seconds, this illustrated explainer shows what an old, homemade or forgettable logo costs you, and what a good brand does before you say a word.',
    points: ['81% of consumers said trusting a brand is a deal breaker or a deciding factor when they buy, according to a 2019 Edelman survey of 16,000 people in eight countries.', 'Your brand is on your truck, your sign, your shirts and your website, so people meet it before they meet you.', 'Looking good is only the first step. People also have to remember you.'], next: { href: '/brand', label: 'See our brand design' } },
  { slug: 'seo-explainer', file: 'explainers/seo-billboard-in-the-desert.mp4', captions: '/gallery/explainers/seo-billboard-in-the-desert.vtt', thumb: 'explainer-seo.jpg', seconds: 50, title: 'Billboard in the Desert: Why Page One of Google Matters',
    summary: 'You’re great at what you do, but when people search for it, they find your competitor. In 50 seconds, this illustrated explainer shows what it costs to be hard to find, and how SEO keeps working after an ad stops.',
    points: ['Only 0.63% of Google searchers clicked a result on the second page, according to a Backlinko study of 4 million search results.', 'An ad stops when you stop paying. SEO keeps working while you’re on the job.', 'Being found is the first step. The search still has to turn into a phone call.'], next: { href: '/services/seo', label: 'See our SEO services' } },
  { slug: 'website-design-explainer', file: 'explainers/website-design-open-for-business.mp4', captions: '/gallery/explainers/website-design-open-for-business.vtt', thumb: 'explainer-website-design.jpg', seconds: 56, title: 'Open for Business? What Your Website Is Telling People',
    summary: 'You’re open for business, but your website makes people think otherwise. In under a minute, this illustrated explainer shows what an old, slow or broken website costs you, and what a good one should do instead.',
    points: ['98% of consumers used the internet to look up local businesses, according to a 2023 BrightLocal survey of US adults.', 'Your website is the one place where you have someone’s full attention.', 'A good website tells your story, shows what makes you different and brings in business.'], next: { href: '/websites', label: 'See our website design' } },
  { slug: 'xtreme-living-explainer', file: 'explainers/xtreme-living-how-it-works.mp4', thumb: 'explainer-xtreme-living.jpg', seconds: 86, title: 'Xtreme Luxury Living: How It Works Explainer',
    summary: 'A line-drawn explainer video that shows how Xtreme Luxury Living’s rental program works. Three homes rise from an empty lot, step by step, from raw land to rent.',
    points: ['One drawing builds across all five steps, so viewers never lose their place.', 'Narration carries the story while short on-screen text holds the details.', 'The same blueprint look as the client’s website.'], next: { href: '/portfolio/xtreme-living', label: 'See the Xtreme Living case study' } },
  { slug: 'texas-pro-fleet-explainer', file: 'explainers/texas-pro-fleet-fleet-report.mp4', thumb: 'explainer-texas-pro-fleet.jpg', seconds: 133, title: 'Texas Pro Fleet: Fleet Report Explainer',
    summary: 'A motion graphics explainer for Luke Prentiss at Texas Pro Fleet. It opens on the problem with replacing trucks only when they break, then walks through the Fleet Evaluation & Strategy Report in six steps.',
    points: ['Starts with the customer’s problem before it shows the product.', 'Sample report screens show what the customer will receive.', 'Captions are built in, so it works with the sound off.'], next: { href: '/portfolio/texas-pro-fleet', label: 'See the Texas Pro Fleet case study' } },
  { slug: 'busy-doing-what', file: '/film/1147pm.mp4', captions: '/film/1147pm.vtt', thumb: 'explainer-busy.jpg', seconds: 60, title: 'Busy Doing What? An Illustrated Story in One Minute',
    summary: 'Our own one-minute film. It’s 11:47 PM and a business owner is still at his desk. Told in screen print style illustrations, it shows what changes when someone he trusts takes over the marketing.',
    points: ['Leads with a feeling the viewer knows, not a list of services.', 'Illustrated in our brand colors: black, orange and cream.', 'The logo waits until the end.'], next: EXP },
  { slug: 'pti-innoshield-explainer', file: 'explainers/pti-innoshield.mp4', thumb: 'explainer-pti-innoshield.jpg', seconds: 64, sister: true, title: 'PTI InnoShield: 3D Product Explainer',
    summary: 'A 3D product explainer for PTI InnoShield, a pipe insulation made for outdoor use. The camera moves across a rooftop as the insulation wraps each pipe and the main benefits appear beside it.',
    points: ['Shows the product installed on a rooftop without a film crew up there.', 'Benefits are numbered and on screen, so it needs no narration.'], next: EXP },
  { slug: 'pti-innotough-explainer', file: 'explainers/pti-innotough.mp4', thumb: 'explainer-pti-innotough.jpg', seconds: 67, sister: true, title: 'PTI InnoTough: 3D Product Explainer',
    summary: 'The companion to the InnoShield video. This 3D explainer shows PTI InnoTough pipe insulation going onto indoor HVAC and plumbing lines, with its benefits listed as it goes.',
    points: ['Same structure as InnoShield with its own color, so the two read as one product family.', 'Shows how the insulation closes around pipes and corners.'], next: EXP },
  { slug: 'hickory-springs-micro-3d-explainer', file: 'explainers/hickory-springs-micro-3d.mp4', thumb: 'explainer-hickory-springs.jpg', seconds: 78, sister: true, title: 'Hickory Springs Micro 3D+: Technology Explainer',
    summary: 'A 3D cutaway explainer for Micro 3D+ from Hickory Springs and Spinks. A mattress opens up layer by layer to show the 3D mesh and microcoils nobody sees on a showroom floor.',
    points: ['Takes the product apart to show what’s inside.', 'Each layer is labeled with the job it does.'], next: EXP },
].map((v) => ({ ...v, kind: 'explainer' as const, date: '2026-12-28' }));

export const VIDEOS: Video[] = [...EXPLAINERS, ...COMMERCIALS, ...CLIENT_COMMERCIALS, ...SHORTS, ...BGD, ...NEM, ...FAM, ...SF_GBS, ...SF_SUMMIT, ...EPISODE_VIDEOS, ...FILMS];
export const KIND_LABEL: Record<VideoKind, string> = { short: 'Podcast clip', episode: 'Full interview', film: 'Client film', explainer: 'Explainer video', commercial: 'Commercial' };
/** Address of a self-hosted video, from the site root. */
/** Kind label for one video: Stephen's Sleep Summit clips come from a talk, not a podcast. */
export const labelOf = (v: Video) => (v.show === 'Sleep Summit 2023' ? 'Speaking clip' : KIND_LABEL[v.kind]);
export const filePath = (v: Video) => (v.file!.startsWith('/') ? v.file! : `/gallery/${v.file}`);

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
/** Podcast clips have a designed title card in public/videos/cards/ (<slug>.webp for the grid, <slug>.jpg for sharing and Google). */
export const cardImg = (v: Video) => (v.kind === 'short' ? `/videos/cards/${v.slug}.webp` : v.youtube ? ytThumb(v.youtube) : `/videos/thumbs/${v.thumb}`);
export const shareImg = (v: Video) => (v.kind === 'short' ? `/videos/cards/${v.slug}.jpg` : cardImg(v));
export const thumbUrl = (v: Video, origin: string) => { const s = shareImg(v); return s.startsWith('http') ? s : `${origin}${s}`; };
/** The full episode a podcast clip was cut from. */
/** Brandon's clips only: Stephen's full episode isn't on the site (see FULL_SF). */
export const FULL_SF = 'https://www.youtube.com/watch?v=T3H2lz8DjFQ';
export const fullEpisode = (v: Video) => (v.show === 'BE Growth Driven' ? EP_SLUGS.jRul8kyRx4g : v.show === 'Nothing Else Mattress' ? EP_SLUGS.GIwJ6sBqCWo : v.show === 'The FAM Podcast' ? EP_SLUGS['viC-hqRPtmk'] : FULL_GBS);
export const embedUrl = (v: Video) => (v.youtube ? `https://www.youtube-nocookie.com/embed/${v.youtube}` : undefined);
export const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60 ? `${s % 60}S` : ''}` || 'PT0S';
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
