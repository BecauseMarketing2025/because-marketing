// Matching and ranking for the site search. No DOM here: components/Search.astro draws the results.
// The pages come from /search/index.json, written after each build by src/integrations/search-index.mjs.
export type Kind = 'service' | 'work' | 'tool' | 'article' | 'shop' | 'area' | 'page';
export type Page = {
  /** path */ u: string; /** kind */ k: Kind; /** title */ t: string; /** description */ d: string;
  /** headings */ h?: string; /** thumbnail name */ i?: string; /** lowest price */ p?: number; /** price varies */ f?: boolean;
};
export type Hit = { page: Page; score: number };
export type Results = { hits: Hit[]; /** false when no page has every word, so these are only the closest */ exact: boolean; /** words to highlight */ words: Set<string> };

const STOP = new Set('a an and are at be can do does for from how i in is it me my of on or our the to we what where who with you your'.split(' '));
// Words visitors use for the same thing. Every word in a row finds the others.
const SAME = [
  'price prices pricing cost costs', 'shirt tee tshirt', 'hat cap trucker beanie snapback', 'mug cup tumbler', 'website web site',
  'logo brand branding', 'ads ppc advertising adwords', 'contact call phone email number', 'portfolio case work', 'hoodie sweatshirt',
  'guarantee refund', 'dog cat pet', 'sticker decal', 'ai chatgpt aeo geo', 'calculator estimator tool', 'quote project estimate',
].map((row) => row.split(' '));

export const normal = (s: string) => s.normalize('NFKD').replace(/[\u0300-\u036f'’‘]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
// The main page for each thing we sell, and how to reach us: worth a nudge above pages that only mention it.
const MAIN = new Set(['/websites', '/brand', '/services/seo', '/contact']);
const single = (w: string) => (w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w);
const split = (s: string) => normal(s).split(' ').filter(Boolean);

/** True when the two words are at most `max` typos apart (a swapped pair of letters counts as one). */
function near(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  let before: number[] = [], row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row; row = next;
  }
  return row[b.length] <= max;
}

export function createSearch(pages: Page[]) {
  const vocab = new Set<string>();
  const docs = pages.map((page) => {
    // [words, weight] per field, most telling first
    const fields = ([[page.t, 10], [page.u, 5], [page.h ?? '', 4], [page.d, 3]] as const).map(([s, weight]) => {
      const words = new Set(split(s));
      words.forEach((w) => vocab.add(w));
      return { words, weight };
    });
    return { page, fields, title: normal(page.t.split(' | ')[0]) };
  });

  /** Every word on the site that a typed word stands for, with how good a match it is (0 to 1). */
  function expand(token: string) {
    const found = new Map<string, number>();
    const add = (w: string, n: number) => { if ((found.get(w) ?? 0) < n) found.set(w, n); };
    const t = single(token);
    for (const w of vocab) {
      if (single(w) === t) add(w, 1);
      else if (t.length > 1 && w.startsWith(t)) add(w, 0.7);
    }
    for (const row of SAME) if (row.includes(token) || row.includes(t)) for (const w of row) if (vocab.has(w)) add(w, 0.6);
    if (!found.size && t.length > 3) {
      const max = t.length > 7 ? 2 : 1;
      for (const w of vocab) if (near(t, single(w), max) || (w.length > t.length && near(t, w.slice(0, t.length), 1))) add(w, 0.5);
    }
    return found;
  }

  return (query: string): Results => {
    const all = split(query);
    const telling = all.filter((w) => !STOP.has(w) && (w.length > 1 || all.length === 1));
    const tokens = (telling.length ? telling : all).map(expand);
    if (!tokens.length) return { hits: [], exact: true, words: new Set() };
    const phrase = normal(query);

    const scored = docs.map((doc) => {
      let score = 0, matched = 0;
      for (const token of tokens) {
        let best = 0, rest = 0;
        for (const { words, weight } of doc.fields) {
          let quality = 0;
          for (const [w, q] of token) if (q > quality && words.has(w)) quality = q;
          rest += quality * weight * 0.2;
          best = Math.max(best, quality * weight);
        }
        if (best) matched++;
        score += best + rest;
      }
      if (score) {
        if (doc.title === phrase) score += 12;
        else if (` ${doc.title}`.includes(` ${phrase}`)) score += 5;
        // A word says more about a short title than a long one.
        score += 6 / (1 + doc.title.split(' ').length);
        if (doc.page.k === 'service' || doc.page.k === 'tool') score += 2;
        if (MAIN.has(doc.page.u)) score += 4;
        if (/^\/(blog\/categories|privacy|terms|accessibility)/.test(doc.page.u)) score -= 4;
      }
      return { page: doc.page, score, matched };
    }).filter((s) => s.matched);

    const full = scored.filter((s) => s.matched === tokens.length);
    const exact = full.length > 0;
    const most = Math.max(0, ...scored.map((s) => s.matched));
    const hits = (exact ? full : scored.filter((s) => s.matched === most)).sort((a, b) => b.score - a.score);
    return { hits, exact, words: new Set(tokens.flatMap((t) => [...t.keys()])) };
  };
}
