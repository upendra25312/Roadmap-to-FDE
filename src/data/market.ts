import type { CompensationBand } from '../types/roadmap';

export const MAY_2026_CAPITAL_EVENTS = [
  {
    title: 'OpenAI — "The Deployment Company" (DeployCo)',
    amount: '~$4B over 5 years',
    backers: '19 investors including TPG, Goldman Sachs, and McKinsey',
    takeaway:
      'Signals massive institutional capital flowing specifically into forward-deployed, last-mile enterprise integration rather than raw model training alone.',
  },
  {
    title: 'Anthropic — Enterprise Deployment Venture',
    amount: '~$1.5B venture',
    backers: 'Blackstone, Goldman Sachs, and Hellman & Friedman',
    takeaway:
      'Confirms that frontier labs are pairing model capability with dedicated embedded engineering teams to cross the enterprise production chasm.',
  },
];

export const INDIA_COMPENSATION_BANDS: CompensationBand[] = [
  {
    segment: 'Global AI Lab (India Hire)',
    tier: 'Junior (0–2 yrs)',
    minLpa: 28,
    maxLpa: 45,
    notes: 'Directional community range; often includes equity.',
  },
  {
    segment: 'Global AI Lab (India Hire)',
    tier: 'Mid (2–5 yrs)',
    minLpa: 48,
    maxLpa: 80,
    notes: 'Directional community range; client-facing + full-stack AI.',
  },
  {
    segment: 'Global AI Lab (India Hire)',
    tier: 'Senior (5+ yrs)',
    minLpa: 85,
    maxLpa: 140,
    notes: 'Directional community range; principal architecture + delivery.',
  },
  {
    segment: 'MNC India Engineering Centre',
    tier: 'Junior (0–2 yrs)',
    minLpa: 16,
    maxLpa: 26,
    notes: 'Directional range across GCCs & enterprise cloud teams.',
  },
  {
    segment: 'MNC India Engineering Centre',
    tier: 'Mid (2–5 yrs)',
    minLpa: 28,
    maxLpa: 46,
    notes: 'Directional range; Azure/AWS + RAG/Agent delivery.',
  },
  {
    segment: 'MNC India Engineering Centre',
    tier: 'Senior (5+ yrs)',
    minLpa: 48,
    maxLpa: 82,
    notes: 'Directional range; multi-pod architecture & governance.',
  },
  {
    segment: 'India-HQ AI Company',
    tier: 'Junior (0–2 yrs)',
    minLpa: 12,
    maxLpa: 22,
    notes: 'Directional startup/scaleup cash + ESOP range.',
  },
  {
    segment: 'India-HQ AI Company',
    tier: 'Mid (2–5 yrs)',
    minLpa: 24,
    maxLpa: 42,
    notes: 'Directional startup/scaleup range.',
  },
  {
    segment: 'India-HQ AI Company',
    tier: 'Senior (5+ yrs)',
    minLpa: 42,
    maxLpa: 72,
    notes: 'Directional startup/scaleup range.',
  },
];
