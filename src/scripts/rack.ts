// Clothes-rack physics for the store section (StoreRack.astro).
// Also moves the shelf of mugs, bags and shoes, where nothing hangs and nothing swings.
// The rail stays a native scroller, so touch, trackpad and keyboard work as usual. This adds mouse dragging with
// momentum, and hangs every garment as a pendulum from its hook: whatever moves the rail, the clothes lag, swing and settle.
// The rail loops: as it comes near the screen a copy of the whole set goes on either side of the real one, and the scroll
// position jumps by exactly one set whenever it strays, so there is no end to reach. It also drifts slowly by itself.

/** Swing speed in rad/s (about a 2 s swing, like a real hanger) and how quickly it dies down. */
const SWING = 3.1, SWING_DAMP = 0.95;
const MAX_TILT = 8, TILT_REACH = 430; // degrees; pixels of lag that approach the maximum
const TAG_SWING = 5.6; // the paper tag hangs on a short loop, so it swings quicker than the cloth
const GLIDE = 2.5; // friction once let go: higher stops sooner
const MAX_THROW = 3000; // px/s
const DRIFT = 34; // px/s, when nobody is touching it
const REST = 2600; // ms it waits after being scrolled by hand

type Garment = {
  el: HTMLElement; hang: HTMLElement; x: number; // middle of its place on the rail
  swing: number; lag: number; lagV: number; // pendulum: how far the garment trails its hook
  drape: number; drapeV: number; // the fabric trails the hanger
  tag: number; tagV: number; // the paper tag, a second pendulum looped on the same hook
  slip: number; slipV: number; stiff: number; // the hook slips a little along the rail
};

/** `still` says when the rail must not drift; `copied` runs once the copies are in place, with their elements. */
export function rack(rail: HTMLElement, arrows: HTMLElement, still: () => boolean, copied: (els: HTMLElement[]) => void) {
  const track = rail.querySelector<HTMLElement>('.rack__track')!;
  const btns = [...arrows.querySelectorAll<HTMLButtonElement>('button')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const real = [...track.children] as HTMLElement[];
  const hangers = (): Garment[] => [...track.querySelectorAll<HTMLElement>('.rk:has(.rk__hang)')].map((el, i) => ({
    el, x: 0, hang: el.querySelector<HTMLElement>('.rk__hang')!,
    // No two hangers swing in step; the cap is light and quick, the hoodie heavy and slow.
    swing: SWING * (el.dataset.cut === 'cap' ? 1.18 : el.dataset.cut === 'hoodie' ? 0.9 : 1 + 0.05 * Math.sin(i * 2.4)),
    lag: 0, lagV: 0, drape: 0, drapeV: 0, tag: 0, tagV: 0, slip: 0, slipV: 0, stiff: 13,
  }));
  let items = hangers();

  let pos = rail.scrollLeft, over = 0, overV = 0, vel = 0, seen = pos;
  let mode: 'idle' | 'drag' | 'glide' | 'to' = 'idle', goal = 0;
  let frame = 0, last = 0;
  const max = () => rail.scrollWidth - rail.clientWidth;
  let set = 0; // width of one set, once the rail loops
  let speed = 0, restUntil = 0, seenOnScreen = false, hovered = false, touched = 0;
  const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick); } };

  const sync = () => {
    arrows.hidden = max() < 8;
    btns[0].disabled = !set && rail.scrollLeft < 8;
    btns[1].disabled = !set && rail.scrollLeft > max() - 8;
  };

  /** Keeps the scroll position around the middle set. Everything that remembers a position moves with it. */
  const wrap = () => {
    if (!set) return;
    const by = pos < set * 0.5 ? set : pos >= set * 1.5 ? -set : 0;
    if (!by) return;
    pos += by; seen += by; goal += by; grabAt += by;
    rail.scrollLeft = pos;
  };
  const drifts = () => !!set && seenOnScreen && !hovered && !calm.matches && !still() && performance.now() > restUntil && !rail.matches(':focus-within');

  /** The hook under the hand moves first; the further along the rail, the looser the follow. */
  const leadFrom = (x: number) => {
    const at = items.map((g) => { const r = g.el.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - x); });
    const lead = at.indexOf(Math.min(...at));
    items.forEach((g, i) => { g.stiff = Math.max(6.5, 17 - 2.6 * Math.abs(i - lead)); });
    return lead;
  };

  /** Hangs straight down, moving along with the rail. */
  const settle = (g: Garment, hookV: number) => {
    g.lag = g.slip = g.drape = g.drapeV = g.tag = 0;
    g.lagV = g.slipV = g.tagV = hookV;
    if (!g.hang.style.transform) return;
    g.hang.style.transform = '';
    g.hang.style.removeProperty('--flare');
    g.hang.style.removeProperty('--sway');
  };

  function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    const before = seen;

    if (mode === 'idle' && Math.abs(rail.scrollLeft - pos) > 1.5) { // native scroll moved it
      pos = rail.scrollLeft; speed = 0; restUntil = performance.now() + REST;
      // Moving the position mid-fling stops a phone's own momentum, so there it waits for a pause, or for the very end.
      if (!touched || pos < 60 || pos > max() - 60) wrap();
    } else if (mode === 'idle') {
      if (touched && performance.now() - touched > 160) { touched = 0; wrap(); }
      speed += ((drifts() ? DRIFT : 0) - speed) * Math.min(1, dt * 2.4);
      if (speed > 0.5) { pos += speed * dt; wrap(); rail.scrollLeft = pos; }
    }

    if (mode === 'glide') {
      vel *= Math.exp(-GLIDE * dt);
      pos += vel * dt;
      if (!set && (pos < 0 || pos > max())) { overV = -vel * 0.55; vel = 0; mode = 'idle'; }
      else if (Math.abs(vel) < 9) mode = 'idle';
    } else if (mode === 'to') {
      // critically damped spring toward the arrow's target
      const k = 5.2;
      for (let i = 0; i < 4; i++) { const h = dt / 4; vel += (k * k * (goal - pos) - 2 * k * vel) * h; pos += vel * h; }
      if (Math.abs(goal - pos) < 0.5 && Math.abs(vel) < 8) { pos = goal; vel = 0; mode = 'idle'; }
    }
    if (mode !== 'idle' || pos < 0 || pos > max()) { wrap(); pos = Math.max(0, Math.min(max(), pos)); rail.scrollLeft = pos; }

    if (mode !== 'drag' && (over || overV)) {
      for (let i = 0; i < 4; i++) { const h = dt / 4; overV += (-90 * over - 17 * overV) * h; over += overV * h; }
      if (Math.abs(over) < 0.2 && Math.abs(overV) < 4) over = overV = 0;
    }
    seen = pos - over;
    // The browser rounds the scroll position; the rest of the pixel goes here, so a slow drift stays smooth.
    const part = speed > 0.5 ? rail.scrollLeft - pos : 0;
    track.style.transform = over || part ? `translate3d(${(over + part).toFixed(2)}px,0,0)` : '';

    if (calm.matches) { frame = mode === 'idle' && !over && !touched ? 0 : requestAnimationFrame(tick); return; }

    // How fast the rail carried the hooks this frame (+ = to the right).
    const hookV = Math.max(-4200, Math.min(4200, (before - seen) / dt));
    const steps = Math.max(1, Math.ceil(dt / 0.006)), h = dt / steps;
    let awake = mode !== 'idle' || over !== 0 || touched > 0 || speed > 0.5 || (!!set && seenOnScreen && !still());
    const near = rail.clientWidth / 2 + 420, middle = pos + rail.clientWidth / 2;
    for (const g of items) {
      if (set && Math.abs(g.x - middle) > near) { settle(g, hookV); continue; } // out of sight
      const w = g.swing;
      for (let s = 0; s < steps; s++) {
        g.slipV += (-g.stiff * g.stiff * g.slip - 1.7 * g.stiff * (g.slipV - hookV)) * h;
        g.slip += (g.slipV - hookV) * h;
        g.lagV += (-w * w * g.lag - SWING_DAMP * (g.lagV - 0.9 * hookV)) * h;
        g.lag += (g.lagV - hookV) * h;
        g.tagV += (-TAG_SWING * TAG_SWING * g.tag - 1.7 * (g.tagV - hookV)) * h;
        g.tag += (g.tagV - hookV) * h;
      }
      const tilt = -MAX_TILT * Math.tanh(g.lag / TILT_REACH);
      for (let s = 0; s < steps; s++) {
        g.drapeV += (30 * (tilt - g.drape) - 4.6 * g.drapeV) * h;
        g.drape += g.drapeV * h;
      }
      const sway = -15 * Math.tanh(g.tag / 170);
      const slip = 15 * Math.tanh(g.slip / 30), flare = Math.max(-3.5, Math.min(3.5, (tilt - g.drape) * 1.1));
      if (Math.abs(tilt) + Math.abs(flare) > 0.02 || Math.abs(g.lagV - hookV) > 3 || Math.abs(slip) > 0.1 || Math.abs(sway) > 0.08 || Math.abs(g.tagV - hookV) > 3) {
        awake = true;
        g.hang.style.transform = `translate3d(${slip.toFixed(2)}px,0,0) rotate(${tilt.toFixed(3)}deg)`;
        // hem trails the shoulders: shear the cloth from its top edge, so the neck stays on the hanger
        g.hang.style.setProperty('--flare', `${flare.toFixed(3)}deg`);
        g.hang.style.setProperty('--sway', `${(sway - tilt).toFixed(2)}deg`);
      } else settle(g, hookV);
    }
    frame = awake ? requestAnimationFrame(tick) : 0;
  }

  // ---- drag with the mouse or pen; touch keeps the browser's own scrolling
  let grabX = 0, grabAt = 0, moved = false, trail: { x: number; t: number }[] = [];
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    pos = rail.scrollLeft; vel = 0; mode = 'drag'; moved = false;
    speed = 0; grabX = e.clientX; grabAt = pos - over; trail = [{ x: e.clientX, t: e.timeStamp }];
    leadFrom(e.clientX);
  });
  addEventListener('pointermove', (e) => {
    if (mode !== 'drag') return;
    const dx = e.clientX - grabX;
    if (!moved) {
      if (Math.abs(dx) < 5) return;
      moved = true;
      rail.setPointerCapture(e.pointerId);
      rail.classList.add('is-grabbed');
    }
    pos = grabAt - dx;
    wrap();
    const want = grabAt - dx;
    pos = Math.max(0, Math.min(max(), want));
    const past = pos - want; // pulled beyond the end of the rail: it gives, but less and less
    over = Math.sign(past) * 90 * (1 - Math.exp(-Math.abs(past) / 190));
    trail.push({ x: e.clientX, t: e.timeStamp });
    trail = trail.filter((p) => e.timeStamp - p.t < 90);
    wake();
  });
  const drop = (e: PointerEvent) => {
    if (mode !== 'drag') return;
    rail.classList.remove('is-grabbed');
    const a = trail[0], still = e.timeStamp - trail[trail.length - 1].t > 70;
    const span = trail[trail.length - 1].t - a.t;
    vel = !moved || still || span < 8 ? 0 : -(trail[trail.length - 1].x - a.x) / span * 1000;
    vel = Math.max(-MAX_THROW, Math.min(MAX_THROW, vel));
    overV = 0;
    mode = over || calm.matches ? 'idle' : 'glide';
    setTimeout(() => { moved = false; });
    wake();
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  // letting go of a drag is not a click on the shirt underneath
  rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  rail.addEventListener('dragstart', (e) => e.preventDefault());

  // ---- brushing past a garment sets it swinging, and nudges the ones beside it
  const push = (i: number, v: number) => items.forEach((g, n) => { const share = v * ([1, 0.34, 0.1][Math.abs(n - i)] ?? 0); g.lagV += share; g.tagV += share * 0.55; });
  const brush = () => items.forEach((g, i) => {
    g.el.onpointerenter = (e) => {
      if (e.pointerType === 'touch' || mode === 'drag' || calm.matches) return;
      const r = g.el.getBoundingClientRect();
      const way = Math.abs(e.movementX) > 1 ? Math.sign(e.movementX) : e.clientX < r.left + r.width / 2 ? 1 : -1;
      push(i, way * Math.min(720, 520 + Math.abs(e.movementX) * 9));
      wake();
    };
  });
  brush();
  rail.addEventListener('pointerenter', (e) => { hovered = e.pointerType !== 'touch'; });
  rail.addEventListener('pointerleave', () => { hovered = false; });

  rail.addEventListener('scroll', () => { if (touched) touched = performance.now(); if (!set) sync(); if (mode === 'idle') { if (!frame) leadFrom(innerWidth / 2); wake(); } }, { passive: true });
  rail.addEventListener('wheel', () => { if (mode === 'glide' || mode === 'to') { mode = 'idle'; vel = 0; } }, { passive: true });
  const hand = () => { touched = performance.now(); restUntil = touched + REST; speed = 0; if (mode !== 'idle') { mode = 'idle'; vel = 0; } wake(); };
  rail.addEventListener('touchstart', hand, { passive: true });
  rail.addEventListener('touchmove', hand, { passive: true });
  btns.forEach((b) => b.addEventListener('click', () => {
    const from = mode === 'to' ? goal : rail.scrollLeft;
    goal = from + Number(b.dataset.dir) * rail.clientWidth * 0.7;
    if (!set) goal = Math.max(0, Math.min(max(), goal));
    restUntil = performance.now() + REST; speed = 0;
    if (calm.matches) { mode = 'idle'; pos = goal; wrap(); rail.scrollLeft = pos; return; }
    if (mode !== 'to') { pos = rail.scrollLeft; vel = 0; }
    leadFrom(innerWidth / 2);
    mode = 'to';
    wake();
  }));

  // ---- the loop
  /** Measures the rail again. `keep` holds the same garment in place when a new screen size changes every width. */
  const measure = () => {
    if (!set || !rail.clientWidth) return;
    const was = set;
    set = real[0].offsetLeft - (track.firstElementChild as HTMLElement).offsetLeft;
    items.forEach((g) => { g.x = g.el.offsetLeft + g.el.offsetWidth / 2; });
    if (was > 1 && was !== set) { pos = seen = (pos / was) * set; rail.scrollLeft = pos; }
  };
  const loop = () => {
    if (set || !rail.clientWidth) return;
    const from = rail.scrollLeft, lead = real[0].offsetLeft; // the first item keeps its place on screen
    const copy = () => real.map((li) => {
      const c = li.cloneNode(true) as HTMLElement;
      c.setAttribute('aria-hidden', 'true'); // screen readers and the Tab key only meet the real one
      c.querySelectorAll<HTMLElement>('a, button').forEach((x) => { x.tabIndex = -1; });
      return c;
    });
    const before = copy(), after = copy();
    track.prepend(...before);
    track.append(...after);
    rail.classList.add('is-loop');
    set = 1;
    items = hangers();
    brush();
    measure();
    pos = seen = set + from - lead;
    rail.scrollLeft = pos;
    sync();
    copied([...before, ...after]);
    // Pictures load a screen ahead of where the rail is, so nothing scrolls in empty.
    const soon = new IntersectionObserver((hits) => hits.forEach((h) => {
      if (!h.isIntersecting) return;
      soon.unobserve(h.target);
      h.target.querySelectorAll<HTMLImageElement>('img[loading="lazy"]:not(.is-rear)').forEach((i) => { i.loading = 'eager'; });
    }), { root: rail, rootMargin: '0px 100% 0px 100%' });
    [...track.children].forEach((el) => soon.observe(el));
    wake();
  };
  const near = new IntersectionObserver(([h]) => { if (h.isIntersecting) { near.disconnect(); loop(); } }, { rootMargin: '700px 0px' });
  near.observe(rail);
  new IntersectionObserver(([h]) => { seenOnScreen = h.isIntersecting; if (seenOnScreen) wake(); }).observe(rail);

  new ResizeObserver(() => { if (set) measure(); else { pos = seen = rail.scrollLeft; } sync(); }).observe(rail);
  rail.classList.add('is-live');
  sync();
  /** Sets one garment swinging a little, and its neighbours less. */
  const nudge = (el: HTMLElement, v: number) => { push(items.findIndex((g) => g.el === el), v); wake(); };
  return { nudge, wake };
}
