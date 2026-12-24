// The shop. Wix takes the payment and Printful prints and ships.
// The shop pages and the home page rack are built only while SHOP.live is true, or with PUBLIC_SHOP_PREVIEW=true for a local look.
export const SHOP = {
  live: true,
  /** Public client ID of the headless (OAuth) app on the Wix site that holds the store. Safe to publish. */
  wixClientId: '6bde9aa9-ca45-457f-aab0-206ebde6783d',
};
export const shopVisible = SHOP.live || import.meta.env.PUBLIC_SHOP_PREVIEW === 'true';

/** Things can really be bought: the shop is live, or a test build has a product to buy. */
export const shopOpen = SHOP.live || !!import.meta.env.PUBLIC_SHOP_TEST_PRODUCT;

/** Brandon's tag designs: a paper tag (src/assets/shop/tags) and a tent card (cards) for each. */
export type Tag = 'Most popular' | 'New' | 'On sale' | 'Staff pick' | 'Hot' | 'Gift Idea' | 'Work Safe' | 'Kid Safe' | 'Trending' | 'Limited Run' | 'Back in Stock' | 'Last Call';
/** How a garment hangs on the rack (components/Garment.astro). Things without a cut stand on a shelf. */
export type Cut = 'tee' | 'hoodie' | 'cap';
/** The shop's sections, in order. Empty ones don't show. */
export const GROUPS = ['Shirts', 'Hoodies', 'Hats', 'Swim & leggings', 'Mugs & drinkware', 'Bags', 'Shoes & socks', 'Stickers', 'Posters', 'Can coolers & candles'] as const;
export type Group = (typeof GROUPS)[number];
/** Sections that go up on the wall instead of on a rail or a shelf, with how many to a row. */
export const WALL: Partial<Record<Group, number>> = { 'Swim & leggings': 2, Stickers: 5, Posters: 4 };

/**
 * What a design is printed on: the exact Printful product, its facts, and Printful's own measurements in inches.
 * `arrives` is Printful's own US delivery estimate in days, read Dec 24 2026. It moves with the season, so check it again before going live.
 * `slow` is the note on item pages for things that can take longer than the rest of the shop (Brandon, Dec 24 2026).
 */
export type Blank = { group: Group; cut?: Cut; kind: string; noun: string; blank: string; color?: string; facts: string[]; sizes: string[]; start?: string; arrives: string; slow?: string; fit?: string; chart?: string[][]; /** For charts that aren't a garment's width and length: their column names, and what they measure. */ chartOf?: { heads: string[]; note: string } };
const blanks = {
  tee: {
    group: 'Shirts', cut: 'tee', kind: 'Heavyweight tee', noun: 'shirt', blank: 'Comfort Colors 1717', arrives: '5 to 15', slow: 'Shirts can take longer than the rest of the shop, up to 15 days. Order early if you need one by a certain day.',
    facts: ['Comfort Colors heavyweight tee in black', '100% ring-spun cotton', 'Printed to order'],
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'],
    chart: [['S', '18¼', '26⅝'], ['M', '20¼', '28'], ['L', '22', '29⅜'], ['XL', '24', '30¾'], ['2XL', '26', '31⅝'], ['3XL', '27¾', '32½'], ['4XL', '29¾', '33½']],
  },
  hoodie: {
    group: 'Hoodies', cut: 'hoodie', kind: 'Pullover hoodie', noun: 'hoodie', blank: 'Cotton Heritage M2580', arrives: '5 to 29', slow: 'This hoodie can take longer than the rest of the shop, up to 4 weeks. Order early if you need it by a certain day.',
    facts: ['Cotton Heritage premium pullover in black', '65% ring-spun cotton, 35% polyester, with an all-cotton face', 'Front pouch pocket', 'Printed to order'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL'],
    fit: 'Runs small. Order one size up from your usual.',
    chart: [['XS', '19', '26'], ['S', '20', '27'], ['M', '21', '28'], ['L', '23', '29'], ['XL', '25', '30'], ['2XL', '26½', '31'], ['3XL', '28', '32'], ['4XL', '30', '33']],
  },
  cap: {
    group: 'Hats', cut: 'cap', kind: 'Embroidered snapback', noun: 'hat', blank: 'Yupoong 6089M', arrives: '6 to 9',
    facts: ['Yupoong classic snapback in black', '80% acrylic, 20% wool', 'Structured, six panels, flat bill, green underneath', 'Fits heads 21⅝ to 23⅝ inches around', 'Stitched to order'],
    sizes: ['One size'],
  },
  trucker: {
    group: 'Hats', kind: 'Foam trucker hat', noun: 'hat', blank: 'Otto Cap 39-165', arrives: '5 to 28', slow: 'This hat can take longer than the rest of the shop, up to 4 weeks. Order early if you need it by a certain day.',
    facts: ['Foam trucker hat in black', 'Polyester and foam', 'Adjustable snap', 'Printed in full color to order'],
    sizes: ['One size'],
  },
  beanie: {
    group: 'Hats', kind: 'Embroidered beanie', noun: 'beanie', blank: 'Yupoong 1501KC', arrives: '6 to 9',
    facts: ['Yupoong cuffed beanie in black', '100% acrylic', 'Wash it by hand', 'Stitched to order'],
    sizes: ['One size'],
  },
  swimsuit: {
    group: 'Swim & leggings', kind: 'One-piece swimsuit', noun: 'swimsuit', blank: 'All-Over Print One-Piece Swimsuit', arrives: '5 to 7',
    facts: ['78% recycled polyester, 22% elastane', 'UPF 50+ sun protection', 'Scoop neck, low scoop back, cheeky fit', 'Double-layer front', 'Made to order'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'], start: 'M',
    chartOf: { heads: ['Half chest', 'Half hip', 'Length'], note: 'Inches, with the swimsuit laid flat and not stretched. Double the chest and hip numbers to go all the way around.' },
    chart: [['XS', '12¼', '13⅝', '25¾'], ['S', '13', '14⅜', '26⅛'], ['M', '13¾', '15⅛', '26⅝'], ['L', '14⅝', '16', '27'], ['XL', '16⅛', '17½', '27¾'], ['2XL', '17¾', '19⅛', '28½'], ['3XL', '19¼', '20⅝', '29⅜']],
  },
  leggings: {
    group: 'Swim & leggings', kind: 'Yoga leggings', noun: 'pair', blank: 'All-Over Print Yoga Leggings', arrives: '5 to 7',
    facts: ['78% recycled polyester, 22% elastane', 'Four-way stretch, moisture-wicking, UPF 50+', 'Raised waistband with BCM on the front and back', 'Flat seams and a triangle gusset', 'Made to order'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'], start: 'M',
    chartOf: { heads: ['Waist', 'Hips', 'Inseam'], note: 'Inches. Waist and hips are your own measurements, all the way around. Inseam is the leggings’.' },
    chart: [['XS', '25¼', '35⅜', '27⅛'], ['S', '26¾', '37', '27½'], ['M', '28⅜', '38⅝', '28'], ['L', '31½', '41¾', '28¾'], ['XL', '34⅝', '44⅞', '29½']],
  },
  sticker: {
    group: 'Stickers', kind: 'Kiss-cut sticker', noun: 'sticker', blank: 'Kiss-Cut Stickers', arrives: '7 to 9', color: '',
    facts: ['Glossy vinyl that resists water, scratches and sun', 'Peels off a square backing sheet', 'Thin white border around the design', 'Printed to order'],
    sizes: ['4 × 4 in', '5.5 × 5.5 in'],
  },
  poster: {
    group: 'Posters', kind: 'Matte poster', noun: 'poster', blank: 'Enhanced Matte Paper Poster (in)', arrives: '3 to 6', color: '',
    facts: ['Thick matte paper, 10.3 mil', 'Museum-quality print', 'Comes unframed', 'Printed to order'],
    sizes: ['12 × 16 in', '18 × 24 in'],
  },
  mug: {
    group: 'Mugs & drinkware', kind: 'Glossy mug', noun: 'mug', blank: 'Black Glossy Mug, 11 oz', arrives: '5 to 7',
    facts: ['Glossy black ceramic', 'No lead or BPA', 'Safe in the dishwasher and microwave', 'Printed to order'],
    sizes: ['11 oz'],
  },
  tumbler: {
    group: 'Mugs & drinkware', kind: 'Steel tumbler', noun: 'tumbler', blank: 'Stainless Steel Tumbler, 20 oz', arrives: '6 to 9',
    facts: ['Stainless steel in black', 'Comes with a lid and a metal straw', 'Wash it by hand', 'Printed to order'],
    sizes: ['20 oz'],
  },
  glass: {
    group: 'Mugs & drinkware', kind: 'Rocks glass', noun: 'glass', blank: 'Rocks Glass, 10.5 oz', arrives: '6 to 9', color: '',
    facts: ['Sturdy clear glass, 3.4 inches tall', 'Wash it by hand', 'Printed to order'],
    sizes: ['10.5 oz'],
  },
  tote: {
    group: 'Bags', kind: 'Tote bag', noun: 'tote', blank: 'Econscious EC8000', arrives: '5 to 9',
    facts: ['100% certified organic cotton in black', '16 x 14½ x 5 inches', 'Holds up to 30 lb', 'Printed to order'],
    sizes: ['One size'],
  },
  backpack: {
    group: 'Bags', kind: 'Backpack', noun: 'backpack', blank: 'All-Over Print Backpack', arrives: '5 to 7',
    facts: ['Water-resistant polyester in black', 'Inside pocket fits a 15-inch laptop', '16⅛ x 12¼ x 3⅞ inches', 'Made to order'],
    sizes: ['One size'],
  },
  fanny: {
    group: 'Bags', kind: 'Fanny pack', noun: 'fanny pack', blank: 'All-Over Print Fanny Pack', arrives: '5 to 7',
    facts: ['100% polyester in black', 'Small inside pocket', 'Adjustable strap', 'Made to order'],
    sizes: ['S/M', 'M/L'],
  },
  hightops: {
    group: 'Shoes & socks', kind: 'Men’s canvas shoes', noun: 'pair', blank: 'Men’s High Top Canvas Shoes', arrives: '9 to 12', slow: 'High tops take longer to make than the rest of the shop. Order early if you need them by a certain day.',
    facts: ['Black canvas with a padded collar', 'Rubber outsole', 'Breathable lining and a soft insole', 'Made to order'],
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12', '12.5', '13'], start: '10',
    fit: 'US men’s sizes.',
  },
  hightopsW: {
    group: 'Shoes & socks', kind: 'Women’s canvas shoes', noun: 'pair', blank: 'Women’s High Top Canvas Shoes', arrives: '9 to 12', slow: 'High tops take longer to make than the rest of the shop. Order early if you need them by a certain day.',
    facts: ['Black canvas with a padded collar', 'Rubber outsole', 'Breathable lining and a soft insole', 'Made to order'],
    sizes: ['5', '5.5', '6', '6.5', '7', '7.5', '8', '8.5', '9', '9.5', '10', '10.5', '11', '11.5', '12'], start: '8',
    fit: 'US women’s sizes.',
  },
  socks: {
    group: 'Shoes & socks', kind: 'Crew socks', noun: 'pair', blank: 'Black Foot Sublimated Socks', arrives: '5 to 7',
    facts: ['60% nylon, 22% cotton, 18% spandex', 'Cushioned bottom', 'Ribbed leg', 'Printed to order'],
    sizes: ['M', 'L', 'XL'],
  },
  cooler: {
    group: 'Can coolers & candles', kind: 'Can cooler', noun: 'can cooler', blank: 'Can Cooler, regular 12 oz', arrives: '7 to 10',
    facts: ['Black neoprene', 'Fits a regular 12 oz can', 'Printed on both sides, to order'],
    sizes: ['12 oz'],
  },
  candle: {
    group: 'Can coolers & candles', kind: 'Soy candle', noun: 'candle', blank: 'Glass Jar Soy Wax Candle', arrives: '8 to 10', color: '',
    facts: ['Soy wax in a glass jar', 'Unscented', 'Printed to order'],
    sizes: ['One size'],
  },
} satisfies Record<string, Blank>;
export const BLANKS: Record<keyof typeof blanks, Blank> = blanks;

/**
 * Everything in the shop. The first item is the home page's featured shirt; the other hanging ones fill its rack.
 * Pictures: src/assets/shop/<slug>.webp hangs on the rack, src/assets/shop/real/<slug>.webp is Printful's own picture, on the item page
 * and on the shelves (the snapback uses one picture for both). Things that don't hang only need the real/ one.
 * `back` is the rack picture of a printed back, for items that have one in Printful; its item page uses real/<slug>-back.webp.
 * 'back-logo' is the small logo and website below the collar, the same picture on every front-print tee. No `back`, no turn button.
 * `tag` goes on a few things only: "not everything needs a tag or nothing will seem special" (Brandon, Dec 24 2026). Use one only while it's true.
 * `prices` go with BLANKS sizes in order: whole dollars with US shipping built in (Brandon, Dec 24 2026; workings in project files
 * merch-store/pricing/final-prices.csv). Wix does the charging, so give the Wix products the same prices.
 * `wixProductId` is the product's ID in Wix Stores. The Buy button stays off until it is set.
 */
export type Product = { slug: string; name: string; blank: keyof typeof blanks; text: string; back?: string; tag?: Tag; /** Left off the home page strip, which has one or two things from each line. */ shopOnly?: true; /** Lead with the photo of it being worn, on its page and on the wall. */ photo?: true; prices: number[]; wixProductId: string };
const HOODIE_PRICES = [48, 48, 48, 48, 48, 51, 54, 57];
const TEE_PRICES = [31, 31, 31, 31, 34, 37, 39]; // with the small logo below the back collar
export const PRODUCTS: Product[] = [
  { slug: 'your-brand-on-fire', name: 'Your Brand On Fire', blank: 'tee', back: 'back-tour', prices: [36, 36, 36, 36, 39, 41, 44], wixProductId: 'ccf49aad-4100-4031-971f-6ee4083a6d87',
    text: 'A phoenix rising out of its own flames. Turn it around for the tour dates, from The Spark to The Encore.' },
  { slug: 'cant-ignore-a-fire', name: 'Can’t Ignore a Fire', blank: 'tee', back: 'back-logo', prices: TEE_PRICES, wixProductId: '57829eff-c0eb-4b2c-8a06-82501b708125',
    text: 'One person on an empty road, and the whole horizon going up in front of them.' },
  { slug: 'theres-smoke', name: 'There’s Smoke Hoodie', blank: 'hoodie', prices: HOODIE_PRICES, wixProductId: '96f72540-bbbd-4aeb-a33c-0c11711b98b8',
    text: 'A phoenix made of nothing but smoke. You know what comes next.' },
  { slug: 'its-good-being-hot', name: 'It’s Good Being Hot', blank: 'tee', tag: 'Most popular', back: 'back-logo', prices: TEE_PRICES, wixProductId: 'b903fc90-c23c-4a2f-8430-e3131cd44db3',
    text: 'A skeleton in a lawn chair, drink in hand, not one bit bothered by the flames.' },
  { slug: 'because-you-noticed', name: 'Because: You Noticed', blank: 'tee', back: 'back-logo', prices: TEE_PRICES, wixProductId: '48aa1005-127b-4582-8553-dbc972b100f9',
    text: 'One wide-open eye with a phoenix in the middle of it. It works on everyone who walks by.' },
  { slug: 'phoenix-snapback', name: 'The Phoenix Hat', blank: 'cap', prices: [30], wixProductId: '7ed82c86-7a15-48f5-aa24-58bac3bf9155',
    text: 'The phoenix on its own, stitched in red, orange and yellow. No words needed.' },
  { slug: 'burning-desire', name: 'Burning Desire', blank: 'tee', tag: 'Most popular', back: 'back-logo', prices: TEE_PRICES, wixProductId: '2396b4a4-2a59-4c96-9d0b-090384a30b3f',
    text: 'An old-school tattoo heart wrapped in thorns and roses, with a phoenix leaving the top of it.' },
  { slug: 'too-hot-to-not', name: 'Too Hot to Not', blank: 'tee', tag: 'Hot', back: 'back-logo', prices: TEE_PRICES, wixProductId: '8a3d5750-982f-489d-a9b2-fb262acc185a',
    text: 'A black hot rod tearing out of a desert sunset. Check the front plate.' },
  { slug: 'just-ad-gas', name: 'Just Ad Gas', blank: 'tee', back: 'back-logo', prices: TEE_PRICES, wixProductId: '8c7daec4-df57-41a4-bfdb-d679037148ab',
    text: 'A gas can with wings, a lit spout and one letter missing on purpose.' },
  { slug: 'theres-smoke-tee', name: 'There’s Smoke Tee', blank: 'tee', back: 'back-logo', prices: TEE_PRICES, wixProductId: 'ae917316-db94-4c88-8cc1-cedbb50eb249',
    text: 'The smoke phoenix, on a shirt for Houston weather.' },
  { slug: 'too-hot-to-not-trucker', name: 'Too Hot to Not Trucker', blank: 'trucker', prices: [23], wixProductId: '29ae3c86-c583-4aa7-96ba-cddfacb29cfe',
    text: 'The hot rod and the desert sunset, on a foam front made for the drive.' },
  { slug: 'phoenix-beanie', name: 'Phoenix Beanie', blank: 'beanie', prices: [24], wixProductId: 'a0c223f8-f92b-476a-9295-58308aaad72b',
    text: 'The phoenix stitched on the cuff, for the two cold weeks a year in Houston.' },
  { slug: 'you-noticed-mug', name: 'You Noticed Mug', blank: 'mug', tag: 'Gift Idea', prices: [19], wixProductId: '94cf0f7c-68f8-4508-83e0-b38264419469',
    text: 'It looks back at you before you’ve had your coffee.' },
  { slug: 'just-ad-gas-tumbler', name: 'Just Ad Gas Tumbler', blank: 'tumbler', prices: [42], wixProductId: '68ba0931-adfc-4fa9-8ab4-9a69fde7cd4e',
    text: 'Twenty ounces of whatever keeps you running.' },
  { slug: 'phoenix-rocks-glass', name: 'Phoenix Rocks Glass', blank: 'glass', prices: [20], wixProductId: '6f7d98a4-fd9d-4751-9a2f-c642d1a6b81a',
    text: 'The phoenix on heavy clear glass. It looks best with something amber behind it.' },
  { slug: 'burning-desire-tote', name: 'Burning Desire Tote', blank: 'tote', prices: [28], wixProductId: '74a8268b-9959-463c-a899-dc9647f78850',
    text: 'The tattoo heart on a bag that holds up to 30 pounds. Groceries count.' },
  { slug: 'your-brand-on-fire-backpack', name: 'Your Brand On Fire Backpack', blank: 'backpack', prices: [64], wixProductId: 'c7ce01a3-5864-47cb-846d-853eb581a317',
    text: 'The phoenix rides on your back, and your laptop rides inside.' },
  { slug: 'phoenix-fanny-pack', name: 'Phoenix Fanny Pack', blank: 'fanny', prices: [39, 39], wixProductId: '82882e60-1afc-4cbf-ad5f-b9adad04539f',
    text: 'Phone, keys, matches. Wear it on your hip or across your chest.' },
  { slug: 'phoenix-high-tops', name: 'Men’s Phoenix High Tops', blank: 'hightops', prices: Array(17).fill(71), wixProductId: '53179aa7-70e3-4fac-bc0b-81b167270256',
    text: 'Black canvas high tops with the phoenix climbing the heels.' },
  { slug: 'phoenix-high-tops-womens', name: 'Women’s Phoenix High Tops', blank: 'hightopsW', prices: Array(15).fill(71), wixProductId: 'e63ba669-6544-4cb6-9fc6-5c5595e5142d',
    text: 'Black canvas high tops with the phoenix climbing the heels.' },
  { slug: 'phoenix-flame-socks', name: 'Phoenix Flame Socks', blank: 'socks', prices: [21, 21, 21], wixProductId: 'fe5fbecd-9fd6-4ab9-a0ca-9d83641799de',
    text: 'Black feet, with flames climbing up the ankles.' },
  { slug: 'its-good-being-hot-can-cooler', name: 'It’s Good Being Hot Can Cooler', blank: 'cooler', prices: [11], wixProductId: '8c0c2dbe-9234-4c5c-be7a-c1a22dd965e9',
    text: 'The skeleton keeps the heat, and your drink stays cold.' },
  { slug: 'burning-desire-candle', name: 'Burning Desire Candle', blank: 'candle', tag: 'Gift Idea', prices: [27], wixProductId: 'dc2e43c8-1813-463e-b5ce-64203b470cc6',
    text: 'The heart, the thorns and the roses, with a real flame on top.' },
  { slug: 'phoenix-swimsuit', name: 'Phoenix Swimsuit', blank: 'swimsuit', photo: true, prices: [42, 42, 42, 42, 42, 44, 47], wixProductId: '11986692-c543-46aa-a174-ca95e8469c0e',
    text: 'One big phoenix rising up your left side, from hip to chest, with a plain black back. Nobody will lose you at the beach.' },
  { slug: 'phoenix-leggings', name: 'Phoenix Leggings', blank: 'leggings', photo: true, prices: [47, 47, 47, 47, 47], wixProductId: '56d3626c-e626-4f3c-9470-093da8045100',
    text: 'One phoenix on your left leg, and nothing but black on the right. Leg day was going to burn anyway.' },
  { slug: 'sticker-phoenix-logo', name: 'Phoenix Logo Sticker', blank: 'sticker', prices: [9, 10], wixProductId: '92a21a36-2997-434f-9460-03325653e412',
    text: 'Our phoenix and our letters. Stick it on something fast.' },
  { slug: 'sticker-your-brand-on-fire', name: 'Your Brand On Fire Sticker', blank: 'sticker', prices: [9, 10], wixProductId: '40b8a1f6-848b-47e0-ba15-deb8f28a711d',
    text: 'The phoenix and its flames, for a laptop that means business.' },
  { slug: 'sticker-burning-desire', name: 'Burning Desire Sticker', blank: 'sticker', prices: [9, 10], wixProductId: 'fdd2d702-ae27-41ce-be51-eb4869d71a50',
    text: 'The tattoo heart, without the needle.' },
  { slug: 'sticker-too-hot-to-not', name: 'Too Hot to Not Sticker', blank: 'sticker', prices: [9, 10], wixProductId: '6ad24013-edbf-4c4d-a3c6-c5fd1d9d37e8',
    text: 'A black hot rod for the back of your not-so-hot rod.' },
  { slug: 'sticker-just-ad-gas', name: 'Just Ad Gas Sticker', blank: 'sticker', prices: [9, 10], wixProductId: 'cfb7b6b2-a841-4607-808f-ee7742c5cc79',
    text: 'The winged gas can. Toolboxes love it.' },
  { slug: 'sticker-cant-ignore-a-fire', name: 'Can’t Ignore a Fire Sticker', blank: 'sticker', prices: [9, 10], wixProductId: '921b7137-0ca5-4dff-94c4-0b6e23911ac5',
    text: 'One person, one road and a very big fire.' },
  { slug: 'sticker-because-you-noticed', name: 'Because: You Noticed Sticker', blank: 'sticker', prices: [9, 10], wixProductId: 'c570681f-496c-469e-98d2-9662d14c17b6',
    text: 'An eye that looks back. Put it where people stare.' },
  { slug: 'sticker-its-good-being-hot', name: 'It’s Good Being Hot Sticker', blank: 'sticker', prices: [9, 10], wixProductId: '7c3d6414-8ad7-4c51-87c4-0ed9b3f50315',
    text: 'The skeleton in the lawn chair, ready for your cooler.' },
  { slug: 'sticker-theres-smoke', name: 'There’s Smoke Sticker', blank: 'sticker', prices: [9, 10], wixProductId: '0738f8a6-0489-429d-af68-c98fb84c30f3',
    text: 'The smoke phoenix, curling up off whatever you stick it to.' },
  { slug: 'poster-your-brand-on-fire', name: 'Your Brand On Fire Poster', blank: 'poster', prices: [22, 24], wixProductId: 'f874a596-6da1-4477-b6b6-cfe70c190c24',
    text: 'The phoenix rising out of its own flames, for the wall behind your desk.' },
  { slug: 'poster-burning-desire', name: 'Burning Desire Poster', blank: 'poster', prices: [22, 24], wixProductId: 'fc644135-09cb-4605-a6a0-aa316004deb4',
    text: 'The tattoo heart, thorns and all, big enough to see every rose.' },
  { slug: 'poster-too-hot-to-not', name: 'Too Hot to Not Poster', blank: 'poster', prices: [22, 24], wixProductId: '5bb97821-8436-4f90-838b-bc9107711247',
    text: 'The hot rod and the desert sunset, parked on your wall.' },
  { slug: 'poster-just-ad-gas', name: 'Just Ad Gas Poster', blank: 'poster', prices: [22, 24], wixProductId: '4e7c7849-d549-46d1-a378-3b33624d6168',
    text: 'A gas can with wings, for the garage or the corner office.' },
  { slug: 'poster-cant-ignore-a-fire', name: 'Can’t Ignore a Fire Poster', blank: 'poster', prices: [22, 24], wixProductId: '7675bb3c-225a-4d93-b318-1a2a3ec1c59a',
    text: 'The whole horizon going up. Hang it where people wait.' },
  { slug: 'poster-because-you-noticed', name: 'Because: You Noticed Poster', blank: 'poster', prices: [22, 24], wixProductId: '151bb391-030b-4760-9544-3bf19b5f7e99',
    text: 'One big eye that follows you around the room.' },
  { slug: 'poster-its-good-being-hot', name: 'It’s Good Being Hot Poster', blank: 'poster', prices: [22, 24], wixProductId: 'a72e580b-58a6-41c0-afeb-a6952992defe',
    text: 'The skeleton has a drink, a lawn chair and no plans to move.' },
  { slug: 'poster-theres-smoke', name: 'There’s Smoke Poster', blank: 'poster', prices: [22, 24], wixProductId: '7ee77ded-a88c-4560-a69d-383650143450',
    text: 'A phoenix made of smoke. The fire is up to you.' },
  // The same hoodie in every line
  { slug: 'your-brand-on-fire-hoodie', name: 'Your Brand On Fire Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: 'a491a905-4696-47ea-aff3-00a102a28d3d',
    text: 'The phoenix coming up through its own flames, right across the chest.' },
  { slug: 'cant-ignore-a-fire-hoodie', name: 'Can’t Ignore a Fire Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: '15b936bb-b174-43c1-b153-c7ef6e406e5c',
    text: 'The road, the fire and somebody who isn’t backing up.' },
  { slug: 'its-good-being-hot-hoodie', name: 'It’s Good Being Hot Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: 'f481ca89-6854-44e7-a51f-c519174ce59c',
    text: 'The skeleton never needed a hoodie. You might.' },
  { slug: 'burning-desire-hoodie', name: 'Burning Desire Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: '1fc20a1c-e180-4439-8219-442cb8a18a90',
    text: 'The tattoo heart, thorns and roses, for people who run warm anyway.' },
  { slug: 'too-hot-to-not-hoodie', name: 'Too Hot to Not Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: 'f86cc819-919f-4fae-a626-5bd0bf8f301f',
    text: 'The hot rod, the sunset and a pocket for your keys.' },
  { slug: 'just-ad-gas-hoodie', name: 'Just Ad Gas Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: '2fdb06dd-b250-4d8f-abaf-80dfb0bfda6f',
    text: 'The gas can with wings, for cold garages and early starts.' },
  { slug: 'because-you-noticed-hoodie', name: 'Because: You Noticed Hoodie', blank: 'hoodie', shopOnly: true, prices: HOODIE_PRICES, wixProductId: '7c77088d-03f2-460f-ac10-73335bd42cea',
    text: 'The eye, on something warm. It still doesn’t blink.' },
  { slug: 'your-brand-on-fire-mug', name: 'Your Brand On Fire Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: '587414df-1111-418a-bb4e-10001a953b0a',
    text: 'For the meeting before the meeting.' },
  { slug: 'cant-ignore-a-fire-mug', name: 'Can’t Ignore a Fire Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: '401a229f-71dc-477a-9f6e-dd1939d4d1d6',
    text: 'Hold it with both hands and look into the distance.' },
  { slug: 'its-good-being-hot-mug', name: 'It’s Good Being Hot Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: 'fd60a9b6-1b33-44e8-89aa-a3050d8be6a8',
    text: 'He’s on his second drink. You’re on your first coffee.' },
  { slug: 'burning-desire-mug', name: 'Burning Desire Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: '23dcb8f9-937b-4861-995d-da9d590dc3ab',
    text: 'For the thing you want most at six in the morning.' },
  { slug: 'too-hot-to-not-mug', name: 'Too Hot to Not Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: 'f4563ddb-4308-4c20-9de1-b23aaaea4d3a',
    text: 'Zero to awake in about four sips.' },
  { slug: 'just-ad-gas-mug', name: 'Just Ad Gas Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: '9a174221-62d2-4665-a717-c68817138097',
    text: 'Just ad coffee.' },
  { slug: 'theres-smoke-mug', name: 'There’s Smoke Mug', blank: 'mug', shopOnly: true, prices: [19], wixProductId: '3d9f829c-7dee-44c9-9d65-694d6ffd9723',
    text: 'Pour something hot and let the steam finish the picture.' },
  { slug: 'your-brand-on-fire-tumbler', name: 'Your Brand On Fire Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: '5e4979ce-6e27-4cb8-a8fc-7dcc8495506e',
    text: 'Leave it on the conference table and let it do the talking.' },
  { slug: 'cant-ignore-a-fire-tumbler', name: 'Can’t Ignore a Fire Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: '804f78f7-d575-431e-b06b-61660e6a55be',
    text: 'Something to drink while the horizon does its thing.' },
  { slug: 'its-good-being-hot-tumbler', name: 'It’s Good Being Hot Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: 'f6081745-c305-471e-aa47-10783b79672f',
    text: 'Comes with a straw. The lawn chair is up to you.' },
  { slug: 'burning-desire-tumbler', name: 'Burning Desire Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: '2e734e24-285e-48d0-bfa5-897db77c8cee',
    text: 'The tattoo heart, wrapped around twenty ounces of motivation.' },
  { slug: 'too-hot-to-not-tumbler', name: 'Too Hot to Not Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: '555ae5ee-f37e-444f-ab02-b44aff283c37',
    text: 'Twenty ounces of fuel for you. The hot rod brings its own.' },
  { slug: 'theres-smoke-tumbler', name: 'There’s Smoke Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: 'fa9907f6-0aa1-4545-a2d0-14862134cbbd',
    text: 'Smoke on the outside. What’s inside is your business.' },
  { slug: 'because-you-noticed-tumbler', name: 'Because: You Noticed Tumbler', blank: 'tumbler', shopOnly: true, prices: [42], wixProductId: '670ff1da-ef04-420b-a1e6-fe5f2ae5c48c',
    text: 'Twenty ounces, and it watches you drink every one.' },
  { slug: 'your-brand-on-fire-can-cooler', name: 'Your Brand On Fire Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: 'bc0bddd7-d380-412b-8e7b-022be0aecbb6',
    text: 'For the part of launch day when the laptops close.' },
  { slug: 'cant-ignore-a-fire-can-cooler', name: 'Can’t Ignore a Fire Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: 'bdc1d439-2eb5-473e-882b-f0c69db6cf0b',
    text: 'The one part of this picture that stays cold.' },
  { slug: 'burning-desire-can-cooler', name: 'Burning Desire Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: 'e995aac7-08ed-42bf-9616-7855281739c9',
    text: 'A flaming heart in charge of a cold drink. It’s complicated.' },
  { slug: 'too-hot-to-not-can-cooler', name: 'Too Hot to Not Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: '6c0be7f1-0482-4697-9819-80330f176247',
    text: 'Hot rod outside, cold drink inside. Save it for after the drive.' },
  { slug: 'just-ad-gas-can-cooler', name: 'Just Ad Gas Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: 'bdb2695a-cdce-4fe9-b86d-7d9921b69687',
    text: 'A gas can, wrapped around a can. We’re very proud of this one.' },
  { slug: 'theres-smoke-can-cooler', name: 'There’s Smoke Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: '2303e2a2-698d-41fe-bd4a-331d20a380bf',
    text: 'Plenty of smoke. Your drink stays cold anyway.' },
  { slug: 'because-you-noticed-can-cooler', name: 'Because: You Noticed Can Cooler', blank: 'cooler', shopOnly: true, prices: [11], wixProductId: 'dec7564a-fb0e-4b0a-ba02-2f19a13ef197',
    text: 'Keeps an eye on your drink so nobody else picks it up.' },
  { slug: 'your-brand-on-fire-trucker', name: 'Your Brand On Fire Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: 'e6deaeef-b2f9-4edc-8a84-010aea32502f',
    text: 'The phoenix on a foam front. People will read it before they read you.' },
  { slug: 'cant-ignore-a-fire-trucker', name: 'Can’t Ignore a Fire Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: '85ff6c76-432a-4de0-bb52-0075bfdca78d',
    text: 'The whole horizon is burning, just above your eyebrows.' },
  { slug: 'its-good-being-hot-trucker', name: 'It’s Good Being Hot Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: '26ee3925-138f-48ff-8c5a-94c66d02ef7f',
    text: 'He has a sun hat. Now you do too.' },
  { slug: 'burning-desire-trucker', name: 'Burning Desire Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: '5c4f0677-3753-4217-bd00-467d04181481',
    text: 'The heart and its thorns, right up front where your head usually wins.' },
  { slug: 'just-ad-gas-trucker', name: 'Just Ad Gas Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: 'a36005e7-00c7-4998-a8b7-7466623f426c',
    text: 'A gas can on a trucker hat. It was always going to happen.' },
  { slug: 'theres-smoke-trucker', name: 'There’s Smoke Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: '51628b04-0c34-4f70-8762-9025213ea42e',
    text: 'The smoke phoenix, rising straight off your head.' },
  { slug: 'because-you-noticed-trucker', name: 'Because: You Noticed Trucker', blank: 'trucker', shopOnly: true, prices: [23], wixProductId: '58b093bf-c2e7-4ba6-8c84-4009d33c26e0',
    text: 'An eye on your forehead. Good luck holding a normal conversation.' },
  { slug: 'your-brand-on-fire-tote', name: 'Your Brand On Fire Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: '4a3c1b9e-2c6d-4b35-b882-2837d64aceb3',
    text: 'Carry it into the trade show. Skip the free ones.' },
  { slug: 'cant-ignore-a-fire-tote', name: 'Can’t Ignore a Fire Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: 'a17cdaeb-1f71-498a-9b3e-39844fca08af',
    text: 'One road, one fire and plenty of room for groceries.' },
  { slug: 'its-good-being-hot-tote', name: 'It’s Good Being Hot Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: 'c9d951c5-a4b7-4f93-8253-5eb23bd03d9c',
    text: 'Towel, sunscreen, snacks, skeleton. That’s the beach handled.' },
  { slug: 'too-hot-to-not-tote', name: 'Too Hot to Not Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: 'd08d91bf-c2b3-4ab7-9640-5cf8ab448a7f',
    text: 'A trunk for people who left the car at home.' },
  { slug: 'just-ad-gas-tote', name: 'Just Ad Gas Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: '94324b88-fd91-4dbe-8355-957a1c871ba2',
    text: 'Holds the snacks from the gas station, which feels right.' },
  { slug: 'theres-smoke-tote', name: 'There’s Smoke Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: 'a0a31c9c-b739-47c6-bfad-d9aaf802e9fa',
    text: 'A phoenix made of smoke, on a bag made for errands.' },
  { slug: 'because-you-noticed-tote', name: 'Because: You Noticed Tote', blank: 'tote', shopOnly: true, prices: [28], wixProductId: '6e34134c-2f10-44ec-b47b-3b2c24e413cc',
    text: 'It sees everything you put in it.' },
  { slug: 'your-brand-on-fire-candle', name: 'Your Brand On Fire Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: '698e4311-830e-480a-8761-10f334f535d6',
    text: 'Finally, a safe way to set something on fire at work.' },
  { slug: 'cant-ignore-a-fire-candle', name: 'Can’t Ignore a Fire Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: 'dd348ed3-e2e1-41f8-9a32-921d81f1fc81',
    text: 'A much smaller fire. Still hard to ignore.' },
  { slug: 'its-good-being-hot-candle', name: 'It’s Good Being Hot Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: '53ab4e78-8deb-48c4-9b18-1a209f87d086',
    text: 'One more small flame that won’t bother him at all.' },
  { slug: 'too-hot-to-not-candle', name: 'Too Hot to Not Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: 'fd26e11b-eea6-40d9-b120-aff16ae96f8d',
    text: 'A desert sunset that lasts longer than the real one.' },
  { slug: 'just-ad-gas-candle', name: 'Just Ad Gas Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: '978036e4-d4bf-4f5b-860a-291aaf96f916',
    text: 'The only gas can we’d ever tell you to light.' },
  { slug: 'theres-smoke-candle', name: 'There’s Smoke Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: '7d1d76b2-e7b8-47c0-ba57-801ea8f2e846',
    text: 'Blow it out and the picture makes sense.' },
  { slug: 'because-you-noticed-candle', name: 'Because: You Noticed Candle', blank: 'candle', shopOnly: true, prices: [27], wixProductId: 'e444aefd-72ce-4823-bfa5-31e56fea2775',
    text: 'Light it and see who stares first.' },
  { slug: 'cant-ignore-a-fire-backpack', name: 'Can’t Ignore a Fire Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: 'c76f6e5c-adf7-48bc-8896-cd174ebb3201',
    text: 'The people behind you get the best view.' },
  { slug: 'its-good-being-hot-backpack', name: 'It’s Good Being Hot Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: 'c1288b33-eb19-412e-9d52-91d0368916a1',
    text: 'For anyone whose out-of-office reply is already written.' },
  { slug: 'burning-desire-backpack', name: 'Burning Desire Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: '3c297456-f868-4947-b7d1-91a0d68e65fc',
    text: 'Wear your heart on your back. Your sleeve was getting crowded.' },
  { slug: 'too-hot-to-not-backpack', name: 'Too Hot to Not Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: '685ece0d-42d9-4611-baaa-e5b936d51a96',
    text: 'The hot rod rides behind you for once.' },
  { slug: 'just-ad-gas-backpack', name: 'Just Ad Gas Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: '725ef9b2-38f8-4a63-b6ab-4a0386334616',
    text: 'The wings go right between your shoulder blades. We can’t promise anything.' },
  { slug: 'theres-smoke-backpack', name: 'There’s Smoke Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: 'ec693c56-6c02-4482-8206-941dda2c094c',
    text: 'Leave a trail behind you.' },
  { slug: 'because-you-noticed-backpack', name: 'Because: You Noticed Backpack', blank: 'backpack', shopOnly: true, prices: [64], wixProductId: 'a457c39b-1064-4170-a52a-a6e11c411bc1',
    text: 'Eyes in the back of your head, more or less.' },
  { slug: 'your-brand-on-fire-high-tops', name: 'Men’s Your Brand On Fire High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: 'a1385191-6560-40e4-826f-84670b9abf89',
    text: 'Walk in like the launch already went well. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'cant-ignore-a-fire-high-tops', name: 'Men’s Can’t Ignore a Fire High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '0382eae0-ffe1-4aa5-907e-e98cbec656d5',
    text: 'Good for a long road. Better for a big entrance. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'its-good-being-hot-high-tops', name: 'Men’s It’s Good Being Hot High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '170223ef-ee77-4eb6-acef-2cf780729f25',
    text: 'He’s barefoot. You don’t have to be. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'burning-desire-high-tops', name: 'Men’s Burning Desire High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '57e1655a-90ee-4b44-b454-5cccc595c3e1',
    text: 'Follow your heart. It’s on your ankles. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'too-hot-to-not-high-tops', name: 'Men’s Too Hot to Not High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '93775922-26ac-4760-ab8d-18b796fceabf',
    text: 'Your first set of wheels with laces. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'just-ad-gas-high-tops', name: 'Men’s Just Ad Gas High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '8db61936-8229-4418-9da3-c69c8306df05',
    text: 'For people who only have one speed. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'theres-smoke-high-tops', name: 'Men’s There’s Smoke High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '2e079fd0-9a7a-40a4-bed5-e3a93f657aeb',
    text: 'Where there’s smoke, there’s you, arriving. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'because-you-noticed-high-tops', name: 'Men’s Because: You Noticed High Tops', blank: 'hightops', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: 'cd0df2dd-d55a-4cb0-9945-3ab664cd21ef',
    text: 'Watch your step. They will too. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'your-brand-on-fire-high-tops-womens', name: 'Women’s Your Brand On Fire High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: 'eaeac560-9923-4e6e-a888-3b2a2f5ae8f0',
    text: 'For the days your meetings are mostly standing. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'cant-ignore-a-fire-high-tops-womens', name: 'Women’s Can’t Ignore a Fire High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: 'a2b550cd-ba0b-4618-b118-bcf5a1ad555b',
    text: 'People will look down. Let them. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'its-good-being-hot-high-tops-womens', name: 'Women’s It’s Good Being Hot High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '6d4ca12b-3043-4bc1-ba19-fe9ec9180294',
    text: 'For hot pavement and cold drinks. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'burning-desire-high-tops-womens', name: 'Women’s Burning Desire High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '69e17eb4-aa40-472d-8131-3238e3a95317',
    text: 'Thorns, roses and a good pair of laces. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'too-hot-to-not-high-tops-womens', name: 'Women’s Too Hot to Not High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '56476bba-f7a4-42fb-b824-43b136f54717',
    text: 'For the walk from the parking lot, which counts. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'just-ad-gas-high-tops-womens', name: 'Women’s Just Ad Gas High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: '27bae8ea-6bc3-442a-ae28-97c13f82c014',
    text: 'Lace up. The tank’s full. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'theres-smoke-high-tops-womens', name: 'Women’s There’s Smoke High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: 'dc2fb1cf-316f-4b8d-b80d-df9dda8c9104',
    text: 'Leave a trail. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'because-you-noticed-high-tops-womens', name: 'Women’s Because: You Noticed High Tops', blank: 'hightopsW', shopOnly: true, prices: [71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71, 71], wixProductId: 'ec8531a0-7252-4756-a2f4-361f75d8ab57',
    text: 'Someone’s going to notice. That’s the idea. The art sits on the outside of each ankle, about 4 inches tall.' },
  { slug: 'your-brand-on-fire-socks', name: 'Your Brand On Fire Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: '636938eb-4c5d-40de-b289-1f42940f1e09',
    text: 'The phoenix, hidden until you cross your legs in the meeting. The art is about 4 inches tall, up on the calf.' },
  { slug: 'cant-ignore-a-fire-socks', name: 'Can’t Ignore a Fire Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: '0f13b49c-adf3-4568-9b5e-2c5433ce136d',
    text: 'Even your ankles can make a scene. The art is about 4 inches tall, up on the calf.' },
  { slug: 'its-good-being-hot-socks', name: 'It’s Good Being Hot Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: '1421faeb-bc73-4e23-bb7e-b85de00bf4ee',
    text: 'The skeleton keeps his feet up. Join him. The art is about 4 inches tall, up on the calf.' },
  { slug: 'burning-desire-socks', name: 'Burning Desire Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: '3098731e-2bfa-4533-a684-3d34158c38b6',
    text: 'A flaming heart for cold feet. The art is about 4 inches tall, up on the calf.' },
  { slug: 'too-hot-to-not-socks', name: 'Too Hot to Not Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: '52c3be7d-fed7-4ac3-a126-2f4e824e31d7',
    text: 'Hot rods for your feet. No license needed. The art is about 4 inches tall, up on the calf.' },
  { slug: 'just-ad-gas-socks', name: 'Just Ad Gas Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: 'b5b2cc4e-aaf3-48e7-a3e5-9b02dd628b82',
    text: 'Wings on your ankles. It worked for Hermes. The art is about 4 inches tall, up on the calf.' },
  { slug: 'theres-smoke-socks', name: 'There’s Smoke Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: 'b761326a-f922-487f-8d7f-bb95b2664252',
    text: 'Smoke at the ankles, like any good entrance. The art is about 4 inches tall, up on the calf.' },
  { slug: 'because-you-noticed-socks', name: 'Because: You Noticed Socks', blank: 'socks', shopOnly: true, prices: [21, 21, 21], wixProductId: '5cc3d07b-605c-420c-8ee5-d35d0284df10',
    text: 'They’ve got their eye on the floor. The art is about 4 inches tall, up on the calf.' },
  { slug: 'your-brand-on-fire-fanny-pack', name: 'Your Brand On Fire Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: '2bcf6a3d-d3a1-443e-8c6b-27598c56f3ab',
    text: 'Business cards, phone, keys. The whole booth on one hip. The art is about 3 inches tall, front and center.' },
  { slug: 'cant-ignore-a-fire-fanny-pack', name: 'Can’t Ignore a Fire Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: 'c8d359d6-7f05-4968-b7ea-78b5ee3da8e5',
    text: 'Hard to lose at a festival, and so are you. The art is about 3 inches tall, front and center.' },
  { slug: 'its-good-being-hot-fanny-pack', name: 'It’s Good Being Hot Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: '8460117b-2c8c-4ecd-a18c-2b59c42431a5',
    text: 'Sunscreen, sunglasses, snack money. Vacation is handled. The art is about 3 inches tall, front and center.' },
  { slug: 'burning-desire-fanny-pack', name: 'Burning Desire Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: 'd2a98f78-96db-45b6-8f1d-0c246cf46811',
    text: 'Keep your heart close and your phone closer. The art is about 3 inches tall, front and center.' },
  { slug: 'too-hot-to-not-fanny-pack', name: 'Too Hot to Not Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: '9b07f1c2-f6ad-4301-9eae-457e852d1b3f',
    text: 'Room for the keys to whatever you’re driving. The art is about 3 inches tall, front and center.' },
  { slug: 'just-ad-gas-fanny-pack', name: 'Just Ad Gas Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: '8647c926-07de-48e4-8c55-e6ca056ddb0f',
    text: 'Carries the small stuff. You bring the fuel. The art is about 3 inches tall, front and center.' },
  { slug: 'theres-smoke-fanny-pack', name: 'There’s Smoke Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: '6efdb28a-363e-4201-9eb5-3591b7e9c83d',
    text: 'Keys, cards, phone. Nothing in it is actually on fire. The art is about 3 inches tall, front and center.' },
  { slug: 'because-you-noticed-fanny-pack', name: 'Because: You Noticed Fanny Pack', blank: 'fanny', shopOnly: true, prices: [39, 39], wixProductId: 'd065e5e6-49b5-48c1-b4c9-37a20fadae25',
    text: 'An eye on your valuables, literally. The art is about 3 inches tall, front and center.' },
];
// Going live with a product that has no Wix ID would show a dead Buy button, so the build stops instead.
const missing = PRODUCTS.filter((p) => !p.wixProductId).map((p) => p.slug);
if (SHOP.live && missing.length && import.meta.env.PUBLIC_SHOP_PREVIEW !== 'true') throw new Error(`These shop items have no wixProductId: ${missing.join(', ')}`);
/** The same art on different things: item pages point to the others in the set. */
export const SAME_ART = [
  ['your-brand-on-fire', 'your-brand-on-fire-hoodie', 'your-brand-on-fire-trucker', 'your-brand-on-fire-mug', 'your-brand-on-fire-tumbler', 'your-brand-on-fire-can-cooler', 'your-brand-on-fire-tote', 'your-brand-on-fire-backpack', 'your-brand-on-fire-fanny-pack', 'your-brand-on-fire-high-tops', 'your-brand-on-fire-high-tops-womens', 'your-brand-on-fire-socks', 'your-brand-on-fire-candle', 'sticker-your-brand-on-fire', 'poster-your-brand-on-fire'],
  ['just-ad-gas', 'just-ad-gas-hoodie', 'just-ad-gas-trucker', 'just-ad-gas-mug', 'just-ad-gas-tumbler', 'just-ad-gas-can-cooler', 'just-ad-gas-tote', 'just-ad-gas-backpack', 'just-ad-gas-fanny-pack', 'just-ad-gas-high-tops', 'just-ad-gas-high-tops-womens', 'just-ad-gas-socks', 'just-ad-gas-candle', 'sticker-just-ad-gas', 'poster-just-ad-gas'],
  ['burning-desire', 'burning-desire-hoodie', 'burning-desire-trucker', 'burning-desire-mug', 'burning-desire-tumbler', 'burning-desire-can-cooler', 'burning-desire-tote', 'burning-desire-backpack', 'burning-desire-fanny-pack', 'burning-desire-high-tops', 'burning-desire-high-tops-womens', 'burning-desire-socks', 'burning-desire-candle', 'sticker-burning-desire', 'poster-burning-desire'],
  ['because-you-noticed', 'because-you-noticed-hoodie', 'because-you-noticed-trucker', 'you-noticed-mug', 'because-you-noticed-tumbler', 'because-you-noticed-can-cooler', 'because-you-noticed-tote', 'because-you-noticed-backpack', 'because-you-noticed-fanny-pack', 'because-you-noticed-high-tops', 'because-you-noticed-high-tops-womens', 'because-you-noticed-socks', 'because-you-noticed-candle', 'sticker-because-you-noticed', 'poster-because-you-noticed'],
  ['its-good-being-hot', 'its-good-being-hot-hoodie', 'its-good-being-hot-trucker', 'its-good-being-hot-mug', 'its-good-being-hot-tumbler', 'its-good-being-hot-can-cooler', 'its-good-being-hot-tote', 'its-good-being-hot-backpack', 'its-good-being-hot-fanny-pack', 'its-good-being-hot-high-tops', 'its-good-being-hot-high-tops-womens', 'its-good-being-hot-socks', 'its-good-being-hot-candle', 'sticker-its-good-being-hot', 'poster-its-good-being-hot'],
  ['too-hot-to-not', 'too-hot-to-not-hoodie', 'too-hot-to-not-trucker', 'too-hot-to-not-mug', 'too-hot-to-not-tumbler', 'too-hot-to-not-can-cooler', 'too-hot-to-not-tote', 'too-hot-to-not-backpack', 'too-hot-to-not-fanny-pack', 'too-hot-to-not-high-tops', 'too-hot-to-not-high-tops-womens', 'too-hot-to-not-socks', 'too-hot-to-not-candle', 'sticker-too-hot-to-not', 'poster-too-hot-to-not'],
  ['theres-smoke-tee', 'theres-smoke', 'theres-smoke-trucker', 'theres-smoke-mug', 'theres-smoke-tumbler', 'theres-smoke-can-cooler', 'theres-smoke-tote', 'theres-smoke-backpack', 'theres-smoke-fanny-pack', 'theres-smoke-high-tops', 'theres-smoke-high-tops-womens', 'theres-smoke-socks', 'theres-smoke-candle', 'sticker-theres-smoke', 'poster-theres-smoke'],
  ['phoenix-snapback', 'phoenix-beanie', 'phoenix-fanny-pack', 'phoenix-rocks-glass'],
  ['phoenix-high-tops', 'phoenix-high-tops-womens', 'phoenix-flame-socks'],
  ['cant-ignore-a-fire', 'cant-ignore-a-fire-hoodie', 'cant-ignore-a-fire-trucker', 'cant-ignore-a-fire-mug', 'cant-ignore-a-fire-tumbler', 'cant-ignore-a-fire-can-cooler', 'cant-ignore-a-fire-tote', 'cant-ignore-a-fire-backpack', 'cant-ignore-a-fire-fanny-pack', 'cant-ignore-a-fire-high-tops', 'cant-ignore-a-fire-high-tops-womens', 'cant-ignore-a-fire-socks', 'cant-ignore-a-fire-candle', 'sticker-cant-ignore-a-fire', 'poster-cant-ignore-a-fire'],
  ['phoenix-swimsuit', 'phoenix-leggings', 'sticker-phoenix-logo'],
];
/**
 * A line is one saying and everything it's printed on. Each has a page at /shop/lines/<slug>, named after its first shirt.
 * The page's looping hero is public/shop-video/<slug>-wide.mp4 (made by merch-store/mockup-source/line-hero.py in the project files).
 */
const lines: { slug: string; name: string; text: string }[] = [
  { slug: 'because-you-noticed', name: 'Because: You Noticed', text: 'You looked. Everybody does. That’s the whole idea.' },
  { slug: 'burning-desire', name: 'Burning Desire', text: 'For people who want it badly enough to get a little scorched.' },
  { slug: 'its-good-being-hot', name: 'It’s Good Being Hot', text: 'Pull up a lawn chair. The flames aren’t going anywhere and neither are you.' },
  { slug: 'your-brand-on-fire', name: 'Your Brand On Fire', text: 'It’s what we do for a living. Now you can wear it.' },
  { slug: 'too-hot-to-not', name: 'Too Hot to Not', text: 'Some ideas are too good to sit on. Foot down, windows open.' },
  { slug: 'just-ad-gas', name: 'Just Ad Gas', text: 'You already have the spark. And yes, we spelled it that way on purpose.' },
  { slug: 'cant-ignore-a-fire', name: 'Can’t Ignore a Fire', text: 'Nobody has ever driven past one without looking.' },
  { slug: 'theres-smoke', name: 'There’s Smoke', text: 'You know how the rest of it goes.' },
];
export const LINES = lines.map((l) => ({ ...l, items: (SAME_ART.find((set) => set.includes(l.slug)) ?? [l.slug]).map((s) => PRODUCTS.find((p) => p.slug === s)!) }));
export type Line = (typeof LINES)[number];
export const [FEATURED, ...others] = PRODUCTS;
export const RACK = others.filter((p) => BLANKS[p.blank].cut && !p.shopOnly);
/** Everything that stands on a shelf: the home page's second tab. */
export const SHELF = others.filter((p) => !p.shopOnly && !BLANKS[p.blank].cut && !WALL[BLANKS[p.blank].group]);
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
  { q: 'How do they fit?', a: 'The tees run from S to 4XL. The hoodies run small, so go one size up. Every shirt, hoodie, swimsuit and leggings page has the measurements, so you can check yours before you order. The high tops come in men’s and women’s US sizes.' },
  { q: 'Do you keep these in stock?', a: 'No. Yours gets printed or stitched after you order it, so nothing sits in a warehouse.' },
  { q: 'What does shipping cost?', a: 'Nothing. Shipping is free anywhere in the contiguous US, which is every state except Alaska and Hawaii.' },
  { q: 'How long does it take to arrive?', a: 'Every item page shows its own estimate. Most things arrive 3 to 10 days after you order, shirts in 5 to 15, and high tops in 9 to 12. Hoodies and trucker hats can take up to 4 weeks.' },
  { q: 'What if it doesn’t fit or shows up damaged?', a: 'If it shows up damaged or misprinted, send us a photo within 30 days of getting it. We’ll have a new one made and shipped to you free, and you keep the first one. Each one is made just for you, so we can’t take it back for the wrong size or a change of mind. Check the measurements before you order.' },
  { q: 'Can I order these for my whole team?', a: 'Yes. There’s no minimum, so you can order any mix of sizes right here. For 25 or more of the same item, call 281.940.4104 and we’ll work out a price for you.' },
];
