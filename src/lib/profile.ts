import { site, projects, journey, education, reviews, stackGroups } from '../data/site';
import { profileDescription } from './seo';

export function profileText(full = false) {
  const content = [
    `# ${site.name}`,
    '',
    `> ${profileDescription}`,
    '',
    `${site.name} works with teams and customers to understand their products and user needs, solves complex problems, and builds and ships software from idea to launch. At Solspace, ${site.name} leads AI work on Craft Freeform, which is used on 10,000+ websites, and built SolspaceAI, a shared API connecting OpenAI, Anthropic and Google Gemini.`,
    '',
    `With 8+ years of hands-on experience solving complex problems in real-world products, ${site.name} also focuses on web accessibility, technical SEO, web performance and UI/UX design, using tools such as Figma and Canva.`,
    '',
    '## Pages',
    '',
    `- [Home](${site.url}/)`,
    `- [Works](${site.url}/works/)`,
    `- [Journey](${site.url}/journey/)`,
    `- [Tech Stack](${site.url}/#tech-stack)`,
    ...(full ? [] : [`- [Full profile](${site.url}/llms-full.txt)`]),
    '',
    '## Experience',
    '',
    ...journey.map(j => `- ${j.role}${j.org === 'Freelance' ? '' : `, ${j.org}`} (${j.period}): ${j.points.join('. ')}.`),
    '',
    '## Education',
    '',
    ...education.map(e => `- ${e.role}, ${e.org} (${e.period})`),
    '',
    '## Projects',
    '',
    ...projects.flatMap(p => full
      ? [
          `### ${p.title}`,
          '',
          p.tagline,
          '',
          p.description,
          '',
          `- Portfolio page: ${site.url}/works/${p.slug}/`,
          `- Role: ${p.role}`,
          `- Period: ${p.year}`,
          `- Technologies: ${p.stack.join(', ')}`,
          ...(p.href ? [`- Project link: ${p.href}`] : []),
          ...p.highlights.map(h => `- ${h}`),
          '',
        ]
      : [`- [${p.title}](${site.url}/works/${p.slug}/): ${p.description}`]),
    '',
    '## Tech Stack',
    '',
    ...stackGroups.map(g => `- ${g.label}: ${g.items.join(', ')}`),
    '',
    ...(full ? [
      '## Recommendations',
      '',
      ...reviews.flatMap(r => [`> ${r.text}`, '', `${r.name}, ${r.role}`, '']),
    ] : []),
    '## Profiles and contact',
    '',
    '- [GitHub](https://github.com/thejahid)',
    '- [LinkedIn](https://www.linkedin.com/in/inthejahid)',
    `- Email: ${site.email}`,
    '',
  ].join('\n');

  return content;
};
