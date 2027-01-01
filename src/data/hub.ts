// The free member hub (/hub): what's in Fire Insights, its videos. Every video here is one of our own files in data/videos.ts, so progress
// can be tracked. To add a lesson, add the video there first, then its slug here.
import { VIDEOS } from './videos';
export const HUB = '/hub';
export const TRACKS = [
  { id: 'found', name: 'Get found', line: 'Show up where your customers are already looking.', slugs: ['seo-explainer', 'is-it-okay-to-use-ai-for-seo', 'social-media-explainer', 'advertising-explainer', 'influencer-marketing-explainer'] },
  { id: 'look', name: 'Look the part', line: 'Make a first impression that earns the call.', slugs: ['brand-design-explainer', 'website-design-explainer', 'packaging-design-explainer', 'sales-materials-explainer'] },
  { id: 'sales', name: 'Turn leads into sales', line: 'Follow up, stay in touch and close.', slugs: ['marketing-consulting-explainer', 'sales-training-explainer', 'email-marketing-explainer', 'app-development-explainer'] },
  { id: 'run', name: 'Run the business', line: 'Short talks on focus, people, follow-up and better ideas.', slugs: ['the-so-what-game', 'pick-a-niche-and-clients-come-to-you', 'number-one-networking-mistake', 'tell-me-i-suck-to-my-face', 'shoppers-want-it-solved-today'] },
].map(({ slugs, ...t }) => ({ ...t, videos: slugs.map((s) => VIDEOS.find((v) => v.slug === s) ?? (() => { throw new Error(`Hub video not in data/videos.ts: ${s}`); })()) }));
