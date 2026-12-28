// Video sitemap: one entry per watch page in data/videos.ts, so Google finds and indexes each video.
// Listed in robots.txt; submit it in Search Console once (Sitemaps > Add a new sitemap > video-sitemap.xml).
import { VIDEOS, thumbUrl, embedUrl, filePath } from '../data/videos';
import { SITE } from '../data/site';
import { canonical } from '../data/url';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export function GET() {
  const urls = VIDEOS.map((v) => {
    const loc = v.youtube ? `<video:player_loc>${esc(embedUrl(v)!)}</video:player_loc>` : `<video:content_loc>${SITE.canonical}${esc(filePath(v))}</video:content_loc>`;
    return `  <url>
    <loc>${canonical(`/videos/${v.slug}`)}</loc>
    <video:video>
      <video:thumbnail_loc>${esc(thumbUrl(v, SITE.canonical))}</video:thumbnail_loc>
      <video:title>${esc(v.title)}</video:title>
      <video:description>${esc(v.summary)}</video:description>
      ${loc}
      <video:duration>${v.seconds}</video:duration>
      <video:publication_date>${v.date}T12:00:00-06:00</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>
  </url>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
