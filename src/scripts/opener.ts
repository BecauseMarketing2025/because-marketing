/* Buttons in the header and phone menu that open a panel elsewhere on the page (chat, accessibility settings).
   Keeps their aria-expanded in step and gives focus back when the panel closes. The phone menu closes as its button
   is pressed, so focus then goes to the menu button instead. */
export function openers(selector: string, toggle: () => void) {
  const all = [...document.querySelectorAll<HTMLButtonElement>(selector)];
  let last: HTMLElement | undefined;
  all.forEach((b) => b.addEventListener('click', () => { last = b; toggle(); }));
  return {
    has: (t: EventTarget | null) => all.some((b) => b.contains(t as Node)),
    set(open: boolean) { all.forEach((b) => b.setAttribute('aria-expanded', String(open))); },
    focus() {
      const back = last?.getClientRects().length ? last : document.querySelector<HTMLElement>('[data-burger]');
      back?.focus({ preventScroll: true });
    },
  };
}
