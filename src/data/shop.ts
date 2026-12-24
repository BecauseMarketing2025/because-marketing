// The shop. Wix takes the payment and Printful prints and ships.
// The shop pages and the home page rack are built only while SHOP.live is true, or with PUBLIC_SHOP_PREVIEW=true for a local look.
export const SHOP = {
  live: false,
  /** Public client ID of the headless (OAuth) app on the Wix site that holds the store. Safe to publish. */
  wixClientId: '6bde9aa9-ca45-457f-aab0-206ebde6783d',
};
export const shopVisible = SHOP.live || import.meta.env.PUBLIC_SHOP_PREVIEW === 'true';

export type Tag = 'Most popular' | 'New' | 'On sale' | 'Staff pick';
/** How a garment hangs on the rack (components/Garment.astro). Things without a cut stand on a shelf. */
export type Cut = 'tee' | 'hoodie' | 'cap';
/** The shop's sections, in order. Empty ones don't show. */
export const GROUPS = ['Shirts & hoodies', 'Hats', 'Mugs & drinkware', 'Bags', 'Shoes & socks', 'Extras'] as const;
export type Group = (typeof GROUPS)[number];

/** What a design is printed on: the exact Printful product, its facts, and Printful's own measurements in inches. */
export type Blank = { group: Group; cut?: Cut; kind: string; noun: string; blank: string; color?: string; facts: string[]; sizes: string[]; fit?: string; chart?: [size: string, width: string, length: string][] };
const blanks = {
  tee: {
    group: 'Shirts & hoodies', cut: 'tee', kind: 'Heavyweight tee', noun: 'shirt', blank: 'Comfort Colors 1717',
    facts: ['Comfort Colors heavyweight tee in black', '100% ring-spun cotton', 'Printed to order'],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'],
    chart: [['S', '18¼', '26⅝'], ['M', '20¼', '28'], ['L', '22', '29⅜'], ['XL', '24', '30¾'], ['2XL', '26', '31⅝'], ['3XL', '27¾', '32½'], ['4XL', '29¾', '33½']],
  },
  hoodie: {
    group: 'Shirts & hoodies', cut: 'hoodie', kind: 'Pullover hoodie', noun: 'hoodie', blank: 'Cotton Heritage M2580',
    facts: ['Cotton Heritage premium pullover in black', '65% ring-spun cotton, 35% polyester, with an all-cotton face', 'Front pouch pocket', 'Printed to order'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'],
    fit: 'Runs small. Order one size up from your usual.',
    chart: [['XS', '19', '26'], ['S', '20', '27'], ['M', '21', '28'], ['L', '23', '29'], ['XL', '25', '30'], ['2XL', '26½', '31'], ['3XL', '28', '32'], ['4XL', '30', '33']],
  },
  cap: {
    group: 'Hats', cut: 'cap', kind: 'Embroidered snapback', noun: 'hat', blank: 'Yupoong 6089M',
    facts: ['Yupoong classic snapback in black', '80% acrylic, 20% wool', 'Structured, six panels, flat bill, green underneath', 'Fits heads 21⅝ to 23⅝ inches around', 'Stitched to order'],
    sizes: ['One size'],
  },
} satisfies Record<string, Blank>;
export const BLANKS: Record<keyof typeof blanks, Blank> = blanks;

/**
 * Everything in the shop. The first item is the home page's featured shirt; the other hanging ones fill its rack.
 * Pictures: src/assets/shop/<slug>.webp hangs on the rack, src/assets/shop/real/<slug>.webp is Printful's own picture, on the item page
 * and on the shelves (the snapback uses one picture for both).
 * `back` is the rack picture of a printed back, for items that have one in Printful; its item page uses real/<slug>-back.webp. No `back`, no turn button.
 * `tag` is the paper swing tag (Brandon's designs, src/assets/shop/tags). These are samples: before going live, keep only tags that are true.
 * `prices` go with BLANKS sizes in order: whole dollars with US shipping built in (Brandon, Dec 24 2026; workings in project files
 * merch-store/pricing/final-prices.csv). Wix does the charging, so give the Wix products the same prices.
 * `wixProductId` is the product's ID in Wix Stores. The Buy button stays off until it is set.
 */
export type Product = { slug: string; name: string; blank: keyof typeof blanks; text: string; back?: string; tag?: Tag; prices: number[]; wixProductId: string };
const TEE_PRICES = [28, 28, 28, 28, 30, 33, 36];
export const PRODUCTS: Product[] = [
  { slug: 'your-brand-on-fire', name: 'Your Brand On Fire', blank: 'tee', tag: 'New', back: 'back-tour', prices: [36, 36, 36, 36, 39, 41, 44], wixProductId: '',
    text: 'A phoenix rising out of its own flames. Turn it around for the tour dates, from The Spark to The Encore.' },
  { slug: 'cant-ignore-a-fire', name: 'Can’t Ignore a Fire', blank: 'tee', tag: 'New', prices: TEE_PRICES, wixProductId: '',
    text: 'One person on an empty road, and the whole horizon going up in front of them.' },
  { slug: 'theres-smoke', name: 'There’s Smoke', blank: 'hoodie', tag: 'New', prices: [48, 48, 48, 48, 48, 51, 54, 57], wixProductId: '',
    text: 'A phoenix made of nothing but smoke. You know what comes next.' },
  { slug: 'its-good-being-hot', name: 'It’s Good Being Hot', blank: 'tee', tag: 'New', prices: TEE_PRICES, wixProductId: '',
    text: 'A skeleton in a lawn chair, drink in hand, not one bit bothered by the flames.' },
  { slug: 'because-you-noticed', name: 'Because: You Noticed', blank: 'tee', tag: 'New', prices: TEE_PRICES, wixProductId: '',
    text: 'One wide-open eye with a phoenix in the middle of it. It works on everyone who walks by.' },
  { slug: 'phoenix-snapback', name: 'The Phoenix', blank: 'cap', tag: 'New', prices: [30], wixProductId: '',
    text: 'The phoenix on its own, stitched in red, orange and yellow. No words needed.' },
  { slug: 'burning-desire', name: 'Burning Desire', blank: 'tee', tag: 'New', prices: TEE_PRICES, wixProductId: '',
    text: 'An old-school tattoo heart wrapped in thorns and roses, with a phoenix leaving the top of it.' },
  { slug: 'too-hot-to-not', name: 'Too Hot to Not', blank: 'tee', tag: 'New', prices: TEE_PRICES, wixProductId: '',
    text: 'A black hot rod tearing out of a desert sunset. Check the front plate.' },
  { slug: 'just-ad-gas', name: 'Just Ad Gas', blank: 'tee', tag: 'New', prices: TEE_PRICES, wixProductId: '',
    text: 'A gas can with wings, a lit spout and one letter missing on purpose.' },
];
export const [FEATURED, ...others] = PRODUCTS;
export const RACK = others.filter((p) => BLANKS[p.blank].cut);
/** Brandon, Dec 24 2026: anything tagged "On sale" is 10% off. Put the same sale on the product in Wix, which does the charging. */
export const SALE = 0.1;
export const SHIPPING = 'Free shipping anywhere in the contiguous US';
const dollars = (n: number) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
/** What each size costs now, and what it cost before a sale (empty when it isn't on sale). Same order as the sizes. */
export const pricesNow = ({ prices, tag }: Product) => prices.map((p) => dollars(tag === 'On sale' ? Math.round(p * (1 - SALE) * 100) / 100 : p));
export const pricesWas = ({ prices, tag }: Product) => (tag === 'On sale' ? prices.map(dollars) : []);
/** True when bigger sizes cost more, so a list should say "From". */
export const priceVaries = ({ prices }: Product) => new Set(prices).size > 1;
/** Tent card standing beside the featured shirt and hat (src/assets/shop/cards); empty for none. */
export const FEATURE_CARD: Tag | '' = 'New';

/** Shop page questions. `open` ones aren't decided yet: they show in the preview only. */
export const SHOP_FAQS: { q: string; a: string; open?: boolean }[] = [
  { q: 'How do they fit?', a: 'The tees run from S to 4XL. The hoodie runs small, so go one size up. Every shirt and hoodie page has the measurements, so you can lay a favorite one flat and compare.' },
  { q: 'Do you keep these in stock?', a: 'No. Yours gets printed or stitched after you order it, so nothing sits in a warehouse.' },
  { q: 'What does shipping cost?', a: 'Nothing. Shipping is free anywhere in the contiguous US, which is every state except Alaska and Hawaii.' },
  { q: 'How long does it take to arrive?', a: 'Usually 5 to 9 business days. Most orders are printed or stitched in 2 to 5 business days, then take 3 or 4 more to reach you.' },
  { q: 'What if it doesn’t fit or shows up damaged?', a: 'If it shows up damaged or misprinted, send us a photo within 30 days of getting it, and we’ll replace it or refund you. Each one is made just for you, so we can’t take it back for the wrong size or a change of mind. Check the measurements before you order.' },
  { q: 'Can I order these for my whole team?', a: 'Yes. There’s no minimum, so you can order any mix of sizes right here. For 25 or more of the same item, call 281.940.4104 and we’ll work out a price for you.' },
];
