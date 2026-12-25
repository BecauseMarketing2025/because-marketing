/* Phone dropdowns. Any group of pills marked `data-drop` becomes a dropdown at 640px and below; wider screens keep
   the pills. The pills stay the source of truth, so each tool's own code keeps listening to them.
   - radios, or buttons with aria-pressed: the phone's own picker (a <select>)
   - checkboxes and links: a dropdown that opens to a list, because more than one can be picked, or it leads to a page
   `data-drop="…"` sets the closed text where nothing is picked; `data-drop-any="…"` adds a "no filter" choice.
   `data-label` on a pill is its wording inside the dropdown, when that should differ. */
const phone = matchMedia('(max-width: 640px)');
const syncs: (() => void)[] = [];
const text = (el?: HTMLElement | null) => (el?.dataset.label ?? el?.textContent ?? '').replace(/\s+/g, ' ').trim();

export function dropdown(group: HTMLElement) {
  if (group.classList.contains('is-drop')) return;
  const inputs = [...group.querySelectorAll<HTMLInputElement>('input')];
  const buttons = [...group.querySelectorAll<HTMLButtonElement>('button')];
  const legend = group.closest('fieldset')?.querySelector('legend')?.cloneNode(true) as HTMLElement | undefined;
  legend?.querySelectorAll('.fq').forEach((n) => n.remove());
  const name = group.getAttribute('aria-label') || text(legend) || 'Choose one';
  const hint = group.dataset.drop || '';
  const labelOf = (i: HTMLInputElement) => text(i.labels?.[0]);

  let sync: () => void;
  if (inputs[0]?.type === 'radio' || buttons.length) {
    const select = document.createElement('select');
    select.className = 'select drop';
    select.autocomplete = 'off';
    select.setAttribute('aria-label', name);
    const any = group.dataset.dropAny;
    const first = new Option(any ?? (hint || 'Choose one'), '');
    if (any === undefined) first.disabled = first.hidden = true;
    const labels = inputs.length ? inputs.map(labelOf) : buttons.map(text);
    const isOn = (n: number) => inputs.length ? inputs[n].checked : buttons[n].getAttribute('aria-pressed') === 'true';
    const current = () => labels.findIndex((_, n) => isOn(n));
    if (any !== undefined || current() < 0) select.add(first);
    labels.forEach((l, n) => select.add(new Option(l, String(n))));
    sync = () => {
      const n = current();
      if (n < 0 && !first.parentNode) select.prepend(first); // the form was cleared
      select.value = n < 0 ? '' : String(n);
    };
    select.addEventListener('input', (e) => e.stopPropagation());
    select.addEventListener('change', (e) => {
      e.stopPropagation(); // the tool hears it from the pill instead
      const n = select.value === '' ? current() : Number(select.value);
      if (n < 0) return;
      if (buttons.length) return buttons[n].click();
      inputs[n].checked = true;
      inputs[n].dispatchEvent(new Event('input', { bubbles: true }));
      inputs[n].dispatchEvent(new Event('change', { bubbles: true }));
    });
    // A hidden radio can't show the browser's "please choose" message, so on phones the select is the required one.
    if (inputs.some((i) => i.required)) {
      const need = () => { inputs.forEach((i) => { i.required = !phone.matches; }); select.required = phone.matches; };
      phone.addEventListener('change', need);
      need();
    }
    group.before(select);
  } else {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'select drop drop__btn';
    group.id ||= `drop-${syncs.length}`;
    btn.setAttribute('aria-controls', group.id);
    const open = (yes: boolean) => { btn.setAttribute('aria-expanded', String(yes)); group.classList.toggle('is-open', yes); };
    open(false);
    btn.addEventListener('click', () => open(btn.getAttribute('aria-expanded') !== 'true'));
    [btn, group].forEach((el) => el.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !phone.matches || btn.getAttribute('aria-expanded') !== 'true') return;
      open(false);
      btn.focus();
    }));
    sync = () => {
      const on = inputs.length ? inputs.filter((i) => i.checked).map(labelOf) : [text(group.querySelector<HTMLElement>('[aria-current]'))].filter(Boolean);
      const shown = on.join(', ') || hint || 'Choose any that fit';
      btn.textContent = shown;
      btn.setAttribute('aria-label', `${name}: ${shown}`);
    };
    group.before(btn);
  }
  group.classList.add('is-drop');
  sync();
  syncs.push(sync);
  group.addEventListener('change', sync);
  group.addEventListener('click', sync);
  group.closest('form')?.addEventListener('reset', () => setTimeout(sync));
}

export function dropdowns() {
  document.querySelectorAll<HTMLElement>('[data-drop]').forEach(dropdown);
  addEventListener('pageshow', () => syncs.forEach((s) => s())); // Back button: the browser may have restored other choices
}
