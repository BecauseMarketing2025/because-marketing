// Our addition to the copied pool designer: minimize and expand the options panel.
const dz = document.querySelector('.dz'), panel = dz.querySelector('.dp'), b = document.createElement('button');
b.type = 'button';
b.className = 'opt';
b.innerHTML = '<span></span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>';
panel.id = 'options';
b.setAttribute('aria-controls', 'options');
dz.querySelector('.dst').append(b);
// The designer draws the pool left of centre to leave room for the panel. Centre it while the panel is away.
const centre = () => { if (dz.classList.contains('min')) window.__acpYard?.side(0); };
const set = (min) => {
  dz.classList.toggle('min', min);
  panel.inert = min;
  b.setAttribute('aria-expanded', !min);
  b.firstChild.textContent = min ? 'Show options' : 'Minimize';
  if (min) { scrollTo(0, 0); centre(); } else dispatchEvent(new Event('resize')); // resize makes the designer shift the pool back
};
b.addEventListener('click', () => set(!dz.classList.contains('min')));
addEventListener('resize', () => setTimeout(centre));
// Placing the pool in your own photo needs the controls in the panel.
dz.querySelector('[data-photo]').addEventListener('change', () => set(false));
set(false);
