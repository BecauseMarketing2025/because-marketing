// What a hub member tells us about their business. It fills in their email signature and builds their reviews page.
import { HOST, isLight, webUrl } from './signature';

export type Business = { lastName: string; title: string; company: string; phone: string; email: string; website: string; city: string; logo: string; color: string; review: string };
export const BLANK_BUSINESS: Business = { lastName: '', title: '', company: '', phone: '', email: '', website: '', city: '', logo: '', color: '', review: '' };
/** The boxes in "My profile": key, label, example, the browser's own fill-in name, longest answer. First name is kept with the account. */
export const FIELDS = [
  ['firstName', 'First name', 'Jordan', 'given-name', 60], ['lastName', 'Last name', 'Avery', 'family-name', 60],
  ['company', 'Business name', 'Avery & Co.', 'organization', 90], ['title', 'Your title', 'Owner', 'organization-title', 60],
  ['phone', 'Business phone', '713-555-0142', 'tel', 30], ['email', 'Business email', 'you@yourbusiness.com', 'email', 90],
  ['website', 'Website', 'yourbusiness.com', 'url', 200], ['city', 'City or service area', 'Houston, TX', 'address-level2', 90],
  ['logo', 'Web address of your logo', 'https://yourbusiness.com/logo.png', 'off', 500], ['review', 'Google review link', 'g.page/r/…/review', 'off', 300],
] as const;
export const LINKS = ['website', 'logo', 'review'] as const;

/** Reads a saved or typed profile, keeping only the parts we know. */
export function readBusiness(x: unknown): Business {
  const from = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>, out = { ...BLANK_BUSINESS };
  for (const k of Object.keys(out) as (keyof Business)[]) if (typeof from[k] === 'string') out[k] = (from[k] as string).trim().slice(0, 500);
  if (!/^#[\da-f]{6}$/i.test(out.color)) out.color = '';
  return out;
}

const esc = (s: string) => s.trim().replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** Ready to put on a website: it has a business name and a working review link. */
export const pageReady = (b: Business) => !!b.company.trim() && !!webUrl(b.review);

/** The member's reviews page, as one block that can be pasted into any website builder. Styles sit on each part because many
    builders drop <style>. Everybody gets the same Google button: Google doesn't allow sending only happy customers there. */
export function reviewsBlock(input: Business, credit = true, heading: 'h1' | 'h2' = 'h2'): string {
  const b = { ...BLANK_BUSINESS, ...input };
  const color = b.color || '#d9400f', on = isLight(color) ? '#17130f' : '#ffffff';
  const logo = webUrl(b.logo), review = webUrl(b.review), digits = b.phone.replace(/[^\d+]/g, '');
  const a = (href: string, text: string) => `<a href="${esc(href)}" style="color:#1b1715;font-weight:bold">${esc(text)}</a>`;
  const reach = [
    digits.length > 6 ? `call ${a(`tel:${digits}`, b.phone)}` : '',
    /^[^\s@"<>]+@[^\s@"<>]+$/.test(b.email) ? `email ${a(`mailto:${b.email}`, b.email)}` : '',
  ].filter(Boolean).join(' or ');
  const p = (html: string, more = '') => `  <p style="margin:0 0 18px;font-size:18px;line-height:1.55;color:#443d38;${more}">${html}</p>`;
  return [
    `<div style="box-sizing:border-box;max-width:640px;margin:0 auto;padding:40px 24px;background:#ffffff;color:#1b1715;font-family:Arial,Helvetica,sans-serif;text-align:center">`,
    logo && `  <img src="${esc(logo)}" alt="${esc(b.company)}" style="display:block;max-width:200px;max-height:110px;width:auto;height:auto;margin:0 auto 26px">`,
    `  <${heading} style="margin:0 0 16px;font-size:36px;line-height:1.15;color:#1b1715">How did we do?</${heading}>`,
    p(`Thank you for choosing ${esc(b.company) || 'us'}. Your review helps other people${b.city.trim() ? ` in ${esc(b.city)}` : ''} decide, and it takes about a minute.`),
    review && `  <p style="margin:28px 0"><a href="${esc(review)}" target="_blank" rel="noopener" style="display:inline-block;padding:18px 30px;border-radius:999px;background:${color};color:${on};font-size:18px;font-weight:bold;text-decoration:none">Leave a Google review</a></p>`,
    `  <div style="margin:32px 0;padding:24px;border-radius:16px;background:#f6f2ec;text-align:left">`,
    `    <p style="margin:0 0 10px;font-size:17px;font-weight:bold;color:#1b1715">Not sure what to write?</p>`,
    `    <ul style="margin:0;padding:0 0 0 20px;font-size:17px;line-height:1.7;color:#443d38"><li>What did we help you with?</li><li>What was it like to work with us?</li><li>What would you tell a friend?</li></ul>`,
    `  </div>`,
    reach && p(`Question or problem? Please ${reach}.`),
    credit && `  <p style="margin:30px 0 0;font-size:13px;line-height:1.5;color:#6b625c">Page made with free tools from <a href="${HOST}/google-review-link-generator" style="color:#6b625c">Because Marketing</a></p>`,
    `</div>`,
  ].filter(Boolean).join('\n');
}
/** The same thing as a whole web page, for a site where files are uploaded. */
export const reviewsPage = (b: Business, credit = true) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Leave a review for ${esc(b.company)}</title>
<meta name="description" content="Tell us how we did. Leave ${esc(b.company)} a Google review in about a minute.">
</head>
<body style="margin:0;background:#ffffff">
${reviewsBlock(b, credit, 'h1')}
</body>
</html>
`;
