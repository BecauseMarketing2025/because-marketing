// Buys one item through the Wix store: a visitor token, a cart, then Wix's own checkout page.
// Payment details are only ever entered on Wix.
const API = 'https://www.wixapis.com';
const STORES_APP = '215238eb-22a5-4c36-9e7b-e7c08025e04e';

export type Variant = {
  choices: Record<string, string>;
  price: string;
  /** The price before a sale; empty when it isn't on sale. */
  was: string;
  inStock: boolean;
  /** How Wix identifies this choice in a cart. */
  cartOptions: Record<string, unknown>;
};

async function post(path: string, body: unknown, token?: string) {
  const res = await fetch(API + path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: token } : {}) },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Wix ${path} returned ${res.status}`);
  return res.json();
}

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
      choices: v.choices ?? {},
      price: v.variant?.priceData?.formatted?.discountedPrice ?? '',
      was: v.variant?.priceData?.discountedPrice < v.variant?.priceData?.price ? v.variant.priceData.formatted?.price ?? '' : '',
      inStock: v.stock?.inStock !== false,
      cartOptions: product.manageVariants ? { variantId: v.id } : { options: v.choices ?? {} },
    }));
}

/** Returns the Wix checkout address. A new visitor each time keeps an abandoned order out of the next one. */
export async function checkoutUrl(clientId: string, productId: string, cartOptions: Variant['cartOptions'], quantity: number): Promise<string> {
  const token = await visitorToken(clientId);
  const { cart } = await post('/ecom/v1/carts/current/add-to-cart', {
    lineItems: [{ catalogReference: { catalogItemId: productId, appId: STORES_APP, options: cartOptions }, quantity }],
  }, token);
  // Wix lowers the quantity or drops the line, without an error, when there isn't enough stock.
  if (cart?.lineItems?.[0]?.quantity !== quantity) throw new Error('Not enough stock');
  const { checkoutUrl: url } = await post(`/ecom/v2/carts/${cart.id}/get-checkout-url`, {}, token);
  if (!/^https:\/\//.test(url ?? '')) throw new Error('No checkout address');
  return url;
}
