// The shop items someone hearted. Kept in this browser; for a signed-in member it's a copy of the list in their hub.
const KEY = 'bm-favs';
type Store = { slugs: string[]; /** The member this list belongs to. Empty when it was made while signed out. */ of: string };
export const cleanFavs = (x: unknown): string[] => (Array.isArray(x) ? [...new Set(x.filter((s): s is string => typeof s === 'string' && /^[a-z\d-]{1,80}$/.test(s)))].slice(0, 200) : []);
let memory: Store = { slugs: [], of: '' }; // a private window that can't save still works for this page
export function favs(): Store {
  try { const s = JSON.parse(localStorage.getItem(KEY) ?? 'null'); return s ? { slugs: cleanFavs(s.slugs), of: String(s.of ?? '') } : memory; } catch { return memory; }
}
export function setFavs(slugs: string[], of: string) {
  memory = { slugs: cleanFavs(slugs), of };
  try { if (memory.slugs.length || of) localStorage.setItem(KEY, JSON.stringify(memory)); else localStorage.removeItem(KEY); } catch { /* private window */ }
  dispatchEvent(new Event('bm-favs'));
}
