// Business directory on /google-review-link-generator: businesses that made a link there and asked for a free backlink.
// The list lives in a Google Sheet behind forms/Code.gs, which only ever returns approved listings.
// It is fetched twice: at build time, so the links are in the page's HTML, and again in the browser, so an approval
// or a removal shows without waiting for the next build.
export interface Listing { name: string; url: string; category: string }

// Same list as DIR_CATEGORIES in forms/Code.gs. Change both together. No marketing category on purpose.
export const CATEGORIES = [
  'Arts & entertainment', 'Automotive', 'Beauty & personal care', 'Construction & remodeling', 'Education & childcare',
  'Fitness & sports', 'Health & wellness', 'Home services', 'Legal & financial', 'Manufacturing & industrial',
  'Nonprofits & community', 'Pets', 'Professional services', 'Real estate', 'Restaurants & food', 'Retail & shopping',
  'Technology', 'Travel & events', 'Other',
];

/** Approved listings, or null when the list can't be reached. */
export async function fetchDirectory(endpoint: string, ms = 12000): Promise<Listing[] | null> {
  try {
    const res = await fetch(`${endpoint}?action=directory`, { signal: AbortSignal.timeout(ms) });
    const out = await res.json();
    if (!Array.isArray(out.listings)) return null;
    return out.listings.filter((l: Listing) => l && typeof l.name === 'string' && /^https?:\/\/[^\s"'<>]+$/i.test(l.url) && CATEGORIES.includes(l.category));
  } catch { return null; }
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const host = (url: string) => url.replace(/^https?:\/\/(www\.)?/i, '').split(/[/?#:]/)[0].toLowerCase();

/** The list as HTML, grouped by category. Used by the build and by the browser, so both draw it the same way. */
export function directoryHtml(listings: Listing[]): string {
  return CATEGORIES.map((c) => {
    const rows = listings.filter((l) => l.category === c).sort((a, b) => a.name.localeCompare(b.name));
    if (!rows.length) return '';
    return `<section class="dir__cat"><h3>${esc(c)}</h3><ul>${rows
      .map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener"><strong>${esc(l.name)}</strong><span>${esc(host(l.url))}</span></a></li>`)
      .join('')}</ul></section>`;
  }).join('');
}
