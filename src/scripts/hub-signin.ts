// The sign-in form (components/hub/SignIn.astro). One form with five steps, so it works the same on /hub and in the designer's pop-up.
import { HubError, google, loadCaptcha, loadProfile, sendReset, signIn, signUp, verify, type Member, type Profile } from './hub';

type Step = 'up' | 'in' | 'code' | 'reset' | 'sent';
const STEPS: Record<Step, { heading?: string; line?: string; show: string[]; submit?: string; swap?: string }> = {
  up: { show: ['first', 'email', 'password', 'tips', 'google'], submit: 'Create my account', swap: 'I already have an account' },
  in: { heading: 'Welcome back', show: ['email', 'password', 'google'], submit: 'Sign in', swap: 'Create a free account' },
  code: { heading: 'Check your email', line: 'We sent you a code to confirm it’s really you. Type it here.', show: ['code'], submit: 'Confirm', swap: 'Start again' },
  reset: { heading: 'Reset your password', line: 'We’ll email you a link to choose a new one.', show: ['email'], submit: 'Email me a link', swap: 'Back to sign in' },
  sent: { heading: 'Check your email', line: 'If that address has an account, a link to choose a new password is on its way.', show: [], swap: 'Back to sign in' },
};
const SAY: Record<HubError['code'], string> = {
  password: 'That email and password don’t match. Try again, or reset your password.',
  exists: 'That email already has an account. Sign in instead, or continue with Google if that’s how you joined.',
  captcha: 'We couldn’t check that you’re a person. Turn off any ad blocker for this page and try again.',
  code: 'That code isn’t right, or it has expired. Check the newest email.',
  reset: 'This account needs a new password. Choose “Forgot your password?” below.',
  signedout: 'You were signed out. Please sign in again.',
  network: 'We couldn’t reach the sign-in service. Check your connection and try again.',
  other: 'Something went wrong on our end. Please try again in a minute.',
};
export const say = (err: unknown) => SAY[err instanceof HubError ? err.code : 'other'];
export const track = (action: string) => (window as any).gtag?.('event', 'member_hub', { action });

export function signInForm(root: HTMLElement, opts: { returnTo: string; done: (m: Member, p: Profile) => void | Promise<void> }) {
  const el = <T extends HTMLElement>(n: string) => root.querySelector<T>(`[data-si="${n}"]`)!;
  const form = el<HTMLFormElement>('form'), error = el('error'), submit = el<HTMLButtonElement>('submit');
  const val = (n: string) => (form.elements.namedItem(n) as HTMLInputElement).value.trim();
  const tips = () => (form.elements.namedItem('tips') as HTMLInputElement).checked;
  let step: Step = 'up';

  function go(next: Step, focus = true) {
    step = next;
    const s = STEPS[next];
    error.textContent = '';
    el('heading').textContent = s.heading ?? root.dataset.heading!;
    el('line').textContent = s.line ?? '';
    el('line').hidden = !s.line;
    root.querySelectorAll<HTMLElement>('[data-f]').forEach((f) => { f.hidden = !s.show.includes(f.dataset.f!); });
    el('google-part').hidden = !s.show.includes('google');
    el('why').hidden = next !== 'up';
    submit.hidden = !s.submit;
    submit.textContent = s.submit ?? '';
    el('swap').textContent = s.swap!;
    el('forgot').hidden = next !== 'in';
    el('hint').hidden = next !== 'up';
    (form.elements.namedItem('password') as HTMLInputElement).autocomplete = next === 'up' ? 'new-password' : 'current-password';
    if (focus) root.querySelector<HTMLElement>('[data-f]:not([hidden]) .input')?.focus({ preventScroll: true });
  }
  const wrong = (field: string, text: string) => {
    error.textContent = text;
    const i = form.elements.namedItem(field) as HTMLInputElement;
    i.setAttribute('aria-invalid', 'true');
    i.focus();
  };
  async function busy(b: HTMLButtonElement, run: () => Promise<void>) {
    error.textContent = '';
    b.disabled = true;
    b.setAttribute('aria-busy', 'true');
    try { await run(); } catch (err) { console.warn('Hub sign-in:', err); error.textContent = say(err); } finally { b.disabled = false; b.removeAttribute('aria-busy'); }
  }

  // "Why am I signing up?": opens on hover, tap or keyboard. Escape or a tap elsewhere closes it.
  const why = el('why'), ask = why.querySelector<HTMLButtonElement>('[data-why]')!, tip = why.querySelector<HTMLElement>('[data-why-tip]')!;
  let pinned = false;
  const tell = (on: boolean) => { tip.hidden = !on; ask.setAttribute('aria-expanded', String(on)); if (!on) pinned = false; };
  why.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') tell(true); });
  why.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !pinned) tell(false); });
  ask.addEventListener('click', () => { const on = !pinned; tell(on); pinned = on; });
  why.addEventListener('focusout', (e) => { if (!why.contains(e.relatedTarget as Node)) tell(false); });
  why.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !tip.hidden) { e.preventDefault(); e.stopPropagation(); tell(false); } });
  document.addEventListener('pointerdown', (e) => { if (!why.contains(e.target as Node)) tell(false); });

  form.addEventListener('input', (e) => (e.target as HTMLElement).removeAttribute('aria-invalid'));
  form.addEventListener('focusin', () => { loadCaptcha().catch(() => {}); }, { once: true });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const show = STEPS[step].show, email = val('email');
    if (show.includes('first') && !val('first')) return wrong('first', 'Type your first name.');
    if (show.includes('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return wrong('email', 'Type your email address, like you@example.com.');
    const password = (form.elements.namedItem('password') as HTMLInputElement).value;
    if (show.includes('password') && !password) return wrong('password', 'Type your password.');
    if (step === 'up' && password.length < 8) return wrong('password', 'Use at least 8 characters for your password.');
    if (step === 'code' && !val('code')) return wrong('code', 'Type the code from the email.');
    const was = step;
    busy(submit, async () => {
      if (was === 'reset') { await sendReset(email); return go('sent'); }
      const r = was === 'up' ? await signUp(val('first'), email, password, el('captcha')) : was === 'in' ? await signIn(email, password, el('captcha')) : await verify(val('code'));
      if (r === 'verify') return go('code');
      if (r === 'approval') { error.textContent = 'Thanks! We need to approve this account first. We’ll email you.'; return; }
      const profile = await loadProfile(tips());
      track(was === 'in' ? 'sign_in' : 'sign_up');
      form.reset();
      go('up', false);
      await opts.done(r, profile);
    });
  });
  const g = el<HTMLButtonElement>('google');
  g.addEventListener('click', () => busy(g, () => google(opts.returnTo, tips())));
  el('swap').addEventListener('click', () => go(step === 'up' ? 'in' : step === 'in' || step === 'code' ? 'up' : 'in'));
  el('forgot').addEventListener('click', () => go('reset'));
  return { go };
}
