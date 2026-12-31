// "Unlock pricing" on a packages section: asks for the free hub sign-in, then reads that section's prices from a list only signed-in
// members can read. This code is public, so never put a price in it. The section needs:
//   [data-price="key"]  gets the price. With data-locked="text" it shows that text until then, otherwise it's hidden. data-per="a month" adds a small unit.
//   [data-unlock] buttons, [data-start] links shown in their place, [data-msg], [data-alt] (hidden once unlocked) and a [data-dialog] holding <SignIn>.
import { packagePrices, signedIn } from './hub';
import { say, signInForm, track } from './hub-signin';

export function unlockPricing(root: HTMLElement, opts: { row: string; returnTo: string }) {
  const all = <T extends HTMLElement>(s: string) => [...root.querySelectorAll<T>(s)];
  const dialog = root.querySelector<HTMLDialogElement>('[data-dialog]')!, msg = root.querySelector<HTMLElement>('[data-msg]')!, unlocks = all<HTMLButtonElement>('[data-unlock]'), alt = root.querySelector<HTMLElement>('[data-alt]')!;

  function lock() {
    all('[data-price]').forEach((e) => { if (e.dataset.locked) e.textContent = e.dataset.locked; else if (e.dataset.price) { e.textContent = ''; e.hidden = true; } });
    unlocks.forEach((b) => { b.hidden = false; });
    all('[data-start]').forEach((a) => { a.hidden = true; });
    alt.hidden = false;
  }
  async function open(asked: boolean) {
    msg.textContent = asked ? 'Getting your prices…' : '';
    unlocks.forEach((b) => { b.disabled = true; });
    try {
      const list = await packagePrices(opts.row);
      all('[data-price]').forEach((e) => {
        const price = list[e.dataset.price!];
        if (!price) return;
        e.textContent = price;
        if (e.dataset.per) { const per = document.createElement('small'); per.textContent = ` ${e.dataset.per}`; e.append(per); }
        e.hidden = false;
      });
      unlocks.forEach((b) => { b.hidden = true; });
      all('[data-start]').forEach((a) => { a.hidden = false; });
      alt.hidden = true;
      msg.textContent = asked ? 'Pricing unlocked.' : '';
      if (asked) track('unlock_pricing');
    } catch (err) {
      console.warn('Package prices:', err);
      if (asked) msg.textContent = say(err);
    } finally { unlocks.forEach((b) => { b.disabled = false; }); }
  }
  // Google sends people away and back, so the address says to unlock on return.
  const panel = signInForm(root.querySelector<HTMLElement>('[data-signin]')!, { returnTo: opts.returnTo, done: async () => { dialog.close(); await open(true); } });
  unlocks.forEach((b) => b.addEventListener('click', () => { if (signedIn()) open(true); else { panel.go('up', false); dialog.showModal(); } }));
  root.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  addEventListener('bm-hub', () => { if (!signedIn()) lock(); });
  if (signedIn()) open(new URLSearchParams(location.search).has('unlock'));
}
