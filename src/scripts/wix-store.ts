// Buys through the Wix store: a visitor token, a cart, then Wix's own checkout page.
// Payment details are only ever entered on Wix.
const API = 'https://www.wixapis.com';
const STORES_APP = '215238eb-22a5-4c36-9e7b-e7c08025e04e';

export type Variant = {
  choices: Record<string, string>;
  price: string;
  /** The same price as a number, for the cart's subtotal. */
  amount: number;
  /** The price before a sale; empty when it isn't on sale. */
  was: string;
  inStock: boolean;
  /** How Wix identifies this choice in a cart. */
  cartOptions: Record<string, unknown>;
};

/** "$28.00" reads as $28, like the prices printed on the pages. */
const tidy = (price = '') => price.replace(/\.00$/, '');

/** Printful names sticker and poster sizes "4x4" and "12×16"; the pages say "4 × 4 in". Sizes here must match BLANKS in data/shop.ts. */
const readable = (choices: Record<string, string> = {}) =>
  Object.fromEntries(Object.entries(choices).map(([k, v]) => [k, v.replace(/^([\d.]+)[x×]([\d.]+)$/, '$1 × $2 in')]));

async function call(method: 'POST' | 'PATCH', path: string, body: unknown, token?: string) {
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: token } : {}) },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Wix ${path} returned ${res.status}`);
  return res.json();
}
const post = (path: string, body: unknown, token?: string) => call('POST', path, body, token);

async function visitorToken(clientId: string): Promise<string> {
  return (await post('/oauth2/token', { clientId, grantType: 'anonymous' })).access_token;
}

// The store's Wix site runs the older product catalog (V1), which has its own product endpoint.
export async function loadVariants(clientId: string, productId: string): Promise<Variant[]> {
  const token = await visitorToken(clientId);
  const { products } = await post('/stores-reader/v1/products/query', {
    query: { filter: JSON.stringify({ id: productId }) },
    includeVariants: true,
  }, token);
  const product = (products ?? []).find((p: any) => p.id === productId);
  if (!product) throw new Error('Product not found');
  return (product.variants ?? [])
    .filter((v: any) => v.variant?.visible !== false)
    .map((v: any) => ({
      choices: readable(v.choices),
      price: tidy(v.variant?.priceData?.formatted?.discountedPrice),
      amount: Number(v.variant?.priceData?.discountedPrice ?? v.variant?.priceData?.price ?? 0),
      was: v.variant?.priceData?.discountedPrice < v.variant?.priceData?.price ? tidy(v.variant.priceData.formatted?.price) : '',
      inStock: v.stock?.inStock !== false,
      cartOptions: product.manageVariants ? { variantId: v.id } : { options: v.choices ?? {} },
    }));
}

/** Returns the Wix checkout address. A new visitor each time keeps an abandoned order out of the next one. */
export async function checkoutUrl(clientId: string, items: { product: string; options: Variant['cartOptions']; quantity: number }[], coupon = ''): Promise<string> {
  const token = await visitorToken(clientId);
  const { cart } = await post('/ecom/v1/carts/current/add-to-cart', {
    lineItems: items.map((i) => ({ catalogReference: { catalogItemId: i.product, appId: STORES_APP, options: i.options }, quantity: i.quantity })),
  }, token);
  // Wix lowers the quantity or drops the line, without an error, when there isn't enough stock.
  const count = (list: { quantity: number }[] = []) => list.reduce((n, i) => n + i.quantity, 0);
  if (count(cart?.lineItems) !== count(items)) throw new Error('Not enough stock');
  // Without the code the checkout still opens, and the visitor can type it there.
  if (coupon) await call('PATCH', '/ecom/v1/carts/current', { couponCode: coupon }, token).catch(console.error);
  const { checkoutUrl: url } = await post(`/ecom/v2/carts/${cart.id}/get-checkout-url`, {}, token);
  if (!/^https:\/\//.test(url ?? '')) throw new Error('No checkout address');
  return url;
}
