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
 * Home page store section (StoreRack.astro). Layout preview: the art is placeholder until the final designs are in.
 * `blank` is the exact Printful product, checked in Brandon's Printful catalog on Dec 24 2026, all offered in black.
 * No prices are decided, so the section shows none.
 */
const TEE = 'Comfort Colors 1717';
export type RackItem = { slug: string; name: string; kind: string; blank: string };
export const RACK: RackItem[] = [
  { slug: 'your-brand-on-fire', name: 'Your Brand On Fire', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'cant-ignore-a-fire', name: 'Can’t Ignore a Fire', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'theres-smoke', name: 'There’s Smoke', kind: 'Pullover hoodie', blank: 'Cotton Heritage M2580' },
  { slug: 'its-good-being-hot', name: 'It’s Good Being Hot', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'because-you-noticed', name: 'Because: You Noticed', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'phoenix-snapback', name: 'The Phoenix', kind: 'Embroidered snapback', blank: 'Yupoong 6089M' },
  { slug: 'burning-desire', name: 'Burning Desire', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'light-me-up', name: 'Light Me Up', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'too-hot-to-not', name: 'Too Hot to Not', kind: 'Heavyweight tee', blank: TEE },
  { slug: 'just-ad-gas', name: 'Just Ad Gas', kind: 'Heavyweight tee', blank: TEE },
];
