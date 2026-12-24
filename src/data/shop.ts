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
  { slug: 'chaos-coordinator-shirt', lines: ['Chaos', 'Coordinator'], name: 'Chaos Coordinator Shirt', wixProductId: '',
    description: 'A Chaos Coordinator shirt for the one who keeps it all moving. Printed to order.' },
  { slug: 'not-today-satan-shirt', lines: ['Not today', 'Satan'], name: 'Not Today Satan Shirt', wixProductId: '',
    description: 'A Not Today Satan shirt for days that need a firm no. Printed to order.' },
  { slug: 'you-matter-shirt', lines: ['You', 'matter'], name: 'You Matter Shirt', wixProductId: '',
    description: 'A You Matter shirt that says it to everyone you pass. Printed to order.' },
];
