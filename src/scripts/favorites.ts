// The heart on shop items (components/Fav.astro). Works without an account; a signed-in member's hearts are saved to their hub.
import { favs, setFavs } from './fav-store';
import { u } from '../data/url';

const paint = () => { const on = new Set(favs().slugs); document.querySelectorAll<HTMLElement>('[data-fav]').forEach((b) => b.setAttribute('aria-pressed', String(on.has(b.dataset.fav!)))); };
let hide = 0;
function toast(text: string, link?: string) {
  let box = document.querySelector<HTMLElement>('.favsay');
  if (!box) { box = document.createElement('div'); box.className = 'favsay'; box.setAttribute('role', 'status'); document.body.append(box); }
  box.replaceChildren(Object.assign(document.createElement('span'), { textContent: text }), ...(link ? [Object.assign(document.createElement('a'), { href: u('/hub#favorites'), textContent: link })] : []));
  requestAnimationFrame(() => box!.classList.add('is-on'));
  clearTimeout(hide);
  hide = window.setTimeout(() => box!.classList.remove('is-on'), 5000);
}
const signedIn = () => { try { return !!localStorage.getItem('bm-hub'); } catch { return false; } };

document.addEventListener('click', async (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-fav]');
  if (!b) return;
  const slug = b.dataset.fav!, { slugs, of } = favs(), on = !slugs.includes(slug), member = signedIn();
  setFavs(on ? [slug, ...slugs] : slugs.filter((s) => s !== slug), member ? of : '');
  toast(!on ? 'Removed from your favorites.' : member ? 'Saved to your favorites.' : 'Saved in this browser.', member ? 'See them all' : on ? 'Keep it in a free hub' : undefined);
  (window as any).gtag?.('event', 'favorite', { item: slug, on });
  if (!member) return;
  try { await (await import('./hub')).saveFavorite(slug, on); } catch (err) {
    console.warn('Favorite not saved:', err);
    const now = favs();
    // Signed out in the meantime: the heart stays in this browser and joins the hub at the next sign-in.
    if (!signedIn()) { setFavs(now.slugs, ''); toast('Saved in this browser.', 'Sign in to keep it'); return; }
    setFavs(on ? now.slugs.filter((s) => s !== slug) : [slug, ...now.slugs], now.of);
    toast('That didn’t save. Please try again.');
  }
});
addEventListener('bm-favs', paint);
addEventListener('storage', paint); // another tab
addEventListener('pageshow', paint);
paint();
