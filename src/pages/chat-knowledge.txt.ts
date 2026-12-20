// Everything the AI chat assistant is allowed to know, built from the same data files as the pages.
// The Apps Script backend (forms/Code.gs, chat_) fetches this from the live site and caches it, so editing
// the site's data updates what the assistant says on the next deploy. Not linked anywhere and not indexed.
import { SITE, STATS, SERVICES, TOOLS, RESOURCES, CLIENT_NAMES } from '../data/site';
import { SERVICE_PAGES } from '../data/services';
import { WORK } from '../data/work';
import { CHAT_FAQ } from '../data/chat';

export function GET() {
  const lines: string[] = [];
  const h = (t: string) => lines.push('', `## ${t}`);

  h('Company facts');
  lines.push(
    `Name: ${SITE.name}. Tagline: "${SITE.tagline}".`,
    SITE.description,
    `Based in ${SITE.city}, ${SITE.region}. Serves in person: ${SITE.areaServed.slice(0, 5).join(', ')}; works remotely anywhere in the United States.`,
    `Phone: ${SITE.phone}. Email: ${SITE.email}. Free 15-minute call: ${SITE.calendly}.`,
    `Founder: ${SITE.founder.name}, ${SITE.founder.title}. Sister agency for the bedding industry: ${SITE.sister.name} (${SITE.sister.url}).`,
    `Proof points: ${STATS.map((s) => s.text ? `${s.label} (${s.note})` : `${s.prefix ?? ''}${s.value}${s.suffix} ${s.label} (${s.note})`).join('; ')}.`,
    `Selected clients: ${CLIENT_NAMES.join(', ')}.`,
    'Pricing: every project is scoped to the business and budget; there is no public price list. An official quote follows a free 15-minute call.',
    'Happiness Guarantee: projects (websites, videos, marketing assets) are paid 50% at kickoff and 50% on delivery; if the client does not love the first rough draft they can walk away and owe nothing more. Service contracts can end early by paying half of the remaining term, credited for 24 months toward future work of equal or greater term and value. Contracts can be paused 1-2 months case by case; paused months move to the end of the term.',
    'Forms get a reply within one business day.',
  );

  h('Services');
  SERVICES.forEach((s) => lines.push(`- ${s.name} (${s.href}): ${s.blurb}`));

  SERVICE_PAGES.forEach((p) => {
    h(`${p.name} (/services/${p.slug})`);
    lines.push(p.intro);
    p.deliverables.forEach((d) => lines.push(`- ${d.name}: ${d.text}`));
    p.faqs.forEach((f) => lines.push(`Q: ${f.q} A: ${f.a}`));
  });

  h('Case studies (/portfolio/<slug>)');
  WORK.forEach((w) => lines.push(`- ${w.client} (/portfolio/${w.slug}), ${w.industry}${w.location ? ', ' + w.location : ''}: ${w.summary} Services: ${w.services.join(', ')}.`));

  h('Free tools and resources');
  [...TOOLS, ...RESOURCES].forEach((t) => lines.push(`- ${t.name} (${t.href}): ${t.blurb}`));

  h('Frequently asked questions');
  CHAT_FAQ.forEach((f) => lines.push(`Q: ${f.q}`, `A: ${f.a}`));

  h('Pages you may link to');
  const paths = new Set<string>(['/', '/services', '/websites', '/brand', '/portfolio', '/about', '/contact', '/project-submit-form', '/questionnaire', '/happiness-guarantee', '/site-features', '/blog', '/free-resources', '/strategy-guide']);
  SERVICES.forEach((s) => paths.add(s.href));
  TOOLS.forEach((t) => paths.add(t.href));
  RESOURCES.forEach((t) => paths.add(t.href));
  WORK.forEach((w) => paths.add(`/portfolio/${w.slug}`));
  lines.push([...paths].join(' '));

  return new Response(lines.join('\n').trim() + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
