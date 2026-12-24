// Buys one item through the Wix store: a visitor token, a cart, then Wix's own checkout page.
// Payment details are only ever entered on Wix.
const API = 'https://www.wixapis.com';
const STORES_APP = '215238eb-22a5-4c36-9e7b-e7c08025e04e';

export type Variant = {
  id: string;
  choices: Record<string, string>;
  price: string;
  inStock: boolean;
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

export async function loadVariants(clientId: string, productId: string): Promise<Variant[]> {
  const token = await visitorToken(clientId);
  const variants: Variant[] = [];
  let cursor: string | undefined;
  do {
    const data = await post('/stores/v3/products/query-variants', {
      query: cursor
        ? { cursorPaging: { limit: 100, cursor } }
        : { filter: { 'productData.productId': productId }, cursorPaging: { limit: 100 } },
      fields: ['CURRENCY'],
    }, token);
    for (const v of data.variants ?? []) {
      variants.push({
        id: v.variantId,
        choices: Object.fromEntries((v.optionChoices ?? []).map((c: any) => [c.optionChoiceNames.optionName, c.optionChoiceNames.choiceName])),
        price: v.price?.actualPrice?.formattedAmount ?? '',
        inStock: v.inventoryStatus?.inStock !== false,
      });
    }
    cursor = data.pagingMetadata?.hasNext ? data.pagingMetadata.cursors?.next : undefined;
  } while (cursor);
  return variants;
}

/** Returns the Wix checkout address. A new visitor each time keeps an abandoned order out of the next one. */
export async function checkoutUrl(clientId: string, productId: string, variantId: string, quantity: number): Promise<string> {
  const token = await visitorToken(clientId);
  const { cart } = await post('/ecom/v1/carts/current/add-to-cart', {
    lineItems: [{ catalogReference: { catalogItemId: productId, appId: STORES_APP, options: { variantId } }, quantity }],
  }, token);
  // Wix lowers the quantity or drops the line, without an error, when there isn't enough stock.
  if (cart?.lineItems?.[0]?.quantity !== quantity) throw new Error('Not enough stock');
  const { checkoutUrl: url } = await post(`/ecom/v2/carts/${cart.id}/get-checkout-url`, {}, token);
  if (!/^https:\/\//.test(url ?? '')) throw new Error('No checkout address');
  return url;
}
