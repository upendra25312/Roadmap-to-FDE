import type { CompensationBand } from '../types/roadmap';

export const MARKET_LAST_CHECKED = 'December 26, 2026';

export const INDIA_PUBLISHED_COMPARISON = {
  summary:
    'For comparison, one published article (September 2026) lists 0–2 yrs ₹18–28 LPA, 3–6 yrs ₹28–55 LPA, 6+ yrs ₹55–90+ LPA, and quotes a Glassdoor India all-level average of ₹13–17 LPA.',
  link: { label: 'Simpliaxis salary article', url: 'https://www.simpliaxis.com/resources/forward-deployed-engineer-salary-in-india' },
};

export const MAY_2026_CAPITAL_EVENTS = [
  {
    title: 'OpenAI — "The Deployment Company" (DeployCo)',
    amount: 'More than $4B',
    backers: '19 firms led by TPG, including Goldman Sachs and McKinsey & Company',
    takeaway:
      'Signals massive institutional capital flowing specifically into forward-deployed, last-mile enterprise integration rather than raw model training alone.',
    links: [
      { label: 'OpenAI announcement', url: 'https://openai.com/index/openai-launches-the-deployment-company/' },
    ],
  },
  {
    title: 'Anthropic — Enterprise AI Services Company',
    amount: 'Reported $1.5B valuation',
    backers: 'Founding partners Blackstone, Hellman & Friedman, and Goldman Sachs',
    takeaway:
      'Confirms that frontier labs are pairing model capability with dedicated embedded engineering teams to cross the enterprise production chasm.',
    links: [
      { label: 'Anthropic announcement', url: 'https://www.anthropic.com/news/enterprise-ai-services-company' },
      { label: 'TechCrunch, May 4 2026', url: 'https://techcrunch.com/2026/05/04/anthropic-and-openai-are-both-launching-joint-ventures-for-enterprise-ai-services/' },
    ],
  },
];

export const INDIA_COMPENSATION_BANDS: CompensationBand[] = [
  {
    segment: 'Global AI Lab (India Hire)',
    tier: 'Junior (0–2 yrs)',
    minLpa: 28,
    maxLpa: 45,
    notes: 'Unverified estimate; often includes equity.',
  },
  {
    segment: 'Global AI Lab (India Hire)',
    tier: 'Mid (2–5 yrs)',
    minLpa: 48,
    maxLpa: 80,
    notes: 'Unverified estimate; client-facing + full-stack AI.',
  },
  {
    segment: 'Global AI Lab (India Hire)',
    tier: 'Senior (5+ yrs)',
    minLpa: 85,
    maxLpa: 140,
    notes: 'Unverified estimate; principal architecture + delivery.',
  },
  {
    segment: 'MNC India Engineering Centre',
    tier: 'Junior (0–2 yrs)',
    minLpa: 16,
    maxLpa: 26,
    notes: 'Unverified estimate; applies across GCCs & enterprise cloud teams.',
  },
  {
    segment: 'MNC India Engineering Centre',
    tier: 'Mid (2–5 yrs)',
    minLpa: 28,
    maxLpa: 46,
    notes: 'Unverified estimate; Azure/AWS + RAG/Agent delivery.',
  },
  {
    segment: 'MNC India Engineering Centre',
    tier: 'Senior (5+ yrs)',
    minLpa: 48,
    maxLpa: 82,
    notes: 'Unverified estimate; multi-pod architecture & governance.',
  },
  {
    segment: 'India-HQ AI Company',
    tier: 'Junior (0–2 yrs)',
    minLpa: 12,
    maxLpa: 22,
    notes: 'Unverified estimate; startup/scaleup cash + ESOP range.',
  },
  {
    segment: 'India-HQ AI Company',
    tier: 'Mid (2–5 yrs)',
    minLpa: 24,
    maxLpa: 42,
    notes: 'Unverified estimate; startup/scaleup range.',
  },
  {
    segment: 'India-HQ AI Company',
    tier: 'Senior (5+ yrs)',
    minLpa: 42,
    maxLpa: 72,
    notes: 'Unverified estimate; startup/scaleup range.',
  },
];
