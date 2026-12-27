// What Google Shopping needs to know about the shop, used by the product feed (pages/google-shopping.xml.ts),
// its pictures (pages/shop-feed) and the product details on each item page.
import { BLANKS, PLAIN_VIEW, pricesNow, PRODUCTS, type Product } from '../data/shop';
import { SITE } from '../data/site';

/** Google's own category number for each kind of product, and who it's made for (clothing and shoes must say). */
const GOOGLE: Record<Product['blank'], { category: number; gender?: 'male' | 'female' | 'unisex' }> = {
  tee: { category: 212, gender: 'unisex' }, // Shirts & Tops
  hoodie: { category: 212, gender: 'unisex' },
  bomber: { category: 5598, gender: 'unisex' }, // Coats & Jackets
  cap: { category: 173, gender: 'unisex' }, // Hats
  trucker: { category: 173, gender: 'unisex' },
  beanie: { category: 173, gender: 'unisex' },
  swimsuit: { category: 211, gender: 'female' }, // Swimwear
  leggings: { category: 204, gender: 'female' }, // Pants
  bra: { category: 214, gender: 'female' }, // Bras
  pjTop: { category: 2580, gender: 'female' }, // Pajamas
  pjShorts: { category: 2580, gender: 'female' },
  pjPants: { category: 2580, gender: 'female' },
  hightops: { category: 187, gender: 'male' }, // Shoes
  hightopsW: { category: 187, gender: 'female' },
  socks: { category: 209, gender: 'unisex' }, // Socks
  tote: { category: 5608 }, // Shopping Totes
  backpack: { category: 100 }, // Backpacks
  fanny: { category: 104 }, // Fanny Packs
  duffle: { category: 103 }, // Duffel Bags
  mug: { category: 2169 }, // Mugs
  travelMug: { category: 2169 },
  tumbler: { category: 2951 }, // Tumblers
  glass: { category: 2951 },
  cooler: { category: 4521 }, // Can & Bottle Sleeves
  candle: { category: 588 }, // Candles
  sticker: { category: 4054 }, // Decorative Stickers
  magnet: { category: 5876 }, // Refrigerator Magnets
  poster: { category: 500044 }, // Posters, Prints, & Visual Artwork
  phone: { category: 2353 }, // Mobile Phone Cases
  pet: { category: 6250 }, // Pet Collars & Harnesses
};

/**
 * Pictures for Google: only the product, never the model photos. Those are AI pictures, and Google wants AI pictures
 * labeled inside the file, a label the site's picture shrinking takes out.
 */
const files = Object.keys(import.meta.glob(['../assets/shop/looks/*/*.webp', '../assets/shop/real/*.webp', '../assets/shop/phoenix-snapback.webp']));
export const feedPictures = (item: Product) => [
  files.find((f) => f.endsWith(`/real/${item.slug}.webp`)) ?? `../assets/shop/${item.slug}.webp`,
  ...files.filter((f) => f.includes(`/looks/${item.slug}/`) && PLAIN_VIEW.test(f)).sort(),
].map((f, i) => ({ name: i ? `${item.slug}-${i + 1}` : item.slug, file: f.replace('../', 'src/') }));

const picture = (name: string) => `${SITE.canonical}/shop-feed/${name}.jpg`;
/** The name on the page's title: shirts and hats get their kind added when the name doesn't say it. */
export const fullName = (item: Product) => {
  const { cut, noun } = BLANKS[item.blank];
  return cut && !/ (Tee|Hoodie|Hat)$/.test(item.name) ? `${item.name} ${noun[0].toUpperCase()}${noun.slice(1)}` : item.name;
};

/** One entry per size, because Google lists each size (and its price) on its own. */
export function offers(item: Product) {
  const blank = BLANKS[item.blank];
  const color = blank.color === '' ? '' : (blank.color ?? 'black').split(' and ').map((c) => c[0].toUpperCase() + c.slice(1)).join('/');
  const now = pricesNow(item), pictures = feedPictures(item).map((p) => picture(p.name));
  const { category, gender } = GOOGLE[item.blank];
  return blank.sizes.map((size, i) => {
    const many = blank.sizes.length > 1;
    // Google remembers a product by its ID: changing one starts that product over.
    const id = many ? `${item.slug}-${size.toLowerCase().replace(/[^a-z0-9.]+/g, '-')}` : item.slug;
    if (id.length > 50) throw new Error(`Google allows 50 characters in a product ID: ${id}`);
    return {
      id, size, color, gender, category, pictures,
      group: many ? item.slug : '',
      title: [`${fullName(item)} - ${blank.kind}`, color, size !== 'One size' && (gender && many ? `Size ${size}` : size)].filter(Boolean).join(', '),
      text: `${item.text} ${blank.facts.join('. ')}.${blank.fit ? ` ${blank.fit}` : ''}`,
      link: `${SITE.canonical}/shop/${item.slug}${many ? `?size=${encodeURIComponent(size)}` : ''}`,
      price: item.prices[i].toFixed(2),
      now: Number(now[i].slice(1)).toFixed(2), // lower than price only during a sale
      kind: blank.group,
      arrives: blank.arrives,
    };
  });
}
export const allOffers = () => PRODUCTS.flatMap(offers);

/** We ship to the 48 states and DC. */
const STATES = 'AL AZ AR CA CO CT DE DC FL GA ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY'.split(' ');

const days = (minValue: number, maxValue: number) => ({ '@type': 'QuantitativeValue', minValue, maxValue, unitCode: 'DAY' });
/**
 * Google wants the delivery estimate split into making and shipping. Printful's standard US shipping takes 3 to 4 days,
 * so the rest of the item's `arrives` estimate is making time, and the two add up to what the page says.
 */
function deliveryTime(arrives: string) {
  const [from, to] = arrives.split(' to ').map(Number);
  if (!(from >= 3 && to >= from && to - 4 >= from - 3)) throw new Error(`Can't split this delivery estimate into making and shipping days: ${arrives}`);
  return { '@type': 'ShippingDeliveryTime', handlingTime: days(from - 3, to - 4), transitTime: days(3, 4) };
}

/** Product details for search engines, one offer per size (schema.org). */
export function productSchema(item: Product) {
  const all = offers(item);
  const brand = { '@type': 'Brand', name: SITE.name };
  const one = (o: (typeof all)[number]) => ({
    '@type': 'Product', name: o.title, description: o.text, sku: o.id, image: o.pictures, brand, size: o.size,
    ...(o.color && { color: o.color }),
    offers: {
      '@type': 'Offer', url: o.link, priceCurrency: 'USD', price: o.now, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: {
        '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'USD' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'US', addressRegion: STATES },
        deliveryTime: deliveryTime(o.arrives),
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy', applicableCountry: 'US', returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
        merchantReturnLink: `${SITE.canonical}/terms-and-conditions`,
      },
    },
  });
  if (all.length === 1) return { '@context': 'https://schema.org', ...one(all[0]) };
  return {
    '@context': 'https://schema.org', '@type': 'ProductGroup', name: fullName(item), description: all[0].text, url: `${SITE.canonical}/shop/${item.slug}`,
    productGroupID: item.slug, brand, variesBy: ['https://schema.org/size'], hasVariant: all.map(one),
  };
}
