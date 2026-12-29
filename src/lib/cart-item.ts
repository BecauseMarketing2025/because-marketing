// What the cart needs to know about a shop item (components/Cart.astro reads it from data-add).
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { BLANKS, pricesNow, type Product } from '../data/shop';
import { u } from '../data/url';

export async function cartItem(item: Product, image: ImageMetadata) {
  const blank = BLANKS[item.blank];
  return {
    slug: item.slug, name: item.name, noun: blank.noun, href: u(`/shop/${item.slug}`), sizes: blank.sizes, fit: blank.fit ?? '',
    product: item.wixProductId || import.meta.env.PUBLIC_SHOP_TEST_PRODUCT || '', image: (await getImage({ src: image, width: 200 })).src,
    prices: pricesNow(item).map((p) => Number(p.slice(1))), start: Math.max(0, blank.sizes.indexOf(blank.start ?? 'L')),
  };
}
