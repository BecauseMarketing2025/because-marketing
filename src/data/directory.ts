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

/** Clients Brandon picked (Dec 29 2026, more added Jan 1 2027). They're listed here instead of the Sheet, because approving one there emails the business. */
const CLIENTS: Listing[] = [
  { name: '72 Concepts', url: 'https://www.72concepts.com/', category: 'Manufacturing & industrial' },
  { name: 'Ace Water Purification', url: 'https://www.acewaterpurification.com/', category: 'Home services' },
  { name: 'Austin Custom Pools', url: 'https://www.austincustompools.net/', category: 'Construction & remodeling' },
  { name: 'Brown Land Services', url: 'https://www.brownlandservicesllc.com/', category: 'Construction & remodeling' },
  { name: 'Capital Bedding', url: 'https://www.capitalbedding.net/', category: 'Manufacturing & industrial' },
  { name: 'Chemostrat', url: 'https://www.chemostratus.com/', category: 'Manufacturing & industrial' },
  { name: 'Custom Energy, Inc.', url: 'https://www.customenergyinc.com/', category: 'Manufacturing & industrial' },
  { name: 'DBS Allergy', url: 'https://www.dbsallergy.com/', category: 'Health & wellness' },
  { name: 'Elevate Construction', url: 'https://www.elevateconstructionevents.com/', category: 'Construction & remodeling' },
  { name: 'Elvaé Sleep', url: 'https://www.elvaesleep.com/', category: 'Retail & shopping' },
  { name: 'ETJ Consulting', url: 'https://www.etjconsultingllc.com/', category: 'Education & childcare' },
  { name: 'ETJ Ministries', url: 'https://www.etjconsultingllc.com/etj-ministries', category: 'Nonprofits & community' },
  { name: 'Family Psychiatry of the Woodlands', url: 'https://www.woodlandsfamilypsychiatry.com/', category: 'Health & wellness' },
  { name: 'Forthebirds Farms', url: 'https://www.forthebirdsfarms.net/', category: 'Pets' },
  { name: 'Four Oaks', url: 'https://fouroaksatmoundcre.wixsite.com/fouroaks', category: 'Travel & events' },
  { name: 'Genuine Insurance Solutions', url: 'https://www.genuineinsurancesolutions.com/', category: 'Legal & financial' },
  { name: 'Golden Dreams Mattress', url: 'https://www.goldendreamsmattress.com/', category: 'Retail & shopping' },
  { name: 'Gunsmoke Salsa', url: 'https://www.gunsmokesalsa.com/', category: 'Restaurants & food' },
  { name: 'Haidamous Tax', url: 'https://www.hataxgroup.com/', category: 'Legal & financial' },
  { name: 'Halstead', url: 'https://www.halstead.ca/', category: 'Retail & shopping' },
  { name: 'Henson’s Designs', url: 'https://info7169680.wixsite.com/hensonsdesigns', category: 'Home services' },
  { name: 'Hope and Glory Ministries', url: 'https://roxanne287.wixsite.com/mysite', category: 'Nonprofits & community' },
  { name: 'HS2', url: 'https://www.hs2springs.com/', category: 'Manufacturing & industrial' },
  { name: 'Jesse Peyton Comedy', url: 'https://www.jesseisfunny.com/', category: 'Arts & entertainment' },
  { name: 'Keystone Textiles', url: 'https://www.keystone-tex.com/', category: 'Manufacturing & industrial' },
  { name: 'Levitate Sleep', url: 'https://www.levitate-sleep.com/', category: 'Retail & shopping' },
  { name: 'Moore Control Systems', url: 'https://www.moore-control.com/', category: 'Manufacturing & industrial' },
  { name: 'Nüwave', url: 'https://www.nuwavelatex.com/', category: 'Manufacturing & industrial' },
  { name: 'Plant & Machinery, Inc.', url: 'https://www.pmi-auction.com/', category: 'Manufacturing & industrial' },
  { name: 'Precise Power Systems', url: 'https://www.precisepowersystems.com/', category: 'Manufacturing & industrial' },
  { name: 'ProMed Realty', url: 'https://promedrealty.com/', category: 'Real estate' },
  { name: 'Pulmonary Critical Care & Sleep Associates', url: 'https://www.txlungdoc.com/', category: 'Health & wellness' },
  { name: 'School Safety Solutions', url: 'https://www.schoolsafetysolutionsllc.com/', category: 'Education & childcare' },
  { name: 'SMFAD Law', url: 'https://www.smfadlaw.com/', category: 'Legal & financial' },
  { name: 'Spring Strategies', url: 'https://www.playmoretoday.org/', category: 'Professional services' },
  { name: 'Taube Family of Companies', url: 'https://www.taubeco.com/', category: 'Manufacturing & industrial' },
  { name: 'Tennille, Inc.', url: 'https://www.tennilletx.com/', category: 'Manufacturing & industrial' },
  { name: 'Texas Pocket Springs', url: 'https://www.texaspocketsprings.com/', category: 'Manufacturing & industrial' },
  { name: 'Texas Pro Fleet', url: 'https://www.texasprofleet.com/', category: 'Automotive' },
  { name: 'Theophilus Operating', url: 'https://www.theophilusoperating.com/', category: 'Manufacturing & industrial' },
  { name: 'Third Coast', url: 'https://www.third-coast.com/', category: 'Manufacturing & industrial' },
  { name: 'Thrive Psychotherapy', url: 'https://www.thrivepsychotherapy.net/', category: 'Health & wellness' },
  { name: 'Tom Wilson Elementary PTA', url: 'https://webmaster4903.wixsite.com/twepta', category: 'Nonprofits & community' },
  { name: 'Total Wellness Medicine', url: 'https://mmiller844.wixsite.com/totalwellness', category: 'Health & wellness' },
  { name: 'Truly Guided Plumbing', url: 'https://www.trulyguidedplumbing.com/', category: 'Home services' },
];

/** Client listings plus the approved ones. A client that also sends in the form is listed once. */
export function withClients(approved: Listing[]): Listing[] {
  const ours = new Set(CLIENTS.map((c) => host(c.url)));
  return [...CLIENTS, ...approved.filter((l) => !ours.has(host(l.url)))];
}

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

const list = (rows: Listing[]) => `<ul>${[...rows].sort((a, b) => a.name.localeCompare(b.name))
  .map((l) => `<li data-cat="${esc(l.category)}"><a href="${esc(l.url)}" target="_blank" rel="noopener"><strong>${esc(l.name)}</strong><span>${esc(host(l.url))}</span></a></li>`)
  .join('')}</ul>`;

/** The list as HTML, grouped by category, or as one A to Z list. Used by the build and by the browser, so both draw it the same way. */
export function directoryHtml(listings: Listing[], sort: 'category' | 'name' = 'category'): string {
  if (sort === 'name') return listings.length ? `<section class="dir__cat dir__cat--all">${list(listings)}</section>` : '';
  return CATEGORIES.map((c) => {
    const rows = listings.filter((l) => l.category === c);
    return rows.length ? `<section class="dir__cat"><h3>${esc(c)}</h3>${list(rows)}</section>` : '';
  }).join('');
}
