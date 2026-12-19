import { getCollection } from 'astro:content';
import { SITE } from '../data/site';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export async function rssResponse() {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const items = posts.map((p) => `<item><title>${esc(p.data.title)}</title><link>${SITE.canonical}/post/${p.id}</link><guid>${SITE.canonical}/post/${p.id}</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${esc(p.data.excerpt)}</description></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Because Marketing Blog</title><link>${SITE.canonical}/blog</link><description>Marketing Cheat Codes from Because Marketing</description><language>en-us</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
