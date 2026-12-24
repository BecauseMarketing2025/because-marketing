// Clothes-rack physics for the store section (StoreRack.astro).
// Also moves the shelf of mugs, bags and shoes, where nothing hangs and nothing swings.
// The rail stays a native scroller, so touch, trackpad and keyboard work as usual. This adds mouse dragging with
// momentum, and hangs every garment as a pendulum from its hook: whatever moves the rail, the clothes lag, swing and settle.

/** Swing speed in rad/s (about a 2 s swing, like a real hanger) and how quickly it dies down. */
const SWING = 3.1, SWING_DAMP = 0.95;
const MAX_TILT = 8, TILT_REACH = 430; // degrees; pixels of lag that approach the maximum
const TAG_SWING = 5.6; // the paper tag hangs on a short loop, so it swings quicker than the cloth
const GLIDE = 2.5; // friction once let go: higher stops sooner
const MAX_THROW = 3000; // px/s

type Garment = {
  el: HTMLElement; hang: HTMLElement;
  swing: number; lag: number; lagV: number; // pendulum: how far the garment trails its hook
  drape: number; drapeV: number; // the fabric trails the hanger
  tag: number; tagV: number; // the paper tag, a second pendulum looped on the same hook
  slip: number; slipV: number; stiff: number; // the hook slips a little along the rail
};

export function rack(rail: HTMLElement, arrows: HTMLElement) {
  const track = rail.querySelector<HTMLElement>('.rack__track')!;
  const btns = [...arrows.querySelectorAll<HTMLButtonElement>('button')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const items: Garment[] = [...track.querySelectorAll<HTMLElement>('.rk:has(.rk__hang)')].map((el, i) => ({
    el, hang: el.querySelector<HTMLElement>('.rk__hang')!,
    // No two hangers swing in step; the cap is light and quick, the hoodie heavy and slow.
    swing: SWING * (el.dataset.cut === 'cap' ? 1.18 : el.dataset.cut === 'hoodie' ? 0.9 : 1 + 0.05 * Math.sin(i * 2.4)),
    lag: 0, lagV: 0, drape: 0, drapeV: 0, tag: 0, tagV: 0, slip: 0, slipV: 0, stiff: 13,
  }));

  let pos = rail.scrollLeft, over = 0, overV = 0, vel = 0, seen = pos;
  let mode: 'idle' | 'drag' | 'glide' | 'to' = 'idle', goal = 0;
  let frame = 0, last = 0;
  const max = () => rail.scrollWidth - rail.clientWidth;
  const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick); } };

  const sync = () => {
    arrows.hidden = max() < 8;
    btns[0].disabled = rail.scrollLeft < 8;
    btns[1].disabled = rail.scrollLeft > max() - 8;
  };

  /** The hook under the hand moves first; the further along the rail, the looser the follow. */
  const leadFrom = (x: number) => {
    const at = items.map((g) => { const r = g.el.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - x); });
    const lead = at.indexOf(Math.min(...at));
    items.forEach((g, i) => { g.stiff = Math.max(6.5, 17 - 2.6 * Math.abs(i - lead)); });
    return lead;
  };

  function tick(now: number) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
    last = now;
    const before = seen;

    if (mode === 'glide') {
      vel *= Math.exp(-GLIDE * dt);
      pos += vel * dt;
      if (pos < 0 || pos > max()) { overV = -vel * 0.55; vel = 0; mode = 'idle'; }
      else if (Math.abs(vel) < 9) mode = 'idle';
    } else if (mode === 'to') {
      // critically damped spring toward the arrow's target
      const k = 5.2;
      for (let i = 0; i < 4; i++) { const h = dt / 4; vel += (k * k * (goal - pos) - 2 * k * vel) * h; pos += vel * h; }
      if (Math.abs(goal - pos) < 0.5 && Math.abs(vel) < 8) { pos = goal; vel = 0; mode = 'idle'; }
    }
    if (mode === 'idle' && Math.abs(rail.scrollLeft - pos) > 1.5) pos = rail.scrollLeft; // native scroll moved it
    else if (mode !== 'idle' || pos < 0 || pos > max()) { pos = Math.max(0, Math.min(max(), pos)); rail.scrollLeft = pos; }

    if (mode !== 'drag' && (over || overV)) {
      for (let i = 0; i < 4; i++) { const h = dt / 4; overV += (-90 * over - 17 * overV) * h; over += overV * h; }
      if (Math.abs(over) < 0.2 && Math.abs(overV) < 4) over = overV = 0;
    }
    seen = pos - over;
    track.style.transform = over ? `translate3d(${over.toFixed(2)}px,0,0)` : '';

    if (calm.matches) { frame = mode === 'idle' && !over ? 0 : requestAnimationFrame(tick); return; }

    // How fast the rail carried the hooks this frame (+ = to the right).
    const hookV = Math.max(-4200, Math.min(4200, (before - seen) / dt));
    const steps = Math.max(1, Math.ceil(dt / 0.006)), h = dt / steps;
    let awake = mode !== 'idle' || over !== 0;
    for (const g of items) {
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
      if (Math.abs(tilt) + Math.abs(flare) > 0.02 || Math.abs(g.lagV) > 3 || Math.abs(slip) > 0.1 || Math.abs(sway) > 0.08 || Math.abs(g.tagV) > 3) {
        awake = true;
        g.hang.style.transform = `translate3d(${slip.toFixed(2)}px,0,0) rotate(${tilt.toFixed(3)}deg)`;
        // hem trails the shoulders: shear the cloth from its top edge, so the neck stays on the hanger
        g.hang.style.setProperty('--flare', `${flare.toFixed(3)}deg`);
        g.hang.style.setProperty('--sway', `${(sway - tilt).toFixed(2)}deg`);
      } else {
        g.lag = g.lagV = g.slip = g.slipV = g.drape = g.drapeV = g.tag = g.tagV = 0;
        g.hang.style.transform = '';
        g.hang.style.removeProperty('--flare');
        g.hang.style.removeProperty('--sway');
      }
    }
    frame = awake ? requestAnimationFrame(tick) : 0;
  }

  // ---- drag with the mouse or pen; touch keeps the browser's own scrolling
  let grabX = 0, grabAt = 0, moved = false, trail: { x: number; t: number }[] = [];
  rail.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
    pos = rail.scrollLeft; vel = 0; mode = 'drag'; moved = false;
    grabX = e.clientX; grabAt = pos - over; trail = [{ x: e.clientX, t: e.timeStamp }];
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
    const want = grabAt - dx, end = max();
    pos = Math.max(0, Math.min(end, want));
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
  items.forEach((g, i) => {
    g.el.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || mode === 'drag' || calm.matches) return;
      const r = g.el.getBoundingClientRect();
      const way = Math.abs(e.movementX) > 1 ? Math.sign(e.movementX) : e.clientX < r.left + r.width / 2 ? 1 : -1;
      push(i, way * Math.min(720, 520 + Math.abs(e.movementX) * 9));
      wake();
    });
  });

  rail.addEventListener('scroll', () => { sync(); if (mode === 'idle') { if (!frame) leadFrom(innerWidth / 2); wake(); } }, { passive: true });
  rail.addEventListener('wheel', () => { if (mode === 'glide' || mode === 'to') { mode = 'idle'; vel = 0; } }, { passive: true });
  rail.addEventListener('touchstart', () => { if (mode !== 'idle') { mode = 'idle'; vel = 0; } }, { passive: true });
  btns.forEach((b) => b.addEventListener('click', () => {
    const from = mode === 'to' ? goal : rail.scrollLeft;
    goal = Math.max(0, Math.min(max(), from + Number(b.dataset.dir) * rail.clientWidth * 0.7));
    if (calm.matches) { rail.scrollLeft = goal; return; }
    if (mode !== 'to') { pos = rail.scrollLeft; vel = 0; }
    leadFrom(innerWidth / 2);
    mode = 'to';
    wake();
  }));
  new ResizeObserver(() => { pos = seen = rail.scrollLeft; sync(); }).observe(rail);
  rail.classList.add('is-live');
  sync();
  /** Sets one garment swinging a little, and its neighbours less. */
  return (el: HTMLElement, v: number) => { push(items.findIndex((g) => g.el === el), v); wake(); };
}
