// Every shop item's name, picture and price, for the favorites list in the member hub. Loaded only when someone has favorites.
import type { APIRoute } from 'astro';
import type { ImageMetadata } from 'astro';
import { BLANKS, PRODUCTS, pricesNow, priceVaries, shopVisible } from '../../data/shop';
import { cartItem } from '../../lib/cart-item';
const pics = import.meta.glob<{ default: ImageMetadata }>(['../../assets/shop/real/*.webp', '../../assets/shop/phoenix-snapback.webp'], { eager: true });

export const GET: APIRoute = async () => {
  const items = await Promise.all((shopVisible ? PRODUCTS : []).map(async (p) => {
    const low = pricesNow(p)[p.prices.indexOf(Math.min(...p.prices))];
    return { kind: BLANKS[p.blank].kind, price: `${priceVaries(p) ? 'From ' : ''}${low}`, add: await cartItem(p, (pics[`../../assets/shop/real/${p.slug}.webp`] ?? pics['../../assets/shop/phoenix-snapback.webp']).default) };
  }));
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
