// Google review link generator (/google-review-link-generator).
// Turns what a business owner can copy (a Google Maps address, a review link or a Place ID) into a link that opens
// Google's review form. It all happens in the browser: no Google key and nothing is sent anywhere.
// forms/Code.gs checks links against the same two shapes (reviewKit_). Change both together.
const WRITE = 'https://search.google.com/local/writereview?placeid=';
const PLACE = /^ChIJ[\w-]{23}$/;

export type LinkResult = { link: string } | { error: 'empty' | 'short' | 'search' | 'unknown' };

/** Google Maps addresses hold the place as two hex numbers (0x…:0x…). A Place ID is those same numbers in base64. */
export function placeIdFromHex(a: string, b: string): string {
  const bytes = [0x0a, 0x12, 0x09, ...little(a), 0x11, ...little(b)];
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function little(hex: string): number[] {
  let n = BigInt(hex);
  return Array.from({ length: 8 }, () => { const byte = Number(n & 255n); n >>= 8n; return byte; });
}

export function reviewLink(raw: string): LinkResult {
  let s = raw.trim();
  if (!s) return { error: 'empty' };
  try { s = decodeURIComponent(s); } catch { /* a stray % sign: use it as typed */ }
  if (PLACE.test(s)) return { link: WRITE + s };
  // The short link Google gives owners: g.page/r/<id>/review.
  const short = s.match(/^(?:https?:\/\/)?g\.page\/r\/([\w-]{10,40})(?:\/|\?|$)/i);
  if (short) return { link: `https://g.page/r/${short[1]}/review` };
  if (/^(?:https?:\/\/)?(?:maps\.app\.goo\.gl|goo\.gl|share\.google|g\.co)\//i.test(s)) return { error: 'short' };
  if (!/^(?:https?:\/\/)?(?:[\w-]+\.)*google\.[a-z.]{2,6}\//i.test(s)) return { error: 'unknown' };
  const id = s.match(/(?:placeid=|place_id[:=])(ChIJ[\w-]{23})(?![\w-])/i);
  if (id) return { link: WRITE + id[1] };
  // !3m…!1s0x…:0x… is the open business. Earlier !1s pairs can be the search it was found through.
  const pairs = [...s.matchAll(/!3m\d+!1s(0x[0-9a-f]{1,16}):(0x[0-9a-f]{1,16})/gi)];
  const pair = pairs.at(-1) ?? s.match(/(?:!1s|ftid=)(0x[0-9a-f]{1,16}):(0x[0-9a-f]{1,16})/i);
  if (pair) return { link: WRITE + placeIdFromHex(pair[1], pair[2]) };
  return { error: 'search' };
}

/** The part of the link that ?place= carries, so a kit can be reopened from an email. */
export const linkKey = (link: string) => link.split(/placeid=|\/r\//)[1].replace(/\/review$/, '');
export const fromKey = (key: string): string | null =>
  PLACE.test(key) ? WRITE + key : /^[\w-]{10,40}$/.test(key) ? `https://g.page/r/${key}/review` : null;

export const MESSAGES = {
  text: (biz: string, link: string) => `Hi, thanks for choosing ${biz}. Would you share how it went in a quick Google review? It takes about a minute: ${link}`,
  email: (biz: string, link: string) => `Subject: How did we do?\n\nHi,\n\nThank you for choosing ${biz}. We’d like to hear how it went, good or bad. Would you leave us a short Google review?\n\n${link}\n\nIf anything wasn’t right, reply to this email and we’ll look into it.\n\nThank you,\n${biz}`,
};
