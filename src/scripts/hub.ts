// Member accounts for /hub and "Save to my hub" in the signature designer.
// Accounts live in their own Wix project, "Because Marketing Member Hub", and nowhere else. Wix checks passwords and Google
// sign-ins; this site never stores a password. Each member can read and change only their own rows (collection permissions
// "site member author" on HubSignatures, HubProfiles, HubOrders and HubQrCodes). The client ID below is public by design.
import type { Signature } from '../data/signature';
import { readSignature } from '../data/signature';
import { BLANK_BUSINESS, readBusiness, type Business } from '../data/business';
import { readLook, type Look, type QrCode } from '../data/qr';
import { cleanFavs, favs, setFavs } from './fav-store';

const API = 'https://www.wixapis.com';
const CLIENT = 'e707467f-d052-4aa5-9905-12fd8013f5fe';
const GOOGLE = '0e6a50f5-b523-4e29-990d-f37fa2ffdd69'; // Wix's connection ID for Google
const CAPTCHA = '6LdoPaUfAAAAAJphvHoUoOob7mx0KDlXyXlgrx5v'; // Wix's own invisible reCAPTCHA key, the one its sign-in accepts
const KEY = 'bm-hub', FLOW = 'bm-hub-flow';

/** `photo` is the picture they added in the hub, else the one on their account (Google's, or one they gave Wix), else ''. `at` is when we last asked. */
export type Member = { id: string; email: string; firstName: string; photo?: string; at?: number };
export type Saved = { id: string; name: string; design: Signature; updated: string };
export type Profile = { firstName: string; tips: boolean; watched: string[]; business: Business; favorites: string[]; photo: string };
type Session = { refresh: string; access: string; until: number; member?: Member };

export class HubError extends Error {
  constructor(public code: 'password' | 'exists' | 'captcha' | 'code' | 'reset' | 'signedout' | 'network' | 'other', message = code as string) { super(message); }
}
const CODES: Record<string, HubError['code']> = { '-19976': 'password', '-19999': 'password', '-19995': 'exists', '-19971': 'captcha', '-19970': 'captcha', '-19973': 'reset' };

async function call(method: string, path: string, body?: unknown, token?: string): Promise<any> {
  let res: Response;
  try {
    res = await fetch(API + path, {
      method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: token } : {}) },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  } catch { throw new HubError('network'); }
  const data = await res.json().catch(() => ({}));
  if (res.ok) return data;
  const code = CODES[data?.details?.applicationError?.code] ?? (res.status === 401 ? 'signedout' : 'other');
  throw new HubError(code, `Wix ${path} returned ${res.status}`);
}

// ---- Session ----
const read = (): Session | null => { try { return JSON.parse(localStorage.getItem(KEY) ?? 'null'); } catch { return null; } };
const write = (s: Session | null) => {
  try { if (s) localStorage.setItem(KEY, JSON.stringify(s)); else localStorage.removeItem(KEY); } catch { /* private mode: signed in for this page only */ }
  session = s;
  dispatchEvent(new Event('bm-hub')); // the header's hub icon listens
};
let session = read();
const tokens = (t: any, member?: Member): Session => ({ access: t.access_token, refresh: t.refresh_token, until: Date.now() + (t.expires_in - 120) * 1000, member });
export const signedIn = () => !!session;

let refreshing: Promise<string> | undefined;
async function access(): Promise<string> {
  if (!session) throw new HubError('signedout');
  if (Date.now() < session.until) return session.access;
  refreshing ??= call('POST', '/oauth2/token', { clientId: CLIENT, grantType: 'refresh_token', refreshToken: session.refresh })
    .then((t) => { write(tokens({ ...t, refresh_token: t.refresh_token ?? session!.refresh }, session!.member)); return session!.access; })
    .catch((err) => { if (err.code !== 'network') { write(null); throw new HubError('signedout'); } throw err; })
    .finally(() => { refreshing = undefined; });
  return refreshing;
}
/** A call as the signed-in member. */
async function mine(method: string, path: string, body?: unknown) {
  try { return await call(method, path, body, await access()); } catch (err) {
    if (err instanceof HubError && err.code === 'signedout') write(null);
    throw err;
  }
}

// ---- Signing in ----
let visitor: Promise<string> | undefined;
const visitorToken = () => (visitor ??= call('POST', '/oauth2/token', { clientId: CLIENT, grantType: 'anonymous' }).then((t) => t.access_token).catch((e) => { visitor = undefined; throw e; }));
const b64 = (b: Uint8Array) => btoa(String.fromCharCode(...b)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const random = () => b64(crypto.getRandomValues(new Uint8Array(32)));
async function pkce() {
  const verifier = random();
  return { verifier, challenge: b64(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)))), state: random() };
}
async function authorizeUrl(p: Awaited<ReturnType<typeof pkce>>, extra: Record<string, string>): Promise<string> {
  const { redirectSession } = await call('POST', '/_api/redirects-api/v1/redirect-session', {
    auth: { authRequest: { clientId: CLIENT, codeChallenge: p.challenge, codeChallengeMethod: 'S256', responseType: 'code', scope: 'offline_access', state: p.state, ...extra } },
  }, await visitorToken());
  if (!/^https:\/\//.test(redirectSession?.fullUrl ?? '')) throw new HubError('other', 'No sign-in address');
  return redirectSession.fullUrl;
}
async function finish(code: string, verifier: string, redirectUri?: string) {
  write(tokens(await call('POST', '/oauth2/token', { clientId: CLIENT, grantType: 'authorization_code', code, codeVerifier: verifier, ...(redirectUri ? { redirectUri } : {}) })));
  return me();
}
/** Trades Wix's session token for this member's own access, through a hidden frame so the visitor stays on the page. */
async function openSession(sessionToken: string) {
  const p = await pkce(), url = await authorizeUrl(p, { responseMode: 'web_message', prompt: 'none', sessionToken });
  const frame = document.createElement('iframe');
  frame.hidden = true;
  frame.title = 'Signing in';
  const code = await new Promise<string>((resolve, reject) => {
    const done = () => { clearTimeout(timer); removeEventListener('message', hear); frame.remove(); };
    const hear = (e: MessageEvent) => {
      if (e.origin !== new URL(url).origin || e.data?.state !== p.state) return;
      done();
      if (e.data.code) resolve(e.data.code); else reject(new HubError('other', String(e.data.error ?? 'No code')));
    };
    const timer = setTimeout(() => { done(); reject(new HubError('network')); }, 20000);
    addEventListener('message', hear);
    frame.src = url;
    document.body.append(frame);
  });
  return finish(code, p.verifier);
}

let captchaReady: Promise<any> | undefined;
/** Loads Google's bot check only when somebody starts signing in. */
export const loadCaptcha = () => (captchaReady ??= new Promise((resolve, reject) => {
  const s = document.createElement('script');
  s.src = 'https://www.google.com/recaptcha/enterprise.js?render=explicit';
  s.onload = () => (window as any).grecaptcha.enterprise.ready(() => resolve((window as any).grecaptcha.enterprise));
  s.onerror = () => { captchaReady = undefined; s.remove(); reject(new HubError('captcha')); };
  document.head.append(s);
}));
let widget: number | undefined, answer: { resolve: (t: string) => void; reject: (e: Error) => void } | undefined;
async function captcha(slot: HTMLElement): Promise<string> {
  const g = await loadCaptcha();
  widget ??= g.render(slot, {
    sitekey: CAPTCHA, size: 'invisible', badge: 'inline', theme: 'dark',
    callback: (t: string) => answer?.resolve(t), 'error-callback': () => answer?.reject(new HubError('captcha')),
  });
  return new Promise((resolve, reject) => { answer = { resolve, reject }; g.reset(widget); g.execute(widget); });
}

let pending = '';
async function step(res: any): Promise<Member | 'verify' | 'approval'> {
  if (res.state === 'SUCCESS') return openSession(res.sessionToken);
  if (res.state === 'REQUIRE_EMAIL_VERIFICATION') { pending = res.stateToken; return 'verify'; }
  if (res.state === 'REQUIRE_OWNER_APPROVAL') return 'approval';
  throw new HubError('other', `Unexpected state ${res.state}`);
}
export async function signIn(email: string, password: string, slot: HTMLElement) {
  const token = await captcha(slot);
  return step(await call('POST', '/_api/iam/authentication/v2/login', { loginId: { email }, password, captchaTokens: [{ InvisibleRecaptcha: token }] }, await visitorToken()));
}
export async function signUp(firstName: string, email: string, password: string, slot: HTMLElement) {
  const token = await captcha(slot);
  return step(await call('POST', '/_api/iam/authentication/v2/register', { loginId: { email }, password, profile: { firstName, nickname: firstName, privacyStatus: 'PRIVATE' }, captchaTokens: [{ InvisibleRecaptcha: token }] }, await visitorToken()));
}
export async function verify(code: string) {
  try { return await step(await call('POST', '/_api/iam/verification/v1/auth/verify', { code, stateToken: pending }, await visitorToken())); } catch (err) {
    throw err instanceof HubError && err.code !== 'network' ? new HubError('code') : err;
  }
}
const callback = () => `${location.origin}/hub`;
export async function sendReset(email: string) {
  await call('POST', '/_api/iam/recovery/v1/send-email', { email, redirect: { url: callback(), clientId: CLIENT } }, await visitorToken());
}
/** Sends the visitor to Google. They come back to /hub, which then sends them on to `returnTo`. */
export async function google(returnTo: string, tips: boolean) {
  const p = await pkce(), url = await authorizeUrl(p, { redirectUri: callback(), responseMode: 'fragment', idp: GOOGLE });
  sessionStorage.setItem(FLOW, JSON.stringify({ verifier: p.verifier, state: p.state, returnTo, tips }));
  location.assign(url);
}
/** Finishes a Google sign-in when Wix brings the visitor back. Null when this isn't one. */
export async function finishGoogle(): Promise<{ returnTo: string; tips: boolean } | null> {
  const q = new URLSearchParams(location.hash.slice(1));
  if (!q.has('state') || !(q.has('code') || q.has('error'))) return null;
  history.replaceState(null, '', location.pathname + location.search);
  const flow = JSON.parse(sessionStorage.getItem(FLOW) ?? 'null');
  sessionStorage.removeItem(FLOW);
  if (!flow || flow.state !== q.get('state') || !q.get('code')) throw new HubError('other', q.get('error') ?? 'Sign-in state does not match');
  await finish(q.get('code')!, flow.verifier, callback());
  // Only ever back to a page of this site.
  return { returnTo: /^\/(?![/\\])/.test(flow.returnTo) ? flow.returnTo : '/hub', tips: !!flow.tips };
}
export function signOut() { write(null); setFavs([], ''); }

// ---- The member's own things ----
export async function me(): Promise<Member> {
  return session?.member ?? fresh();
}
/** A picture added in the hub: a small JPEG kept as text in the member's own row, so it has no public address. */
const ownPhoto = (x: unknown) => (typeof x === 'string' && x.length < 120_000 && /^data:image\/jpeg;base64,[\w+/=]+$/.test(x) ? x : '');
/** Asks again, for a name or picture that changed since they signed in. */
export async function fresh(): Promise<Member> {
  const [{ member }, own] = await Promise.all([
    mine('GET', '/members/v1/members/my?fieldsets=FULL'),
    query('HubProfiles').then((rows) => ownPhoto(rows[0]?.data.photo), () => ownPhoto(session?.member?.photo)),
  ]);
  const m = { id: member.id, email: member.loginEmail ?? '', firstName: member.contact?.firstName || member.profile?.nickname?.split(' ')[0] || '', photo: own || (member.profile?.photo?.url ?? ''), at: Date.now() };
  write({ ...session!, member: m });
  return m;
}
const stamp = (d: any): string => d?.$date ?? d ?? '';
const query = async (dataCollectionId: string) => (await mine('POST', '/wix-data/v2/items/query', { dataCollectionId, query: { sort: [{ fieldName: '_updatedDate', order: 'DESC' }], paging: { limit: 50 } }, consistentRead: true })).dataItems ?? [];
const save = (dataCollectionId: string, id: string | undefined, data: unknown) => mine('POST', '/wix-data/v2/items/save', { dataCollectionId, dataItem: { ...(id ? { id } : {}), data } });
const remove = (collection: string, id: string) => mine('DELETE', `/wix-data/v2/items/${encodeURIComponent(id)}?dataCollectionId=${collection}`);

export const MAX_SAVED = 25;
export async function signatures(): Promise<Saved[]> {
  return (await query('HubSignatures')).map((i: any) => {
    let design: unknown;
    try { design = JSON.parse(i.data.design); } catch { /* shown as a blank design */ }
    return { id: i.id, name: String(i.data.name ?? 'My signature'), design: readSignature(design), updated: stamp(i.data._updatedDate) };
  });
}
export async function saveSignature(name: string, design: Signature, id?: string): Promise<string> {
  return (await save('HubSignatures', id, { name: name.slice(0, 80), design: JSON.stringify(design) })).dataItem.id;
}
export const removeSignature = (id: string) => remove('HubSignatures', id);

// ---- Trackable QR codes ----
// The row's ID is the printed code. The lookup service behind pages/q.astro adds each scan to the row itself, so a change here must
// touch only its own fields. Saving the whole row would wipe the counts.
export const MAX_CODES = 5;
const counts = (x: any): Record<string, number> => Object.fromEntries(Object.entries(x ?? {}).filter(([, n]) => Number(n) > 0).map(([k, n]) => [k, Number(n)]));
export async function qrCodes(): Promise<QrCode[]> {
  return (await query('HubQrCodes')).map((i: any) => ({
    id: i.id, name: String(i.data.name ?? '') || 'My code', to: String(i.data.to ?? ''), look: readLook(parse(i.data.look)), scans: Number(i.data.scans) || 0, last: stamp(i.data.last),
    days: counts(i.data.stats?.days), hours: counts(i.data.stats?.hours), devices: counts(i.data.stats?.devices), places: counts(i.data.stats?.places),
    made: stamp(i.data._createdDate),
  })).sort((a: any, b: any) => b.made.localeCompare(a.made)); // newest first, so a scan doesn't shuffle the list
}
/** Seven letters and numbers, without the ones that look alike. */
const newCode = () => [...crypto.getRandomValues(new Uint8Array(7))].map((b) => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
export async function makeQr(name: string, to: string, look: Look): Promise<string> {
  const id = newCode();
  await mine('POST', '/wix-data/v2/items', { dataCollectionId: 'HubQrCodes', dataItem: { id, data: { name: name.slice(0, 80), to, look: JSON.stringify(look), scans: 0, stats: { days: {}, hours: {}, devices: {}, places: {} } } } });
  return id;
}
export async function changeQr(id: string, name: string, to: string, look: Look) {
  const set = { name: name.slice(0, 80), to, look: JSON.stringify(look) };
  await mine('PATCH', `/wix-data/v2/items/${encodeURIComponent(id)}`, { dataCollectionId: 'HubQrCodes', patch: { dataItemId: id, fieldModifications: Object.entries(set).map(([fieldPath, value]) => ({ fieldPath, action: 'SET_FIELD', setFieldOptions: { value } })) } });
}
export const removeQr = (id: string) => remove('HubQrCodes', id);

/** The strategy guide's PDF. Its address sits in a list only signed-in members can read, so it isn't in this public code. */
export async function guidePdf(): Promise<string> {
  const link = (await query('HubGifts')).find((i: any) => i.id === 'strategy-guide')?.data.link;
  if (!/^https:\/\//.test(link ?? '')) throw new HubError('other', 'No guide address');
  return link;
}

/** Package prices, by package or add-on. `row` is 'social-packages' or 'website-packages'. Only signed-in members can read them, so they aren't in this public code either. */
export async function packagePrices(row: string): Promise<Record<string, string>> {
  const list = parse((await query('HubGifts')).find((i: any) => i.id === row)?.data.link);
  if (!list?.basic) throw new HubError('other', 'No package prices');
  return list;
}

// ---- Purchases ----
// Wix lets a buyer's browser read an order only for a short while after checkout, so the thank-you page keeps a copy of what was
// bought (never the address or payment). Signed in, it goes straight to the member's own list. Otherwise it waits in this browser
// and the hub asks whether it's theirs, because somebody else may use the same computer.
export type Purchase = { id: string; number: string; total: string; date: string; items: { product: string; name: string; choice: string; quantity: number; price: string; image: string }[] };
const WAITING = 'bm-hub-orders', KEEP = 30 * 864e5;
const readPurchase = (x: any): Purchase | null => (x && typeof x.id === 'string' && Array.isArray(x.items) ? {
  id: x.id, number: String(x.number ?? ''), total: String(x.total ?? ''), date: String(x.date ?? ''),
  items: x.items.map((i: any) => ({ product: String(i?.product ?? ''), name: String(i?.name ?? ''), choice: String(i?.choice ?? ''), quantity: Number(i?.quantity) || 1, price: String(i?.price ?? ''), image: /^https:\/\//.test(i?.image) ? i.image : '' })),
} : null);
const parse = (s: unknown) => { try { return JSON.parse(String(s)); } catch { return null; } };
export const waitingPurchases = (): Purchase[] => {
  let list: unknown;
  try { list = parse(localStorage.getItem(WAITING)); } catch { /* private window */ }
  return (Array.isArray(list) ? list : []).map(readPurchase).filter((p): p is Purchase => !!p && Date.now() - +new Date(p.date) < KEEP);
};
const keepWaiting = (list: Purchase[]) => { try { if (list.length) localStorage.setItem(WAITING, JSON.stringify(list)); else localStorage.removeItem(WAITING); } catch { /* private window */ } };
export const letGo = (id: string) => keepWaiting(waitingPurchases().filter((p) => p.id !== id));
export async function savePurchase(p: Purchase) {
  await save('HubOrders', p.id, { orderId: p.id, order: JSON.stringify(p) });
  letGo(p.id);
}
/** Called by the thank-you page. Says whether it's already in the member's hub. */
export async function keepPurchase(p: Purchase): Promise<boolean> {
  keepWaiting([p, ...waitingPurchases().filter((x) => x.id !== p.id)]);
  if (!signedIn()) return false;
  try { await savePurchase(p); return true; } catch (err) { console.warn('Hub:', err); return false; }
}
export const purchases = async (): Promise<Purchase[]> => (await query('HubOrders')).map((i: any) => readPurchase(parse(i.data.order))).filter((p: Purchase | null): p is Purchase => !!p).sort((a: Purchase, b: Purchase) => b.date.localeCompare(a.date));

// ---- The member's row: name, business profile, favorites and progress ----
/** The row as it is now. Read again before every change, so two open tabs don't undo each other. */
async function readRow(): Promise<{ profile: Profile; isNew: boolean }> {
  const m = await me(), row = (await query('HubProfiles'))[0]?.data, watched = parse(row?.watched ?? '[]');
  return { isNew: !row, profile: {
    firstName: row?.firstName || m.firstName, tips: !!row?.tips, watched: Array.isArray(watched) ? watched : [],
    business: row?.business ? readBusiness(parse(row.business)) : { ...BLANK_BUSINESS }, favorites: cleanFavs(parse(row?.favorites ?? '[]')), photo: ownPhoto(row?.photo),
  } };
}
let queue: Promise<unknown> = Promise.resolve();
function change(next: (p: Profile, isNew: boolean) => Partial<Profile> | null): Promise<Profile> {
  const run = queue.catch(() => {}).then(async () => {
    const m = await me(), { profile, isNew } = await readRow(), diff = next(profile, isNew);
    if (!diff) return profile;
    const p = { ...profile, ...diff };
    await save('HubProfiles', m.id, { email: m.email, firstName: p.firstName, tips: p.tips, watched: JSON.stringify(p.watched), business: JSON.stringify(p.business), favorites: JSON.stringify(p.favorites), photo: p.photo });
    return p;
  });
  queue = run;
  return run;
}
export const updateProfile = (diff: Partial<Profile>) => change(() => diff);
/** `photo` from `smallPhoto`, or '' to go back to the account's own picture. */
export async function savePhoto(photo: string): Promise<Profile> {
  const p = await updateProfile({ photo: ownPhoto(photo) });
  if (p.photo) write({ ...session!, member: { ...session!.member!, photo: p.photo } }); else await fresh();
  return p;
}
/** Makes the picked picture a small square. Redrawing it also drops anything hidden in the file, like where it was taken. */
export async function smallPhoto(file: File): Promise<string> {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' }), size = 256, { width: w, height: h } = img;
  const c = document.createElement('canvas'), x = c.getContext('2d')!;
  c.width = c.height = size;
  x.fillStyle = '#fff'; x.fillRect(0, 0, size, size);
  x.imageSmoothingQuality = 'high';
  // A wide logo is shown whole. Anything else fills the circle, kept a little above the middle, where faces are.
  const k = w > h * 1.9 ? (size * 0.84) / w : size / Math.min(w, h);
  x.drawImage(img, (size - w * k) / 2, h > w ? (size - h * k) / 3 : (size - h * k) / 2, w * k, h * k);
  img.close();
  return c.toDataURL('image/jpeg', 0.86);
}
export const saveFavorite = (slug: string, on: boolean) => change((p) => ({ favorites: cleanFavs(on ? [slug, ...p.favorites] : p.favorites.filter((s) => s !== slug)) }));
/** The member's row, made on their first visit. `tips` counts only when they ticked the box themselves. Hearts tapped before
    signing in join the ones in their hub. */
export async function loadProfile(tips = false): Promise<Profile> {
  const m = await me(), here = favs(), extra = here.of ? [] : here.slugs;
  const p = await change((now, isNew) => {
    const favorites = cleanFavs([...extra, ...now.favorites]), grew = favorites.length > now.favorites.length;
    return isNew || (tips && !now.tips) || grew ? { tips: now.tips || tips, favorites } : null;
  });
  setFavs(p.favorites, m.id);
  if (p.photo && session?.member && session.member.photo !== p.photo) write({ ...session, member: { ...session.member, photo: p.photo } });
  return p;
}
/** Removes everything we hold for this member, then the account. */
export async function deleteAccount() {
  for (;;) {
    const rows = await signatures();
    if (!rows.length) break;
    await Promise.all(rows.map((s) => removeSignature(s.id)));
  }
  for (const list of ['HubOrders', 'HubQrCodes']) for (;;) {
    const rows = await query(list);
    if (!rows.length) break;
    await Promise.all(rows.map((i: any) => remove(list, i.id)));
  }
  await Promise.all((await query('HubProfiles')).map((i: any) => remove('HubProfiles', i.id)));
  await mine('DELETE', '/members/v1/members/my', {});
  signOut();
}
