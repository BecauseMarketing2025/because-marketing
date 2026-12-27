// Posts on /social. The list is social.json, written by scripts/add-social-posts.mjs after each post goes out;
// only posts that are live on our social accounts belong in it.
import type { ImageMetadata } from 'astro';
import list from './social.json';
import { legacyRedirects } from './redirects.mjs';

export type Network = 'facebook' | 'instagram' | 'linkedin' | 'tiktok' | 'youtube';
export const NETWORK_NAME: Record<Network, string> = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', tiktok: 'TikTok', youtube: 'YouTube' };

export interface SocialPost {
  id: string; title: string; caption: string; hashtags: string; link: string; postedAt: string; topic: string;
  kind: 'picture' | 'video'; width: number; height: number; seconds?: number; sound?: boolean;
  /** Made with AI, so the page says so, as the social networks do. */
  ai?: boolean;
  links: Partial<Record<Network, string>>;
}

const covers = import.meta.glob<{ default: ImageMetadata }>('../assets/social/*.jpg', { eager: true });
const redirects = legacyRedirects as Record<string, string>;

/** Where the caption sends people, as a button. Links to the home page itself are left out. */
function action(link: string) {
  if (!link) return null;
  const at = new URL(link);
  if (!/(^|\.)becausemarketing\.net$/.test(at.hostname)) return { href: link, label: at.hostname === 'calendly.com' ? 'Book a free call' : 'See the link' };
  const path = redirects[at.pathname] ?? at.pathname;
  const href = path + at.hash;
  if (href === '/') return null;
  const label = path.startsWith('/post/') ? 'Read the article'
    : at.hash === '#reviews' ? 'Read our reviews'
    : path === '/shop/marketing-strategy-guide' ? 'Get the free guide'
    : path === '/website-grader' ? 'Grade your website'
    : path.startsWith('/shop') ? 'See it in the shop'
    : path.startsWith('/services') ? 'See the service'
    : 'See the page';
  return { href, label };
}

export const POSTS = (list as SocialPost[]).map((p) => {
  const cover = covers[`../assets/social/${p.id}.jpg`]?.default;
  if (!cover) throw new Error(`Social post ${p.id} has no picture in src/assets/social. Add posts with "npm run social".`);
  return { ...p, cover, action: action(p.link) };
});
