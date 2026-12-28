// Austin Custom Pools: page behaviour. No framework. The two 3D pieces load only when they are needed.
const BASE = new URL('.', import.meta.url);
const V = new URL(import.meta.url).search;
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

// Returns stop(), which takes everything down again. Used when the element is removed.
export function start(root, host = null) {
  const bye = new AbortController(), off = [], listen = (t, f, o = {}) => window.addEventListener(t, f, { signal: bye.signal, ...o });
  const $ = (s, e = root) => e.querySelector(s), $$ = (s, e = root) => [...e.querySelectorAll(s)];
  root.classList.add('js');
  const ticks = []; let queued = false;
  const tick = () => { queued = false; const y = scrollY, h = innerHeight; ticks.forEach((f) => f(y, h)); };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  listen('scroll', ask, { passive: true }); listen('resize', ask, { passive: true });
  const prog = (el) => { const b = el.getBoundingClientRect(), d = b.height - innerHeight; return d > 0 ? clamp(-b.top / d) : 0; };
  const near = (el, m = 200) => { const b = el.getBoundingClientRect(); return b.bottom > -m && b.top < innerHeight + m; };

  // smooth wheel scrolling on desktop only; phones keep their own
  let lenis = null;
  if (!RM && matchMedia('(pointer:fine)').matches) {
    import('./vendor/lenis.mjs').then(({ default: Lenis }) => {
      lenis = new Lenis({ lerp: .115, wheelMultiplier: .95, prevent: (n) => n.closest?.('.mega,.drawer,dialog,.dz .dp,.dsv') });
      if (bye.signal.aborted) return lenis.destroy(); const r = (t) => { if (bye.signal.aborted) return; lenis.raf(t); requestAnimationFrame(r); }; requestAnimationFrame(r); off.push(() => lenis.destroy());
    }).catch(() => {});
  }
  const go = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.5 }) : scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' }));
  root.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return; const t = a.hash.length > 1 && $(a.hash); if (!t) return;
    e.preventDefault(); closeAll(); go(t.getBoundingClientRect().top + scrollY - (t.dataset.off | 0)); t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true });
  });

  // ---- header and mega menu
  const hd = $('.hd'), drawer = $('.drawer'), burger = $('.burger'); let ly = 0, open = null, tm;
  ticks.push((y) => { hd.classList.toggle('solid', y > 60); if (Math.abs(y - ly) > 6) { hd.classList.toggle('away', y > ly && y > innerHeight * .7); ly = y; } });
  const show = (id) => {
    clearTimeout(tm); open = id;
    $$('.nav>[data-m]').forEach((b) => b.setAttribute('aria-expanded', b.dataset.m === id)); $$('.mega').forEach((m) => m.classList.toggle('on', m.id === 'm-' + id));
    hd.classList.toggle('open', !!id || drawer.classList.contains('on'));
  };
  // the promo bar: at the top of the page only, and gone for good once someone closes it
  const pb = $('.pbar'); let pbOn = false; try { pbOn = !!pb && localStorage.acpPromo !== pb.dataset.id; } catch { pbOn = !!pb; }
  const bar = () => pbOn && root.classList.toggle('pbo', scrollY < 40 && !drawer.classList.contains('on'));
  if (pbOn) { pb.hidden = false; setTimeout(bar, 700); ticks.push(bar); $('button', pb).onclick = () => { root.classList.remove('pbo'); pbOn = false; try { localStorage.acpPromo = pb.dataset.id; } catch {} setTimeout(() => { pb.hidden = true; }, 500); burger.offsetParent ? burger.focus({ preventScroll: true }) : $('.nav>*').focus({ preventScroll: true }); }; }
  // the phone menu fills with water; the shader loads on the first touch of the button
  let liq = null, wading = null; const wade = () => (wading ||= import('./water.js' + V).then(({ liquid }) => { liq = liquid($('canvas', drawer), { reduced: RM }); if (liq) drawer.classList.add('wet'); }).catch(() => {}));
  burger.addEventListener('pointerdown', wade, { passive: true }); if (matchMedia('(max-width:1100px)').matches) setTimeout(wade, 2500);
  const menu = (v) => { wade().then(() => liq?.open(drawer.classList.contains('on'))); drawer.classList.toggle('on', v); bar(); hd.classList.toggle('dip', v); burger.setAttribute('aria-expanded', v); hd.classList.toggle('open', v); document.documentElement.style.overflow = v ? 'hidden' : ''; };
  const closeAll = () => { show(null); if (drawer.classList.contains('on')) menu(false); };
  const hover = matchMedia('(hover:hover)').matches;
  $$('.nav>[data-m]').forEach((b) => {
    if (b.tagName === 'A') b.onkeydown = (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); show(b.dataset.m); } }; // Remodel and Financing go to their pages on a click
    else b.onclick = (e) => show(open === b.dataset.m && !(hover && e.detail) ? null : b.dataset.m);
    if (hover) b.onpointerenter = () => { clearTimeout(tm); tm = setTimeout(() => show(b.dataset.m), open ? 40 : 110); };
  });
  if (hover) { hd.onpointerleave = () => { clearTimeout(tm); tm = setTimeout(() => show(null), 260); }; hd.onpointerenter = () => open && clearTimeout(tm); $$('.nav>a:not([data-m])').forEach((a) => { a.onpointerenter = () => show(null); }); }
  hd.addEventListener('focusout', (e) => { if (open && e.relatedTarget && !hd.contains(e.relatedTarget)) show(null); });
  listen('keydown', (e) => { if (e.key === 'Escape' && (open || drawer.classList.contains('on'))) { const b = $(`.nav>[data-m="${open}"]`) || burger; closeAll(); b.focus(); } });
  burger.onclick = () => menu(!drawer.classList.contains('on'));
  $$('.mega').forEach((m) => $$('.ml', m).forEach((a, i) => { const f = () => $$('.mv>*', m).forEach((g, j) => g.toggleAttribute('data-on', i === j)); a.onpointerenter = f; a.onfocus = f; }));

  // ---- small things: rings on buttons, reveals, lit words
  root.addEventListener('pointerenter', (e) => { const b = e.target.classList?.contains('btn') && e.target; if (!b || RM) return; const r = b.getBoundingClientRect(), i = document.createElement('i'); i.style.left = e.clientX - r.left + 'px'; i.style.top = e.clientY - r.top + 'px'; b.append(i); setTimeout(() => i.remove(), 820); }, true);
  const io = new IntersectionObserver((l) => l.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -9% 0px' });
  $$('.rv,.wipe').forEach((e) => io.observe(e));
  const Sc = $('.svc');
  if (Sc) {
    const cv = $('canvas', Sc), box = $('.slabs', Sc), sl = $$('.sl', Sc), ez = (a, b, x) => { const v = clamp((x - a) / (b - a)); return v * v * (3 - 2 * v); }; let all = false;
    $$('img[data-a]', Sc).forEach((m) => { m.src = new URL(m.dataset.a + V, BASE).href; m.loading = 'lazy'; });
    let lq = null; new IntersectionObserver(([e]) => { const v = e.isIntersecting; if (v && !lq) lq = import('./water.js' + V).then(({ liquid }) => liquid(cv, { reduced: RM })).catch(() => null); lq?.then((l) => l?.open(v)); }, { rootMargin: '20% 0px' }).observe(Sc);
    if (!RM) {
      Sc.classList.add('live');
      const fit = () => { const W = box.offsetWidth, H = box.offsetHeight; sl.forEach((s) => { const st = s.style; st.setProperty('--gw', W + 'px'); st.setProperty('--gh', H + 'px'); st.setProperty('--l', 7.5 - s.offsetLeft + box.offsetLeft * (s.offsetParent !== box) + 'px'); st.setProperty('--t', 7.5 - s.offsetTop + box.offsetTop * (s.offsetParent !== box) + 'px'); }); }; fit(); listen('resize', fit);
      Sc.addEventListener('focusin', () => { all = true; ask(); }); Sc.addEventListener('focusout', () => { all = false; ask(); });
      ticks.push(() => { if (!near(Sc) || innerWidth <= 900) return; const p = all ? 1 : prog(Sc), S = Sc.style; S.setProperty('--a', ez(-.12, .36, p).toFixed(4)); S.setProperty('--h', ez(.24, .4, p).toFixed(3)); S.setProperty('--j', ez(.34, .46, p).toFixed(3));
        sl.forEach((s, i) => { const f = ez(.42 + i * .055, .60 + i * .055, p); s.style.setProperty('--f', f.toFixed(4)); s.style.setProperty('--z', Math.sin(f * Math.PI).toFixed(3)); }); });
    }
  }
  const Sy = $('.oy');
  if (Sy && !RM) {
    Sy.classList.add('live'); const cut = $('.cut', Sy), bs = $$('.oyb', Sy), tg = $$('.tag', cut), bar = $$('.oyr i', Sy), k = (a, b, x) => { const v = clamp((x - a) / (b - a)); return v * v * (3 - 2 * v); };
    ticks.push(() => {
      if (!near(Sy)) return; const p = prog(Sy), i = p < .2 ? 0 : p < .46 ? 1 : p < .8 ? 2 : 3, set = (n, v) => cut.style.setProperty(n, v.toFixed(3));
      set('--c', k(.17, .33, p)); set('--r', k(.45, .66, p)); set('--w', k(.62, .77, p)); set('--l', k(.70, .79, p)); Sy.style.setProperty('--p4', k(.79, .93, p).toFixed(3));
      bs.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('was', j < i); });
      tg.forEach((t, j) => t.classList.toggle('on', j < 2 ? p > .27 + j * .04 && p < .45 : p > .52 + (j - 2) * .1 && p < .74));
      [[0, .2], [.2, .46], [.46, .8], [.8, .96]].forEach(([a, b], j) => bar[j].style.setProperty('--f', clamp((p - a) / (b - a))));
    });
  }
  $$('.ph').forEach((e) => ticks.push(() => near(e) && e.style.setProperty('--y', clamp(-e.getBoundingClientRect().top / e.offsetHeight))));

  // ---- hero
  const H = $('.hero');
  if (H) {
    let fx = null; const tx = $('.tx', H), cue = $('.cue', H), shade = $('.shade', H), cv = $('canvas', H), im = $('.pin>img', H);
    const plain = () => { fx = null; im.src = im.dataset.src; im.classList.add('on'); }; // no WebGL: the photo on its own, zoomed with CSS
    import('./water.js' + V).then(({ aerial }) => { fx = aerial(cv, { ...JSON.parse(cv.dataset.o), src: innerWidth < 760 ? cv.dataset.s : cv.dataset.l, reduced: RM, onfail: plain }); window.__acpHero = fx; if (!fx) plain(); ask(); }).catch(plain);
    ticks.push(() => {
      if (!near(H)) return; const p = RM ? 0 : prog(H); if (fx) fx.p = p; else { im.style.scale = 1 + p * 3; im.style.opacity = 1 - clamp((p - .5) * 2.2); }
      const k = clamp(p / .32); shade.style.opacity = 1 - k; tx.style.transform = `translateY(${-k * 16}svh)`; tx.style.opacity = 1 - clamp((k - .35) / .6); tx.style.visibility = k >= 1 ? 'hidden' : ''; cue.style.opacity = 1 - k * 4;
    });
  }

  // ---- film
  const F = $('.film');
  if (F) {
    const v = $('video', F); new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!v.src) { v.src = innerWidth < 760 ? v.dataset.s : v.dataset.l; v.onloadedmetadata = () => { v.currentTime = 1.6; }; } if (!RM) v.play().catch(() => {}); } else v.pause(); }, { rootMargin: '60% 0px' }).observe(F);
    v.ontimeupdate = () => { if (v.currentTime > 21.2) v.currentTime = 1.6; }; // the first and last second are a logo card
    ticks.push(() => { if (!near(F)) return; const b = F.getBoundingClientRect(), p = clamp((innerHeight * .35 - b.top) / (b.height - innerHeight * .9)); F.style.setProperty('--p', clamp(p / .68)); F.style.setProperty('--q', clamp((p - .62) / .2)); });
  }

  // ---- the build
  const B = $('.build');
  if (B) {
    let S = null, loading = false, cur = -1; const beats = $$('.beat', B), rail = $$('.rail button', B), cv = $('canvas', B), n = beats.length;
    const fm = $('video', B), K = n * 1.116; let wanted = false; // K: scroll to stages, leaving a stretch at the end for the finished yard
    const roll = () => { wanted = true; if (RM || !fm || navigator.connection?.saveData) return; fm.muted = true; fm.style.setProperty('--cut', `url(${new URL('yard-film.webp' + V, BASE).href})`); fm.ontimeupdate = () => { if (fm.currentTime > .05) { fm.ontimeupdate = null; S.film = true; } }; fm.src = new URL('yard-film.mp4' + V, BASE).href; fm.play().catch(() => {}); };
    const load = () => { if (loading) return; loading = true; import('./build3d.js' + V).then((m) => { S = m.build(cv, fm); window.__acpBuild = S; ask(); }).catch((e) => console.warn('3D build not available', e)); };
    ticks.push(() => {
      if (!near(B, innerHeight * 1.5)) { if (S) S.live = false; return; } load();
      const p = prog(B), P = clamp(p * K, 0, n), i = Math.min(n - 1, Math.floor(P));
      if (S) { S.live = near(B, 0); S.p = P; if (P > 4 && !wanted) roll(); }
      if (i !== cur) { cur = i; beats.forEach((b, j) => { b.classList.toggle('on', j === i); b.classList.toggle('was', j < i); }); rail.forEach((r, j) => r.setAttribute('aria-current', j === i ? 'step' : 'false')); }
      rail.forEach((r, j) => r.style.setProperty('--f', clamp(P - j)));
    });
    rail.forEach((r, j) => { r.onclick = () => go(B.offsetTop + absTop(B.offsetParent) + (B.offsetHeight - innerHeight) * ((j < n - 1 ? j + .82 : n + .45) / K)); });
  }
  function absTop(e) { return e ? e.getBoundingClientRect().top + scrollY : 0; }

  // ---- projects slide sideways as you scroll (a swipe row on phones)
  const J = $('.proj');
  if (J) {
    const t = $('.track', J), cards = $$('.card', J); let over = 0;
    const fit = () => { over = innerWidth > 900 ? Math.max(0, t.scrollWidth - root.clientWidth) : 0; J.style.height = over ? `calc(100svh + ${over}px)` : ''; }; fit(); listen('resize', fit); setTimeout(fit, 900);
    ticks.push(() => { if (!over || !near(J)) return; t.style.transform = `translate3d(${-over * prog(J)}px,0,0)`; cards.forEach((c) => { const b = c.getBoundingClientRect(); c.style.setProperty('--x', clamp((b.left + b.width / 2) / innerWidth * 2 - 1, -1, 1)); }); });
  }

  // ---- project stories: one pinned screen, one canvas, a ripple between photos
  const Y = $('.tales');
  if (Y && !RM) {
    const figs = $$('figure', Y), n = figs.length, hs = $$('.tale>h1,.tale>h2', Y), of = figs.map((f) => hs.indexOf($('h1,h2', f.closest('.tale')))), cv = $('canvas', Y), pin = $('.pin', Y), hud = $('.hud', Y), rail = $$('.rail button', Y);
    const ti = $('.ti', hud), ca = $('.ca', hud), caps = figs.map((f) => $('figcaption', f)); hs.forEach((e) => ti.append(e)); caps.forEach((e) => ca.append(e)); Y.classList.add('live'); Y.style.setProperty('--n', n);
    let S = null, cur = -1; const first = rail.map((_, j) => of.indexOf(j + 1)), many = rail.map((_, j) => of.filter((x) => x === j + 1).length);
    const plain = () => { Y.classList.add('flat'); figs.forEach((f) => { $('img', f).loading = 'eager'; }); };
    import('./water.js' + V).then(({ stories }) => { S = bye.signal.aborted ? null : stories(cv, figs.map((f) => JSON.parse(f.dataset.o))); window.__acpTales = S; if (!S) return plain(); off.push(() => S.stop()); ask(); }).catch(plain);
    ticks.push(() => {
      if (!near(Y, innerHeight)) return; const p = prog(Y) * (n - .45), i = Math.min(n - 1, Math.floor(p + .2)); if (S) S.p = p;
      if (i !== cur) { cur = i; figs.forEach((f, j) => f.classList.toggle('on', j === i)); caps.forEach((c, j) => { c.classList.toggle('on', j === i); c.classList.toggle('was', j < i); }); hs.forEach((h, j) => { h.classList.toggle('on', j === of[i]); h.classList.toggle('was', j < of[i]); }); rail.forEach((r, j) => r.setAttribute('aria-current', j + 1 === of[i] ? 'step' : 'false')); }
      rail.forEach((r, j) => r.style.setProperty('--f', clamp((p + .2 - first[j]) / many[j])));
    });
    rail.forEach((r, j) => { r.onclick = () => go(absTop(Y) + (Y.offsetHeight - innerHeight) * (first[j] + .12) / (n - .45)); });
  }

  // ---- before and after
  $$('.cmp').forEach((c) => {
    const r = $('input', c); r.oninput = () => c.style.setProperty('--c', r.value + '%');
    const im = $$('img', c); $$('button', c.parentElement).forEach((b, i, all) => { b.onclick = () => { all.forEach((x) => x.setAttribute('aria-pressed', x === b)); im[0].src = b.dataset.b; im[1].src = b.dataset.a; r.value = 50; r.oninput(); }; });
    if (!RM) new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(); let stop = false; r.addEventListener('pointerdown', () => { stop = true; }); const f = (t) => { const k = (t - t0) / 2200; if (stop) return; c.style.setProperty('--c', 50 + Math.sin(k * Math.PI * 2) * 26 * (1 - k) + '%'); if (k < 1) requestAnimationFrame(f); else c.style.setProperty('--c', '50%'); }; requestAnimationFrame(f); }, { threshold: .6 }).observe(c);
  });

  // ---- light switch
  $$('.night').forEach((n) => {
    const s = $('.sw', n), cv = $('canvas', n), led = $('.led', n), dots = $$('button', led); let touched = false, fx = null, timer = 0;
    const set = (v) => { n.classList.toggle('on', v); s.setAttribute('aria-pressed', v); if (!fx) return; fx.on = v; clearTimeout(timer); if (v) timer = setTimeout(() => led.classList.add('on'), RM ? 0 : 4600); else led.classList.remove('on'); };
    s.onclick = () => { touched = true; set(!n.classList.contains('on')); };
    dots.forEach((b) => { b.onclick = () => { dots.forEach((x) => x.setAttribute('aria-pressed', x === b)); fx?.color(b.dataset.c ? b.dataset.c.split(',').map(Number) : null); }; });
    const load = new Promise((ok) => { new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); import('./water.js' + V).then(({ lights }) => {
      fx = lights(cv, { src: innerWidth < 760 ? cv.dataset.m : cv.dataset.src, mask: new URL('lights.webp' + V, import.meta.url).href, reduced: RM, onready: () => { cv.classList.add('on'); led.hidden = false; if (n.classList.contains('on')) set(true); ok(); }, onfail: () => { fx = null; ok(); } });
      window.__acpLights = fx; if (!fx) ok(); }).catch(ok); }, { rootMargin: '90% 0px' }).observe(n); });
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); load.then(() => setTimeout(() => touched || set(true), 1100)); } }, { threshold: .55 }).observe(n);
  });

  // ---- reviews
  $$('.revs').forEach((e) => { const q = $$('blockquote', e); let i = 0; const s = (d) => { q[i].classList.remove('on'); i = (i + d + q.length) % q.length; q[i].classList.add('on'); }; const [a, b] = $$('.ar button', e); a.onclick = () => s(-1); b.onclick = () => s(1); });

  // ---- loan calculator
  $$('.calc').forEach((c) => {
    const [amt, yr, rt] = $$('.rg', c), o = $$('output', c), pay = $('.pay b', c), usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
    const f = () => { [amt, yr, rt].forEach((r) => r.style.setProperty('--v', (r.value - r.min) / (r.max - r.min) * 100 + '%')); const i = rt.value / 1200, n = yr.value * 12; o[0].value = usd(amt.value); o[1].value = yr.value + ' years'; o[2].value = (+rt.value).toFixed(2) + '%'; pay.textContent = usd(i ? amt.value * i / (1 - Math.pow(1 + i, -n)) : amt.value / n); };
    [amt, yr, rt].forEach((r) => { r.oninput = f; }); f();
  });

  // ---- Pool School. On Home the water clears as you scroll; on the page the sliders change it.
  const tank = (e, first) => { const cv = $('canvas', e); let L = null, v = first; import('./water.js' + V).then(({ lab }) => { L = lab(cv, { reduced: RM }); L?.set(v); }).catch(() => {}); return (n) => { v = n; if (L) L.set(n); const f = n.green > .4 ? '#3c5a20' : n.cloud > .4 ? '#9db5ba' : ''; if (e.dataset.f !== f) { e.dataset.f = f; e.style.backgroundColor = f; } }; };
  const Cl = $('.clear');
  if (Cl) { let set = null; ticks.push((y, h) => { if (!near(Cl, h)) return; const p = RM ? 1 : prog(Cl), g = 1 - clamp((p - .08) / .62); (set ||= tank(Cl, { green: 1, cloud: 0 }))({ green: g, cloud: 0 }); Cl.classList.toggle('ok', p > .3); }); }
  const Lb = $('.lab');
  if (Lb) {
    const [cl, ph, ta] = $$('.rg', Lb), o = $$('output', Lb), h3 = $('.vd h3', Lb), out = $('.vd div', Lb), pre = $$('.pre button', Lb), set = tank(Lb, { green: 0, cloud: 0, pale: 0 });
    const f = () => {
      const c = +cl.value, p = +ph.value, a = +ta.value, no = []; [cl, ph, ta].forEach((r) => r.style.setProperty('--v', (r.value - r.min) / (r.max - r.min) * 100 + '%')); o[0].value = c + ' ppm'; o[1].value = p.toFixed(1); o[2].value = a + ' ppm';
      if (c < 1) no.push(['Algae is moving in.', 'There\u2019s almost no chlorine, so stay out. Add chlorine as the label says, keep the pump running and brush the walls.']); else if (c < 2) no.push(['Running low on chlorine.', 'Bring it up to at least 2 ppm before anyone swims.']);
      if (p > 7.8) no.push(['Chlorine is losing its punch.', 'High pH weakens chlorine and leaves scale on the tile. Bring it down with a pH reducer, a little at a time.']); else if (p > 7.6) no.push(['pH is creeping up.', 'A small dose of pH reducer brings it back under 7.6.']);
      if (p < 7) no.push(['This water stings.', 'It\u2019s acidic, which bothers eyes and eats at metal and the finish. Raise the pH before anyone swims.']); else if (p < 7.2) no.push(['pH is a little low.', 'Bring it up to at least 7.2.']);
      if (c > 5) no.push(['Too much chlorine.', 'Stop adding it and let it come down. Test again before anyone swims.']); else if (c > 3) no.push(['Chlorine is a little high.', 'Skip the next dose and test again tomorrow.']);
      if (a < 70) no.push(['The pH won\u2019t hold still.', 'Low alkalinity lets it swing. Raise it with an alkalinity increaser.']); else if (a > 100) no.push(['Alkalinity is high.', 'High alkalinity pushes the pH up and can cloud the water. Bring it down slowly.']);
      const t = no.length ? no[0][0] : 'That\u2019s the water you want.', b = no.length ? no.map((n) => n[1]) : ['Everything is in range. Keep testing so it stays that way.']; if (h3.textContent !== t) h3.textContent = t; const key = b.join('|'); if (out.dataset.k !== key) { out.dataset.k = key; out.replaceChildren(...b.map((x) => Object.assign(document.createElement('p'), { textContent: x }))); } Lb.classList.toggle('ok', !no.length);
      pre.forEach((x) => x.setAttribute('aria-pressed', x.dataset.v === [c, p, a].join())); set({ green: clamp((1.8 - c) / 1.8), cloud: clamp(Math.max((p - 7.6) / .7, (a - 110) / 90)) * .95, pale: clamp(Math.max((c - 3) / 6, (7.1 - p) / .5)) });
    };
    [cl, ph, ta].forEach((r) => { r.oninput = f; }); pre.forEach((b) => { b.onclick = () => { [cl.value, ph.value, ta.value] = b.dataset.v.split(','); f(); }; }); f();
  }
  // ---- blog opening: scroll and each story rises over the last like water filling a pool
  const Fd = $('.flood');
  if (Fd && !RM) {
    const fl = $$('.fsl', Fd), wl = $$('.surf path', Fd), N = 64; let on = false, raf = 0, last = 0; Fd.classList.add('live'); $$('img', Fd).forEach((m) => { m.loading = 'eager'; });
    const edge = (y, t, a) => Array.from({ length: N + 1 }, (_, i) => [i / N * 100, y + a * (Math.sin(i * .27 + t * 1.7) + .55 * Math.sin(i * .49 - t * 2.3))]);
    const draw = (now) => {
      raf = 0; const p = prog(Fd) * fl.length, t = now / 1000; let wave = null;
      fl.forEach((f, i) => { if (!i) return; const k = clamp((p - i + .55) / .85); if (k <= 0 || k >= 1) { f.style.clipPath = k >= 1 ? 'none' : ''; return; } const e = 1 - (1 - k) ** 1.6, w = edge(107 - e * 120, t, 1.5); f.style.clipPath = `polygon(${w.map(([x, y]) => `${x.toFixed(2)}% ${y.toFixed(2)}%`).join()},100% 101%,0 101%)`; wave = w; });
      const line = (w, d, g) => 'M' + w.map(([x, y]) => `${x.toFixed(2)} ${(y - g).toFixed(2)}`).join('L') + 'L' + [...w].reverse().map(([x, y], i) => `${x.toFixed(2)} ${(y + d + Math.sin(i * .35 + t * 2) * d * .4).toFixed(2)}`).join('L') + 'Z';
      wl[0].setAttribute('d', wave ? line(wave, 3.4, .2) : ''); wl[1].setAttribute('d', wave ? line(wave, .35, .2) : '');
      if (wave && on) raf = requestAnimationFrame(draw); // keep the surface moving while a story is part way up
    };
    const go = () => { raf ||= requestAnimationFrame(draw); }; ticks.push(() => { if (near(Fd)) go(); });
    const o = new IntersectionObserver(([x]) => { on = x.isIntersecting; if (on) go(); }); o.observe(Fd); off.push(() => { o.disconnect(); on = false; cancelAnimationFrame(raf); });
    fl.forEach((f, i) => f.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) scrollTo({ top: scrollY + Fd.getBoundingClientRect().top + (Fd.offsetHeight - innerHeight) * Math.min(1, (i + .35) / fl.length) }); }));
  }
  // ---- article drawings: they move only while on screen
  $$('.il').forEach((F) => {
    const o = new IntersectionObserver(([x]) => F.classList.toggle('in', x.isIntersecting), { threshold: .15 }); o.observe(F); off.push(() => o.disconnect());
    const bs = $$('.tb2 button', F), ps = $$('.tg p', F); bs.forEach((b, i) => { b.onclick = () => { F.classList.toggle('b', i === 1); bs.forEach((x) => x.setAttribute('aria-pressed', x === b)); ps.forEach((x, j) => x.classList.toggle('on', i === j)); }; });
    const r = $('.rg input', F); if (!r) return; const say = $('.say', F), gd = $$('.gd', F), T = [say.textContent, 'In between is where you want it. Steady moisture keeps the ground, and your deck, still.', 'When clay soaks up water it swells, lifts the deck and pushes on the shell from the sides and below.'];
    const set = () => { const w = r.value / 100, d = (.5 - w) * 34, s = T[w < .34 ? 0 : w < .67 ? 1 : 2]; F.style.setProperty('--w', w); gd.forEach((g) => g.setAttribute('d', `M0 ${100 + d * .55}Q110 ${100 + d * 1.1} 222 100H538Q650 ${100 + d * 1.1} 760 ${100 + d * .55}V380H0Z`)); if (say.textContent !== s) say.textContent = s; }; r.oninput = set; set();
  });
  // ---- article: a line of water fills beside the text as you read, and the contents list keeps your place
  const Ar = $('.ab');
  if (Ar && $('.gg')) { const g = $('.gg i'), hs = $$('h2[id]', Ar), ls = $$('.toc a'); let at = -2; ticks.push((y, h) => { const b = Ar.getBoundingClientRect(); g.style.setProperty('--rd', clamp((h * .6 - b.top) / b.height).toFixed(4)); let n = -1; hs.forEach((e, i) => { if (e.getBoundingClientRect().top < h * .35) n = i; }); if (n !== at) { at = n; ls.forEach((a, i) => (i === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); } }); }
  const Vs = $('.vt'); // the winning column is a pool; each row lights up as it arrives
  if (Vs) { let on = false; const rows = $$('tbody tr', Vs); ticks.push((y, h) => { if (!near(Vs, h)) return; if (!on && innerWidth > 900) { on = true; tank(Vs, { green: 0, cloud: 0, pale: 0 }); } rows.forEach((r) => { if (r.getBoundingClientRect().top < h * .84) r.classList.add('in'); }); }); }
  const Td = $('.todo');
  if (Td) {
    const bx = $$('input', Td), ring = $('.ring'), num = $('b', ring), msg = $('.done'), d = new Date(); d.setDate(d.getDate() - (d.getDay() + 6) % 7); const wk = [d.getFullYear(), d.getMonth(), d.getDate()].join('-'); let on = [];
    try { const m = JSON.parse(localStorage.acpWeek); if (m.wk === wk) on = m.on; } catch {} bx.forEach((b, i) => { b.checked = on.includes(i); });
    const f = () => { on = bx.flatMap((b, i) => (b.checked ? [i] : [])); try { localStorage.acpWeek = JSON.stringify({ wk, on }); } catch {} ring.style.setProperty('--p', on.length / bx.length); num.textContent = `${on.length} of ${bx.length}`; msg.textContent = on.length === bx.length ? 'All done. Go swim.' : ''; }; bx.forEach((b) => { b.onchange = f; }); f();
  }

  // ---- social: the word that changes, and two rows of posts that slide against each other
  $$('.rot').forEach((e) => { const w = e.dataset.words.split('|'); let i = 0; if (!RM) { const iv = setInterval(() => { if (document.hidden || !near(e)) return; e.classList.add('sw'); setTimeout(() => { i = (i + 1) % w.length; e.textContent = w[i]; e.classList.remove('sw'); }, 380); }, 2600); off.push(() => clearInterval(iv)); } });
  $$('.dr').forEach((e) => { const d = +e.dataset.dir; ticks.push((y, h) => { if (RM || innerWidth <= 900) { e.style.transform = ''; return; } if (!near(e)) return; const b = e.getBoundingClientRect(), k = clamp((h - b.top) / (h + b.height)), o = Math.max(0, e.scrollWidth - root.clientWidth); e.style.transform = `translate3d(${-o * (d < 0 ? k : 1 - k)}px,0,0)`; }); });

  // ---- presentation: slides stack as you scroll; arrow keys and the buttons move one at a time
  const K = $('.deck');
  if (K) {
    const sl = [...$$('.slide', K), $('.quote')], bar = $('.dk'), num = $('span', bar), full = $('.df', bar); let at = 0;
    const tops = () => { let y = absTop(K); return sl.map((s) => { const t = y; y += s.offsetHeight; return t; }); }; // measured by height, because a pinned slide reports where it is stuck
    ticks.push((y, h) => { const t = tops(); at = t.reduce((n, v, i) => (y + h * .5 >= v ? i : n), 0); const s = `${at + 1} of ${sl.length}`; if (num.textContent !== s) num.textContent = s; bar.classList.toggle('off', y > t[t.length - 1] + h * .6); });
    const pin = () => sl.slice(0, -1).forEach((s) => { s.style.top = getComputedStyle(s).position === 'sticky' ? Math.min(0, innerHeight - s.offsetHeight) + 'px' : ''; }); pin(); listen('resize', pin); listen('load', pin); // a slide taller than the screen scrolls to its end before it pins. On phones slides don't pin, and an offset would push them over each other
    if (innerWidth <= 900) { $$('.rv,.wipe', K).forEach((e) => e.classList.add('in')); $$('img', K).forEach((m) => { m.loading = 'eager'; }); } // so a phone's full-page capture or PDF has every slide filled in
    const to = (d) => { const t = tops(); go(t[clamp(at + d, 0, sl.length - 1)]); };
    $('.dp', bar).onclick = () => to(-1); $('.dn', bar).onclick = () => to(1);
    if (document.documentElement.requestFullscreen) { full.onclick = () => (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()); document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? 'Exit' : 'Full screen'; }, { signal: bye.signal }); } else full.remove();
    listen('keydown', (e) => { if (!$('.lb').hidden || e.target.closest?.('input,textarea,select') || e.altKey || e.metaKey || e.ctrlKey) return; const d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); to(d); } });
  }

  // ---- photo viewer
  const lb = $('.lb'), shots = $$('[data-full]');
  if (shots.length) {
    const im = $('img', lb); let i = 0, back;
    const s = (n) => { i = (n + shots.length) % shots.length; im.src = shots[i].dataset.full; im.alt = shots[i].dataset.alt || ''; };
    shots.forEach((b, n) => { b.onclick = () => { back = b; s(n); lb.hidden = false; $('.x', lb).focus(); lenis?.stop(); }; });
    const x = () => { lb.hidden = true; back?.focus(); lenis?.start(); }; $('.x', lb).onclick = x; $('.pv', lb).onclick = () => s(i - 1); $('.nxr', lb).onclick = () => s(i + 1); lb.onclick = (e) => { if (e.target === lb) x(); };
    listen('keydown', (e) => { if (lb.hidden) return; if (e.key === 'Escape') x(); if (e.key === 'ArrowLeft') s(i - 1); if (e.key === 'ArrowRight') s(i + 1); if (e.key === 'Tab') { const b = $$('button', lb), k = b.indexOf(document.activeElement); e.preventDefault(); b[(k + (e.shiftKey ? 2 : 1)) % 3].focus(); } });
  }
  $$('[data-dialog]').forEach((b) => { b.onclick = () => $('#' + b.dataset.dialog).showModal(); });

  // ---- water between the pages. Each page is a real page load in Wix, so the wave covers this one and the next one opens it again.
  const sea = () => import('./water.js' + V).then(({ wash }) => { const w = wash(RM); w.logo($('.hd .logo img')?.src, host?.mark); return w; }), here = location.pathname;
  const early = (e) => { const a = e.target.closest?.('a[href]'); if (a && host?.fetchPage && a.origin === location.origin && a.pathname !== here && !a.target) host.fetchPage(a.pathname); };
  root.addEventListener('pointerover', early, { passive: true }); root.addEventListener('pointerdown', early, { passive: true });
  if (HTMLScriptElement.supports?.('speculationrules') && !$('script[type=speculationrules]', document)) document.head.append(Object.assign(document.createElement('script'), { type: 'speculationrules', textContent: '{"prefetch":[{"source":"document","where":{"selector_matches":".acp a[href]:not([target])"},"eagerness":"moderate"}]}' })); // the browser fetches a page when you point at its link
  listen('click', async (e) => { // caught at the window, because Wix also acts on links it sees
    const a = e.target.closest?.('a[href]');
    if (a?.dataset.m && !hover && root.contains(a) && open !== a.dataset.m) { e.preventDefault(); e.stopImmediatePropagation(); show(a.dataset.m); return; } // touch: the first tap opens the menu
    if (!a || !root.contains(a) || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.origin !== location.origin || !/^http/.test(a.protocol) || RM) return;
    if (a.pathname === here) { if (!a.hash) { e.preventDefault(); e.stopImmediatePropagation(); closeAll(); go(0); } else { const t = $(a.hash); if (t) { e.preventDefault(); e.stopImmediatePropagation(); closeAll(); go(t.getBoundingClientRect().top + scrollY); } } return; }
    e.preventDefault(); e.stopImmediatePropagation(); const url = a.href;
    try { await (await sea()).cover(e.detail ? e.clientX / innerWidth : .5, e.detail ? e.clientY / innerHeight : .5); sessionStorage.acpWet = Date.now(); } catch {} location.href = url;
  }, { capture: true });
  let yardOk = () => {}; const yardUp = $('.dz') ? new Promise((r) => { yardOk = r; setTimeout(r, 8000); }) : Promise.resolve();
  let wet = 0; try { wet = +sessionStorage.acpWet || 0; sessionStorage.removeItem('acpWet'); } catch {}
  const seen = () => { root.style.visibility = ''; }; if (Date.now() - wet < 15000) { root.style.visibility = 'hidden'; setTimeout(seen, 2500); sea().then(async (w) => { w.fill(!!host?.loaded); requestAnimationFrame(() => requestAnimationFrame(seen)); const im = $('main>:first-child img[src]'); await Promise.race([im ? im.decode().catch(() => {}) : 0, new Promise((r) => setTimeout(r, 1200))]); await yardUp; host?.loaded?.(); setTimeout(() => w.open(), 160); }).catch(() => { seen(); host?.loaded?.(); }); } else setTimeout(() => yardUp.then(() => host?.loaded?.())); // the loading logo goes when the page, or the 3D yard, is ready

  // ---- Home: finished designs, each one opening over the last like a drop in the water
  $$('img[data-mb]').forEach((m) => { m.src = new URL(m.dataset.mb + V, BASE).href; }); // the 3D designer callout in the menus
  $$('img[data-ph]').forEach((m) => { m.loading = 'lazy'; const b = m.closest('[data-full]'); if (b) b.dataset.full = new URL(b.dataset.full + V, BASE).href; m.src = new URL((b || m.closest('.mv') || innerWidth < 500 ? m.dataset.a.replace('.', '-s.') : m.dataset.a) + V, BASE).href; }); // photos kept on GitHub, not in the Wix library
  $$('.dzh').forEach((e) => { const im = $$('.dim img', e); let i = 0, z = 2, vis = false, t = 0; const load = (n) => { const g = im[n]; if (!g.src) g.src = new URL((innerWidth < 760 ? g.dataset.a.replace('.', 'm.') : g.dataset.a) + V, BASE).href; return g.decode().catch(() => {}); };
    const next = () => { if (!vis || bye.signal.aborted) return; const n = (i + 1) % im.length; load(n).then(() => { if (!vis) return; const g = im[n]; g.style.zIndex = z++; if (g.animate) g.animate([{ clipPath: 'circle(0% at 50% 62%)' }, { clipPath: 'circle(120% at 50% 62%)' }], { duration: 1500, easing: 'cubic-bezier(.6,0,.2,1)' }); i = n; }); };
    const o = new IntersectionObserver(([x]) => { vis = x.isIntersecting; clearInterval(t); if (vis) { load(0); if (!RM) { load(1); t = setInterval(next, 3400); } } }, { rootMargin: '30% 0px' }); o.observe(e); off.push(() => { o.disconnect(); clearInterval(t); }); });

  // ---- Design your pool
  let mine = null; const Dz = $('.dz');
  if (Dz) {
    const FT = { rect: [33, 16], free: [34, 18], ell: [33, 22], lap: [41, 10] }, K = { s: .84, m: 1, l: 1.15, xl: 1.75 }, inp = $$('input[name^=dz-]', Dz).filter((x) => !['dz-turn', 'dz-hz', 'dz-ht'].includes(x.name)), cv = $('canvas', Dz), stage = $('.dst', Dz), wide = () => innerWidth > 900;
    const name = (k, v) => { const x = inp.find((n) => n.name === 'dz-' + k && n.value === v); return x ? $('span', x.closest('label')).textContent : ''; };
    let mv = {}; const read = () => { const s = { mv }; inp.forEach((x) => { const k = x.name.slice(3); if (x.type === 'checkbox') s[x.value] = x.checked; else if (x.type === 'range') s[k] = +x.value; else if (x.checked) s[k] = x.value; }); return s; };
    const write = (s) => { mv = s.mv || {}; inp.forEach((x) => { const k = x.name.slice(3); if (x.type === 'checkbox') x.checked = !!s[x.value]; else if (x.type === 'range') x.value = s[k]; else x.checked = s[k] === x.value; }); };
    // A design is a short code in the link. The first eight parts are the original ones, so links shared earlier still open.
    const KEYS = ['shape', 'size', 'water', 'spa', 'fall', 'deck', 'light'], MORE = ['inter', 'tile', 'cope', 'house', 'roof'], FLAG = { ledge: 'l', fire: 'f', kitchen: 'k', slide: 's', bar: 'b', pergola: 'p', pit: 'r', green: 'g', plants: 'a', fence: 'x' }, night = (s) => s.hour >= 19.7 || s.hour < 6.8;
    const MOVE = { spa: ['a', 'Spa'], fall: ['b', 'Waterfall'], slide: ['c', 'Slide'], bar: ['d', 'Swim-up bar'], f1: ['e', 'Fire bowl'], f2: ['f', 'Fire bowl'], kitchen: ['k', 'Kitchen'], pergola: ['p', 'Pergola'], pit: ['r', 'Fire pit'], green: ['g', 'Putting green'], ledge: ['l', 'Tanning ledge'] };
    const pack = (m) => Object.entries(MOVE).map(([k, [c]]) => { const x = m[k]; return x === undefined ? '' : c + (k === 'ledge' ? '1' : Array.isArray(x) ? x.map((n) => String(Math.round((n + 50) * 10)).padStart(3, '0')).join('') : String(Math.round(x * 1000) % 1000).padStart(3, '0')); }).join(''); // letter, then a place along the pool's edge (three digits) or a spot in the yard (six)
    const unpack = (t) => { const m = {}; for (const [, c, n] of String(t || '').matchAll(/([a-z])(\d+)/g)) { const k = Object.keys(MOVE).find((q) => MOVE[q][0] === c); if (k === 'ledge') m[k] = 1; else if (n.length === 3 && /[a-f]/.test(c)) m[k] = n / 1000; else if (n.length === 6 && /[kprg]/.test(c)) m[k] = [n.slice(0, 3) / 10 - 50, n.slice(3) / 10 - 50]; } return m; };
    const code = (s) => [...KEYS.map((k) => s[k]), Object.keys(FLAG).map((k) => (s[k] ? FLAG[k] : '')).join('') + (night(s) ? 'n' : 'd'), ...MORE.map((k) => s[k]), s.size === 'c' ? [s.L, s.W, s.D].join('x') : '0', 'h' + Math.round(s.hour * 10), ...(pack(s.mv || {}) ? [pack(s.mv)] : [])].join('-');
    const parse = (c) => { const p = String(c || '').split('-'); if (p.length < 8 || !KEYS.every((k, i) => name(k, p[i]))) return null; const s = { ...S0 }; KEYS.forEach((k, i) => { s[k] = p[i]; }); for (const k in FLAG) s[k] = p[7].includes(FLAG[k]); MORE.forEach((k, i) => { if (name(k, p[8 + i])) s[k] = p[8 + i]; });
      const d = (p[13] || '').split('x').map(Number), h = +(p[14] || '').slice(1) / 10; if (d.length === 3 && d.every((n) => n > 3 && n <= 100)) [s.L, s.W, s.D] = d; s.hour = h >= 6.5 && h <= 24 ? h : /n/.test(p[7]) ? 21.5 : 11; s.mv = unpack(p[15]); return s; };
    const link = () => { const u = new URL(location.href); u.hash = ''; u.searchParams.set('pool', code(S)); return u.href; };
    const S0 = read(); let S = S0, D = null, yard = null; try { S = parse(new URLSearchParams(location.search).get('pool')) || parse(localStorage.getItem('acpPool')) || S; } catch {} write(S);
    const lower = (t) => t[0].toLowerCase() + t.slice(1), feet = (s) => (s.size === 'c' ? [s.L, s.W] : FT[s.shape].map((n) => Math.round(n * K[s.size]))), list = (f) => (f.length > 1 ? f.slice(0, -1).join(', ') + ' and ' + f[f.length - 1] : f[0]);
    const clock = (h) => { const m = Math.round(h * 4) * 15, H = Math.floor(m / 60) % 24; return H === 0 ? 'Midnight' : `${H % 12 || 12}${m % 60 ? ':' + String(m % 60).padStart(2, '0') : ''} ${H < 12 ? 'am' : 'pm'}`; };
    const placed = () => { const l = D?.side ? D.marks().map(([k]) => k).filter((k) => mv[k] !== undefined).map((k) => `${lower(MOVE[k][1])} ${{ left: 'on the left', right: 'on the right', back: 'on the house side', front: 'at the front' }[D.side(k)]}`) : []; return l.length ? ` Placed by the visitor: ${l.join(', ')}.` : ''; };
    const words = (full) => { const [w, h] = feet(S), f = []; if (S.spa !== 'none') f.push(`a ${lower(name('spa', S.spa))} spa`); if (S.fall !== 'none') f.push({ sheer: 'a stone wall waterfall', rock: 'a boulder waterfall', jets: 'deck jets' }[S.fall]);
      for (const [k, t] of [['ledge', 'a tanning ledge'], ['slide', 'a slide'], ['bar', 'a swim-up bar'], ['fire', 'fire bowls'], ['kitchen', 'a covered kitchen'], ['pergola', 'a pergola'], ['pit', 'a fire pit'], ['green', 'a putting green'], ['plants', 'flower beds'], ['fence', 'a safety fence']]) if (S[k]) f.push(t);
      f.push({ trav: 'a travertine deck', gray: 'gray pavers', turf: 'pavers set in turf' }[S.deck]);
      return `${name('shape', S.shape)} pool, about ${w} by ${h} feet${S.size === 'c' ? ` and ${S.D} feet deep` : ''}, with ${lower(name('water', S.water))} water, ${list(f)}.` + (full ? ` Finish: ${lower(name('inter', S.inter))} inside, ${lower(name('tile', S.tile))} tile, pool edge: ${lower(name('cope', S.cope))}. House: ${lower(name('house', S.house))}, ${lower(name('roof', S.roof))} roof.${yard ? ` Yard: ${yard[0]} by ${yard[1]} feet.` : ''}${placed()}` : ''); };
    const chip = document.createElement('p'); chip.className = 'mine'; $('.form')?.prepend(chip);
    // Price range: only when Austin's own numbers are in build.py (PRICES). Until then nothing is shown.
    const PR = Dz.dataset.price ? JSON.parse(Dz.dataset.price) : null, price = () => { const e = $('.dpr', Dz); if (!PR) return; const [L, W] = feet(S), area = L * W * { rect: 1, free: .8, ell: .78, lap: 1 }[S.shape], t = [0, 0], add = (v, n = 1) => { if (v) { t[0] += v[0] * n; t[1] += v[1] * n; } }; add(PR.sqft, area); [...KEYS, ...MORE].forEach((k) => add(PR[k + '.' + S[k]])); for (const k in FLAG) if (S[k]) add(PR[k]); if (PR.least) t.forEach((v, i) => { t[i] = Math.max(v, PR.least[i]); });
      const m = (n) => '$' + (Math.round(n / 1000) * 1000).toLocaleString('en-US'); e.hidden = false; e.innerHTML = `<b>${m(t[0])} to ${m(t[1])}</b> <span>A rough range. Your yard decides the real number.</span>`; };
    const mvb = $('.dmv', Dz), back = $('.dmr', Dz), hint = $('.dh p', Dz), rest = hint.textContent; let moving = () => {};
    const cu = $('.dcu', Dz), hd = $$('.dhd', Dz), sun = $('.dsun', Dz); let pane0 = 0, photo = null;
    const show = () => { $$('input[name="dz-size"]', Dz).forEach((x) => { const l = $('span', x.parentNode); l.dataset.n ??= l.textContent; l.innerHTML = `${l.dataset.n}<small>${x.value === 'c' ? (S.size === 'c' ? `${S.L} \u00d7 ${S.W} ft` : 'Set each side') : FT[S.shape].map((n) => Math.round(n * K[x.value])).join(' \u00d7 ') + ' ft'}</small>`; });
      cu.hidden = S.size !== 'c'; $$('.dcu label', Dz).forEach((l) => { $('output', l).textContent = $('input', l).value + ' ft'; }); $('output', sun).textContent = clock(S.hour); sun.style.setProperty('--p', (S.hour - 6.5) / 17.5); $$('[data-h]', Dz).forEach((b) => b.setAttribute('aria-pressed', Math.abs(b.dataset.h - S.hour) < .3));
      const w = words(); $('.ds', Dz).textContent = w; chip.innerHTML = '<b>Your design</b>'; chip.append(w); Dz.classList.toggle('nt', night(S)); price(); fits(); mine = { text: () => `Design: ${words(true)} See it: ${link()}`, light: S.light }; };
    const put = (s, snap) => { S = s; try { localStorage.setItem('acpPool', code(S)); } catch {} show(); D?.set({ ...S, snap }); };
    // Will it fit? Five feet of walking room all round, plus room behind the pool for a spa or a waterfall.
    const fits = () => { const o = $('.dyr', Dz), [w, d] = $$('[data-y]', Dz).map((x) => +x.value); yard = w >= 10 && d >= 10 ? [w, d] : null; if (!yard) { o.innerHTML = ''; return; } const [L, W] = feet(S), back = S.spa !== 'none' ? 6 : S.fall !== 'none' ? 4 : 0, mL = Math.floor(w - 10), mW = Math.floor(d - 10 - back), ok = L <= mL && W <= mW, k = Math.min(300 / w, 190 / d), px = w * k, py = d * k, pw = L * k, ph = W * k, lo = { L: 20, W: S.shape === 'ell' ? 16 : 10 }, can = mL >= lo.L && mW >= lo.W;
      const pts = D?.plan() || [], b = pts.length ? [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0])), Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))] : null, x0 = px / 2, y0 = Math.max((5 + back) * k, (py - ph + back * k) / 2) + 14, shape = b ? 'M' + pts.map((p) => `${(x0 + ((p[0] - b[0]) / (b[1] - b[0]) - .5) * pw).toFixed(1)} ${(y0 + (p[1] - b[2]) / (b[3] - b[2]) * ph).toFixed(1)}`).join('L') + 'Z' : `M${x0 - pw / 2} ${y0}h${pw}v${ph}h${-pw}z`;
      o.innerHTML = `<p>${ok ? `<b>It fits.</b> There\u2019s about ${Math.floor(Math.min((w - L) / 2, (d - W - back) / 2))} feet to spare on the tightest side.` : can ? `<b>That\u2019s a squeeze.</b> With room to walk around it, your yard takes a pool up to about ${Math.min(mL, 100)} by ${Math.min(mW, 50)} feet.` : '<b>That\u2019s a small yard for these shapes.</b> Austin can still draw something for it. Send him your design and the numbers.'}</p>${!ok && can ? '<button type="button" class="tl" data-a="fit">Make it fit</button>' : ''}<p class="fine">Property lines, easements and slopes can change this. Austin checks them before he draws anything.</p><svg viewBox="-2 0 ${(px + 4).toFixed(0)} ${(py + 18).toFixed(0)}" aria-hidden="true"><rect y="0" width="${px}" height="14" class="h"/><rect y="14" width="${px}" height="${py}" class="y"/><rect x="${5 * k}" y="${14 + 5 * k}" width="${Math.max(0, px - 10 * k)}" height="${Math.max(0, py - 10 * k)}" class="r"/>${back ? `<rect x="${x0 + pw * .16}" y="${y0 - back * k}" width="${8 * k}" height="${back * k}" class="s"/>` : ''}<path d="${shape}" class="${ok ? 'p' : 'p no'}"/></svg>`; };
    $$('[data-y]', Dz).forEach((x) => x.addEventListener('input', () => { const had = yard; fits(); show(); if (yard && !had) requestAnimationFrame(() => bring($('.dyc', Dz))); }));
    Dz.addEventListener('click', (e) => { if (!e.target.closest('[data-a=fit]')) return; const [w, d] = yard, back = S.spa !== 'none' ? 6 : S.fall !== 'none' ? 4 : 0, [L, W] = feet(S), s = { ...S, size: 'c', D: S.size === 'c' ? S.D : 6.5, L: Math.min(100, L, Math.floor(w - 10)), W: Math.min(50, W, Math.floor(d - 10 - back)) }; write(s); put(s); });
    // some choices bring the camera closer, and the next one takes it back
    const views = $$('.dv button', Dz); let auto = false; const view = (v, a) => { if (photo && v !== 'photo') return; auto = !!a; D?.view(v); Dz.classList.toggle('dvg', v === 'dive'); views.forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v)); };
    views.forEach((b) => { b.onclick = () => { if (b.dataset.v === 'dive') moving(false); if (b.dataset.v === 'photo') return photo ? leave() : file.click(); if (photo) leave(); if (D?.diving && b.dataset.v === 'dive') return view('yard'); view(b.dataset.v); }; });
    const LOOK = { tile: 'close', inter: 'close', cope: 'close', house: 'house', roof: 'house', pergola: 'left' };
    let sz = S.size; const changed = (e) => { const k = e.target.name?.slice(3); if (!inp.includes(e.target)) return; const s = read(), key = e.target.type === 'checkbox' ? e.target.value : k; if (k === 'light' && !night(s)) { s.hour = 21.5; write(s); }
      if (k === 'size' && s.size === 'c' && sz !== 'c') { const [L, W] = feet({ ...S, size: sz }); Object.assign(s, { L, W: Math.max(10, W), D: 6.5 }); write(s); requestAnimationFrame(() => bring(cu)); } sz = s.size; put(s, e.type === 'input'); if (e.type === 'input') return;
      if (LOOK[key] && (e.target.type !== 'checkbox' || e.target.checked)) view(LOOK[key], true); else if (s.size === 'c' && (k === 'size' || k === 'shape')) view('over', true); else if (auto && !['L', 'W', 'D', 'hour'].includes(k)) view('yard'); };
    Dz.addEventListener('change', changed); Dz.addEventListener('input', (e) => { if (e.target.type === 'range' && inp.includes(e.target)) changed(e); });
    $$('input[name=dz-light]', Dz).forEach((x) => x.addEventListener('click', () => { if (!night(S)) { const s = { ...read(), hour: 21.5 }; write(s); put(s); } })); // picking a light turns the evening on
    $$('[data-h]', Dz).forEach((b) => { b.onclick = () => { const s = { ...S, hour: +b.dataset.h }; write(s); put(s); }; });
    // The panel scrolls by itself, also when the pointer is over its tabs or buttons. Whatever opens in it is brought into view.
    const box = $('.db', Dz), panel = box.parentNode; panel.addEventListener('wheel', (e) => { if (!wide() || e.ctrlKey || e.defaultPrevented || Math.abs(e.deltaX) > Math.abs(e.deltaY) || box.contains(e.target) || box.scrollHeight <= box.clientHeight + 1) return; e.preventDefault(); box.scrollTop += e.deltaY * (e.deltaMode ? 24 : 1); }, { passive: false });
    const bring = (el) => { const a = el.getBoundingClientRect(), b = wide() ? box.getBoundingClientRect() : { top: $('.dt', Dz).getBoundingClientRect().bottom, bottom: innerHeight }, by = a.top < b.top ? a.top - b.top - 6 : Math.max(0, Math.min(a.top - b.top - 6, a.bottom - b.bottom + 18)); if (!by) return; if (wide()) box.scrollTo({ top: box.scrollTop + by, behavior: RM ? 'auto' : 'smooth' }); else scrollTo({ top: scrollY + by, behavior: RM ? 'auto' : 'smooth' }); };
    // Hide options: the panel folds down to one small card (a bar on phones) and the yard takes the room
    const mn = $('.dmn', Dz), least = () => Dz.classList.contains('min'), fold = (on) => { if (on === least()) return; const set = (v) => { Dz.classList.toggle('min', v); }, a = panel.getBoundingClientRect(); set(on); const b = panel.getBoundingClientRect(); mn.setAttribute('aria-expanded', !on); $('span', mn).textContent = on ? 'Show options' : 'Hide options'; side?.();
      if (!wide()) { scrollTo({ top: Dz.getBoundingClientRect().top + scrollY, behavior: 'instant' }); if (!RM && !on) panel.animate([{ translate: '0 60px', opacity: .3 }, { translate: '0 0', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); return; }
      if (RM) return; set(false); if (on) Dz.classList.add('folding'); const m = panel.animate([{ height: a.height + 'px', width: a.width + 'px' }, { height: b.height + 'px', width: b.width + 'px' }], { duration: 420, easing: 'cubic-bezier(.3,.8,.2,1)' }); const end = () => { Dz.classList.remove('folding'); set(mn.getAttribute('aria-expanded') === 'false'); }; run = { m, end }; m.onfinish = () => { if (run?.m === m) { run = null; end(); } }; };
    let side = null, run = null; mn.onclick = () => { if (run) { const r = run; run = null; r.m.cancel(); r.end(); } fold(!least()); };
    const yd = $('.dyc', Dz); yd.addEventListener('toggle', () => { if (yd.open) requestAnimationFrame(() => bring(yd)); });
    const more = () => panel.classList.toggle('more', box.scrollHeight - box.clientHeight - box.scrollTop > 12); box.addEventListener('scroll', more, { passive: true }); const grow = new ResizeObserver(more); [box, ...box.children].forEach((x) => grow.observe(x)); off.push(() => grow.disconnect());
    const tabs = $$('[role=tab]', Dz), pane = (i, f) => { pane0 = i; tabs.forEach((b, j) => { b.setAttribute('aria-selected', i === j); b.tabIndex = i === j ? 0 : -1; $('#dp' + j, Dz).hidden = i !== j; }); if (wide()) box.scrollTop = 0; if (f) tabs[i].focus({ preventScroll: true }); tabs[i].parentNode.scrollTo({ left: tabs[i].offsetLeft - 40, behavior: 'smooth' }); if (auto) view('yard'); };
    tabs.forEach((b, i) => { b.tabIndex = i ? -1 : 0; b.onclick = () => pane(i); b.onkeydown = (e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); pane((i + d + tabs.length) % tabs.length, true); } }; });
    $('[data-a=mix]', Dz).onclick = () => { const any = (k) => { const v = inp.filter((x) => x.name === 'dz-' + k).map((x) => x.value); return v[Math.floor(Math.random() * v.length)]; }, some = (n) => Math.random() < n; let s; do { s = { ...S, size: S.size === 'c' ? 'm' : S.size }; ['shape', 'water', 'spa', 'fall', 'deck', 'light', 'tile', 'inter', 'cope', 'house', 'roof'].forEach((k) => { s[k] = any(k); }); Object.assign(s, { ledge: some(.7), fire: some(.5), kitchen: some(.4), slide: some(.25), bar: some(.35), pergola: some(.35), pit: some(.4), green: some(.25), plants: some(.6), fence: false, mv: {} }); } while (s.shape === S.shape); sz = s.size; write(s); put(s); if (auto) view('yard'); };
    const copy = async (b) => { const u = link(), was = b.textContent; try { await navigator.clipboard.writeText(u); b.textContent = 'Link copied'; setTimeout(() => { b.textContent = was; }, 2200); } catch { prompt('Copy this link', u); } };
    $('[data-a=share]', Dz).onclick = async (e) => { const b = e.currentTarget; if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { return await navigator.share({ title: 'My pool design', url: link() }); } catch (x) { if (x.name === 'AbortError') return; } } copy(b); };
    // the picture: the yard as it is on screen now, with the logo line under it
    const shot = async () => { const c = document.createElement('canvas'), x = c.getContext('2d'); let g = null; if (D) g = D.snap(1600, 1000); c.width = g ? g.width : 1600; const H = g ? g.height : 0, u = c.width / 1600; c.height = H + Math.round(130 * u); if (photo && g) { const q = Math.max(c.width / photo.naturalWidth, H / photo.naturalHeight), w = photo.naturalWidth * q, h = photo.naturalHeight * q; x.drawImage(photo, (c.width - w) / 2, (H - h) / 2, w, h); } if (g) x.drawImage(g, 0, 0); x.fillStyle = '#061a2e'; x.fillRect(0, H, c.width, c.height - H); await document.fonts?.load('30px Marcellus').catch(() => {});
      const big = Math.max(20, 40 * u), sm = Math.max(12, 21 * u); x.fillStyle = '#fff'; x.textBaseline = 'middle'; x.font = `${big}px Marcellus, Georgia, serif`; x.fillText('Austin Custom Pools', 40 * u, H + 48 * u); x.font = `${sm}px "Instrument Sans", sans-serif`; x.fillStyle = '#c9dbe4'; const [w, h] = feet(S); x.fillText(`${name('shape', S.shape)} pool, about ${w} by ${h} feet`, 40 * u, H + 96 * u); x.textAlign = 'right'; x.fillText('281-324-7200', c.width - 40 * u, H + 48 * u); x.fillText('austincustompools.net', c.width - 40 * u, H + 96 * u); return c; };
    const save = async () => { const c = await shot(), bl = await new Promise((r) => c.toBlob(r, 'image/jpeg', .9)), f = new File([bl], 'my-pool-design.jpg', { type: 'image/jpeg' }); if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { return await navigator.share({ files: [f] }); } catch (x) { if (x.name === 'AbortError') return; } } const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(bl), download: f.name }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); };
    $$('[data-a=dl]', Dz).forEach((b) => { b.onclick = save; }); $('[data-a=copy]', Dz).onclick = (e) => copy(e.currentTarget);
    const sv = $('.dsv', Dz), sf = $('form', sv), go2 = $('.dgo', sv), opener = $('[data-a=save]', Dz), shut = () => { sv.hidden = true; opener.focus({ preventScroll: true }); };
    opener.onclick = async () => { sf.hidden = false; go2.hidden = true; $('.msg', sf).textContent = ''; $('img', sv).src = (await shot()).toDataURL('image/jpeg', .8); sv.hidden = false; sf.elements.firstName.focus({ preventScroll: true }); };
    $('.dsx', sv).onclick = shut; sv.addEventListener('click', (e) => { if (e.target === sv) shut(); }); sv.addEventListener('keydown', (e) => { if (e.key === 'Escape') shut(); if (e.key !== 'Tab') return; const f = $$('button,input:not(.vh)', sv).filter((x) => x.offsetParent), a = f[0], z = f[f.length - 1], at = e.composedPath()[0]; if (e.shiftKey && at === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && at === z) { e.preventDefault(); a.focus(); } });
    sf.onsubmit = async (e) => { e.preventDefault(); const m = $('.msg', sf), d = new FormData(sf), bad = $$('input', sf).find((x) => !x.checkValidity()); if (d.get('website')) return; if (bad) { bad.focus(); m.classList.add('bad'); m.textContent = bad.type === 'email' ? 'Check the email address.' : 'Fill in your first name.'; return; } const b = $('.btn', sf); b.disabled = true; m.classList.remove('bad'); m.textContent = 'Saving\u2026';
      const r = await send({ project: 'Saved a pool design', features: '', firstName: d.get('firstName').trim(), lastName: '', email: d.get('email').trim(), phone: '', message: mine.text().slice(0, 1500), page: location.pathname }); b.disabled = false; sf.hidden = true; go2.hidden = false; $('.msg2', sv).textContent = r === 'ok' ? 'Austin has a copy too. Keep the picture and the link, and come back to it any time.' : r === 'preview' ? 'This is a preview, so nothing was sent to Austin. The picture and the link work.' : 'We couldn\u2019t send Austin his copy, but the picture and the link are yours. To talk now, call 281-324-7200.'; $('h2', go2).focus({ preventScroll: true }); };
    $('.df2 .btn', Dz).addEventListener('click', () => { const f = $('.form'); if (!f?.elements.project) return; const r = $$('input[name=project]', f); if (!r.some((x) => x.checked)) r[0].checked = true; const on = { Spa: S.spa !== 'none', 'Tanning ledge': S.ledge, Waterfall: S.fall === 'sheer' || S.fall === 'rock', 'Fire feature': S.fire || S.pit, 'Outdoor kitchen': S.kitchen, 'Color lighting': night(S) && S.light !== 'white' }; $$('input[name=features]', f).forEach((x) => { if (x.value in on) x.checked = on[x.value]; }); });
    // your own yard: the photo never leaves the device
    const file = $('[data-photo]', Dz), bg = $('.dbg', Dz), php = $('.dph', Dz), P3 = Object.fromEntries(['turn', 'hz', 'ht'].map((k) => [k, $(`[name=dz-${k}]`, Dz)])); let turn = 0;
    const tune = () => { D?.photo({ hz: P3.hz.value / 100, h: P3.ht.value / 3.3 }); D?.spin((P3.turn.value - turn) * Math.PI / 180); turn = +P3.turn.value; $('output', P3.ht.parentNode).textContent = P3.ht.value + ' ft'; };
    const leave = () => { photo = null; bg.hidden = true; php.hidden = true; Dz.classList.remove('inyd'); D?.photo(null); view('yard'); pane(pane0); };
    file.onchange = async () => { moving(false); const f = file.files[0]; file.value = ''; if (!f || !D) return; if (bg.src) URL.revokeObjectURL(bg.src); bg.src = URL.createObjectURL(f); try { await bg.decode(); } catch { $('.dh p', Dz).textContent = 'That photo didn\u2019t open. Try a JPEG or PNG.'; return; } view('yard'); photo = bg; bg.hidden = false; php.hidden = false; Dz.classList.add('inyd'); fold(false); P3.turn.value = 0; turn = 0; P3.hz.value = 40; P3.ht.value = 7; D.photo(null); D.photo({}); tune(); views.forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === 'photo')); $('.db', Dz).scrollTop = 0; };
    for (const k in P3) P3[k].addEventListener('input', tune); $('[data-a=done]', Dz).onclick = leave; $('[data-a=again]', Dz).onclick = () => file.click();
    show(); const no = () => { yardOk(); $('.dno', Dz).hidden = false; Dz.classList.add('flat'); };
    import('./design.js' + V).then(({ design }) => { if (bye.signal.aborted) return; try { D = design(cv, { ...S }, { reduced: RM }); } catch (e) { console.warn('3D yard not available', e); return no(); } D.onready = yardOk;
      const fit = side = () => D.pan(wide() && mn.getAttribute('aria-expanded') === 'true' ? (innerWidth >= 2000 ? 247 : 210) / innerWidth : 0); fit(); listen('resize', fit); const o = new IntersectionObserver(([x]) => { D.live = x.isIntersecting; }); o.observe(cv); off.push(() => { o.disconnect(); D.dispose(); }); window.__acpYard = D;
      const spl = $('.dsp', Dz); D.onsplash = () => { spl.classList.remove('go'); void spl.offsetWidth; spl.classList.add('go'); }; D.ondone = () => view('yard');
      // Moving things. "Move things" puts a handle on everything that can go somewhere else; with a mouse you can also just take hold of it.
      const layer = document.createElement('div'), tags = {}; layer.className = 'dml'; layer.hidden = true; stage.append(layer); let held = null, folded = false;
      const say = (t) => { hint.textContent = t; }, base = 'Drag a handle to move it.', keep = (k, x) => { const m = { ...mv }; if (x === undefined) delete m[k]; else m[k] = x; mv = m; back.hidden = !Object.keys(m).length; put(read(), true); say(D.why === 'ledge' ? 'That stays off the tanning ledge. It needs deeper water.' : D.why === 'busy' ? 'Something\u2019s in the way there, so it went to the nearest open spot.' : base); };
      const lift = (k, e, el, dx = 0, dy = 0) => { held = { k, dx, dy, id: e.pointerId }; el.setPointerCapture(e.pointerId); Dz.classList.add('dmg'); e.preventDefault(); }, carry = (e) => { if (!held || e.pointerId !== held.id) return; const b = cv.getBoundingClientRect(); const x = D.place(held.k, (e.clientX - b.left) / b.width + held.dx, (e.clientY - b.top) / b.height + held.dy); if (x === undefined && held.k !== 'ledge') return; if (JSON.stringify(x) !== JSON.stringify(mv[held.k])) keep(held.k, x); }, drop = () => { held = null; Dz.classList.remove('dmg'); };
      const tag = (k) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = `<i></i><span>${MOVE[k][1]}</span>`; b.dataset.k = k; b.setAttribute('aria-label', `Move the ${lower(MOVE[k][1])}. Drag it, or use the arrow keys.`); layer.append(b);
        b.addEventListener('pointerdown', (e) => { const r = cv.getBoundingClientRect(), m = D.marks().find((q) => q[0] === k); lift(k, e, b, m[1] - (e.clientX - r.left) / r.width, m[2] - (e.clientY - r.top) / r.height); }); b.addEventListener('pointermove', carry); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, drop);
        b.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); for (let n = 1; n < 24; n++) { const x = D.nudge(k, d[0] * n * .6, d[1] * n * .6); if (JSON.stringify(x) !== JSON.stringify(mv[k])) { keep(k, x); break; } } }); return b; };
      const marks = () => { if (layer.hidden) return; const w = cv.clientWidth, h = cv.clientHeight, on = {}; D.marks().forEach(([k, x, y]) => { on[k] = 1; const b = tags[k] ||= tag(k); b.hidden = false; b.classList.toggle('held', held?.k === k); b.style.transform = `translate(${clamp(x * w, 40, w - 40).toFixed(1)}px,${(clamp(y, .02, .98) * h).toFixed(1)}px)`; }); for (const k in tags) if (!on[k]) tags[k].hidden = true; };
      moving = (on) => { if (on === !layer.hidden) return; layer.hidden = !on; Dz.classList.toggle('mvg', on); mvb.setAttribute('aria-pressed', on); $('span', mvb).textContent = on ? 'Done moving' : 'Move things'; back.hidden = !on || !Object.keys(mv).length; say(on ? base : rest); if (on) { if (photo) leave(); view('move'); if (!wide() && !least()) { fold(true); folded = true; } marks(); } else { view('yard'); if (folded) fold(false); folded = false; } };
      mvb.hidden = false; $$('[data-a=move]', Dz).forEach((b) => { b.hidden = false; b.onclick = () => moving(b === mvb ? layer.hidden : true); }); back.onclick = () => { mv = {}; back.hidden = true; put(read()); say('Everything is back where it started.'); };
      let look = 0; cv.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || e.buttons || photo || D.diving || look) return; look = requestAnimationFrame(() => { look = 0; const b = cv.getBoundingClientRect(); cv.style.cursor = D.grab((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height) ? 'move' : ''; }); });
      cv.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button || photo || D.diving) return; const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height, k = D.grab(x, y); if (!k) return; const m = D.marks().find((q) => q[0] === k); if (!m) return; lift(k, e, cv, m[1] - x, m[2] - y); held.x = e.clientX; held.y = e.clientY; e.stopImmediatePropagation(); });
      cv.addEventListener('pointermove', (e) => { if (!held) return; e.stopImmediatePropagation(); if (held.x !== undefined) { if (Math.hypot(e.clientX - held.x, e.clientY - held.y) < 5) return; held.x = undefined; } carry(e); }); for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, (e) => { if (held) { e.stopImmediatePropagation(); drop(); } });
      // handles on the pool for its length and width
      D.onframe = () => { marks(); const on = layer.hidden && S.size === 'c' && !pane0 && !photo && !D.diving && !Dz.classList.contains('flat'); if (hd[0].hidden === on) hd.forEach((h) => { h.hidden = !on; }); if (!on) return; const p = D.handles(), w = cv.clientWidth, h = cv.clientHeight; hd.forEach((b) => { const q = p[b.dataset.p]; b.style.transform = `translate(${(q[0] * w).toFixed(1)}px,${(q[1] * h).toFixed(1)}px)`; b.textContent = Math.round(S[b.dataset.p]) + ' ft'; }); };
      hd.forEach((b) => { const k = b.dataset.p, x = $(`[name=dz-${k}]`, Dz); let on = false; b.addEventListener('pointerdown', (e) => { on = true; b.setPointerCapture(e.pointerId); e.preventDefault(); }); b.addEventListener('pointermove', (e) => { if (!on) return; const r = cv.getBoundingClientRect(), v = Math.round(clamp(D.pull(k, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height), +x.min, +x.max)); if (v && v !== S[k]) { x.value = v; put(read(), true); } }); for (const t of ['pointerup', 'pointercancel']) b.addEventListener(t, () => { on = false; }); });
      let p = null; cv.addEventListener('pointerdown', (e) => { p = { x: e.clientX, y: e.clientY, m: 0 }; cv.setPointerCapture(e.pointerId); });
      cv.addEventListener('pointermove', (e) => { if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y, b = cv.getBoundingClientRect(); p.m += Math.abs(dx) + Math.abs(dy); if (p.m < 6) return; if (photo) D.drag((p.x - b.left) / b.width, (p.y - b.top) / b.height, (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); else if (!D.diving) { D.turn(dx / cv.clientWidth, e.pointerType === 'mouse' ? dy / cv.clientHeight : 0); views.forEach((v) => v.setAttribute('aria-pressed', false)); } p.x = e.clientX; p.y = e.clientY; });
      cv.addEventListener('pointerup', (e) => { const b = cv.getBoundingClientRect(); if (p && p.m < 6) D.tap((e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height); p = null; }); cv.addEventListener('pointercancel', () => { p = null; });
    }).catch((e) => { console.warn(e); no(); });
  }

  // ---- quote form. In Wix the lead goes to the page code; it only says "sent" once Wix confirms it.
  $$('.form').forEach((f) => {
    const st = $$('fieldset', f), nx = $('.next', f), bk = $('.bk', f), msg = $('.msg', f); let i = 0;
    const s = (n) => { i = n; st.forEach((x, j) => { x.hidden = j !== i; }); bk.hidden = !i; nx.textContent = i === st.length - 1 ? f.dataset.cta || 'Get my free quote' : 'Next'; msg.textContent = ''; };
    const say = (t, bad) => { msg.textContent = t; msg.classList.toggle('bad', !!bad); };
    bk.onclick = () => s(i - 1); s(0);
    f.onsubmit = async (e) => {
      e.preventDefault();
      if (i < st.length - 1) { if (!i && !f.elements.project.value) return say('Pick one to continue.', true); s(i + 1); $('input,textarea', st[i]).focus({ preventScroll: true }); return; }
      const bad = $$('input,textarea', st[i]).find((x) => !x.checkValidity()); if (bad) { bad.focus(); return say(bad.type === 'email' ? 'Check the email address.' : 'Fill in your name, email and phone so we can reach you.', true); }
      const d = new FormData(f); if (d.get('website')) return; // honeypot
      const lead = { project: d.get('project'), features: d.getAll('features').join(', '), firstName: d.get('firstName').trim(), lastName: d.get('lastName').trim(), email: d.get('email').trim(), phone: d.get('phone').trim(), message: (mine ? mine.text() + '\n\n' : '') + d.get('message').trim().slice(0, mine ? 1000 : 1500), page: location.pathname };
      nx.disabled = true; say('Sending\u2026'); const r = await send(lead); nx.disabled = false;
      if (r === 'ok') { f.innerHTML = '<h3 tabindex="-1">Got it. We\u2019ll be in touch within 24 hours.</h3><p style="margin-top:12px">If you\u2019d rather talk now, call <a class="tl" href="tel:2813247200">281-324-7200</a>.</p>'; $('h3', f).focus(); }
      else say(r === 'preview' ? 'This is a preview, so nothing was sent. The form goes live with the Wix site.' : 'That didn\u2019t go through. Please call 281-324-7200 and we\u2019ll take it from there.', r !== 'preview');
    };
  });
  function send(lead) {
    return new Promise((ok) => {
      const id = Math.random().toString(36).slice(2); const t = setTimeout(() => done('error'), 15000); let mo;
      const done = (r) => { clearTimeout(t); mo?.disconnect(); removeEventListener('message', on); ok(r); };
      const on = (e) => { if (e.source === parent && e.data?.type === 'acp-lead-result' && e.data.id === id) done(e.data.ok ? 'ok' : 'error'); };
      if (host) { // custom element inside Wix
        mo = new MutationObserver(() => { try { const r = JSON.parse(host.getAttribute('lead-result')); if (r.id === id) done(r.ok ? 'ok' : 'error'); } catch {} }); mo.observe(host, { attributes: true, attributeFilter: ['lead-result'] });
        host.dispatchEvent(new CustomEvent('acp-lead', { detail: { id, lead } }));
      } else if (parent !== window) { addEventListener('message', on); parent.postMessage({ type: 'acp-lead', id, lead }, '*'); } else done('preview');
    });
  }
  tick(); listen('load', ask); if (/^#[\w-]+$/.test(location.hash)) { const t = $(location.hash); t && setTimeout(() => go(t.getBoundingClientRect().top + scrollY), 400); }
  // On the Wix test site only: when a new version goes up, an open page updates itself and stays where you were.
  if (host?.page && new URLSearchParams(location.search).has('rc')) {
    const get = () => fetch(`${BASE.href.replace(/assets\/$/, '')}${host.page()}.html`, { cache: 'no-cache' }).then((r) => (r.ok ? r.text() : '')), typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA)$/.test(a.tagName) && !['radio', 'checkbox', 'range'].includes(a.type); }; let was = '';
    const look = async () => { if (document.hidden) return; try { const t = await get(); if (!t) return; if (was && t !== was && !typing()) { sessionStorage.acpAt = location.pathname + '|' + Math.round(scrollY); location.reload(); } was ||= t; } catch {} };
    get().then((t) => { was = t; }).catch(() => {}); const tick2 = setInterval(look, 15000); listen('focus', look); off.push(() => clearInterval(tick2));
    try { const [p, y] = (sessionStorage.acpAt || '').split('|'); sessionStorage.removeItem('acpAt'); if (p === location.pathname) setTimeout(() => scrollTo({ top: +y, behavior: 'instant' }), 700); } catch {}
  }
  return () => { // the element left the page
    bye.abort(); off.forEach((f) => f()); io.disconnect(); if (open || drawer.classList.contains('on')) closeAll(); if (window.__acpBuild) { window.__acpBuild.live = false; window.__acpBuild = null; } $$('video').forEach((v) => { v.pause(); v.removeAttribute('src'); v.load(); });
    setTimeout(() => $$('canvas').forEach((c) => c.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()), 300);
  };
}
if (!window.ACP_EMBED) { const r = document.querySelector('.acp'); if (r) start(r); }
