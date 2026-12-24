// Merch store. Wix takes the payment and Printful prints and ships.
// Shirt pages are built only while SHOP.live is true, or with PUBLIC_SHOP_PREVIEW=true for a local look.
export const SHOP = {
  live: false,
  /** Public client ID of the headless (OAuth) app on the Wix site that holds the store. Safe to publish. */
  wixClientId: '6bde9aa9-ca45-457f-aab0-206ebde6783d',
};

export type Shirt = {
  slug: string;
  /** The saying, one entry per line on the shirt. */
  lines: string[];
  name: string;
  description: string;
  /** Product ID in Wix Stores. The Buy button stays off until this and SHOP.wixClientId are set. */
  wixProductId: string;
};

export const SHIRTS: Shirt[] = [
  { slug: 'you-matter-shirt', lines: ['You', 'matter'], name: 'You Matter Shirt', wixProductId: '',
    description: 'A You Matter shirt that says it to everyone you pass. Printed to order.' },
];

/**
 * Home page store section (StoreRack.astro). Layout preview: the art is Brandon’s Dec 24 concepts (R2/R3).
 * The featured pair (Your Brand On Fire tee, Yupoong 6089M snapback) is set in the component.
 * `blank` is the exact Printful product, checked in Brandon's Printful catalog on Dec 24 2026, all offered in black.
 * `back` is the picture shown when a garment is turned around (stand-in art until Brandon picks the backs).
 * `tag` is the paper swing tag (Brandon's designs, src/assets/shop/tags). The ones here are samples: before going live, keep only tags that are true.
 * No prices are decided, so the section shows none.
 */
const TEE = 'Comfort Colors 1717';
export type Tag = 'Most popular' | 'New' | 'On sale' | 'Staff pick';
export type RackItem = { slug: string; name: string; kind: string; blank: string; cut: 'tee' | 'hoodie' | 'cap'; back?: string; tag?: Tag };
/** Tent card standing beside the featured shirt and hat (src/assets/shop/cards); empty for none. */
export const FEATURE_CARD: Tag | '' = 'Most popular';
export const RACK: RackItem[] = [
  { slug: 'cant-ignore-a-fire', name: 'Can’t Ignore a Fire', kind: 'Heavyweight tee', blank: TEE, cut: 'tee', back: 'back-badge', tag: 'New' },
  { slug: 'theres-smoke', name: 'There’s Smoke', kind: 'Pullover hoodie', blank: 'Cotton Heritage M2580', cut: 'hoodie', back: 'back-hoodie' },
  { slug: 'its-good-being-hot', name: 'It’s Good Being Hot', kind: 'Heavyweight tee', blank: TEE, cut: 'tee', back: 'back-badge' },
  { slug: 'because-you-noticed', name: 'Because: You Noticed', kind: 'Heavyweight tee', blank: TEE, cut: 'tee', back: 'back-badge', tag: 'On sale' },
  { slug: 'phoenix-snapback', name: 'The Phoenix', kind: 'Embroidered snapback', blank: 'Yupoong 6089M', cut: 'cap', tag: 'Most popular' },
  { slug: 'burning-desire', name: 'Burning Desire', kind: 'Heavyweight tee', blank: TEE, cut: 'tee', back: 'back-badge', tag: 'Staff pick' },
  { slug: 'too-hot-to-not', name: 'Too Hot to Not', kind: 'Heavyweight tee', blank: TEE, cut: 'tee', back: 'back-badge' },
  { slug: 'just-ad-gas', name: 'Just Ad Gas', kind: 'Heavyweight tee', blank: TEE, cut: 'tee', back: 'back-badge' },
];
