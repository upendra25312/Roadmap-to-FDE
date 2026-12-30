import { STAGES } from '../data/stages';
import { PATH_QUESTIONS } from '../data/path/questions';

export const SITE_URL = 'https://fde.upendrakumar.com';
export const SITE_NAME = 'Roadmap to FDE';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
}

/** Every prerendered page. Drives the router titles, the static HTML and the sitemap. */
export const PAGES: PageMeta[] = [
  { path: '/', title: 'Roadmap to Forward Deployed Engineering', description: 'Take enterprise AI from problem to production. A practical FDE roadmap for architects and engineers.' },
  { path: '/roadmap/', title: 'The FDE roadmap', description: 'Five stages from customer problem to production: Discover, Prototype, Build, Launch and Operate.' },
  ...STAGES.map((s) => ({ path: `/roadmap/${s.slug}/`, title: `Stage ${s.number}: ${s.name}`, description: `${s.summary} Actions, deliverables, completion criteria and common mistakes.` })),
  { path: '/example/', title: 'Worked example: a support assistant', description: 'An illustrative enterprise support assistant followed from discovery to operation, with synthetic data and a tested thin slice.' },
  { path: '/resources/', title: 'Resources', description: 'Templates, tools, governance, deployment lessons, a cost calculator and career context.' },
  { path: '/resources/exercise/', title: 'You are the FDE', description: 'A decision exercise on an invented support engagement: seven choices, each with a hidden fact you can pay to investigate.' },
  { path: '/resources/templates/', title: 'Templates', description: 'Eight starter templates for enterprise AI delivery. Preview, copy or download as PDF.' },
  { path: '/resources/presales/', title: 'Pre-sales Toolkit', description: 'Optional starters for discovery, qualification, proof of value, scope, estimation and handover, with synthetic examples.' },
  { path: '/resources/tools/', title: 'Tools by capability', description: 'General and Azure options for each capability, what layer each one is, and when to use it.' },
  { path: '/resources/governance/', title: 'Governance and safety', description: 'Controls around a model call, what each can and cannot guarantee, and an OWASP GenAI LLM Top 10 (2026) map.' },
  { path: '/resources/lessons/', title: 'Lessons from deployments', description: 'Air Canada and Klarna: reported facts, our interpretation and recommended controls, kept separate.' },
  { path: '/resources/calculator/', title: 'Cost-per-task calculator', description: 'Estimate token, escalation and fixed costs per task, payback and break-even.' },
  { path: '/resources/career/', title: 'Career and market context', description: 'Published enterprise AI deployment announcements.' },
  { path: '/practice/', title: 'Build an enterprise FDE practice', description: 'Operating model, vendor ecosystems, GTM service portfolio, RACI, practice economics and readiness assessment for technology leaders.' },
  { path: '/path/', title: 'Your path to FDE', description: 'Move into an AI-focused Forward Deployed Engineer (FDE) role: compare pathways, role transitions, essential coding skills, and what evidence to show.' },
  { path: '/path/assess/', title: 'Assess and plan your FDE path', description: 'Rate your competencies, see mandatory and evidence gaps and get a study plan. Answers stay in your browser.' },
  { path: '/path/roles/', title: 'Move to FDE from your role', description: 'Fifteen starting points, from project manager to AI engineer: what transfers and what is missing.' },
  { path: '/path/projects/', title: 'FDE projects and evidence', description: 'Six practical projects with acceptance criteria, tests, security and a portfolio you can export.' },
  { path: '/path/credentials/', title: 'Certifications for FDE pathways', description: 'Selected certifications with facts from each issuer and the date they were checked.' },
  { path: '/path/break-in/', title: 'Break into FDE: a 90-day or 6-month plan', description: 'A 90-day sprint or a plan of 6 months or more, starting points for engineers, data scientists and consultants, and a three-hours-a-week pace.' },
  { path: '/path/jobs/', title: 'What selected FDE postings ask for', description: 'Observations from a few employer job postings, with dates and limits.' },
  { path: '/path/interviews/', title: 'FDE interview practice', description: 'Independent practice scenarios with rubrics, and code with planted defects to review.' },
  { path: '/about/', title: 'About, sources and update policy', description: 'Who writes this guide, where its claims come from, how it is updated and what it does not promise.' },
];

export const documentTitle = (page: PageMeta) => (page.path === '/' ? page.title : `${page.title} — ${SITE_NAME}`);
export const metaFor = (pathname: string) =>
  PAGES.find((p) => p.path === (pathname.endsWith('/') ? pathname : `${pathname}/`)) ?? PAGES[0];

/** Structured data injected into static HTML at build time for key landing pages. */
export function jsonLdFor(page: PageMeta): Record<string, unknown>[] {
  if (page.path !== '/path/') return [];
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: `${SITE_URL}${page.path}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: PATH_QUESTIONS.map((q) => ({
        '@type': 'Question',
        name: q.question,
        acceptedAnswer: { '@type': 'Answer', text: q.answer },
      })),
    },
  ];
}
