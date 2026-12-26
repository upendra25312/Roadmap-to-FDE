import type { FailureCaseStudy, FailureQuizQuestion } from '../types/roadmap';

export const FAILURE_CASE_STUDIES: FailureCaseStudy[] = [
  {
    id: 'air-canada',
    title: 'Air Canada Bereavement Fare Ruling',
    subtitle: 'Moffatt v. Air Canada (2024 BCCRT 149)',
    dateLabel: 'February 2024 Tribunal Ruling',
    whatHappened:
      'Air Canada’s website chatbot advised a grieving passenger that he could purchase a full-price ticket and apply retroactively for a bereavement discount within 90 days—contradicting the airline’s actual written tariff policy.',
    rootCause:
      'Our reading: the chatbot lacked a deterministic source-of-truth boundary and had no policy guard preventing it from inventing binding fare/refund commitments.',
    outcome:
      'The British Columbia Civil Resolution Tribunal rejected Air Canada’s argument that the chatbot was a separate legal entity and ordered the airline to pay CA$812.02 total in damages, interest, and fees.',
    keyTakeaways: [
      'A company is legally responsible for all information on its website, including AI-generated statements.',
      'Never rely on prompt wording alone to enforce financial, legal, or policy commitments.',
      'Lock "forbidden promises" in Week 1 (HEAR) and enforce deterministic validation in BUILD.',
    ],
    citation: 'Moffatt v. Air Canada, 2024 BCCRT 149 (Civil Resolution Tribunal of British Columbia).',
    links: [
      { label: 'Deeth Williams Wall summary', url: 'https://dww.com/articles/bc-tribunal-finds-air-canada-liable-for-inaccurate-advice-given-by-website-chatbot' },
      { label: 'Business Law Today (ABA)', url: 'https://businesslawtoday.org/?p=24320' },
    ],
  },
  {
    id: 'klarna',
    title: 'Klarna Automation Push & Human Re-Balance',
    subtitle: 'From Peak AI Deflection Back to Human-in-the-Loop Quality',
    dateLabel: '2024 Push → May 2025 Strategy Shift',
    whatHappened:
      'After aggressively automating customer service interactions in 2024, Klarna publicly pivoted in May 2025 to re-invest in human customer-service agents alongside AI, after its CEO said the AI approach had produced lower quality.',
    rootCause:
      'Our reading: optimizing purely for ticket deflection and short-term cost obscured repeat contacts, customer frustration on nuanced disputes, and degraded escalation paths.',
    outcome:
      'Klarna restored human-agent availability so customers always have access to a real person.',
    keyTakeaways: [
      'Deflection rate alone is a dangerous vanity metric.',
      'Always track Split CSAT (AI-only vs. escalated), 48-hour re-contact rate, and abandonment after turn 2.',
      'Design warm human hand-off with full conversation context attached—not a dead-end restart.',
    ],
    citation: 'Klarna CEO comments reported in May 2025.',
    links: [
      { label: 'Entrepreneur, May 2025', url: 'https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396' },
    ],
  },
];

export const AIR_CANADA_DISCOVERY_QUESTIONS: string[] = [
  'What is the single authoritative source of truth for policies, pricing, and eligibility—and how are stale docs invalidated?',
  'What is the explicit list of "forbidden promises" (refunds, credits, legal/medical advice, SLA exceptions) the AI may never make autonomously?',
  'Who is the named human escalation owner when confidence is low or a policy exception is requested?',
];

export const KLARNA_MONDAY_METRICS: { metric: string; target: string; whyItMatters: string }[] = [
  {
    metric: 'Split CSAT (AI-Only vs. Escalated)',
    target: 'Track separately weekly',
    whyItMatters: 'Blended CSAT hides whether AI resolutions are truly satisfying or just trapping users.',
  },
  {
    metric: '48-Hour Re-Contact Rate',
    target: '< 10–15%',
    whyItMatters: 'Proves whether an "automated resolution" actually solved the problem or forced a callback.',
  },
  {
    metric: 'Time-to-Human After Trigger',
    target: '< 60–90 seconds',
    whyItMatters: 'Measures escalation friction when a user explicitly asks for help or hits a policy wall.',
  },
  {
    metric: 'Abandonment After 2nd Bot Turn',
    target: 'Trending down',
    whyItMatters: 'Early warning signal for repetitive loops, tone mismatch, or broken context.',
  },
];

export const FAILURE_QUIZ: FailureQuizQuestion[] = [
  {
    id: 'quiz-1',
    scenario:
      'A support bot tells a customer they qualify for a retroactive 50% credit even though company policy forbids retroactive claims.',
    stageId: 'hear',
    options: [
      'Add "please be accurate" to the system prompt in Stage 5',
      'Define forbidden promises in Week 1 (HEAR) and enforce deterministic policy validation in BUILD',
      'Increase temperature so the model gives more creative answers',
    ],
    correctIndex: 1,
    explanation:
      'Just like Air Canada, policy boundaries must be captured in Week 1 (HEAR) and enforced deterministically outside the LLM.',
  },
  {
    id: 'quiz-2',
    scenario:
      'Your weekly report shows 75% "AI deflection," yet support ticket volume hasn’t dropped and complaints are rising.',
    stageId: 'run',
    options: [
      'Track Split CSAT, 48-hour re-contact rate, and 2nd-turn abandonment in RUN dashboards',
      'Disable human escalation buttons so deflection hits 95%',
      'Switch to a larger model without changing metrics',
    ],
    correctIndex: 0,
    explanation:
      'Deflection without 48-hour re-contact and split CSAT can hide unresolved issues, the risk to watch for after Klarna’s 2025 pivot.',
  },
  {
    id: 'quiz-3',
    scenario:
      'An internal RAG assistant summarizes an executive compensation spreadsheet for an intern who asked about "company bonus rules."',
    stageId: 'build',
    options: [
      'Ask the LLM to ignore confidential numbers in the prompt',
      'Attach index-time ACL metadata and filter retrieval by user group before generation (BUILD)',
      'Only index PDFs instead of spreadsheets',
    ],
    correctIndex: 1,
    explanation:
      'Permissions belong deterministically before retrieval—never rely on the LLM to redact unauthorized context it already received.',
  },
];
