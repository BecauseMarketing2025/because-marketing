// /llms.txt: a plain-text map of the site for AI assistants and answer engines (llmstxt.org format).
// Built from the same data files as the pages, so it stays current on every deploy.
import { getCollection } from 'astro:content';
import { VIDEOS } from '../data/videos';
import { SITE, SERVICES, TOOLS } from '../data/site';
import { SERVICE_PAGES } from '../data/services';
import { INDUSTRIES } from '../data/industries';
import { LISTED } from '../data/work';
import { AREAS, areaHref } from '../data/areas';
import { canonical } from '../data/url';

export async function GET() {
  const posts = (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date);
  const L: string[] = [];
  L.push(`# ${SITE.name}`, '', `> ${SITE.description} Tagline: "${SITE.tagline}". Based in ${SITE.city}, ${SITE.region}; serves ${SITE.areaServed.slice(0, 5).join(', ')} in person and businesses across the United States remotely. Phone ${SITE.phone}.`, '');
  L.push('Every project is scoped and quoted after a free 15-minute call; there is no public price list. Happiness Guarantee: on projects paid with a 50% deposit, clients can walk away after the concept stage; service contracts can be ended early for 50% of the remaining term, held 12 months as credit toward another 12-month service.', '');
  L.push('## Services');
  const seen = new Set<string>();
  SERVICES.forEach((s) => { seen.add(s.href); L.push(`- [${s.name}](${canonical(s.href)}): ${s.blurb}`); });
  SERVICE_PAGES.filter((p) => !seen.has(`/services/${p.slug}`)).forEach((p) => L.push(`- [${p.name}](${canonical(`/services/${p.slug}`)}): ${p.description}`));
  L.push('', '## Industries');
  L.push(`- [All industries](${canonical('/industries')})`);
  INDUSTRIES.forEach((i) => L.push(`- [${i.name}](${canonical(`/industries/${i.slug}`)}): ${i.answer.a}`));
  L.push('', '## People');
  L.push(`- [${SITE.founder.name}](${canonical('/about/brandon-bain')}): ${SITE.founder.title} of ${SITE.name}.`, `- [${SITE.partner.name}](${canonical('/about/stephen-ferguson')}): ${SITE.name} partner, ${SITE.partner.title} of ${SITE.sister.name}.`);
  L.push('', '## Locations');
  L.push(`- [Katy, TX marketing agency](${canonical('/katy-marketing-agency')}): SEO, websites, ads and content for Katy, Cinco Ranch, Fulshear, Brookshire, Richmond, Cypress and Sugar Land (zip codes 77449, 77450, 77491, 77492, 77493, 77494, 77441, 77423, 77406).`);
  AREAS.forEach((a) => L.push(`- [${a.name}, TX marketing](${canonical(areaHref(a.slug))}): ${a.answer}`));
  L.push('', '## Free tools');
  TOOLS.forEach((t) => L.push(`- [${t.name}](${canonical(t.href)}): ${t.blurb}`));
  L.push(`- [Free marketing strategy guide](${canonical('/shop/marketing-strategy-guide')})`);
  L.push('', '## Case studies');
  LISTED.forEach((w) => L.push(`- [${w.client}](${canonical(`/portfolio/${w.slug}`)}): ${w.industry}${w.prototype ? ' (prototype build)' : ''}. ${w.summary}`));
  L.push('', '## Videos', `- [All videos](${canonical('/videos')}): explainer videos, commercials, podcast clips, full interviews and client films`, `- [Commercials](${canonical('/commercials')}): short product ads we made, and how each one is built`, `- [Social feed](${canonical('/social')}): every post we have shared on social media, no login needed`);
  VIDEOS.forEach((v) => L.push(`- [${v.title}](${canonical(`/videos/${v.slug}`)}): ${v.summary}`));
  L.push('', '## Articles');
  posts.forEach((p) => L.push(`- [${p.data.title}](${canonical(`/post/${p.id}`)}): ${p.data.description}`));
  L.push('', '## Contact', `- [Contact and booking](${canonical('/contact')})`, `- [Start a project](${canonical('/project-submit-form')})`, '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
