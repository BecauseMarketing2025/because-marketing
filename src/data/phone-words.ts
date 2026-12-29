// "What does my phone number spell?" (/what-does-my-phone-number-spell). Everything runs in the visitor's browser:
// the number is never sent anywhere. The word list is public/tools/phone-words.txt (scripts/make-phone-words.mjs).
export const KEYS: Record<string, string> = { 2: 'abc', 3: 'def', 4: 'ghi', 5: 'jkl', 6: 'mno', 7: 'pqrs', 8: 'tuv', 9: 'wxyz' };
const DIGIT: Record<string, string> = Object.fromEntries(Object.entries(KEYS).flatMap(([d, ls]) => [...ls].map((l) => [l, d])));
const TOLL_FREE = /^8(00|33|44|55|66|77|88)$/;

/** Letters become the digits you would press. Everything else that isn't a digit is dropped. */
export const toDigits = (s: string) => [...s.toLowerCase()].map((c) => DIGIT[c] ?? (/\d/.test(c) ? c : '')).join('');

/** A US or Canadian number as 7 or 10 digits, or null. */
export function cleanNumber(raw: string): string | null {
  let d = toDigits(raw);
  // Vanity numbers can run long (1-800-CONTACTS). Phones ignore the extra digits, so we do too, but only when letters were typed.
  if (/[a-z]/i.test(raw)) d = d.slice(0, d[0] === '1' ? 11 : 10);
  if (d.length === 11 && d[0] === '1') d = d.slice(1);
  return d.length === 7 || (d.length === 10 && /^[2-9]/.test(d)) ? d : null;
}

export type WordIndex = Map<string, [word: string, level: number][]>;
/** Reads the word file into digits -> words. Each line is a level (6 = trades, places and names, 5 = everyday words) and its words. */
export function indexWords(text: string): WordIndex {
  const index: WordIndex = new Map();
  for (const line of text.trim().split('\n')) {
    const [level, ...words] = line.trim().split(' ');
    for (const w of words) {
      const k = toDigits(w), at = index.get(k);
      if (at) at.push([w, +level]); else index.set(k, [[w, +level]]);
    }
  }
  return index;
}

/** One way to write the number. `parts` are words in capitals and runs of digits, in order; the area code isn't in them unless `whole`. */
export type Spelling = { parts: string[]; letters: number; score: number; whole: boolean };

const worth = (len: number, level: number) => len ** 1.7 * (0.4 + 0.12 * level);

function* ways(d: string, index: WordIndex, at = 0): Generator<{ parts: [string, number][] }> {
  if (at >= d.length) { yield { parts: [] }; return; }
  for (let end = at + 2; end <= d.length; end++) {
    for (const [w, level] of index.get(d.slice(at, end)) ?? []) for (const rest of ways(d, index, end)) yield { parts: [[w.toUpperCase(), level], ...rest.parts] };
  }
  for (const rest of ways(d, index, at + 1)) yield { parts: [[d[at], 0], ...rest.parts] };
}

function tidy(raw: [string, number][], whole: boolean): Spelling | null {
  const parts: string[] = [];
  let letters = 0, score = 0, words = 0, longest = 0;
  for (const [p, level] of raw) {
    if (level) {
      parts.push(p); letters += p.length; words++; longest = Math.max(longest, p.length);
      score += worth(p.length, level);
    } else if (/^\d/.test(parts.at(-1) ?? '')) parts[parts.length - 1] += p;
    else parts.push(p);
  }
  if (longest < 3) return null; // "4-GO-8621" isn't worth showing
  score -= (parts.length - 1) * 1.6; // fewer pieces are easier to say
  if (!/\d/.test(parts.at(-1)!)) score += 1.5; // a word at the end is what people remember
  if (!/\d/.test(parts.join(''))) score += 4;
  return { parts, letters, score, whole };
}

/** The best ways to write a number, best first. The area code stays as digits unless a longer word runs across it. */
export function spell(num: string, index: WordIndex, max = 24): Spelling[] {
  const found: Spelling[] = [];
  for (const { parts } of ways(num.slice(-7), index)) { const s = tidy(parts, false); if (s) found.push(s); }
  if (num.length === 10) {
    for (let at = 0; at < 3; at++) for (let end = at + 5; end <= 10; end++) {
      for (const [w, level] of index.get(num.slice(at, end)) ?? []) {
        const s = tidy([...num.slice(0, at)].map((c): [string, number] => [c, 0]).concat([[w.toUpperCase(), level]], [...num.slice(end)].map((c): [string, number] => [c, 0])), true);
        if (s) { s.score *= 0.8; found.push(s); }
      }
    }
  }
  found.sort((a, b) => b.score - a.score);
  // A long word brings many near copies, so each longest word gets a few places at most.
  const seen = new Map<string, number>();
  const out: Spelling[] = [];
  for (const s of found) {
    const key = s.parts.filter((p) => !/\d/.test(p)).sort((a, b) => b.length - a.length)[0];
    const n = seen.get(key) ?? 0;
    if (n >= 3) continue;
    seen.set(key, n + 1);
    out.push(s);
    if (out.length === max) break;
  }
  return out;
}

export const plain = (num: string) => {
  const local = `${num.slice(-7, -4)}-${num.slice(-4)}`;
  if (num.length === 7) return local;
  const area = num.slice(0, 3);
  return TOLL_FREE.test(area) ? `1-${area}-${local}` : `(${area}) ${local}`;
};
/** How a spelling is written out: 1-800-FLOWERS, (281) 555-ROOF. */
export const written = (num: string, s: Spelling) => {
  const body = s.parts.map((p) => (/^\d{7}$/.test(p) ? `${p.slice(0, 3)}-${p.slice(3)}` : p)).join('-');
  if (num.length === 7 || s.whole) return body;
  const area = num.slice(0, 3);
  return TOLL_FREE.test(area) ? `1-${area}-${body}` : `(${area}) ${body}`;
};
/** What each key shows: a letter over its digit, or just the digit. */
export function tiles(num: string, s?: Spelling): { digit: string; letter: string }[] {
  const text = s ? s.parts.join('') : num.slice(-7);
  const full = s?.whole || num.length === 7 ? text : num.slice(0, 3) + text;
  return [...num].map((digit, i) => ({ digit, letter: /[A-Z]/.test(full[i]) ? full[i] : '' }));
}
