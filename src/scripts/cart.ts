// The shop's cart: a list kept in this browser. Nothing reaches Wix until the visitor checks out (Cart.astro).

export type Line = {
  /** Same product and size = same key, so adding it twice raises the quantity. */
  key: string;
  product: string;
  name: string;
  size: string;
  price: number;
  image: string;
  href: string;
  /** How Wix identifies this size (wix-store.ts); empty in previews. */
  options: Record<string, unknown>;
  quantity: number;
};

export const MOST = 20;
const KEY = 'bcm-cart', SENT = 'bcm-cart-sent';
const DONE = 30 * 60 * 1000;
let lines: Line[] = [];

// An order empties its cart (orderPlaced). If the shopper never comes back from checkout, the cart is let go after half an hour.
try {
  if (Date.now() - Number(localStorage.getItem(SENT) ?? Infinity) > DONE) { localStorage.removeItem(KEY); localStorage.removeItem(SENT); }
  const kept = JSON.parse(localStorage.getItem(KEY) ?? '[]');
  if (Array.isArray(kept)) lines = kept;
} catch { /* storage is off: the cart lasts for this page */ }

const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(lines)); localStorage.removeItem(SENT); } catch { /* as above */ }
  dispatchEvent(new CustomEvent('cart:change'));
};

export const cartLines = () => lines;
export const cartCount = () => lines.reduce((n, l) => n + l.quantity, 0);
export const cartTotal = () => lines.reduce((n, l) => n + l.quantity * l.price, 0);
export const dollars = (n: number) => `$${n.toFixed(2).replace(/\.00$/, '')}`;

/** Adds to the cart and opens it. */
export function addToCart(added: Line) {
  const full = (path: string) => new URL(path, location.href).href; // the cart shows on every page
  const line = { ...added, image: full(added.image), href: full(added.href) };
  const same = lines.find((l) => l.key === line.key);
  if (same) Object.assign(same, line, { quantity: Math.min(MOST, same.quantity + line.quantity) });
  else lines.push(line);
  save();
  dispatchEvent(new CustomEvent('cart:open'));
}
/** A quantity of 0 takes the line out. */
export function setQuantity(key: string, quantity: number) {
  lines = lines.map((l) => (l.key === key ? { ...l, quantity: Math.min(MOST, quantity) } : l)).filter((l) => l.quantity > 0);
  save();
}
export function markSent() {
  try { localStorage.setItem(SENT, String(Date.now())); } catch { /* as above */ }
}
/** Empties a cart that went to checkout once its order is in. A cart that wasn't part of the order stays. */
export function orderPlaced(products: string[]) {
  let sent = null;
  try { sent = localStorage.getItem(SENT); } catch { /* as above */ }
  if (!sent || !lines.some((l) => products.includes(l.product))) return;
  lines = [];
  save();
}
