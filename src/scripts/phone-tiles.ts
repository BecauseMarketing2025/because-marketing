// Shared by the phone number tool and its small version on the hub: the word list, the letter keys and passing a number between them.
import { indexWords, type WordIndex } from '../data/phone-words';
export type Tile = { digit: string; letter: string };

let words: Promise<WordIndex> | undefined;
/** Loads the word list once, the first time it's needed. */
export const loadWords = (url: string) => (words ??= fetch(url).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.text(); }).then(indexWords)
  .catch((e) => { words = undefined; throw e; }));

export function drawTiles(box: HTMLElement, list: Tile[]) {
  box.replaceChildren();
  // Area code first, then the seven digits, so the row breaks there on a phone.
  const cut = list.length > 7 ? list.length - 7 : 0;
  [list.slice(0, cut), list.slice(cut)].filter((g) => g.length).forEach((g, gi) => {
    const row = document.createElement('span');
    g.forEach((t, i) => {
      const key = document.createElement('i'), top = document.createElement('b'), sub = document.createElement('small');
      top.textContent = t.letter || t.digit;
      sub.textContent = t.letter ? t.digit : '';
      if (t.letter) key.className = 'on';
      key.style.setProperty('--i', String(gi * cut + i));
      key.append(top, sub);
      row.append(key);
    });
    box.append(row);
  });
}

// The number goes from the hub to the full tool through this tab's own storage, never in the address.
const KEY = 'bm-phone-words';
export const handOver = (num: string) => { try { sessionStorage.setItem(KEY, num); } catch { /* storage is off: they type it again */ } };
export function handedOver(): string {
  try { const n = sessionStorage.getItem(KEY) ?? ''; sessionStorage.removeItem(KEY); return n; } catch { return ''; }
}
