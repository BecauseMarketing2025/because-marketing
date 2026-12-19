# Because Marketing — becausemarketing.net

The modernized Because Marketing website. Static [Astro](https://astro.build) site: fast, accessible, SEO-first, with no client framework (about 10 KB of vanilla JS).

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/ (also regenerates redirects)
npm run check      # confirms every old Wix URL still resolves
```

Node 22+.

## Deploy

`dist/` is plain static files, so any static host works. Redirects ship in three formats so the host can be chosen later:

| Host | Redirect file |
| --- | --- |
| Netlify / Cloudflare Pages | `public/_redirects` (+ `public/_headers`) |
| Vercel | `vercel.json` |
| Anything else | Astro also writes a meta-refresh page at each old path |

**Deploy:** `.github/workflows/deploy.yml` builds every push and PR. Pushes to `main` deploy the production build to GitHub Pages with the custom domain `www.becausemarketing.net` (Settings → Pages → Custom domain). Set the repo variable `PUBLIC_FORM_ENDPOINT` so the contact form delivers messages. Other branches only build and run the URL check.

**Production build:** run `npm run build` with no env vars. Canonicals always point to `https://www.becausemarketing.net`.

| Env var | Purpose |
| --- | --- |
| `DEPLOY_SITE`, `DEPLOY_BASE` | Host and sub-path for previews |
| `PUBLIC_NOINDEX=true` | Adds `noindex` and blocks crawlers (previews only) |
| `PUBLIC_FORM_ENDPOINT` | Where forms POST (Formspree, Basin, a CRM webhook…). Without it, forms use Netlify Forms. |

## SEO carry-over

- Every URL from the current Wix sitemap (51) is either kept at the same path or 301'd — see `src/data/redirects.mjs`; `npm run check` verifies it.
- All 12 blog posts migrated with original slugs (`/post/...`), dates, and categories (`/blog/categories/...`).
- Titles, descriptions, canonicals, Open Graph, sitemap, RSS, and JSON-LD (Organization, LocalBusiness, Service, FAQ, BlogPosting, Breadcrumbs, WebApplication for each calculator).
- Before DNS cutover: submit the new sitemap in Google Search Console and spot-check old URLs.

## Where things live

| What | File |
| --- | --- |
| Phone, links, stats, services, testimonials, nav | `src/data/site.ts` |
| Case studies | `src/data/work.ts` (+ images in `src/assets/work/`) |
| Service detail pages | `src/data/services.ts` |
| Calculator benchmarks and channel-finder scoring | `src/data/calculators.ts` |
| Blog posts | `src/content/blog/*.md` |
| Intro animation / tagline | `src/components/Intro.astro`, `src/components/Tagline.astro`, `src/scripts/app.ts` |
| Mega menu | `src/components/Header.astro` |

## To confirm before launch

- Official logo files and exact brand colors (the flame mark here is a placeholder interpretation).
- Calculator benchmarks and channel-finder weights in `src/data/calculators.ts` (general industry rules of thumb, no Because Marketing prices).
- Full testimonial text and attribution.
- Privacy policy and terms (current text is a generic placeholder; paste the Wix versions).
- Case study details for RohmTek, School Safety Solutions, and Know Your Worth Counseling.
- Form endpoint (`PUBLIC_FORM_ENDPOINT`) and analytics tag.
