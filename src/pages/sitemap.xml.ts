// Search Console still has the old Wix sitemap URL (/sitemap.xml) on file, so serve the same index here.
import { SITE } from '../data/site';
export function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><sitemap><loc>${SITE.canonical}/sitemap-0.xml</loc></sitemap></sitemapindex>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
