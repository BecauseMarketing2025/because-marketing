// Site-wide interactions. Everything here is progressive enhancement: pages are fully
// readable and navigable without it. Work is deferred, passive and paused when off-screen.

import { sparks } from './spark';
import { dropdowns } from './drop';
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || root.classList.contains('a11y-motion');
const $ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => el.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, el: ParentNode = document) => Array.from(el.querySelectorAll<T>(s));

/* ---------- Intro: YOUR BRAND ON FIRE -> BRANDON -> YOUR BRAND ON FIRE ---------- */
function intro() {
  const el = $('[data-intro]');
  if (!el || !root.classList.contains('intro')) { el?.remove(); return; }
  const tg = $('[data-tagline]', el);
  const timers: number[] = [];
  const done = () => {
    timers.forEach(clearTimeout);
    root.classList.remove('intro', 'intro-out');
    el.remove();
    heroBrandonPeek();
  };
  // Timing comes from the CSS (--intro-out: the burn-away starts; --intro-burn: how long it takes), which is
  // shorter on phones. BRANDON shows from 0.9s (0.7s on phones) until just before the burn.
  const cs = getComputedStyle(root);
  const out = (parseFloat(cs.getPropertyValue('--intro-out')) || 2.4) * 1000;
  const burn = (parseFloat(cs.getPropertyValue('--intro-burn')) || 2.2) * 1000;
  timers.push(window.setTimeout(() => tg?.classList.add('is-brandon'), out < 2400 ? 700 : 900));
  timers.push(window.setTimeout(() => tg?.classList.remove('is-brandon'), out - 400));
  // The page is revealed from the moment the burn starts, so the hero can start its fire phoenix then.
  timers.push(window.setTimeout(() => root.classList.add('intro-out'), out));
  timers.push(window.setTimeout(done, out + burn + 50));
  addEventListener('wheel', done, { once: true, passive: true });
  addEventListener('touchmove', done, { once: true, passive: true });
  $('[data-intro-skip]', el)?.addEventListener('click', done);
  el.addEventListener('click', done);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') done(); }, { once: true });
}

/* ---------- Hero tagline: hover / tap reveals BRANDON ---------- */
function heroBrandonPeek() {
  const tg = $('[data-tagline-hover]');
  if (!tg || reduced) return;
  // Brief automatic peek a moment after load so visitors discover the easter egg.
  window.setTimeout(() => { tg.classList.add('is-brandon'); window.setTimeout(() => tg.classList.remove('is-brandon'), 1600); }, 900);
}
function taglineHover() {
  $$('[data-tagline-hover]').forEach((tg) => {
    tg.addEventListener('pointerenter', () => tg.classList.add('is-brandon'));
    tg.addEventListener('pointerleave', () => tg.classList.remove('is-brandon'));
    tg.addEventListener('click', () => tg.classList.toggle('is-brandon'));
  });
}

/* ---------- Header: solid on scroll, hide on scroll down ---------- */
// The header stays in place on every page (it never slides away on scroll); it only gains its backdrop once you scroll.
function header() {
  let ticking = false;
  const update = () => {
    root.classList.toggle('is-scrolled', scrollY > 10);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Mega menu ---------- */
function mega() {
  const megaRoot = $('[data-mega-root]');
  if (!megaRoot) return;
  const triggers = $$<HTMLAnchorElement>('[data-mega]'); // each one links to its section's own page
  const toggles = $$<HTMLButtonElement>('[data-mega-toggle]');
  const mark = (key: string | null) => {
    toggles.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.megaToggle === key)));
    triggers.forEach((t) => t.classList.toggle('is-open', t.dataset.mega === key));
  };
  const panels = $$('[data-panel]', megaRoot);
  let current: string | null = null;
  let closeTimer = 0;
  const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const inner = $('.mega__inner', megaRoot)!;
  const roomFor = new Map<string, number>(); // panel key -> the window width its room was measured at

  // The page behind holds still while the menu is open (its videos here, its light effects via .mega-open), so the
  // browser spends its time on the menu alone.
  let held: HTMLVideoElement[] = [];
  const holdPage = (on: boolean) => {
    if (on) {
      held = $$<HTMLVideoElement>('video').filter((v) => !v.paused && v.muted);
      held.forEach((v) => v.pause());
    } else {
      // Only what is still on screen: the rest starts again by itself when scrolled to.
      held.forEach((v) => { const r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {}); });
      held = [];
    }
  };

  const open = (key: string) => {
    clearTimeout(closeTimer);
    if (current === key) return;
    if (!current) holdPage(true);
    megaRoot.hidden = false;
    current = key;
    root.classList.add('mega-open');
    mark(key);
    panels.forEach((p) => p.classList.toggle('is-active', p.dataset.panel === key));
    // Services and Tools show their detail line on hover: keep room for the tallest one, so the panel holds its height.
    const cols = $('.is-active [data-mega-cols]', megaRoot);
    if (cols && roomFor.get(key) !== innerWidth) {
      roomFor.set(key, innerWidth);
      cols.style.minHeight = '';
      const grows = $$('.mega__svc', cols).map((a) => {
        const [name, detail] = [$('strong', a)!, $('.mega__tag small', a)!];
        const pad = parseFloat(getComputedStyle(a).paddingTop) * 2;
        return pad + name.offsetHeight + detail.scrollHeight - a.offsetHeight;
      });
      cols.style.minHeight = `${cols.offsetHeight + Math.max(0, ...grows)}px`;
    }
    requestAnimationFrame(() => { if (current) megaRoot.style.height = `${inner.offsetHeight}px`; });
  };
  const close = () => {
    if (current) holdPage(false);
    current = null;
    root.classList.remove('mega-open');
    mark(null);
    megaRoot.style.height = '0px';
    closeTimer = window.setTimeout(() => { if (!current) { megaRoot.hidden = true; panels.forEach((p) => p.classList.remove('is-active')); } }, 280);
  };
  triggers.forEach((t) => {
    // A finger can't hover, so its first tap opens the dropdown and the second goes to the page.
    let touch = false;
    t.addEventListener('pointerdown', (e) => { touch = e.pointerType === 'touch'; });
    t.addEventListener('click', (e) => {
      if (touch && current !== t.dataset.mega) { e.preventDefault(); open(t.dataset.mega!); }
      touch = false;
    });
    if (canHover) {
      let hoverTimer = 0;
      t.addEventListener('pointerenter', (e) => { if (e.pointerType !== 'touch') hoverTimer = window.setTimeout(() => open(t.dataset.mega!), current ? 0 : 50); });
      t.addEventListener('pointerleave', () => clearTimeout(hoverTimer));
    }
  });
  toggles.forEach((b) => b.addEventListener('click', () => (current === b.dataset.megaToggle ? close() : open(b.dataset.megaToggle!))));
  // Coming back with the browser's Back button: don't show the page with the menu still open.
  addEventListener('pageshow', (e) => { if (e.persisted && current) close(); });
  const hdr = $('[data-header]')!;
  if (canHover) {
    hdr.addEventListener('pointerleave', (e) => { if (e.pointerType !== 'touch') closeTimer = window.setTimeout(close, 220); });
    hdr.addEventListener('pointerenter', () => { if (current) clearTimeout(closeTimer); });
    // Fetch the menu's pictures as the pointer nears it, so the Work panel opens with them in place.
    hdr.addEventListener('pointerenter', () => $$<HTMLImageElement>('img[loading=lazy]', megaRoot).forEach((i) => { i.loading = 'eager'; }), { once: true });
  }
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && current) { const t = toggles.find((x) => x.dataset.megaToggle === current); close(); t?.focus(); }
  });
  document.addEventListener('click', (e) => { if (current && !hdr.contains(e.target as Node)) close(); });
  hdr.addEventListener('focusout', (e) => { if (current && !hdr.contains(e.relatedTarget as Node)) close(); });

  // Service spotlight preview
  const card = $('[data-preview-card]', megaRoot);
  const pvTitle = $('[data-pv-title]', megaRoot);
  const pvText = $('[data-pv-text]', megaRoot);
  const pvGo = $<HTMLAnchorElement>('[data-pv-go]', megaRoot);
  const pvMore = $<HTMLAnchorElement>('[data-pv-more]', megaRoot);
  const pvMoreLabel = $('[data-pv-more-label]', megaRoot);
  $$<HTMLAnchorElement>('[data-preview]', megaRoot).forEach((a) => {
    const show = () => {
      if (!card || !pvTitle || !pvText) return;
      pvTitle.textContent = a.dataset.title || '';
      pvText.textContent = a.dataset.blurb || '';
      // The buttons follow the item: explore this service, plus its own next step.
      if (pvGo) { pvGo.href = a.href; pvGo.textContent = `Explore ${a.dataset.short || ''}`.trim(); }
      if (pvMore && pvMoreLabel) { pvMore.href = a.dataset.moreHref || pvMore.href; pvMoreLabel.textContent = a.dataset.moreLabel || ''; }
      card.animate([{ opacity: 0.4, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'cubic-bezier(.16,1,.3,1)' });
    };
    a.addEventListener('pointerenter', show);
    a.addEventListener('focus', show);
  });
}

/* ---------- Mobile menu ---------- */
function mobileMenu() {
  const btn = $<HTMLButtonElement>('[data-burger]');
  const menu = $('[data-mobile]');
  if (!btn || !menu) return;
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    menu.hidden = !open;
    root.classList.toggle('menu-open', open);
    if (open && !reduced) {
      // Burst open from the menu button, then drop the rows in one after another.
      const b = btn.getBoundingClientRect(), mr = menu.getBoundingClientRect();
      const at = `${Math.round(b.left + b.width / 2)}px ${Math.round(b.top + b.height / 2 - mr.top)}px`;
      menu.animate([{ clipPath: `circle(0px at ${at})` }, { clipPath: `circle(150% at ${at})` }], { duration: 620, easing: 'cubic-bezier(.65,0,.35,1)' });
      $$('.mm__quick, .mm__group, .mm__link, .mm__cta', menu).forEach((el, i) =>
        el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }], { duration: 520, delay: 160 + i * 60, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }));
    }
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if ((e.target as Element).closest('a, [data-chat-open], [data-a11y-open]')) set(false); });
  // One group open at a time. Done here rather than with <details name>, which older iPhones ignore.
  const groups = $$<HTMLDetailsElement>('.mm__group', menu);
  groups.forEach((g) => {
    const head = $('summary', g);
    head?.addEventListener('click', () => {
      if (g.open) return; // this tap is closing it
      const top = head.getBoundingClientRect().top;
      groups.forEach((o) => { if (o !== g) o.open = false; });
      // A group closing above would pull the tapped heading up, maybe off screen: hold it where it was.
      menu.scrollTop += head.getBoundingClientRect().top - top;
    });
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
  matchMedia('(min-width: 961px)').addEventListener('change', (e) => e.matches && set(false));
}

/* ---------- Reveal on scroll ---------- */
function reveal() {
  const els = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduced) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach((e) => io.observe(e));
}

/* ---------- Count-up numbers ---------- */
function counters() {
  const els = $$('[data-count]');
  const run = (el: HTMLElement) => {
    const to = Number(el.dataset.count);
    if (reduced || !to) { el.textContent = (el.dataset.text || String(to)); return; }
    const dur = 1600;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(to * eased).toLocaleString();
      if (p < 1) requestAnimationFrame(step); else if (el.dataset.text) el.textContent = el.dataset.text;
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { run(en.target as HTMLElement); io.unobserve(en.target); } }), { threshold: 0.5 });
  els.forEach((e) => io.observe(e));
}

/* ---------- Pointer glow on cards ---------- */
function glow() {
  if (!matchMedia('(hover: hover)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = (e.target as Element).closest<HTMLElement>('.card--glow, [data-glow]');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - r.left}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
  }, { passive: true });
}

/* ---------- Words light up as you scroll ---------- */
function scrollWords() {
  const blocks = $$('[data-words]');
  if (!blocks.length) return;
  blocks.forEach((b) => {
    if (b.dataset.split) return;
    // Line breaks (<br>) in the source are kept between the word spans.
    const tmp = document.createElement('div');
    const lines = b.innerHTML.split(/<br\b[^>]*>/i).map((h) => { tmp.innerHTML = h; return (tmp.textContent || '').trim().split(/\s+/).filter(Boolean); });
    const words = lines.flat();
    b.innerHTML = `<span class="sr-only">${words.join(' ')}</span>` + lines.map((ln) => ln.map((w) => `<span class="sw" aria-hidden="true" data-t="${w}">${w}</span>`).join(' ')).join('<br>');
    b.dataset.split = '1';
  });
  if (reduced) { $$('.sw').forEach((s) => s.classList.add('on')); return; }
  let ticking = false;
  const update = () => {
    const vh = innerHeight;
    blocks.forEach((b) => {
      const r = b.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.2)));
      const spans = b.querySelectorAll('.sw');
      const lit = Math.round(p * spans.length);
      spans.forEach((sp, i) => {
        sp.classList.toggle('on', i < lit);
        // The few words at the reading edge are "hot": bigger and lit in fire.
        sp.classList.toggle('hot', i < lit && i >= lit - 3 && p < 1);
      });
    });
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

/* ---------- Statement "bubble" lens ----------
   Each line swells a little as it crosses the middle of the screen and shrinks and fades as it moves
   away, as if the text rolls over a glass dome. Words on a line scale together around the line's
   centre (translate + scale per word), so word spacing stays even. --bg drives the gloss highlight. */
function statementBubble() {
  const sec = $('.statement');
  if (!sec || reduced) return;
  const paras = $$('[data-words]', sec);
  type W = { el: HTMLElement; cx: number; cy: number; pcx: number; s: number };
  let words: W[] = [];
  const measure = () => {
    words = [];
    paras.forEach((p) => {
      const pcx = p.offsetLeft + p.offsetWidth / 2;
      $$('.sw', p).forEach((el) => words.push({ el, cx: el.offsetLeft + el.offsetWidth / 2, cy: el.offsetTop + el.offsetHeight / 2, pcx, s: 0 }));
    });
  };
  const host = (paras[0]?.offsetParent as HTMLElement) || sec;
  let raf = 0;
  const frame = () => {
    raf = 0;
    const r = host.getBoundingClientRect();
    if (r.bottom < -200 || r.top > innerHeight + 200) return;
    const mid = innerHeight / 2, R = innerHeight * 0.55;
    for (const w of words) {
      const d = Math.min(1, Math.abs(r.top + w.cy - mid) / R);
      const f = (Math.cos(d * Math.PI) + 1) / 2; // 1 at the centre, 0 at the edge, smooth both ways
      const sc = 0.9 + 0.23 * f;              // ~0.9 at the edges, ~1.13 at the centre
      if (Math.abs(sc - w.s) < 0.002) continue;
      w.s = sc;
      const st = w.el.style;
      st.setProperty('--bs', sc.toFixed(3));
      st.setProperty('--bx', ((w.cx - w.pcx) * (sc - 1)).toFixed(1) + 'px');
      st.setProperty('--bo', (0.45 + 0.55 * f).toFixed(3));
      st.setProperty('--bg', (f * f).toFixed(3));
    }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const remeasure = () => { measure(); words.forEach((w) => (w.s = 0)); kick(); };
  measure(); frame();
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', remeasure, { passive: true });
  document.fonts?.ready.then(remeasure);
}

/* ---------- Pinned horizontal case-study rail (desktop) ---------- */
function hscroll() {
  const sec = $('[data-hscroll]');
  if (!sec) return;
  const track = $('[data-hscroll-track]', sec)!;
  const mq = matchMedia('(prefers-reduced-motion: no-preference)');
  let ticking = false;
  // With the story hand-off, the first screen of the pinned rail is the hand-off itself; sliding starts after it.
  const lead = () => (sec.classList.contains('work--handoff') && mq.matches ? (lastH || innerHeight) : 0);
  // Phones resize the viewport as the address bar shows and hides; re-measuring then would make the page jump,
  // so only a width change or a big height change re-sizes the pinned rail.
  let lastW = 0, lastH = 0, tx = 0, tail = 0;
  // Device showcase after the rail lands: the Bedhead card zooms into a big browser window, then an iPad,
  // an iPhone and the copy arrive. q runs 0..1 over the extra pinned distance (tail).
  const dv = $('[data-devices]', sec);
  const dvDesk = dv && $<HTMLElement>('[data-dv-desk]', dv), dvSlot = dv && $<HTMLElement>('[data-dv-slot]', dv);
  const dvPad = dv && $<HTMLElement>('[data-dv-pad]', dv), dvPhone = dv && $<HTMLElement>('[data-dv-phone]', dv);
  const dvVideo = dv && $<HTMLVideoElement>('[data-dv-video]', dv);
  const dvT = dv ? $$<HTMLElement>('[data-dv-t]', dv) : [], dvB = dv ? $$<HTMLElement>('[data-dv-b]', dv) : [];
  const bhCard = $<HTMLElement>('.wc--bedhead .wc__media', sec);
  const seg = (q: number, a: number, b: number) => Math.min(1, Math.max(0, (q - a) / (b - a)));
  const io = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const oc = (t: number) => 1 - Math.pow(1 - t, 3);
  let dvPlaying = false;
  const devices = (q: number) => {
    if (!dv || !dvDesk || !dvSlot || !bhCard) return;
    sec.classList.toggle('dv-on', q > 0);
    sec.classList.toggle('dv-live', q > 0.6);
    sec.style.setProperty('--q', q.toFixed(4));
    // Zoom: the desk window flies (position: fixed) from the card's rect to its slot, then settles into the slot.
    const z = io(seg(q, 0, 0.36));
    if (q > 0 && z < 1) {
      const a = bhCard.getBoundingClientRect(), b = dvSlot.getBoundingClientRect();
      const L = (x: number, y: number) => x + (y - x) * z;
      dvDesk.classList.add('is-flying');
      Object.assign(dvDesk.style, { left: `${L(a.left, b.left)}px`, top: `${L(a.top, b.top)}px`, width: `${L(a.width, b.width)}px`, height: `${L(a.height, b.height)}px` });
    } else {
      dvDesk.classList.remove('is-flying');
      Object.assign(dvDesk.style, { left: '', top: '', width: '', height: '' });
    }
    const pa = oc(seg(q, 0.28, 0.6)), ph = oc(seg(q, 0.38, 0.7));
    if (dvPad) { dvPad.style.transform = `translate3d(${(1 - pa) * 18}vw, ${(1 - pa) * 70}vh, 0) rotate(${(1 - pa) * 10}deg)`; dvPad.style.opacity = String(Math.min(1, pa * 3)); }
    if (dvPhone) { dvPhone.style.transform = `translate3d(${(1 - ph) * -10}vw, ${(1 - ph) * 80}vh, 0) rotate(${(1 - ph) * -12}deg)`; dvPhone.style.opacity = String(Math.min(1, ph * 3)); }
    const reveal = (el: HTMLElement, t: number) => { el.style.opacity = String(t); el.style.transform = `translate3d(${(1 - t) * 40}px, 0, 0)`; };
    dvT.forEach((el, i) => reveal(el, oc(seg(q, i === dvT.length - 1 ? 0.84 : 0.52 + i * 0.05, i === dvT.length - 1 ? 0.94 : 0.68 + i * 0.05))));
    dvB.forEach((el, i) => reveal(el, oc(seg(q, 0.64 + i * 0.07, 0.78 + i * 0.07))));
    const play = q > 0 && q < 1;
    if (dvVideo && play !== dvPlaying) { dvPlaying = play; if (play) dvVideo.play().catch(() => {}); else dvVideo.pause(); }
  };
  const railSpark = () => sec.querySelector('.work__fuse .spark');
  const size = (e?: Event) => {
    if (e?.type === 'resize' && innerWidth === lastW && Math.abs(innerHeight - lastH) < 160) return;
    lastW = innerWidth; lastH = innerHeight;
    if (!mq.matches) { sec.style.height = ''; track.style.transform = ''; tx = 0; return; }
    // Slide until the last card's right edge lines up with the right arrow (or the content edge), then release.
    const last = track.lastElementChild as HTMLElement | null;
    const nextBtn = sec.querySelector<HTMLElement>('[data-hscroll-arrows] button:last-child');
    const head = sec.querySelector<HTMLElement>('.work__head') || sec;
    const endX = nextBtn && nextBtn.offsetParent ? nextBtn.getBoundingClientRect().right : head.getBoundingClientRect().right;
    // Measured from layout offsets so the hand-off's slide-in transforms on the cards don't skew it.
    const lastRight = last ? track.getBoundingClientRect().left - tx + last.offsetLeft + last.offsetWidth
      - (last.offsetParent === track ? 0 : track.offsetLeft) : 0;
    const dist = last ? Math.round(lastRight - endX) : 0;
    tail = dv ? Math.round(lastH * 1.9) : 0;
    sec.style.height = `${lastH + lead() + Math.max(0, dist) + tail}px`;
    sec.dataset.dist = String(Math.max(0, dist));
    update();
  };
  const update = () => {
    ticking = false;
    if (!mq.matches) return;
    const r = sec.getBoundingClientRect();
    const dist = Number(sec.dataset.dist || 0);
    const p = Math.min(1, Math.max(0, (-r.top - lead()) / (dist || 1)));
    tx = -p * dist;
    track.style.transform = `translate3d(${tx}px,0,0)`;
    if (tail) devices(Math.min(1, Math.max(0, (-r.top - lead() - dist) / tail)));
    sec.style.setProperty('--hp', String(p));
    railSpark()?.classList.toggle('is-out', p <= 0.002 || p >= 0.998);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  // Prev / next arrows. Pinned (desktop): the rail moves 1px per 1px of page scroll, so step the page.
  // Unpinned (tablet / phone): the rail scrolls itself.
  const rail = $('[data-hscroll-rail]', sec)!;
  const arrows = $('[data-hscroll-arrows]', sec);
  if (arrows) {
    arrows.hidden = false;
    const [prev, next] = $$<HTMLButtonElement>('button', arrows);
    const step = () => { const c = track.children[0] as HTMLElement; return c ? c.offsetWidth + 28 : innerWidth * 0.8; };
    const state = () => {
      if (mq.matches) {
        const dist = Number(sec.dataset.dist || 0), top = -sec.getBoundingClientRect().top - lead();
        prev.disabled = top <= 2; next.disabled = top >= dist - 2;
      } else {
        prev.disabled = rail.scrollLeft <= 2; next.disabled = rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 2;
      }
    };
    arrows.addEventListener('click', (e) => {
      const b = (e.target as HTMLElement).closest('button'); if (!b) return;
      const d = Number(b.dataset.dir) * step();
      if (mq.matches) {
        const start = sec.getBoundingClientRect().top + scrollY + lead(), dist = Number(sec.dataset.dist || 0);
        const target = Math.min(start + dist, Math.max(start, scrollY + d));
        scrollTo({ top: target, behavior: 'smooth' });
      } else rail.scrollBy({ left: d, behavior: 'smooth' });
    });
    addEventListener('scroll', state, { passive: true });
    rail.addEventListener('scroll', state, { passive: true });
    addEventListener('resize', state);
    state();
  }
  addEventListener('resize', size);
  mq.addEventListener('change', size);
  window.addEventListener('load', size);
  size();
}

/* ---------- Story -> case study hand-off (desktop) ----------
   The rail section is pulled up under the story's last two screens (CSS margin-top: -200vh), so for one
   screen of scroll both are pinned on top of each other. Over that screen the story text crossfades into the
   "Brands Blowing Up!" heading, a fixed "flyer" copy of the Elvaé Sleep browser frame shrinks into the first
   card's spot, and the other cards slide in from the right to meet it. Then the rail slides on with the
   scroll. Phones, tablets and reduced motion skip all of it (the CSS only applies on desktop). */
function flight() {
  const story = $('[data-story]');
  const work = $('[data-hscroll]');
  if (!story || !work || !work.classList.contains('work--handoff')) return;
  const frame = $('.sf', story);
  const srcImg = $<HTMLImageElement>('.sf__after img', story);
  const media = $('.wc:first-child .wc__media', work);
  if (!frame || !srcImg || !media) return;
  const mq = matchMedia('(prefers-reduced-motion: no-preference)');
  const fly = document.createElement('div');
  fly.className = 'flyer';
  fly.setAttribute('aria-hidden', 'true');
  fly.innerHTML = '<div class="flyer__chrome"><i></i><i></i><i></i><span></span></div><div class="flyer__view"><img alt="" decoding="async"></div>';
  fly.querySelector('.flyer__chrome span')!.textContent = $('.sf__u2', story)?.textContent || '';
  document.body.append(fly);
  const chrome = fly.firstElementChild as HTMLElement;
  const img = fly.querySelector('img')!;
  const CH = 34;
  let raf = 0, on = false;
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const reset = () => {
    fly.classList.remove('is-on'); on = false;
    story.classList.remove('is-handoff', 'is-flown'); work.classList.remove('fly-wait', 'fly-pre');
  };
  const update = () => {
    raf = 0;
    if (!mq.matches) return reset();
    const vh = innerHeight;
    const top = work.getBoundingClientRect().top;
    const t = Math.max(0, Math.min(1, -top / vh)), e = ease(t);
    story.classList.toggle('is-handoff', top < vh * 0.5);
    story.classList.toggle('is-flown', t > 0);
    work.classList.toggle('fly-pre', top > 0);
    work.classList.toggle('fly-wait', t < 1);
    story.style.setProperty('--h', t.toFixed(4));
    work.style.setProperty('--h', t.toFixed(4));
    work.style.setProperty('--he', e.toFixed(4));
    if (!(t > 0 && t < 1)) { if (on) { fly.classList.remove('is-on'); on = false; } return; }
    if (!on) {
      img.src = srcImg.currentSrc || srcImg.src;
      const ti = media.querySelector('img'); if (ti) { ti.loading = 'eager'; img.style.objectPosition = getComputedStyle(ti).objectPosition; }
      fly.classList.add('is-on'); on = true;
    }
    const a = frame.getBoundingClientRect(), b = media.getBoundingClientRect();
    fly.style.width = `${lerp(a.width, b.width, e)}px`;
    fly.style.height = `${lerp(a.height, b.height, e)}px`;
    fly.style.transform = `translate3d(${lerp(a.left, b.left, e)}px, ${lerp(a.top, b.top, e)}px, 0)`;
    fly.style.borderRadius = `${lerp(14, 28, e)}px`;
    fly.style.boxShadow = `0 40px 80px -40px rgba(0,0,0,.8), 0 0 ${90 * (1 - e)}px ${6 * (1 - e)}px rgba(255,90,20,${0.45 * (1 - e)})`;
    const ch = CH * (1 - Math.min(1, e * 1.4));
    chrome.style.height = `${ch}px`;
    chrome.style.opacity = String(ch / CH);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  mq.addEventListener('change', kick);
  update();
}

/* ---------- "From spark to wildfire": the fire line burns through the steps with the scroll ----------
   The line is laid between the first and last step icons (across on desktop, down on phones), filled by
   scroll position, and each step lights up as the flame reaches its icon. Reduced motion: all lit, no line. */
function processLine() {
  const proc = $('[data-proc]');
  if (!proc || reduced) return;
  const line = $('.proc__line', proc)!;
  const pin = $('[data-proc-pin]');
  const steps = $$('.proc__step', proc);
  const nodes = steps.map((s) => $('.proc__node', s)!);
  if (nodes.length < 2) return;
  let vertical = false, a0 = 0, len = 1, raf = 0;
  const layout = () => {
    const r = proc.getBoundingClientRect();
    const f = nodes[0].getBoundingClientRect(), l = nodes[nodes.length - 1].getBoundingClientRect();
    vertical = Math.abs(l.top - f.top) > Math.abs(l.left - f.left);
    proc.classList.toggle('proc--v', vertical);
    const fx = f.left + f.width / 2 - r.left, fy = f.top + f.height / 2 - r.top;
    const lx = l.left + l.width / 2 - r.left, ly = l.top + l.height / 2 - r.top;
    Object.assign(line.style, vertical
      ? { left: `${fx - 2}px`, top: `${fy}px`, width: '4px', height: `${ly - fy}px` }
      : { left: `${fx}px`, top: `${fy - 2}px`, width: `${lx - fx}px`, height: '4px' });
    a0 = vertical ? fy : fx; len = Math.max(1, vertical ? ly - fy : lx - fx);
    return r;
  };
  // Laid out every frame while in view, so the line stays centred on the icons while the steps reveal.
  const update = () => {
    raf = 0;
    const r = layout(), vh = innerHeight;
    // Across: burns over ~45% of a screen of scroll once the steps are well in view. Down: the flame follows a point 60% down the screen.
    // Pinned (desktop): the fuse burns across the pinned screen's scroll. Otherwise: across, over ~half a screen of
    // scroll once the steps are in view; down (phones), the flame follows a point 60% down the screen.
    const pr = pin?.getBoundingClientRect();
    const pinned = !!pin && getComputedStyle(pin.firstElementChild as Element).position === 'sticky';
    const p = pinned ? ((-pr!.top / Math.max(1, pr!.height - vh)) - 0.06) / 0.84
      : vertical ? (vh * 0.6 - (r.top + a0)) / len : (vh * 0.78 - r.top) / (vh * 0.5);
    const pp = Math.max(0, Math.min(1, p));
    proc.style.setProperty('--pp', pp.toFixed(4));
    proc.classList.toggle('is-burning', pp > 0 && pp < 1);
    proc.style.setProperty('--heat', (pp * pp).toFixed(3));
    proc.classList.toggle('is-done', pp >= 1);
    const end = a0 + pp * len;
    nodes.forEach((n, i) => {
      const b = n.getBoundingClientRect();
      const c = vertical ? b.top + b.height / 2 - r.top : b.left + b.width / 2 - r.left;
      steps[i].classList.toggle('is-lit', c <= end + 2);
    });
    // The step the flame last reached (phones show only this one's details).
    const cur = Math.max(0, steps.reduce((k, st, i) => (st.classList.contains('is-lit') ? i : k), 0));
    steps.forEach((st, i) => st.classList.toggle('is-current', i === cur));
    // Who pops up (ProcessCrew.astro): nobody until the section is in view.
    proc.dataset.step = r.top < vh * 0.75 ? String(cur + 1) : '0';
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(update); };
  proc.classList.add('is-live');
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { kick(); addEventListener('scroll', kick, { passive: true }); } else removeEventListener('scroll', kick);
  }, { rootMargin: '20% 0px' }).observe(proc);
  addEventListener('resize', kick);
  steps.forEach((s) => s.addEventListener('transitionend', kick));
  update();
}

/* ---------- Phones: light up the service row nearest the middle of the screen ---------- */
function svcHot() {
  const rows = $$('.svc');
  if (!rows.length || reduced || !matchMedia('(max-width: 760px)').matches) return;
  const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('is-hot', e.isIntersecting)), { rootMargin: '-40% 0px -40% 0px' });
  rows.forEach((r) => io.observe(r));
}

/* ---------- Ember particles (hero canvas) ----------
   Cheap by design: one pre-rendered glow sprite (no per-frame shadowBlur), ~30fps,
   fewer particles on small or low-power devices, paused when off-screen or hidden. */
function embers() {
  const canvas = $<HTMLCanvasElement>('[data-embers]');
  if (!canvas || reduced) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const small = innerWidth < 700;
  const lowPower = (navigator.hardwareConcurrency || 4) <= 4;
  const count = small ? (lowPower ? 16 : 24) : lowPower ? 36 : 56;
  const dpr = Math.min(devicePixelRatio || 1, small ? 1.5 : 2);
  // Glow sprite, drawn once.
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const sg = sprite.getContext('2d')!;
  const grad = sg.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, 'rgba(255,236,170,1)');
  grad.addColorStop(0.25, 'rgba(255,150,40,.9)');
  grad.addColorStop(0.6, 'rgba(255,70,20,.25)');
  grad.addColorStop(1, 'rgba(255,60,20,0)');
  sg.fillStyle = grad; sg.fillRect(0, 0, 32, 32);

  let w = 0, h = 0, raf = 0, visible = true, last = 0;
  type P = { x: number; y: number; s: number; vy: number; vx: number; life: number; max: number; ph: number };
  const ps: P[] = [];
  const spawn = (o: P = {} as P): P => {
    o.x = Math.random() * w; o.y = h + Math.random() * 40; o.s = Math.random() * 10 + 5;
    o.vy = -(Math.random() * 0.9 + 0.45); o.vx = (Math.random() - 0.5) * 0.35; o.life = 0; o.max = 220 + Math.random() * 300; o.ph = Math.random() * 6;
    return o;
  };
  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  let mx = -9999, my = -9999;
  canvas.parentElement?.addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
  const tick = (t: number) => {
    raf = requestAnimationFrame(tick);
    if (t - last < 32) return; // ~30fps is plenty for drifting embers
    const step = Math.min(3, (t - last) / 16.7);
    last = t;
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'lighter';
    for (const p of ps) {
      p.life += step;
      const dx = p.x - mx, dy = p.y - my;
      if (dx * dx + dy * dy < 12000) { p.vx += dx / 7000; p.vy += dy / 7000; }
      p.x += (p.vx + Math.sin(p.life / 30 + p.ph) * 0.3) * step; p.y += p.vy * step;
      ctx.globalAlpha = Math.max(0, Math.sin((p.life / p.max) * Math.PI));
      ctx.drawImage(sprite, p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      if (p.life > p.max || p.y < -20) spawn(p);
    }
    ctx.globalAlpha = 1;
  };
  const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  resize();
  for (let i = 0; i < count; i++) { const p = spawn(); p.y = Math.random() * h; p.life = Math.random() * p.max; ps.push(p); }
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? start() : stop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  addEventListener('resize', resize, { passive: true });
  start();
}

/* ---------- Range sliders paint their fill ---------- */
function ranges() {
  const paint = (r: HTMLInputElement) => {
    const p = ((Number(r.value) - Number(r.min)) / (Number(r.max) - Number(r.min))) * 100;
    r.style.setProperty('--p', `${p}%`);
  };
  $$<HTMLInputElement>('input[type=range]').forEach((r) => { paint(r); r.addEventListener('input', () => paint(r)); });
}

/* ---------- YouTube facade: load the player only on click ---------- */
function liteYT() {
  $$('lite-yt').forEach((el) => {
    const a = el.querySelector('a');
    a?.addEventListener('click', (e) => {
      e.preventDefault();
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${el.dataset.id}?autoplay=1&rel=0`;
      f.title = el.dataset.title || 'YouTube video';
      f.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
      f.allowFullscreen = true;
      el.replaceChildren(f);
    });
  });
}

/* ---------- Magnetic buttons ---------- */
/* ---------- Hero phoenix: tilts toward the cursor, lifts away on scroll ---------- */
function phoenix() {
  const hero = $('[data-hero]'), bird = $('[data-phoenix]');
  if (!hero || !bird || reduced) return;
  // The logo stays still; a warm light follows the cursor across it (--lpx/--lpy: the light's spot in % of the
  // logo box; --ldx/--ldy: its direction from the logo's centre, -1 to 1, for the shadow and the hot side).
  // Without a cursor (phones) the light drifts slowly on its own.
  // The same light also plays over the hero copy (--cx/--cy: % of .hero__copylight's box).
  const copy = $('.hero__copylight', hero);
  let raf = 0, sy = 0, tx = 30, ty = 22, x = 30, y = 22, on = true;
  let ctx = 30, cty = 30, cx = 30, cy = 30;
  const fine = matchMedia('(pointer: fine)').matches;
  let pointer = false;
  const t0 = performance.now();
  const tick = (now: number) => {
    raf = 0;
    if (root.classList.contains('mega-open')) { raf = requestAnimationFrame(tick); return; } // hold still behind the menu
    if (!pointer) {
      const t = (now - t0) / 1000;
      tx = 50 + Math.sin(t * 0.33) * 42; ty = 40 + Math.sin(t * 0.21 + 1.2) * 30;
      ctx = 50 + Math.sin(t * 0.27 + .6) * 46; cty = 45 + Math.sin(t * 0.19 + 2.1) * 40;
    }
    x += (tx - x) * 0.09; y += (ty - y) * 0.09;
    cx += (ctx - cx) * 0.09; cy += (cty - cy) * 0.09;
    if (copy) { copy.style.setProperty('--cx', `${cx.toFixed(1)}%`); copy.style.setProperty('--cy', `${cy.toFixed(1)}%`); }
    const dx = Math.max(-1, Math.min(1, (x - 50) / 60)), dy = Math.max(-1, Math.min(1, (y - 50) / 60));
    bird.style.setProperty('--lpx', `${x.toFixed(1)}%`);
    bird.style.setProperty('--lpy', `${y.toFixed(1)}%`);
    bird.style.setProperty('--ldx', dx.toFixed(3));
    bird.style.setProperty('--ldy', dy.toFixed(3));
    bird.style.setProperty('--sy', sy.toFixed(3));
    if (on && (!pointer || Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1 || Math.abs(ctx - cx) > 0.1 || Math.abs(cty - cy) > 0.1)) raf = requestAnimationFrame(tick);
  };
  const queue = () => { if (!raf && on) raf = requestAnimationFrame(tick); };
  if (fine) {
    hero.addEventListener('pointermove', (e) => {
      const r = bird.getBoundingClientRect();
      pointer = true;
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
      if (copy) { const c = copy.getBoundingClientRect(); ctx = ((e.clientX - c.left) / c.width) * 100; cty = ((e.clientY - c.top) / c.height) * 100; }
      queue();
    });
    hero.addEventListener('pointerleave', () => { pointer = false; queue(); });
  }
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) queue(); }).observe(hero);
  addEventListener('scroll', () => { sy = Math.min(1, Math.max(0, scrollY / (hero.offsetHeight || 1))); queue(); }, { passive: true });
  queue();
}

/* ---------- Snap: leaving the hero downward settles the selling-points strip right under the menu ---------- */
function uspSnap() {
  const strip = $('.usp');
  const hero = $('[data-hero]');
  if (!strip || !hero) return;
  let lastY = scrollY, dir = 0, timer = 0, snapping = false;
  const headerH = () => parseFloat(getComputedStyle(root).getPropertyValue('--header-h')) || 72;
  const settle = () => {
    if (snapping || dir <= 0 || root.classList.contains('intro')) return;
    const top = strip.getBoundingClientRect().top - headerH();
    // Only between the bottom of the hero's first glance and the strip reaching the menu.
    if (top > 4 && top < innerHeight * 0.8) {
      snapping = true;
      window.scrollTo({ top: scrollY + top, behavior: reduced ? 'auto' : 'smooth' });
      window.setTimeout(() => { snapping = false; }, 700);
    }
  };
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - lastY) > 1) dir = Math.sign(y - lastY);
    lastY = y;
    clearTimeout(timer);
    timer = window.setTimeout(settle, 140);
  }, { passive: true });
}

function magnetic() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

// Case study cards: play a scroll-through of the site while the pointer is over the card. In the home page rail,
// the leading card (the leftmost one in full view) also plays on its own once it has landed, and hovering another
// card hands the turn to that one, so only one clip runs at a time.
// Desktop pointers only; each video file is only requested the first time its card plays.
function caseVideos() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if ((navigator as any).connection?.saveData) return;
  const timers = new WeakMap<HTMLVideoElement, number>();
  const load = (v: HTMLVideoElement) => {
    if (v.dataset.loaded) return;
    v.dataset.loaded = '1';
    const webm = v.canPlayType('video/webm; codecs="vp9"') ? v.dataset.webm : '';
    v.src = webm || v.dataset.mp4 || '';
  };
  const start = (v: HTMLVideoElement) => {
    load(v);
    clearTimeout(timers.get(v));
    v.currentTime = 0;
    const p = v.play();
    const on = () => { if (!v.paused) v.classList.add('is-on'); };
    if (v.readyState >= 2) on(); else v.addEventListener('playing', on, { once: true });
    p?.catch(() => {});
  };
  const stop = (v: HTMLVideoElement) => {
    v.classList.remove('is-on');
    clearTimeout(timers.get(v));
    timers.set(v, window.setTimeout(() => v.pause(), 450));
  };
  const rail = $('[data-hscroll]');
  const railCards = rail ? $$('.wc', rail) : [];
  let hovered: HTMLVideoElement | null = null; // rail card under the pointer
  let current: HTMLVideoElement | null = null; // rail card playing now
  let raf = 0;
  const pick = () => {
    raf = 0;
    let next: HTMLVideoElement | null = null;
    const r = rail!.getBoundingClientRect();
    // Wait for the story's hand-off to land the first card, and stop once the rail is mostly off screen.
    const ready = !rail!.classList.contains('fly-wait') && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.6
      && !document.documentElement.classList.contains('a11y-motion');
    if (ready) {
      const lead = railCards.find((c) => { const b = c.getBoundingClientRect(); return b.left > -b.width * 0.35; });
      const b = lead?.getBoundingClientRect();
      const auto = b && b.right <= innerWidth + 1 && b.top < innerHeight * 0.75 && b.bottom > innerHeight * 0.25
        ? $<HTMLVideoElement>('[data-case-video]', lead) : null;
      next = hovered || auto;
    }
    if (next === current) return;
    if (current) stop(current);
    current = next;
    if (current) start(current);
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(pick); };
  $$<HTMLVideoElement>('[data-case-video]').forEach((v) => {
    const card = v.closest<HTMLElement>('a, [data-case]') || v.parentElement!;
    const inRail = !!rail?.contains(v);
    card.addEventListener('pointerenter', () => { if (inRail) { hovered = v; kick(); } else start(v); });
    card.addEventListener('pointerleave', () => { if (inRail) { if (hovered === v) hovered = null; kick(); } else stop(v); });
  });
  if (rail) {
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', kick);
    kick();
  }
}

// Client logo wall: one random slot at a time cross-fades to a logo that isn't showing. Runs only on screen.
function logoWall() {
  const wall = $('[data-logo-wall]');
  if (!wall || reduced) return;
  type Logo = { src: string; alt: string; w: number; h: number };
  const pool: Logo[] = JSON.parse(wall.dataset.logos || '[]');
  const slots = $$('.lw__slot', wall);
  let timer = 0, last = -1;
  const tick = () => {
    const visible = slots.filter((s) => s.offsetParent !== null);
    const showing = new Set(visible.map((s) => s.querySelector('img:not(.is-out)')?.getAttribute('alt')));
    const options = pool.filter((l) => !showing.has(l.alt));
    if (!options.length || !visible.length) return;
    let i = Math.floor(Math.random() * visible.length);
    if (i === last && visible.length > 1) i = (i + 1) % visible.length;
    last = i;
    const slot = visible[i];
    const next = options[Math.floor(Math.random() * options.length)];
    const old = slot.querySelector('img:not(.is-out)');
    const img = new Image(next.w, next.h);
    img.alt = next.alt; img.decoding = 'async';
    img.style.cssText = `width:${next.w}px;height:${next.h}px`;
    img.className = 'is-in';
    img.onload = () => {
      slot.appendChild(img);
      requestAnimationFrame(() => requestAnimationFrame(() => img.classList.remove('is-in')));
      old?.classList.add('is-out');
      window.setTimeout(() => old?.remove(), 1300);
    };
    img.src = next.src;
  };
  new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting) timer = window.setInterval(tick, 1700);
  }).observe(wall);
}

// Menu bar: the hovered or open item grows a liquid "tab" that flows down into the dropdown panel,
// with flared, melting curves where it meets it. The tab slides between items on a spring and
// stretches, leans and widens its flares while it moves, then settles like a liquid.
function navTab() {
  const nav = $('[data-goo-nav]');
  const svg = $<SVGSVGElement>('[data-tab]');
  if (!nav || !svg || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const path = svg.querySelector<SVGPathElement>('.hdr__tab-fill')!;
  const edge = svg.querySelector<SVGPathElement>('.hdr__tab-edge')!;
  const clip = svg.querySelector<SVGPathElement>('.hdr__tab-clip')!;
  const items = $$('.hdr__trigger, .hdr__link', nav);
  nav.classList.add('has-tab');
  const OFF = 40; // the svg starts 40px left of the nav
  let x = 0, v = 0, w = 0, vw = 0, tx = 0, tw = 0, raf = 0, shown = false, wob = 0, wobV = 0;
  const target = (el: HTMLElement) => {
    const n = nav.getBoundingClientRect(), r = el.getBoundingClientRect();
    tx = r.left - n.left + OFF - 4; tw = r.width + 8;
  };
  const draw = () => {
    const H = svg.clientHeight;
    const R = 16 + Math.min(Math.abs(v) * 0.3, 6);        // flare radius grows with speed
    const rr = 18;                                          // top corner radius
    const lean = Math.max(-3.5, Math.min(3.5, v * 0.25));      // the top trails behind the base
    const L = x, Rt = x + w, tl = L - lean, tr = Rt - lean;
    const d = [
      'M', L - R, H,
      'C', L - R * 0.35, H, L, H - R * 0.35, L, H - R,
      'L', tl, rr,
      'Q', tl, 0, tl + rr, 0,
      'C', tl + w * 0.33, -wob, tr - w * 0.33, -wob, tr - rr, 0,
      'Q', tr, 0, tr, rr,
      'L', Rt, H - R,
      'C', Rt, H - R * 0.35, Rt + R * 0.35, H, Rt + R, H,
    ].map((n) => (typeof n === 'number' ? n.toFixed(1) : n)).join(' ');
    path.setAttribute('d', d + ' Z');
    clip.setAttribute('d', d + ' Z');
    // The fire outline runs the full width of the screen along the bar's bottom edge and rises into the tab.
    const sl = svg.getBoundingClientRect().left;
    edge.setAttribute('d', `M${(-sl).toFixed(1)} ${H} L` + d.slice(1) + ` L${(innerWidth - sl).toFixed(1)} ${H}`);
  };
  const tick = () => {
    if (reduced) { x = tx; w = tw; v = 0; wob = 0; }
    else {
      v = (v + (tx - x) * 0.14) * 0.62; x += v;
      vw = (vw + (tw - w) * 0.16) * 0.62; w += vw;
      // The top edge swells while moving and jiggles back when it stops.
      wobV = (wobV + (Math.min(Math.abs(v) * 0.175, 2.5) - wob) * 0.2) * 0.65; wob += wobV;
    }
    draw();
    const moving = Math.abs(v) > 0.03 || Math.abs(tx - x) > 0.2 || Math.abs(vw) > 0.03 || Math.abs(wob) > 0.05;
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('resize', () => shown && draw(), { passive: true });
  const mark = (el: HTMLElement | null) => items.forEach((t) => t.classList.toggle('is-tab', t === el));
  const showAt = (el: HTMLElement) => {
    target(el);
    mark(el);
    if (!shown) { x = tx; w = tw; v = 0; wob = 0; shown = true; draw(); svg.classList.add('is-on'); }
    kick();
  };
  const hide = () => { shown = false; svg.classList.remove('is-on'); mark(null); };
  const expanded = () => items.find((t) => t.classList.contains('is-open'));
  items.forEach((el) => {
    el.addEventListener('pointerenter', () => showAt(el));
    el.addEventListener('focus', () => showAt(el));
    el.parentElement?.querySelector('[data-mega-toggle]')?.addEventListener('focus', () => showAt(el));
  });
  nav.addEventListener('pointerleave', () => { const o = expanded(); if (o) showAt(o); else hide(); });
  // Follow the mega menu: stay on the open item, and leave when it closes.
  new MutationObserver(() => {
    const o = expanded();
    if (o) showAt(o); else if (!nav.matches(':hover')) hide();
  }).observe(nav, { attributes: true, subtree: true, attributeFilter: ['aria-expanded'] });
}

/* ---------- Home calculator tabs ----------
   Same liquid tab as the mega menu: a fire-gradient tab that slides (with a little lean and wobble) to the
   selected calculator and flares into a fire line along the bottom of the tab bar. Panels swap in place. */
function calcTabs() {
  const box = $('[data-ctabs]');
  if (!box) return;
  const track = $('.ctabs__track', box)!;
  const svg = $<SVGSVGElement>('[data-ctab-svg]', box)!;
  const fill = svg.querySelector<SVGPathElement>('.ctabs__fill')!;
  const edge = svg.querySelector<SVGPathElement>('.ctabs__edge')!;
  const tabs = $$<HTMLButtonElement>('[role="tab"]', box);
  const full = $<HTMLAnchorElement>('[data-ctab-full]', box);
  const fullLabel = $('[data-ctab-full-label]', box);
  if (reduced) svg.querySelector('animateTransform')?.remove();
  box.classList.add('is-live');
  let x = 0, v = 0, w = 0, vw = 0, tx = 0, tw = 0, raf = 0, wob = 0, wobV = 0, drawn = false;
  let cur = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
  if (cur < 0) cur = 0;
  const target = () => { const t = tabs[cur]; tx = t.offsetLeft; tw = t.offsetWidth; };
  const draw = () => {
    const H = svg.clientHeight, W = svg.clientWidth;
    const R = 14 + Math.min(Math.abs(v) * 0.3, 6);
    const rr = 16;
    const lean = Math.max(-3.5, Math.min(3.5, v * 0.25));
    const L = x, Rt = x + w, tl = L - lean, tr = Rt - lean;
    const d = [
      'M', L - R, H,
      'C', L - R * 0.35, H, L, H - R * 0.35, L, H - R,
      'L', tl, rr,
      'Q', tl, 0, tl + rr, 0,
      'C', tl + w * 0.33, -wob, tr - w * 0.33, -wob, tr - rr, 0,
      'Q', tr, 0, tr, rr,
      'L', Rt, H - R,
      'C', Rt, H - R * 0.35, Rt + R * 0.35, H, Rt + R, H,
    ].map((n) => (typeof n === 'number' ? n.toFixed(1) : n)).join(' ');
    fill.setAttribute('d', d + ' Z');
    // The fire line runs the width of the card along the bottom of the bar and rises into the tab.
    const pad = track.offsetLeft + 40;
    edge.setAttribute('d', `M${(-pad).toFixed(1)} ${H} L` + d.slice(1) + ` L${(Math.max(W, track.scrollWidth) + pad).toFixed(1)} ${H}`);
  };
  const tick = () => {
    if (reduced || !drawn) { x = tx; w = tw; v = 0; wob = 0; drawn = true; }
    else {
      v = (v + (tx - x) * 0.14) * 0.62; x += v;
      vw = (vw + (tw - w) * 0.16) * 0.62; w += vw;
      wobV = (wobV + (Math.min(Math.abs(v) * 0.175, 2.5) - wob) * 0.2) * 0.65; wob += wobV;
    }
    draw();
    const moving = Math.abs(v) > 0.03 || Math.abs(tx - x) > 0.2 || Math.abs(vw) > 0.03 || Math.abs(wob) > 0.05;
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => { target(); if (!raf) raf = requestAnimationFrame(tick); };
  const select = (i: number, focus = false) => {
    if (i === cur) return;
    cur = i;
    tabs.forEach((t, j) => {
      const on = j === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls')!)!;
      panel.hidden = !on;
      if (on) { panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in'); }
    });
    const t = tabs[i];
    if (full) { full.href = t.dataset.full!; if (fullLabel) fullLabel.textContent = t.dataset.fullLabel!; }
    if (focus) t.focus();
    // Keep the chosen tab in view when the bar scrolls sideways on a phone.
    const bar = track.parentElement!;
    const l = t.offsetLeft - 24, r = t.offsetLeft + t.offsetWidth + 24;
    if (l < bar.scrollLeft || r > bar.scrollLeft + bar.clientWidth) bar.scrollTo({ left: l, behavior: reduced ? 'auto' : 'smooth' });
    // The page may have moved under the reader if the new panel is shorter; keep the tabs on screen.
    const top = box.getBoundingClientRect().top;
    if (top < 0) scrollTo({ top: scrollY + top - 90, behavior: reduced ? 'auto' : 'smooth' });
    kick();
  };
  tabs.forEach((t, i) => t.addEventListener('click', () => select(i)));
  const bar = track.parentElement!;
  const ends = () => bar.classList.toggle('is-end', bar.scrollLeft >= bar.scrollWidth - bar.clientWidth - 4);
  bar.addEventListener('scroll', ends, { passive: true });
  addEventListener('resize', ends, { passive: true });
  ends();
  track.addEventListener('keydown', (e) => {
    const k = (e as KeyboardEvent).key;
    const n = k === 'ArrowRight' ? cur + 1 : k === 'ArrowLeft' ? cur - 1 : k === 'Home' ? 0 : k === 'End' ? tabs.length - 1 : -1;
    if (n === -1 && k !== 'ArrowLeft') return;
    e.preventDefault();
    select((n + tabs.length) % tabs.length, true);
  });
  // The gradient drifts only while the card is on screen.
  svg.pauseAnimations();
  new IntersectionObserver(([en]) => (en.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations())).observe(box);
  addEventListener('resize', () => { target(); x = tx; w = tw; draw(); }, { passive: true });
  document.fonts?.ready.then(() => { target(); x = tx; w = tw; draw(); });
  kick();
}

/* ---------- "Why we exist" torch ----------
   On a mouse, the words within reach of the cursor catch fire, hottest under it. */
function statementTorch() {
  const sec = $('.statement');
  if (!sec || reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  let words: { el: HTMLElement; x: number; y: number; h: number }[] = [];
  let mx = 0, my = 0, raf = 0, inside = false;
  const measure = () => {
    words = $$('.sw', sec).map((el) => { const r = el.getBoundingClientRect(); return { el, x: r.left + r.width / 2, y: r.top + r.height / 2 + scrollY, h: 0 }; });
  };
  const frame = () => {
    raf = 0;
    const R = Math.max(160, innerWidth * 0.16);
    for (const w of words) {
      const d = Math.hypot(w.x - mx, w.y - (my + scrollY));
      const h = inside ? Math.max(0, 1 - d / R) ** 1.6 : 0;
      if (Math.abs(h - w.h) > 0.01) { w.h = h; w.el.style.setProperty('--h', h.toFixed(3)); }
    }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  sec.addEventListener('pointerenter', () => { measure(); inside = true; });
  sec.addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; kick(); });
  sec.addEventListener('pointerleave', () => { inside = false; kick(); });
  addEventListener('scroll', () => { if (inside) kick(); }, { passive: true });
  addEventListener('resize', () => { if (inside) measure(); }, { passive: true });
}

/* ---------- Calculator steps ----------
   A calculator form with more than four inputs becomes a short multi-step flow: a few questions at a time,
   a fuse progress bar, Back / Next step. Every input stays in the form, so the results keep updating live.
   A "kicker" heading inside the form starts a new step and becomes its title; otherwise steps hold three inputs. */
function calcSteps() {
  $$('.calc__form').forEach((form) => {
    if (form.dataset.stepped) return;
    const kids = Array.from(form.children) as HTMLElement[];
    const inputs = kids.filter((k) => k.matches('.field, fieldset'));
    if (inputs.length <= 4) return;
    form.dataset.stepped = '1';
    const hasHeads = kids.some((k) => k.matches('.kicker'));
    const groups: { title: string; els: HTMLElement[] }[] = [];
    for (const k of kids) {
      if (k.matches('.kicker')) { groups.push({ title: k.textContent || '', els: [] }); k.remove(); continue; }
      let g = groups[groups.length - 1];
      if (!g || (!hasHeads && g.els.length >= 3)) { g = { title: '', els: [] }; groups.push(g); }
      g.els.push(k);
    }
    const n = groups.length;
    const head = document.createElement('div');
    head.className = 'cstep__head';
    head.innerHTML = `<p class="cstep__count" aria-live="polite"></p><div class="cstep__bar fuse" aria-hidden="true"><i data-spark></i></div>`;
    const steps = groups.map((g, i) => {
      const d = document.createElement('div');
      d.className = 'cstep';
      d.setAttribute('role', 'group');
      d.setAttribute('aria-label', `Step ${i + 1} of ${n}`);
      if (g.title) { const t = document.createElement('p'); t.className = 'kicker cstep__title'; t.textContent = g.title; d.append(t); }
      d.append(...g.els);
      return d;
    });
    const nav = document.createElement('div');
    nav.className = 'cstep__nav';
    nav.innerHTML = `<button type="button" class="btn btn--ghost btn--sm" data-back>Back</button><button type="button" class="btn btn--fire btn--sm" data-next>Next step</button><button type="button" class="btn btn--fire btn--sm" data-results>See my results</button>`;
    form.replaceChildren(head, ...steps, nav);
    sparks(head);
    const count = head.querySelector('.cstep__count')!;
    const fill = head.querySelector<HTMLElement>('.cstep__bar i')!;
    const back = nav.querySelector<HTMLButtonElement>('[data-back]')!;
    const next = nav.querySelector<HTMLButtonElement>('[data-next]')!;
    const res = nav.querySelector<HTMLButtonElement>('[data-results]')!;
    const results = form.closest('.calc')?.querySelector<HTMLElement>('.calc__res');
    let cur = 0;
    const show = (i: number, focus = false) => {
      cur = Math.max(0, Math.min(n - 1, i));
      steps.forEach((st, j) => { st.hidden = j !== cur; });
      steps[cur].classList.remove('is-in'); void steps[cur].offsetWidth; steps[cur].classList.add('is-in');
      count.textContent = `Step ${cur + 1} of ${n}`;
      fill.style.width = `${((cur + 1) / n) * 100}%`;
      fill.querySelector('.spark')?.classList.toggle('is-out', cur === n - 1);
      back.hidden = cur === 0;
      next.hidden = cur === n - 1;
      // On the last step, phones get a jump down to the results (on wide screens they sit right beside the form).
      res.hidden = cur !== n - 1;
      if (focus) $$('input, select, textarea', steps[cur]).find((el) => el.getClientRects().length)?.focus({ preventScroll: true });
      // If the top of the form scrolled away, bring it back so the new questions start in view.
      const top = form.getBoundingClientRect().top;
      if (focus && top < 70) scrollTo({ top: scrollY + top - 100, behavior: reduced ? 'auto' : 'smooth' });
    };
    back.addEventListener('click', () => show(cur - 1, true));
    next.addEventListener('click', () => show(cur + 1, true));
    res.addEventListener('click', () => results?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }));
    show(0);
  });
}

dropdowns(); // before the steps, so each step can focus its first visible field
calcSteps();
sparks();
intro();
header();
uspSnap();
mega();
mobileMenu();
reveal();
counters();
glow();
taglineHover();
scrollWords();
statementTorch(); statementBubble();
hscroll();
flight();
processLine();
svcHot();
ranges();
liteYT();
magnetic();
caseVideos();
navTab();
calcTabs();
logoWall();
phoenix();
if (!root.classList.contains('intro')) heroBrandonPeek();
const idle = (window as any).requestIdleCallback || ((cb: () => void) => setTimeout(cb, 200));
addEventListener('load', () => idle(embers), { once: true });
