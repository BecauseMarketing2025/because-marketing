// Everything the AI chat assistant is allowed to know, built from the same data files as the pages.
// The Apps Script backend (forms/Code.gs, chat_) fetches this from the live site and caches it, so editing
// the site's data updates what the assistant says on the next deploy. Not linked anywhere and not indexed.
import { SITE, STATS, SERVICES, TOOLS, RESOURCES, CLIENT_NAMES } from '../data/site';
import { SERVICE_PAGES } from '../data/services';
import { WORK } from '../data/work';
import { CHAT_FAQ } from '../data/chat';
import { INDUSTRIES } from '../data/industries';

export function GET() {
  const lines: string[] = [];
  const h = (t: string) => lines.push('', `## ${t}`);

  h('Company facts');
  lines.push(
    `Name: ${SITE.name}. Tagline: "${SITE.tagline}".`,
    SITE.description,
    'Why we are called Because Marketing: anyone can ask "Why?" (why do we exist, what is our purpose, how are we different). The "Because" is the answer: a clear brand purpose, mission, vision, values and unique sales proposition. The company was started to help people unlock their superpowers and stand out through marketing. We help you find your Because.',
    `Based in ${SITE.city}, ${SITE.region}. Serves in person: ${SITE.areaServed.slice(0, 5).join(', ')}; works remotely anywhere in the United States.`,
    `Phone: ${SITE.phone}. Email: ${SITE.email}. Free 15-minute call: ${SITE.calendly}.`,
    `Follow us: Facebook ${SITE.social.facebook}, LinkedIn ${SITE.social.linkedin}, Instagram ${SITE.social.instagram}, TikTok ${SITE.social.tiktok}, YouTube ${SITE.social.youtube}.`,
    `Founder: ${SITE.founder.name}, ${SITE.founder.title}. Sister agency for the bedding industry: ${SITE.sister.name} (${SITE.sister.url}), co-founded in 2022 by ${SITE.founder.name} and ${SITE.partner.name}. ${SITE.partner.name} is a Because Marketing partner, the ${SITE.partner.title} of ${SITE.sister.name}, and an entrepreneur and investor who owns seven businesses. ${SITE.founder.name} is the founder of Because Marketing.`,
    `Proof points: ${STATS.map((s) => s.text ? `${s.label} (${s.note})` : `${s.prefix ?? ''}${s.value}${s.suffix} ${s.label} (${s.note})`).join('; ')}.`,
    `Selected clients: ${CLIENT_NAMES.join(', ')}.`,
    'Pricing: every project is scoped to the business and budget; there is no public price list. An official quote follows a free 15-minute call.',
    'Payment options for websites: (1) 50% deposit at kickoff and 50% on delivery, or (2) monthly installments at 0% interest: 6 months for the Basic package, 12 months for Standard and Premium. Installments keep more cash in the client\'s pocket for advertising and marketing campaigns instead of tying it up in a website. Installment payments are an obligation owed in full.',
    'Happiness Guarantee for projects (websites, videos, marketing assets): only for clients who paid the 50% deposit. If they do not love the concept, they can walk away after the concept stage and owe nothing more. It does NOT apply to monthly installment plans; for those, the benefit is 0% interest and cash kept free for marketing.',
    'Happiness Guarantee for service contracts (social media, SEO, lead generation and other monthly services): the client can cancel early by paying 50% of what is left on the contract. That payment is held for 12 months as a credit toward another 12-month service contract, spread evenly as a monthly discount. Example: social media at $1,000/mo for 12 months, cancelled after 4 months, leaves $8,000 on the contract, so $4,000 (50%) is owed to end it. If the client then starts SEO at $1,000/mo for 12 months, the $4,000 credit is $333.33/mo off, so SEO costs $666.67/mo. These numbers only illustrate the math, not our prices, and may be shared as an example.',
    'Contracts can be paused 1-2 months case by case; paused months move to the end of the term.',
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

  h('Industries we serve (/industries/<slug>)');
  INDUSTRIES.forEach((i) => {
    lines.push(`- ${i.name} (/industries/${i.slug}): ${i.answer.a}`);
    i.faqs.forEach((f) => lines.push(`  Q: ${f.q} A: ${f.a}`));
  });

  h('Katy, TX (/katy-marketing-agency)');
  lines.push('Because Marketing is based in Houston (not Katy) and serves Katy, Cinco Ranch, North Katy, Fulshear, Brookshire, Richmond and Rosenberg, the Energy Corridor, Cypress and Sugar Land in person. Katy zip codes served include 77449, 77450, 77491, 77492, 77493 and 77494, plus 77441 (Fulshear), 77423 (Brookshire) and 77406/77407 (Richmond).');

  h('Case studies (/portfolio/<slug>)');
  WORK.forEach((w) => lines.push(`- ${w.client}${w.prototype ? ' [prototype build, not a live client site]' : ''} (/portfolio/${w.slug}), ${w.industry}${w.location ? ', ' + w.location : ''}: ${w.summary} Services: ${w.services.join(', ')}.`));

  h('Free tools and resources');
  [...TOOLS, ...RESOURCES].forEach((t) => lines.push(`- ${t.name} (${t.href}): ${t.blurb}`));

  lines.push('- Social feed (/social): every post Because Marketing has shared on social media, with links to each one on Facebook, Instagram, LinkedIn and TikTok. No account needed.');

  h('Frequently asked questions');
  CHAT_FAQ.forEach((f) => lines.push(`Q: ${f.q}`, `A: ${f.a}`));

  h('Pages you may link to');
  const paths = new Set<string>(['/', '/services', '/websites', '/brand', '/portfolio', '/about', '/about/brandon-bain', '/about/stephen-ferguson', '/social', '/contact', '/project-submit-form', '/questionnaire', '/happiness-guarantee', '/site-features', '/blog', '/free-resources', '/shop/marketing-strategy-guide', '/industries', '/katy-marketing-agency']);
  SERVICE_PAGES.forEach((p) => paths.add(`/services/${p.slug}`));
  INDUSTRIES.forEach((i) => paths.add(`/industries/${i.slug}`));
  SERVICES.forEach((s) => paths.add(s.href));
  TOOLS.forEach((t) => paths.add(t.href));
  RESOURCES.forEach((t) => paths.add(t.href));
  WORK.forEach((w) => paths.add(`/portfolio/${w.slug}`));
  lines.push([...paths].join(' '));

  return new Response(lines.join('\n').trim() + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
