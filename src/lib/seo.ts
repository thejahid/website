import avatar from '../assets/avatar.jpg';
import { site, projects, journey, education, stackGroups, type Project } from '../data/site';

export const absolute = (path: string) => new URL(path, site.url).toString();

export const profileDescription =
  'Jahid Hasan is an AI and full-stack software engineer at Solspace with 8+ years of experience building AI products, SaaS platforms, and accessible, high-performing websites.';

const personId = absolute('/#person');
const websiteId = absolute('/#website');
const solspaceId = 'https://solspace.com/#organization';

export function buildStructuredData(path: string, title: string, description: string, projectImage?: string) {
  const url = absolute(path);
  const pageId = `${url}#webpage`;
  const person = { '@id': personId };

  const projectData = (p: Project) => {
    const projectUrl = absolute(`/works/${p.slug}/`);
    const image = p.image ?? p.gallery?.[0].src ?? p.icon;
    return {
      '@type': 'CreativeWork',
      '@id': `${projectUrl}#project`,
      name: p.title,
      description: p.description,
      url: projectUrl,
      ...(p.ownProject ? { creator: person } : { contributor: person }),
      keywords: p.stack.join(', '),
      ...(image ? { image: absolute(projectImage ?? image.src) } : {}),
    };
  };

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: site.name,
      alternateName: 'thejahid.com',
      url: absolute('/'),
      description: profileDescription,
      inLanguage: 'en',
      publisher: person,
    },
    {
      '@type': 'Organization',
      '@id': solspaceId,
      name: 'Solspace',
      url: 'https://solspace.com/',
    },
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      givenName: 'Jahid',
      familyName: 'Hasan',
      alternateName: 'thejahid',
      url: absolute('/'),
      mainEntityOfPage: absolute('/'),
      image: {
        '@type': 'ImageObject',
        url: absolute(avatar.src),
        contentUrl: absolute(avatar.src),
        caption: site.name,
      },
      description: profileDescription,
      email: `mailto:${site.email}`,
      jobTitle: site.role,
      worksFor: { '@id': solspaceId },
      hasOccupation: {
        '@type': 'Occupation',
        name: 'AI and Full-Stack Software Engineer',
        description: 'Understanding product and customer needs, designing solutions, and building and shipping AI products and web applications.',
        skills: 'AI engineering, full-stack development, web accessibility, technical SEO, UI/UX design, web performance',
      },
      alumniOf: [
        { '@type': 'Organization', name: 'Hungry Hippo Solutions' },
        ...education.filter(e => !e.period.includes('Present')).map(e => ({
          '@type': 'CollegeOrUniversity',
          name: e.org,
        })),
      ],
      affiliation: education.filter(e => e.period.includes('Present')).map(e => ({
        '@type': 'CollegeOrUniversity',
        name: e.org,
      })),
      knowsLanguage: 'en',
      sameAs: ['https://github.com/thejahid', 'https://www.linkedin.com/in/inthejahid'],
      knowsAbout: [...new Map<string, string>([
        'Artificial intelligence',
        'AI engineering',
        'Full-stack development',
        'Software product development',
        'SaaS',
        'Headless CMS',
        'Web accessibility',
        'Search engine optimization',
        'UI/UX design',
        ...stackGroups.flatMap(g => g.items),
      ].map(topic => [topic.toLowerCase(), topic] as [string, string])).values()],
    },
  ];

  const page: Record<string, unknown> = {
    '@type': 'WebPage',
    '@id': pageId,
    url,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': websiteId },
    about: person,
  };
  graph.push(page);

  const project = projects.find(p => path === `/works/${p.slug}/`);
  const crumbs: { name: string; url: string }[] = [{ name: 'Home', url: absolute('/') }];

  if (path === '/') {
    page['@type'] = 'ProfilePage';
    page.mainEntity = person;
    page.primaryImageOfPage = { '@type': 'ImageObject', url: absolute(avatar.src) };
    page.mentions = projects.filter(p => p.featured).map(p => ({
      '@type': 'CreativeWork',
      '@id': absolute(`/works/${p.slug}/#project`),
      name: p.title,
      url: absolute(`/works/${p.slug}/`),
      contributor: person,
    }));
  } else if (path === '/works/') {
    page['@type'] = 'CollectionPage';
    page.mainEntity = {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: absolute(`/works/${p.slug}/`),
        name: p.title,
      })),
    };
    crumbs.push({ name: 'Works', url });
  } else if (path === '/journey/') {
    page['@type'] = 'AboutPage';
    page.mainEntity = person;
    page.hasPart = {
      '@type': 'ItemList',
      name: 'Professional experience',
      itemListElement: journey.map((j, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: j.org === 'Freelance' ? j.role : `${j.role}, ${j.org}`,
        description: `${j.period}. ${j.points.join('. ')}.`,
      })),
    };
    page.mentions = [...new Set(journey.map(j => j.org))]
      .filter(org => org !== 'Freelance')
      .map(org => org === 'Solspace' ? { '@id': solspaceId } : { '@type': 'Organization', name: org });
    crumbs.push({ name: 'Journey', url });
  } else if (project) {
    const work = projectData(project);
    graph.push(work);
    page.about = { '@id': work['@id'] };
    page.author = person;
    if (project.href) page.relatedLink = project.href;
    if (work.image) page.primaryImageOfPage = { '@type': 'ImageObject', url: work.image };
    page.mainEntity = { '@id': work['@id'] };
    crumbs.push({ name: 'Works', url: absolute('/works/') }, { name: project.title, url });
  }

  if (crumbs.length > 1) {
    const breadcrumbId = `${url}#breadcrumb`;
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        item: c.url,
      })),
    });
    page.breadcrumb = { '@id': breadcrumbId };
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}
