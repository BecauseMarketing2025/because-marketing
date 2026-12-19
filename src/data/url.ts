import { SITE } from './site';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Internal link that works at the site root and under a preview base path. */
export const u = (path: string) => {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return (BASE + p).replace(/\/+$/, '') || '/';
};

/** Absolute canonical URL on the production domain (always www.becausemarketing.net). */
export const canonical = (path: string) => {
  const p = path.replace(/\/+$/, '');
  return SITE.canonical + (p === '' ? '' : p.startsWith('/') ? p : `/${p}`);
};

export const wixImg = (id: string, w = 1200, h = 800) => {
  // Covers made by scripts/make-post-covers.cjs are local files (already 1200x630).
  if (id.startsWith('/')) return u(id);
  const ext = id.split('.').pop();
  return `https://static.wixstatic.com/media/${id}/v1/fill/w_${w},h_${h},q_80,enc_auto/img.${ext}`;
};
