// Every product and size in the shop, in the format Google Merchant Center reads. Merchant Center fetches it once a day,
// so prices and new products reach Google by themselves after a deploy.
import { shopVisible } from '../data/shop';
import { SITE } from '../data/site';
import { allOffers } from '../lib/google-shopping';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function GET() {
  const items = (shopVisible ? allOffers() : []).map((o) => {
    const tags: [string, string | number | undefined | false][] = [
      ['id', o.id], ['item_group_id', o.group], ['title', o.title], ['link', o.link],
      ['image_link', o.pictures[0]], ...o.pictures.slice(1, 11).map((p): [string, string] => ['additional_image_link', p]),
      ['price', `${o.price} USD`], ['sale_price', o.now !== o.price && `${o.now} USD`],
      ['availability', 'in_stock'], ['condition', 'new'],
      // Printed to order with our own art, so there are no barcodes.
      ['brand', SITE.name], ['identifier_exists', 'no'],
      ['google_product_category', o.category], ['product_type', `Shop > ${o.kind}`],
      ['color', o.color], ['size', o.size], ['gender', o.gender], ['age_group', o.gender && 'adult'],
      ['shipping_label', `${o.arrives} days`],
    ];
    // The words were written with AI, and Google asks for that to be marked.
    const text = `<g:structured_description><g:digital_source_type>trained_algorithmic_media</g:digital_source_type><g:content>${esc(o.text)}</g:content></g:structured_description>`;
    return `<item>${tags.filter(([, v]) => v).map(([k, v]) => `<g:${k}>${esc(String(v))}</g:${k}>`).join('')}${text}</item>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0"><channel><title>${SITE.name} Shop</title><link>${SITE.canonical}/shop</link><description>Everything in the ${SITE.name} shop</description>\n${items.join('\n')}\n</channel></rss>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
