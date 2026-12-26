import { SITE } from '../data/site';
export function GET() {
  const preview = import.meta.env.PUBLIC_NOINDEX === 'true';
  const body = preview
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *\nAllow: /\n# Decorative background loops (the lit match, embers, phoenix) are not videos to index.\nDisallow: /match/*.mp4$\nDisallow: /match/*.webm$\n\nSitemap: ${SITE.canonical}/sitemap-index.xml\nSitemap: ${SITE.canonical}/video-sitemap.xml\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
