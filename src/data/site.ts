import hummingbird from '../assets/projects/hummingbird-hammocks.png';
import codeForAustralia from '../assets/projects/code-for-australia.png';
import cookware from '../assets/projects/cookware.png';
import accentuate from '../assets/projects/accentuate-agency.png';
import loopControl from '../assets/projects/loop-control.png';
import patricia from '../assets/projects/patricia-lopes.png';
import spruzzo from '../assets/projects/spruzzo.png';
import ribsUsa from '../assets/projects/ribs-usa.png';
import neighbarista from '../assets/projects/neighbarista.png';
import franksDeli from '../assets/projects/franks-weilers-deli.png';
import freeformImage from '../assets/gallery/freeform-builder.jpg';
import aiAssistantImage from '../assets/projects/craft-aiassistant.jpg';
import emdashImage from '../assets/projects/emdash-freeform.jpg';
import craftFreeformIcon from '../assets/icons/freeform-blue.svg';
import calendarIcon from '../assets/icons/calendar.png';
import solspaceAiIcon from '../assets/icons/solspace-ai.svg';
import aiAssistantIcon from '../assets/icons/craft-aiassistant.svg';
import formMonitorIcon from '../assets/icons/form-monitor.png';
import emdashIcon from '../assets/icons/emdash-freeform.png';
import craftMcpIcon from '../assets/icons/craft-mcp.svg';
import freeformAi from '../assets/gallery/freeform-ai.jpg';
import freeformNotifications from '../assets/gallery/freeform-notifications.jpg';
import aiImage from '../assets/gallery/ai-image.jpg';
import emdashDashboard from '../assets/gallery/emdash-dashboard.jpg';
import kelseyPhoto from '../assets/reviews/kelsey-martens.jpg';
import melissaPhoto from '../assets/reviews/melissa-connolly.jpg';
import imanPhoto from '../assets/reviews/iman-diaz.jpg';
import type { ImageMetadata } from 'astro';

export const site = {
  name: 'Jahid Hasan',
  handle: '@thejahid',
  role: 'AI Software Engineer',
  email: 'thejahid@icloud.com',
  phone: '+880 1705-916049',
  url: 'https://thejahid.com',
  employer: 'Software Engineer at Solspace',
  description: 'AI Software Engineer at Solspace. I build the AI layer behind products used on 10,000+ websites, connecting OpenAI, Anthropic and Gemini behind one API.',
  intro:
    "Hey! I'm an AI software engineer with 8+ years building web apps, SaaS platforms and headless CMS sites. Driven by a passion for technology, I enjoy solving complex problems and crafting innovative software that helps businesses succeed. At Solspace I build the AI layer behind products used on 10,000+ websites, connecting OpenAI, Anthropic and Gemini behind one API, from the model layer to the interface people actually use.",
};

export const socials = [
  { label: 'GitHub', handle: '@thejahid', description: 'Open source, plugins & experiments', href: 'https://github.com/thejahid' },
  { label: 'LinkedIn', handle: '@inthejahid', description: 'AI Software Engineer · Solspace', href: 'https://www.linkedin.com/in/inthejahid' },
  { label: 'Email', handle: 'thejahid@icloud.com', description: 'For work, projects & hello', href: 'mailto:thejahid@icloud.com' },
];

export type Project = {
  slug: string; title: string; tagline: string; description: string;
  year: string; role: string; stack: string[]; href?: string; linkLabel?: string;
  image?: ImageMetadata; icon?: ImageMetadata; frameworkIcons?: string[]; gradient: string; featured?: boolean; primary?: boolean; badge?: string; metaDescription?: string; gallery?: { src: ImageMetadata; alt: string }[]; ownProject?: boolean; clientWebsite?: boolean; highlights: string[];
};

export const projects: Project[] = [
  {
    slug: 'craft-freeform', title: 'Craft Freeform', tagline: 'The form builder for Craft CMS',
    description: 'I lead AI work on Craft Freeform, the Solspace form builder installed on 10,000+ websites. I build AI features and integrations that help teams create forms, manage submissions, and connect their forms to other services.',
    metaDescription: 'Jahid Hasan leads AI work on Craft Freeform, the Craft CMS form builder used on 10,000+ websites, building its AI features and integrations.',
    year: '2023 - Present', role: 'Full-Stack Engineer, Lead AI Work · Solspace', stack: ['PHP', 'TypeScript', 'React', 'Craft CMS', 'OpenAI', 'Anthropic'],
    href: 'https://plugins.craftcms.com/freeform', linkLabel: 'plugins.craftcms.com', icon: craftFreeformIcon,
    gradient: 'from-sky-400 via-blue-500 to-blue-600', featured: true, badge: '10,000+ websites',
    gallery: [ { src: freeformImage, alt: 'Craft Freeform form builder' }, { src: freeformAi, alt: 'Creating a Freeform form with AI' }, { src: freeformNotifications, alt: 'Craft Freeform email notifications' } ],
    highlights: ['Used on 10,000+ websites to build forms, collect submissions, and send notifications', 'Lead AI development and connect Freeform to the shared SolspaceAI platform', 'Build and maintain integrations with CRMs, email marketing tools, payment providers, and webhooks'],
  },
  {
    slug: 'craft-calendar', title: 'Craft Calendar', tagline: 'Events and calendars for Craft CMS',
    description: 'I work on Craft Calendar, the Solspace event and calendar plugin for Craft CMS. I build features and fix issues for sites with recurring events and busy schedules, making calendars easier for editors to manage.',
    metaDescription: 'Jahid Hasan develops Craft Calendar, the Solspace event plugin for Craft CMS with 2,000+ active installs, including features for recurring events.',
    year: '2023 - Present', role: 'Full-Stack Engineer · Solspace', stack: ['PHP', 'TypeScript', 'Craft CMS', 'GraphQL'],
    href: 'https://plugins.craftcms.com/calendar', linkLabel: 'plugins.craftcms.com', icon: calendarIcon,
    gradient: 'from-sky-400 via-blue-500 to-blue-600', featured: true, badge: '2,000+ installs',
    highlights: ['Event and calendar plugin with 2,000+ active installs', 'Features and fixes for complex recurring events and busy schedules', 'Calendar tools designed for non-technical editors'],
  },
  {
    slug: 'craft-aiassistant', title: 'Craft AI Assistant', tagline: 'AI writing and images for Craft CMS',
    description: 'I built AI Assistant for Craft CMS, a plugin that lets editors generate, rewrite, summarize, and translate content, and create images directly inside the control panel using multiple AI providers.',
    metaDescription: 'Jahid Hasan built Craft AI Assistant, a Craft CMS plugin for generating and editing text and images with OpenAI, Anthropic, Gemini, and other AI models.',
    year: '2025 - Present', role: 'Lead AI Engineer · Solspace', stack: ['PHP', 'TypeScript', 'Craft CMS', 'OpenAI', 'Anthropic', 'Gemini'],
    href: 'https://plugins.craftcms.com/ai-assistant', linkLabel: 'plugins.craftcms.com',
    icon: aiAssistantIcon,
    gradient: 'from-violet-600 via-indigo-600 to-sky-500', featured: true,
    gallery: [ { src: aiAssistantImage, alt: 'Generating text with Craft AI Assistant' }, { src: aiImage, alt: 'Generating images with Craft AI Assistant' } ],
    highlights: ['Inline AI tools for writing, rewriting, summarizing, and translating content', 'Image generation that saves directly to Craft Assets', 'Custom prompts and support for OpenAI, Anthropic, Gemini, xAI, Replicate, and SolspaceAI'],
  },
  {
    slug: 'form-monitor', title: 'Form Monitor', tagline: 'Automated testing for website forms',
    description: 'I built Form Monitor, a monitoring service that submits real test entries through Freeform forms, checks that notification emails arrive, and alerts teams when a form stops working.',
    metaDescription: 'Jahid Hasan built Form Monitor, a Solspace service that automatically tests website forms, verifies notification emails, and alerts teams to failures.',
    year: '2024 - Present', role: 'Full-Stack Engineer · Solspace', stack: ['Node.js', 'Express', 'Playwright', 'Prisma', 'MySQL', 'Next.js'],
    href: 'https://formmonitor.com/', linkLabel: 'formmonitor.com',
    icon: formMonitorIcon,
    gradient: 'from-emerald-500 to-teal-600', featured: true,
    highlights: ['Scheduled browser tests that verify form submissions and email delivery', 'Screenshots of every test, automatic retries, and email alerts on failure', 'Built the monitoring backend, Craft CMS integration, and product website'],
  },
  {
    slug: 'emdash-freeform', title: 'Freeform for EmDash', tagline: 'AI form builder for EmDash',
    description: 'I led development of Freeform for EmDash, bringing a visual form builder, submission management, notifications, and AI features to the Astro-based EmDash CMS.',
    metaDescription: 'Jahid Hasan led development of Freeform for EmDash, an Astro-based form builder with AI form generation, submission management, webhooks, and MCP.',
    year: '2026 - Present', role: 'Lead Developer · Solspace', stack: ['TypeScript', 'Astro', 'MCP', 'OpenAI', 'EmDash', 'Cloudflare Workers'],
    href: 'https://github.com/solspace/emdash-freeform', linkLabel: 'github.com/solspace',
    icon: emdashIcon,
    gradient: 'from-zinc-700 to-zinc-900', featured: true,
    gallery: [ { src: emdashImage, alt: 'Freeform for EmDash form builder' }, { src: emdashDashboard, alt: 'Freeform for EmDash forms dashboard' } ],
    highlights: ['Visual form builder published in the EmDash plugin registry, with an Astro integration', 'AI generation of forms, submission summaries, spam detection, and chat', 'Signed webhooks with retries and an MCP server for AI agents'],
  },
  {
    slug: 'craft-mcp', title: 'Craft MCP', tagline: 'Connect AI agents to Craft CMS',
    description: 'I created Craft MCP, published as MCP - All in one on the Craft Plugin Store. It lets AI agents such as Cursor, Claude Code, and Codex read and manage Craft CMS content with controlled permissions.',
    metaDescription: 'Jahid Hasan created Craft MCP, a Craft CMS plugin that connects AI agents to website content with scoped permissions, OAuth, and draft-first editing.',
    year: '2026 - Present', role: 'Creator & Developer', stack: ['PHP', 'Craft CMS', 'MCP', 'AI Agents', 'OAuth 2.0'],
    href: 'https://plugins.craftcms.com/craft-mcp', linkLabel: 'plugins.craftcms.com',
    icon: craftMcpIcon,
    gradient: 'from-indigo-500 to-violet-600', featured: true, badge: 'Independent project', ownProject: true,
    highlights: ['Local and remote connections for Cursor, Claude Code, Codex, and other MCP clients', 'Scoped tokens, OAuth, Craft permissions, and a log of every agent action', 'Agent changes are saved as drafts by default so editors can review them before publishing'],
  },
  {
    slug: 'solspace-ai', title: 'SolspaceAI', tagline: 'One API for every AI model',
    description: 'A shared AI orchestration layer that Solspace plugins, internal tools and SaaS products call instead of integrating each provider separately. It routes requests by task type, cost and latency, and falls back to another provider if one fails.',
    metaDescription: 'SolspaceAI is a shared AI layer built by Jahid Hasan that connects Solspace products to multiple AI providers, with smart routing and automatic fallback.',
    year: '2024 - Present', role: 'Lead AI Engineer · Solspace', stack: ['Python', 'FastAPI', 'LiteLLM', 'OpenAI', 'Anthropic', 'Gemini'],
    href: 'https://docs.solspace.com/craft/freeform/v5/integrations/#ai', linkLabel: 'docs.solspace.com', icon: solspaceAiIcon,
    gradient: 'from-violet-600 via-indigo-600 to-sky-500',
    highlights: ['Multi-model routing by task, cost & latency with automatic provider fallback', 'Per-product API keys and one unified request format for all providers', 'Self-hosted model support, so new AI features ship without new integrations'],
  },
  {
    slug: 'freeform-headless', title: 'Freeform Headless', tagline: 'Freeform for React, Vue, and Nuxt',
    description: 'I built the React, Vue, and Nuxt packages for Freeform Headless, allowing developers to render Craft CMS forms in each of these frameworks.',
    metaDescription: 'Jahid Hasan built the React, Vue, and Nuxt packages for Freeform Headless, rendering Craft CMS forms through REST and GraphQL APIs.',
    year: '2026 - Present', role: 'Full-Stack Engineer · Solspace', stack: ['TypeScript', 'React', 'Vue', 'Nuxt', 'GraphQL', 'REST APIs'],
    href: 'https://demo.solspace.com/', linkLabel: 'demo.solspace.com',
    frameworkIcons: ['React', 'Vue', 'Nuxt'],
    gradient: 'from-slate-700 to-slate-900',
    highlights: ['Packages and modules for React, Vue, and Nuxt', 'Forms delivered through REST and GraphQL, with ready-made components or custom rendering', 'Multiple themes, light and dark modes, and save-and-continue drafts'],
  },
  {
    slug: 'hummingbird-hammocks', clientWebsite: true, metaDescription: "Jahid Hasan rebuilt the Hummingbird Hammocks Shopify store as a faster headless Gatsby site using Shopify GraphQL and MUI.", title: 'Hummingbird Hammocks', tagline: 'Headless Shopify, rebuilt for speed',
    description: 'Turned the Hummingbird Hammocks Shopify store into a headless Gatsby site (Shopify GraphQL + MUI). The site loaded faster, traffic grew, and far fewer visitors bounced.',
    year: '2020 - 2023', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Gatsby', 'React', 'Shopify', 'GraphQL', 'MUI'],
    href: 'https://hummingbirdhammocks.com/', linkLabel: 'hummingbirdhammocks.com', image: hummingbird,
    gradient: 'from-lime-500 to-emerald-600',
    highlights: ['Headless Shopify storefront via GraphQL', 'Faster loads, higher traffic, lower bounce', 'Content models marketing could edit without a developer'],
  },
  {
    slug: 'code-for-australia', clientWebsite: true, title: 'Code for Australia', tagline: 'Headless Craft CMS + Gatsby',
    description: 'Rebuilt the Code for Australia site on headless Craft CMS with a Gatsby + Tailwind front end, and set up an automated publishing flow for their team.',
    year: '2021', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Craft CMS', 'Gatsby', 'Tailwind CSS', 'GraphQL'],
    href: 'https://codeforaustralia.org/', linkLabel: 'codeforaustralia.org', image: codeForAustralia,
    gradient: 'from-sky-500 to-blue-700',
    highlights: ['API-first Craft CMS content modelling', 'Automated publishing flow for non-technical editors'],
  },
  {
    slug: 'cookware-company', clientWebsite: true, metaDescription: "Jahid Hasan built a Next.js storefront for The Cookware Company, the global manufacturer behind GreenPan, supporting campaigns across multiple countries.", title: 'The Cookware Company', tagline: 'Next.js storefront for a global brand',
    description: 'Next.js storefront for the global cookware manufacturer behind GreenPan, the first to introduce PFTE-free non-stick cookware, selling in many countries.',
    year: '2022', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Next.js', 'React', 'TypeScript'],
    href: 'https://www.cookware-co.com/', linkLabel: 'cookware-co.com', image: cookware,
    gradient: 'from-zinc-600 to-zinc-900',
    highlights: ['Multi-country storefront on Next.js', 'Built for marketing teams to run campaigns independently'],
  },
  {
    slug: 'accentuate-agency', clientWebsite: true, title: 'Accentuate Agency', tagline: 'Gatsby + Sanity agency site (UK)',
    description: 'Website for a UK digital agency specialising in web design, UX/UI, development and SEO. Gatsby front end with Sanity as the CMS, hosted on Netlify.',
    year: '2021', role: 'Freelance Full-Stack Developer', stack: ['Gatsby', 'React', 'Sanity', 'Netlify'],
    href: 'https://www.accentuate.agency/', linkLabel: 'accentuate.agency', image: accentuate,
    gradient: 'from-fuchsia-500 to-purple-700',
    highlights: ['Sanity content modelling for a design-led team', 'Static Gatsby build deployed on Netlify'],
  },
  {
    slug: 'patricia-lopes', clientWebsite: true, metaDescription: "An image-led portfolio built by Jahid Hasan with Gatsby and Sanity for cinematographer Patricia Lopes.", title: 'Patricia Lopes', tagline: 'Portfolio for a cinematographer',
    description: 'Portfolio for Patricia Lopes, a Portuguese-Brazilian cinematographer based in Brussels & London shooting narrative films, commercials and documentaries.',
    year: '2021', role: 'Freelance Full-Stack Developer', stack: ['Gatsby', 'React', 'Sanity', 'Netlify'],
    href: 'https://www.patricialopes.be/', linkLabel: 'patricialopes.be', image: patricia,
    gradient: 'from-amber-500 to-red-600',
    highlights: ['Image-led portfolio with Sanity CMS', 'Fast static delivery for heavy photography'],
  },
  {
    slug: 'loop-control', clientWebsite: true, title: 'Loop Control', tagline: 'Automation product site',
    description: 'Site for Loop Control, which works on automation products for all kinds of devices. Built with Gatsby and Prismic.',
    year: '2020', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Gatsby', 'React', 'Prismic'],
    href: 'https://loop-control.com/', linkLabel: 'loop-control.com', image: loopControl,
    gradient: 'from-cyan-500 to-blue-600',
    highlights: ['Prismic-powered marketing pages', 'Reusable Gatsby component system'],
  },
  {
    slug: 'spruzzo', clientWebsite: true, metaDescription: "Jahid Hasan built the Spruzzo Restaurant & Bar website with Gatsby, GloriaFood online ordering, and AWS hosting.", title: 'Spruzzo Restaurant & Bar', tagline: 'Italian-American restaurant in Pacific Palisades',
    description: 'Website and online ordering for Spruzzo, a family owned Italian-American restaurant in Pacific Palisades serving pizza, pasta, salads, steak and fresh seafood.',
    year: '2020 - 2023', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Gatsby', 'React', 'GloriaFood', 'AWS'],
    href: 'https://www.spruzzopalisades.com', linkLabel: 'spruzzopalisades.com', image: spruzzo,
    gradient: 'from-red-500 to-orange-600',
    highlights: ['Gatsby site with GloriaFood online ordering', 'Hosted and deployed on AWS', 'Menus and content the restaurant team could update'],
  },
  {
    slug: 'ribs-usa', clientWebsite: true, title: 'Ribs USA BBQ', tagline: 'BBQ restaurant in Southern California',
    description: 'Website and online ordering for Ribs USA BBQ, home of some of the best BBQ meats in Southern California.',
    year: '2020 - 2023', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Gatsby', 'React', 'GloriaFood', 'AWS'],
    href: 'https://www.ribsusabbq.com/', linkLabel: 'ribsusabbq.com', image: ribsUsa,
    gradient: 'from-amber-600 to-red-700',
    highlights: ['Gatsby site with GloriaFood online ordering', 'Hosted and deployed on AWS'],
  },
  {
    slug: 'neighbarista', clientWebsite: true, title: 'Neighbarista', tagline: 'Breakfast and lunch cafe',
    description: 'Website and online ordering for Neighbarista, a cafe serving unique breakfast and lunch dishes, everything made in-house.',
    year: '2020 - 2023', role: 'Full-Stack Developer · Hungry Hippo', stack: ['Gatsby', 'React', 'GloriaFood', 'AWS'],
    href: 'https://www.neighbarista.com/', linkLabel: 'neighbarista.com', image: neighbarista,
    gradient: 'from-teal-500 to-emerald-600',
    highlights: ['Gatsby site with GloriaFood online ordering', 'Hosted and deployed on AWS'],
  },
  {
    slug: 'franks-weilers-deli', clientWebsite: true, metaDescription: "Jahid Hasan built the website for Frank's Weiler's Deli in Canoga Park using React, TypeScript, Gatsby, and AWS.", title: "Frank's Weiler's Deli", tagline: 'Family deli restaurant in Canoga Park',
    description: "Website for Frank's Weiler's Deli, one of Canoga Park's tastiest family restaurants, with dishes for every dietary preference.",
    year: '2020 - 2023', role: 'Full-Stack Developer · Hungry Hippo', stack: ['React', 'TypeScript', 'Gatsby', 'AWS'],
    href: 'https://www.franksweilersdeli.com/', linkLabel: 'franksweilersdeli.com', image: franksDeli,
    gradient: 'from-orange-500 to-amber-600',
    highlights: ['Restaurant site built with Gatsby and TypeScript', 'Hosted and deployed on AWS'],
  },
];

export const journey = [
  { org: 'Solspace', role: 'Full-Stack Engineer, Lead AI Work', period: 'Dec 2023 - Present', place: 'California, USA · Remote', points: ['Lead AI on Craft Freeform (10,000+ sites); built the Craft CMS AI Assistant (OpenAI / Anthropic / Gemini in one screen)', 'Built SolspaceAI, Form Monitor, and features for Craft Calendar', 'Build & maintain headless Craft CMS client sites, first call to launch'] },
  { org: 'Freelance', role: 'Freelance Full-Stack Developer', period: 'Mar 2023 - Dec 2023', place: 'Remote · Worldwide', points: ['Headless CMS & website projects for clients in several countries, maintained after launch'] },
  { org: 'Hungry Hippo Solutions', role: 'Full-Stack Developer', period: 'Jun 2020 - Mar 2023', place: 'Whittier, CA, USA · Remote', points: ['Headless Craft CMS / WordPress + Next.js & Gatsby, with engagement up 60% across sites', 'Headless Shopify for Hummingbird Hammocks; ordering & checkout systems; AWS (Lambda, S3, Amplify)'] },
  { org: 'Freelance', role: 'Freelance Full-Stack Developer', period: 'Dec 2018 - Jun 2020', place: 'Remote · Worldwide', points: ['Started freelancing: websites & online stores end to end: client, build, launch, hosting'] },
];

export const education = [
  { org: 'Teesta University', role: 'Computer Science', period: '2025 - Present', place: 'Bangladesh' },
  { org: 'University of Chittagong', role: 'Bachelor of Arts', period: '2018 - 2023', place: 'Bangladesh' },
];

export const reviews = [
  {
    name: 'Kelsey Martens', role: 'Director of Products at Solspace', meta: 'Since 2007 · Winnipeg, Manitoba, Canada · Jun 2026', photo: kelseyPhoto, featured: true,
    text: 'Jahid has been a great developer to work with at Solspace. He consistently does strong work across our software, apps, and AI projects, and I really appreciate his reliability, problem-solving skills, and willingness to take on new challenges. He is a valuable part of our team, and I am very happy with the work he continues to do.',
  },
  {
    name: 'Melissa Connolly', role: 'Director of Growth at Solspace', meta: 'Since 2022 · North Carolina · Feb 2025', photo: melissaPhoto, featured: false,
    text: 'Jahid is a great developer. He is very knowledgeable and reliable. He delivers projects on time and always goes above and beyond to make sure the client is happy. He also looks for ways to be efficient while keeping in mind the goals of the project.',
  },
  {
    name: 'Iman Diaz', role: 'CEO, Hungry Hippo Solutions', meta: 'Sep 2022', photo: imanPhoto, featured: false,
    text: "Jahid is an excellent developer. I've had the pleasure of working with Jahid on various projects for years now and really enjoy working with him. He is consistent in his work. Extremely dedicated to timelines. I couldn't ask for a better colleague and developer.",
  },
];

export const stackGroups = [
  { label: "AI & LLM", items: ["OpenAI", "Anthropic", "Claude", "Google Gemini", "AI Agents", "MCP", "RAG", "LangChain", "LangGraph", "Vercel AI SDK", "Hugging Face", "Ollama", "DeepSeek", "Mistral AI", "Prompt Engineering", "Tool Calling", "Embeddings", "LiteLLM", "Multi-model routing", "Provider fallback", "Cost & latency control", "Self-hosted models"] },
  { label: "AI Coding & Automation", items: ["Cursor", "Claude Code", "GitHub Copilot", "n8n"] },
  { label: "Accessibility, SEO & Design", items: ["Accessibility", "Technical SEO", "UI/UX Design", "Figma", "Canva", "Responsive Design", "Web Performance", "Schema.org", "Core Web Vitals", "Wireframing & Prototyping", "Lighthouse"] },
  { label: "Languages", items: ["TypeScript", "JavaScript", "PHP", "Python", "SQL", "HTML5", "CSS"] },
  { label: "Frontend", items: ["React", "Next.js", "Astro", "Gatsby", "Tailwind CSS", "shadcn/ui", "TanStack Query", "Redux", "MUI", "Styled Components", "Sass", "Vite", "Webpack"] },
  { label: "Backend", items: ["Node.js", "FastAPI", "Express", "NestJS", "Laravel", "Symfony", "REST APIs", "GraphQL", "WebSockets", "Webhooks", "OAuth 2.0", "JWT", "Zod", "Nginx"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Supabase", "Prisma", "Drizzle ORM", "SQLite", "pgvector", "Vector Databases"] },
  { label: "Headless CMS & Commerce", items: ["Craft CMS", "WordPress", "Strapi", "Contentful", "Storyblok", "Sanity", "Prismic", "Directus", "Payload", "Ghost", "Shopify", "WooCommerce", "Stripe", "Headless CMS"] },
  { label: "Cloud & Deployment", items: ["Amazon Web Services (AWS)", "AWS Lambda", "API Gateway", "S3", "CloudWatch", "Amplify", "Vercel", "Netlify", "Cloudflare Workers", "Cloudflare Pages", "Cloudflare R2", "Google Cloud", "DigitalOcean", "Firebase", "DeployHQ", "Docker", "GitHub Actions", "CI/CD", "Linux"] },
  { label: "Testing & Quality", items: ["Playwright", "Vitest", "Jest", "ESLint", "Prettier"] },
  { label: "Packages, Plugins & Tools", items: ["npm", "pnpm", "Yarn", "Bun", "Composer", "Packagist", "Craft CMS plugins", "WordPress plugins", "Git", "GitHub", "GitLab", "Bitbucket", "Postman"] },
];

// Core technologies recruiters and hiring managers scan for first.
export const coreStack = new Set([
  'OpenAI', 'Anthropic', 'Claude', 'Google Gemini', 'AI Agents', 'MCP', 'RAG', 'LangChain',
  'Cursor', 'Claude Code', 'TypeScript', 'JavaScript', 'PHP', 'Python',
  'React', 'Next.js', 'Astro', 'Tailwind CSS', 'Node.js', 'FastAPI', 'REST APIs', 'GraphQL',
  'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Craft CMS', 'WordPress', 'Sanity', 'Shopify',
  'Amazon Web Services (AWS)', 'Cloudflare Workers', 'Vercel', 'Docker', 'GitHub Actions',
  'Playwright', 'Accessibility', 'Technical SEO', 'UI/UX Design', 'Figma', 'Web Performance', 'Git', 'GitHub',
]);
