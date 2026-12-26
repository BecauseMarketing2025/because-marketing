// Video watch pages (/videos and /videos/<slug>). Each video gets its own page so Google can index it as a
// video result: a page counts as a "watch page" only when the video is its main content.
// Kinds:
//  - short:   Brandon's podcast clips on the Because Marketing YouTube channel (@BecauseMarketing).
//             Only add a clip once it is public on YouTube (ids read from the channel's Shorts tab).
//  - episode: full podcast interviews on other shows' YouTube channels (from data/press.ts).
//  - film:    client films from the galleries, self-hosted in public/gallery/ (made with Bedhead Marketing).
// Only real facts: summaries come from the clip's own words, the episode's title and show, or the gallery caption.
import { EPISODES } from './press';

export type VideoKind = 'short' | 'episode' | 'film';
export interface Video {
  slug: string;
  kind: VideoKind;
  title: string;
  /** One or two sentences, shown under the title and used as the VideoObject description. */
  summary: string;
  /** Short takeaways shown as a list. */
  points?: string[];
  /** YouTube id (short, episode) or file in public/gallery/ (film). */
  youtube?: string;
  file?: string;
  /** Thumbnail in public/videos/thumbs/ (films). YouTube videos use i.ytimg.com. */
  thumb?: string;
  /** Upload date, YYYY-MM-DD. */
  date: string;
  seconds: number;
  /** Width/height of the player (vertical for Shorts). */
  vertical?: boolean;
  /** Where to go next. */
  next: { href: string; label: string };
  show?: string;
  host?: string;
}

const GBS = 'Genuine Business Stories';
const GBS_HOST = 'Clint Strahm, Lone Star Community Radio';
const FULL_GBS = 'genuine-business-stories-episode-13';

const SHORTS: Video[] = [
  { slug: 'give-your-kids-the-struggle', youtube: 'gF93L97Ystg', seconds: 32, title: 'Give Your Kids the Struggle, Not Just the Stuff',
    summary: 'We give our kids everything we didn’t have. The mistake is forgetting to give them what we did have: struggle. That’s what builds the character and the muscle to go out and earn.',
    points: ['Comfort doesn’t build work ethic. Struggle does.', 'Let the next generation earn something the hard way.'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'work-on-your-business-not-in-it', youtube: 'wSgiNiWaIgI', seconds: 50, title: 'Stop Working IN Your Business. Work ON It.',
    summary: 'If you’re buried in the daily details, you aren’t growing the company. Learn to delegate, hire the right people and give them the right tools.',
    points: ['Daily details crowd out growth work.', 'Delegate, hire well and equip your team.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'be-authentic-and-accessible', youtube: 'SNAdUcqIsnY', seconds: 43, title: 'Be Authentic and Accessible: 2 Rules for Marketing',
    summary: 'Two rules we teach every client who wants to do well in marketing: be authentic and be accessible. The moment you decide to be your genuine self is the moment you unlock an advantage.',
    points: ['Rule 1: be authentic.', 'Rule 2: be accessible.', 'Your genuine self is a competitive advantage.'],
    next: { href: '/brand', label: 'Brand & logo design' } },
  { slug: 'learn-to-say-no', youtube: 'PAv6G0ynQTI', seconds: 64, title: 'The First Lesson in Business: Learn to Say No',
    summary: 'Say yes to everything and you run out of time, money and expertise. The first thing we had to learn was saying no to anything outside our category.',
    points: ['Every yes costs time, money and focus.', 'Say no to work outside your category.'],
    next: { href: '/services/marketing-consulting', label: 'Marketing consulting' } },
  { slug: 'what-got-you-here', youtube: 'PK4UD4x8JPQ', seconds: 83, title: 'What Got You Here Won’t Get You There',
    summary: 'The skills that start a business aren’t the skills that scale it. Scaling takes process, people, follow-up, culture, and handing off work you’ve done yourself for years.',
    points: ['Starting and scaling need different skills.', 'Scale with process, people, follow-up and culture.', 'Hand off the work you’ve always done yourself.'],
    next: { href: '/services/marketing-automation', label: 'Marketing automation' } },
  { slug: 'doership-vs-stewardship', youtube: 'LaLJkWMeRM0', seconds: 45, title: 'Doership vs. Stewardship: How to Stop Micromanaging',
    summary: 'Don’t hand someone a mowing schedule. Show them the green lawn, call it theirs, and be there to help. That’s the difference between doership and stewardship, an idea Brandon picked up from The 7 Habits of Highly Effective People.',
    points: ['Doership: telling people every step.', 'Stewardship: sharing the result and handing over ownership.'],
    next: { href: '/services/sales-training', label: 'Sales training' } },
  { slug: 'how-i-define-success', youtube: 'XHfmS5310rg', seconds: 70, title: 'How I Define Success Now',
    summary: 'It used to be get rich, retire young and golf every day. Now it’s this: did I do what I loved, with everything I had, and did I take people along for the ride?',
    points: ['Success used to mean money and early retirement.', 'Now: do what you love, all in, and bring people with you.'],
    next: { href: '/about/brandon-bain', label: 'Meet Brandon Bain' } },
  { slug: 'why-customers-trust-the-specialist', youtube: 'Hboq2XNN1tw', seconds: 48, title: 'Why Customers Trust the Specialist (20 Feet a Day)',
    summary: 'A podiatrist told me he sees 20 to 30 feet a day. The other guy sees 20 to 30 a year. Who are you going to trust? Reps are the best argument for specializing.',
    points: ['Reps build trust.', 'Specialists win because they’ve seen it all before.'],
    next: { href: '/industries', label: 'Industries we serve' } },
  { slug: 'how-to-find-your-usp', youtube: 'EKCDhKJttwI', seconds: 60, title: 'How to Find Your USP: Go Narrow, Then Go Deep',
    summary: 'You can serve one industry with deep service, or serve every industry with the one service you do best. Pick your unique sales proposition, then lean into it hard.',
    points: ['Option 1: one industry, deep service.', 'Option 2: every industry, one service you do best.', 'Pick one and commit.'],
    next: { href: '/brand', label: 'Brand & logo design' } },
  { slug: 'why-generalist-agencies-compete-on-price', youtube: 'AzHaDgRX0TU', seconds: 45, title: 'Why Generalist Agencies Compete on Price (Red Ocean)',
    summary: 'If you’re a general marketing agency, there are a million of you. So why you? Without a niche it becomes a red ocean and a fight to the bottom on price. Be different, and be unashamed of what you charge.',
    points: ['No niche means a red ocean.', 'A red ocean means competing on price.', 'Be different and charge what you’re worth.'],
    next: { href: '/post/how-to-choose-a-marketing-agency', label: 'How to choose a marketing agency' } },
].map((v) => ({ ...v, kind: 'short' as const, vertical: true, date: '2026-12-25', show: GBS, host: GBS_HOST }));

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
    summary: 'Brandon Bain sits down with Clint Strahm on Genuine Business Stories (Lone Star Community Radio) for 72 minutes on starting an agency from nothing, finding a niche, pricing, delegation and what success means now. The podcast clips on this page are cut from this episode.',
    points: ['Why generalist agencies end up competing on price', 'Finding your USP: go narrow, then go deep', 'Saying no, delegating and stewardship over micromanaging', 'Being authentic and accessible in your marketing'],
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

export const VIDEOS: Video[] = [...SHORTS, ...EPISODE_VIDEOS, ...FILMS];
export const KIND_LABEL: Record<VideoKind, string> = { short: 'Podcast clip', episode: 'Full interview', film: 'Client film' };

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
export const thumbUrl = (v: Video, origin: string) => (v.youtube ? ytThumb(v.youtube) : `${origin}/videos/thumbs/${v.thumb}`);
export const embedUrl = (v: Video) => (v.youtube ? `https://www.youtube-nocookie.com/embed/${v.youtube}` : undefined);
export const isoDuration = (s: number) => `PT${Math.floor(s / 60) ? `${Math.floor(s / 60)}M` : ''}${s % 60 ? `${s % 60}S` : ''}` || 'PT0S';
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
