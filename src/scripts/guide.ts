// The interactive strategy guide: password, videos that play in place, the seven tools and "My plan".
// Everything a visitor types stays in their own browser (localStorage) and is never sent anywhere.
import { BRAND_CHECKS, CHANNELS, GUIDE_LOCK, LEAKS, STAGES } from '../data/guide';
import { dropdown } from './drop';

const OPEN = 'bm-guide-open', SAVED = 'bm-guide';
const get = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k: string, v: string | null) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch { /* private window */ } };
const unlockKey = (s: string) => s.replace(/[^a-z0-9]/gi, '').toUpperCase();
const sha = async (s: string) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map((b) => b.toString(16).padStart(2, '0')).join('');

const gate = document.querySelector<HTMLElement>('[data-gate]')!;
const lock = document.querySelector<HTMLTemplateElement>('[data-guide-body]')!;

function open(fresh: boolean) {
  gate.hidden = true;
  lock.before(lock.content.cloneNode(true));
  document.querySelectorAll<HTMLElement>('.guide [data-drop]').forEach(dropdown);
  videos();
  const show = plan();
  tools(show);
  rail();
  if (fresh) { scrollTo({ top: 0, behavior: 'instant' }); document.querySelector<HTMLElement>('.guide h1')?.focus({ preventScroll: true }); }
  else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
}

const form = gate.querySelector('form')!, input = form.querySelector('input')!, note = form.querySelector<HTMLElement>('[data-note]')!;
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (await sha(unlockKey(input.value)) === GUIDE_LOCK) { put(OPEN, GUIDE_LOCK); open(true); return; }
  note.textContent = input.value.trim() ? 'That’s not it. Check the password in your guide email.' : 'Type the password from your guide email.';
  input.setAttribute('aria-invalid', 'true');
  input.focus(); input.select();
});
input.addEventListener('input', () => { note.textContent = ''; input.removeAttribute('aria-invalid'); });

/* ---------- Videos ---------- */
function videos() {
  const stopOthers = (keep?: Element) => document.querySelectorAll('.gp__frame').forEach((f) => {
    if (f === keep) return;
    f.querySelector('video')?.pause();
    const yt = f.querySelector('iframe');
    if (yt) (yt as any).replaceWith((yt as any).poster); // YouTube has no pause without its own script, so its picture comes back
  });
  document.querySelectorAll<HTMLAnchorElement>('.guide a[data-gv], .guide a[data-gv-yt]').forEach((a) => a.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const d = a.dataset, frame = a.closest<HTMLElement>('.gp__frame') ?? a.closest('[data-gp]')!.querySelector<HTMLElement>('.gp__frame')!;
    stopOthers(frame);
    let el: HTMLVideoElement | HTMLIFrameElement;
    if (d.gvYt) {
      el = Object.assign(document.createElement('iframe'), { src: `${d.gvYt}?rel=0&autoplay=1&playsinline=1`, title: d.gvName, allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', referrerPolicy: 'strict-origin-when-cross-origin' });
      (el as any).poster = a;
    } else {
      const v = document.createElement('video');
      v.controls = v.playsInline = true; v.poster = d.gvPoster!; v.src = d.gv!; v.setAttribute('aria-label', d.gvName!);
      if (d.gvCc) v.append(Object.assign(document.createElement('track'), { kind: 'captions', srclang: 'en', label: 'English', src: d.gvCc }));
      v.addEventListener('play', () => stopOthers(frame));
      el = v;
    }
    frame.replaceChildren(el);
    a.closest('.gp__list')?.querySelectorAll('a').forEach((x) => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current'));
    el.focus({ preventScroll: true });
    if (el instanceof HTMLVideoElement) el.play().catch(() => {});
  }));
}

/* ---------- My plan ---------- */
type Saved = { v: Record<string, string | boolean>; done: string[]; notes: Record<string, string> };
const state: Saved = { v: {}, done: [], notes: {}, ...(() => { try { return JSON.parse(get(SAVED) || '{}'); } catch { return {}; } })() };
const save = () => put(SAVED, JSON.stringify(state));

function plan() {
  const list = document.querySelector<HTMLElement>('[data-plan]')!, empty = document.querySelector<HTMLElement>('[data-plan-empty]')!, acts = document.querySelector<HTMLElement>('[data-plan-acts]')!;
  const said = document.querySelector<HTMLElement>('[data-plan-said]')!;
  const rows = () => STAGES.filter((s) => state.notes[s.id] || state.done.includes(s.id)).map((s) => ({ s, note: state.notes[s.id], act: state.done.includes(s.id) ? s.action : '' }));
  const show = () => {
    const all = rows();
    list.replaceChildren(...all.map(({ s, note, act }) => {
      const li = document.createElement('li'), h = document.createElement('h3');
      h.textContent = s.title; li.append(h);
      if (note) li.append(Object.assign(document.createElement('p'), { textContent: note }));
      if (act) li.append(Object.assign(document.createElement('p'), { textContent: act, className: 'todo' }));
      return li;
    }));
    empty.hidden = all.length > 0; acts.hidden = !all.length;
    document.querySelectorAll<HTMLElement>('[data-stop]').forEach((a) => a.classList.toggle('is-lit', state.done.includes(a.dataset.stop!)));
  };
  document.querySelectorAll<HTMLInputElement>('[data-act]').forEach((c) => {
    c.checked = state.done.includes(c.dataset.act!);
    c.addEventListener('change', () => { state.done = state.done.filter((x) => x !== c.dataset.act); if (c.checked) state.done.push(c.dataset.act!); save(); show(); });
  });
  document.querySelector('[data-copy]')!.addEventListener('click', async () => {
    const text = ['My marketing plan', ...rows().map(({ s, note, act }) => [s.title, note, act && `This week: ${act}`].filter(Boolean).join('\n'))].join('\n\n');
    try { await navigator.clipboard.writeText(text); said.textContent = 'Copied. Paste it into an email or a note.'; } catch { said.textContent = 'Your browser blocked the copy. Select the text above and copy it.'; }
  });
  document.querySelector('[data-print]')!.addEventListener('click', () => print());
  let sure = 0;
  const clear = document.querySelector<HTMLButtonElement>('[data-clear]')!;
  clear.addEventListener('click', () => {
    if (Date.now() - sure > 5000) { sure = Date.now(); clear.textContent = 'Erase everything?'; setTimeout(() => { clear.textContent = 'Start over'; }, 5000); return; }
    put(SAVED, null); location.reload();
  });
  show();
  return show;
}

/* ---------- Tools ---------- */
function tools(show: () => void) {
  const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');
  const int = (n: number) => Math.ceil(n - 1e-9).toLocaleString('en-US');
  const say = (n: number, one: string, many = one + 's') => `${int(n)} ${Math.ceil(n - 1e-9) === 1 ? one : many}`;
  const b = (s: string) => `<strong>${s}</strong>`;
  const run: Record<string, (t: HTMLElement) => string> = {
    // Each one draws its result and returns the line for My plan. Only numbers and our own words go in as HTML.
    purpose(t) {
      const { goal, sale, close, rev } = nums(t), o = out(t);
      if (!goal || !sale || !close) { o.innerHTML = '<p>Fill in your goal, average sale and close rate to see your number.</p>'; return ''; }
      const cust = goal / sale, leads = cust / (Math.min(close, 100) / 100), mo = leads / 12;
      // The PDF's two anchors: SBA guidance is for businesses under $5 million; Gartner's survey covers mostly large companies.
      const small = rev < 5e6, budget = small ? `${usd(rev * .07)} to ${usd(rev * .08)}` : `about ${usd(rev * .077)}`;
      o.innerHTML = `<p><span class="gt__big">${int(mo)} a month</span>That’s ${b(say(leads, 'qualified lead'))} this year to win ${b(say(cust, 'new customer'))}.</p>`
        + (rev ? `<p>${small ? 'The long-standing SBA guideline is 7–8% of revenue' : 'Companies in Gartner’s 2025 survey averaged 7.7% of revenue'}. For you, that’s ${b(budget)} a year for marketing.</p>` : '');
      return `Goal: ${usd(goal)} in new revenue. That takes ${say(cust, 'new customer')} from ${say(leads, 'qualified lead')}, about ${int(mo)} a month.${rev ? ` Budget guideline: ${budget} a year.` : ''}`;
    },
    customer(t) {
      const f = [...t.querySelectorAll<HTMLInputElement>('[data-k]')], p = t.querySelector<HTMLElement>('[data-state]')!;
      const words = Object.fromEntries(f.map((i) => { const s = document.createElement('span'); s.textContent = i.value.trim() || i.placeholder; s.className = i.value.trim() ? 'is-set' : ''; return [i.dataset.k!, s]; }));
      p.replaceChildren('For ', words.who, ' who ', words.need, ', ', words.brand, ' is the ', words.cat, ' that ', words.gain, '. Unlike ', words.alt, ', we ', words.proof, '.');
      return f.every((i) => i.value.trim()) ? p.textContent! : '';
    },
    brand: (t) => checks(t, BRAND_CHECKS, ['Start here.', 'A shaky start.', 'Halfway there.', 'Nearly there.', 'Rock solid.'], 'brand basics in place'),
    sales(t) {
      const { leads, now, then, sale } = nums(t), o = out(t);
      if (!leads || !sale || then <= now) { o.innerHTML = `<p>${then <= now && leads && sale ? 'Set “You could close” higher than what you close now.' : 'Fill in your leads and average sale to see the difference.'}</p>`; return ''; }
      const more = (leads * (Math.min(then, 100) - now)) / 100, yr = more * 12 * sale;
      const wins = Number.isInteger(more) ? more.toLocaleString('en-US') : more.toFixed(1);
      o.innerHTML = `<p><span class="gt__big">${usd(yr)}</span>more revenue a year, from the same ${b(leads.toLocaleString('en-US'))} leads a month and the same ad budget.</p><p>That’s ${b(`${wins} more ${more === 1 ? 'sale' : 'sales'}`)} every month.</p>`;
      return `Closing ${then}% instead of ${now}% of ${leads} leads a month is worth ${usd(yr)} more a year.`;
    },
    infrastructure(t) {
      t.querySelectorAll<HTMLInputElement>('input').forEach((c, i) => t.querySelectorAll('[data-hole]')[i].classList.toggle('is-plugged', c.checked));
      return checks(t, LEAKS, ['It’s pouring out.', 'Still leaking fast.', 'Half plugged.', 'Almost watertight.', 'Watertight. Now pour.'], 'leaks plugged');
    },
    demand(t) {
      const pick = (k: string) => t.querySelector<HTMLInputElement>(`input[name="g-${k}"]:checked`)!.value;
      const buyers = pick('buyers') as 'looking' | 'new', fast = pick('speed') === 'fast', cost = Number(pick('cost'));
      // Always channels that reach the people picked. In a hurry: what works fast first, then one to build alongside it.
      const speed = { slow: 2, medium: 1, fast: 0 }, afford = (c: (typeof CHANNELS)[number]) => (c.cost <= cost ? 1 : 0) + (cost > 1 && c.cost > 1 ? 1 : 0);
      const pool = CHANNELS.filter((c) => c.buyers.includes(buyers)).sort((x, y) => speed[y.speed] - speed[x.speed] || afford(y) - afford(x));
      const now = fast ? pool.filter((c) => c.speed === 'fast') : pool.slice(0, 3), next = fast ? pool.filter((c) => c.speed !== 'fast').slice(0, 1) : [];
      const pace = { fast: 'Works fast', medium: 'Takes a few months', slow: 'Takes many months' };
      const row = (c: (typeof CHANNELS)[number], lead = '') => `<li>${lead && `<em>${lead}</em>`}<b>${c.name}</b><span>${c.best}. ${pace[c.speed]}. Cost to start: ${c.costLabel.toLowerCase()}.</span></li>`;
      out(t).innerHTML = now.map((c) => row(c)).join('') + next.map((c) => row(c, 'Build this alongside')).join('');
      return `Start with: ${now.slice(0, 2).map((c) => c.name).join(', then ')}.${next.length ? ` Build alongside: ${next[0].name}.` : ''}`;
    },
    measure(t) {
      const { spend, leads, cust, sale, margin } = nums(t), o = out(t);
      if (!spend || !cust || !sale || !margin) { o.innerHTML = '<p>Fill in your spend, customers, average sale and margin to see your result.</p>'; return ''; }
      const rev = cust * sale, gross = (rev * Math.min(margin, 100)) / 100, net = gross - spend;
      const line = net >= 0 ? `made ${usd(net)} after paying for itself` : `fell ${usd(-net)} short of paying for itself on the first sale`;
      o.innerHTML = `<p><span class="gt__big">${net < 0 ? '−' : '+'}${usd(Math.abs(net))}</span>${net >= 0 ? 'profit left after marketing paid for itself.' : 'on the first sale. Repeat buyers and referrals may still make it pay.'}</p>`
        + `<p>${leads ? `${b(usd(spend / leads))} a lead. ` : ''}${b(usd(spend / cust))} a customer. ${b((rev / spend).toFixed(1).replace(/\.0$/, '') + '×')} return on spend.</p>`;
      return `Last month’s ${usd(spend)} in marketing ${line}. Cost per customer: ${usd(spend / cust)}.`;
    },
  };
  function checks(t: HTMLElement, items: [string, string][], words: string[], unit: string) {
    const on = [...t.querySelectorAll<HTMLInputElement>('input')].map((c) => c.checked), n = on.filter(Boolean).length;
    const next = items.filter((_, i) => !on[i])[0]?.[1];
    t.style.setProperty('--ok', String(n / items.length));
    const o = out(t), head = document.createElement('b');
    head.textContent = words[Math.floor((n / items.length) * (words.length - 1))];
    o.replaceChildren(head, next ? `${n} of ${items.length} ${unit}. Fix next: ${next[0].toLowerCase()}${next.slice(1)}.` : `All ${n} ${unit}.`);
    return next ? `${n} of ${items.length} ${unit}. Fix next: ${next[0].toLowerCase()}${next.slice(1)}.` : `All ${n} ${unit}.`;
  }
  const out = (t: HTMLElement) => t.querySelector<HTMLElement>('[data-out]')!;
  const num = (s: string) => Math.max(0, Number(s.replace(/[^\d.]/g, '')) || 0);
  const nums = (t: HTMLElement) => Object.fromEntries([...t.querySelectorAll<HTMLInputElement>('[data-k]')].map((i) => [i.dataset.k!, num(i.value)])) as Record<string, number>;

  document.querySelectorAll<HTMLElement>('[data-tool]').forEach((t) => {
    const id = t.dataset.tool!, fields = [...t.querySelectorAll<HTMLInputElement>('input')], isNum = !!t.querySelector('.gt__nums');
    fields.forEach((f) => { const was = state.v[f.id]; if (was === undefined) return; if (typeof was === 'boolean') f.checked = was; else f.value = was; });
    run[id](t);
    const changed = () => {
      fields.forEach((f) => { state.v[f.id] = f.type === 'text' ? f.value : f.checked; });
      state.notes[id] = run[id](t);
      save(); show();
    };
    t.addEventListener('input', changed);
    t.addEventListener('change', changed);
    if (isNum) t.addEventListener('focusout', (e) => { const f = e.target as HTMLInputElement; if (f.dataset.k) { f.value = num(f.value).toLocaleString('en-US'); state.v[f.id] = f.value; save(); } });
  });
}

/* ---------- The fuse that burns along the stages ---------- */
function rail() {
  const nav = document.querySelector<HTMLElement>('[data-rail]')!, stops = [...nav.querySelectorAll<HTMLAnchorElement>('a')];
  const parts = stops.map((a) => document.getElementById(a.hash.slice(1))!);
  let queued = false;
  const paint = () => {
    queued = false;
    const line = innerHeight * .4, tops = parts.map((p) => p.getBoundingClientRect().top - line);
    let i = tops.findLastIndex((t) => t <= 0);
    const span = i >= 0 && i < parts.length - 1 ? -tops[i] / (tops[i + 1] - tops[i]) : 0;
    nav.style.setProperty('--burn', String(Math.max(0, Math.min(1, (Math.max(i, 0) + span) / (parts.length - 1)))));
    stops.forEach((a, n) => { a.classList.toggle('is-past', n <= i); n === i ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'); });
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask);
  paint();
}

if (get(OPEN) === GUIDE_LOCK) open(false);
