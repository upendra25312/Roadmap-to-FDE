import type { SourceCitation } from '../types/roadmap';

export const SOURCES_REGISTRY: SourceCitation[] = [
  {
    id: 'src-air-canada',
    category: 'Case Study',
    title: 'Moffatt v. Air Canada (2024 BCCRT 149)',
    details:
      'British Columbia Civil Resolution Tribunal ruling (~CA$812 total) establishing corporate liability for negligent misrepresentation by a customer-facing chatbot.',
  },
  {
    id: 'src-klarna',
    category: 'Case Study',
    title: 'Klarna Customer Service Strategy Shift (May 2025)',
    details:
      'Public shift restoring human customer-service agents alongside AI automation after prioritizing resolution quality and complex-case satisfaction.',
  },
  {
    id: 'src-deployco',
    category: 'Market Context',
    title: 'May 2026 Enterprise Deployment Ventures',
    details:
      'OpenAI "The Deployment Company" (DeployCo, ~$4B over 5 years with 19 investors including TPG, Goldman Sachs, McKinsey) and Anthropic (~$1.5B venture with Blackstone, Goldman Sachs, Hellman & Friedman).',
  },
  {
    id: 'src-india-comp',
    category: 'Market Context',
    title: 'Directional India FDE Compensation Ranges',
    details:
      'Approximate, directional community-reported ranges synthesized from public discussions and reports (fdeinterviews.com, Simpliaxis, Glassdoor India). Not guaranteed offers.',
  },
  {
    id: 'src-owasp-2026',
    category: 'Technical Standard',
    title: 'OWASP GenAI LLM Top 10 (2026 Edition)',
    details:
      'Released August 3, 2026. Reference taxonomy for LLM01–LLM10 enterprise risk mitigation, red-teaming, and deterministic guardrails.',
  },
  {
    id: 'src-mcp-2026',
    category: 'Technical Standard',
    title: 'Model Context Protocol (2026-07-28 Specification)',
    details:
      'Stateless server & capability-discovery specification for typed tool schemas and human-in-the-loop action consent.',
  },
  {
    id: 'src-inspiration',
    category: 'Conceptual Inspiration',
    title: 'Outskill FDE Roadmap Live Session (Conceptual Inspiration)',
    details:
      'Acknowledges the public Outskill FDE Roadmap live session as conceptual inspiration. All copy, diagrams, Azure Enterprise mappings, and templates in FDE//MAP are independently authored open-source material curated by Upendra Kumar.',
  },
];
