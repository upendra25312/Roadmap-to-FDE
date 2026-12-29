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
      'We do not know the technical cause; the sources we link do not establish one. The visible gap is that the chatbot’s answer contradicted the written policy and nothing caught it.',
    outcome:
      'The British Columbia Civil Resolution Tribunal rejected Air Canada’s argument that the chatbot was a separate legal entity and ordered the airline to pay CA$812.02 total in damages, interest, and fees.',
    keyTakeaways: [
      'Treat what your system tells customers as something your organisation may be held to.',
      'Do not rely on prompt wording alone to enforce financial, legal or policy commitments.',
      'List the commitments the system must not make during Discover, check for them in Build, and route exceptions to a person.',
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
      'After expanding AI customer service in 2024, Klarna said in May 2025 that it would invest in human support alongside AI. Entrepreneur, citing a Bloomberg interview, reported that the AI-focused approach had produced “lower quality” and quoted the CEO: customers should know “there will always be a human if you want”.',
    rootCause:
      'We do not know what Klarna measured internally. A plausible lesson is that optimising mainly for cost and deflection can hide quality problems.',
    outcome:
      'Klarna did not abandon AI. The reporting describes adding human support back alongside it.',
    keyTakeaways: [
      'Do not judge success by deflection rate alone.',
      'Also review satisfaction for AI-only and escalated cases separately, repeat contacts and abandonment.',
      'Hand off to a person with the conversation attached, so the customer does not start again.',
    ],
    citation: 'Klarna CEO comments reported in May 2025 (secondary reporting).',
    links: [
      { label: 'Entrepreneur, May 2025', url: 'https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396' },
    ],
  },
  {
    id: 'rite-aid',
    title: 'Rite Aid Facial Recognition Action',
    subtitle: 'FTC v. Rite Aid: AI alerts acted on without tested accuracy',
    dateLabel: 'December 2023 FTC action',
    whatHappened:
      'The US Federal Trade Commission alleged that from 2012 to 2020 Rite Aid used AI facial recognition in hundreds of stores to flag suspected shoplifters, that it generated thousands of false-positive matches which employees acted on, and that false positives were more likely in stores in plurality-Black and Asian communities than in plurality-White ones.',
    rootCause:
      'The FTC complaint says Rite Aid failed to test or monitor the accuracy of the technology, to prevent low-quality images being used and to adequately train employees. These are allegations that were settled, not findings after a trial.',
    outcome:
      'The FTC announced a proposed order banning Rite Aid from using facial recognition for surveillance for five years and requiring it to delete the images and the algorithms built from them. Court approval was needed because Rite Aid was in bankruptcy; the FTC case page lists a modified order dated 5 March 2024.',
    keyTakeaways: [
      'Measure accuracy before release, separately for the groups affected, and keep measuring afterwards.',
      'Control input quality: a model cannot make up for poor images or records.',
      'Train the people who act on an alert, and let them reject it without penalty.',
    ],
    citation: 'Federal Trade Commission, Rite Aid Corporation, FTC File 072 3121.',
    links: [
      { label: 'FTC press release, 19 December 2023', url: 'https://www.ftc.gov/news-events/news/press-releases/2023/12/rite-aid-banned-using-ai-facial-recognition-after-ftc-says-retailer-deployed-technology-without' },
      { label: 'FTC case page', url: 'https://www.ftc.gov/legal-library/browse/cases-proceedings/072-3121-c-4308-rite-aid-corporation-matter' },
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
    metric: 'Satisfaction, AI-only and escalated',
    target: 'Track separately weekly',
    whyItMatters: 'Blended CSAT hides whether AI resolutions are truly satisfying or just trapping users.',
  },
  {
    metric: 'Repeat contact within 48 hours',
    target: 'Example: under 15%',
    whyItMatters: 'Indicates whether an "automated resolution" solved the problem or forced a second contact.',
  },
  {
    metric: 'Time to reach a person',
    target: 'Example: under 90 seconds',
    whyItMatters: 'Measures escalation friction when a user explicitly asks for help or hits a policy wall.',
  },
  {
    metric: 'Abandonment after the second turn',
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
      'Add "please be accurate" to the system prompt',
      'Define forbidden commitments during Discover and check them outside the model in Build',
      'Increase temperature so the model gives more creative answers',
    ],
    correctIndex: 1,
    explanation:
      'Capture policy limits early and check them outside the model. No check is perfect, so route exceptions to a person.',
  },
  {
    id: 'quiz-2',
    scenario:
      'Your weekly report shows 75% "AI deflection," yet support ticket volume hasn’t dropped and complaints are rising.',
    stageId: 'run',
    options: [
      'Track satisfaction by route, repeat contacts and abandonment in Operate',
      'Disable human escalation buttons so deflection hits 95%',
      'Switch to a larger model without changing metrics',
    ],
    correctIndex: 0,
    explanation:
      'Deflection without repeat-contact and satisfaction data can hide unresolved problems.',
  },
  {
    id: 'quiz-3',
    scenario:
      'An internal RAG assistant summarizes an executive compensation spreadsheet for an intern who asked about "company bonus rules."',
    stageId: 'build',
    options: [
      'Ask the LLM to ignore confidential numbers in the prompt',
      'Capture permissions at ingestion and enforce them at query time, before generation',
      'Only index PDFs instead of spreadsheets',
    ],
    correctIndex: 1,
    explanation:
      'Enforce permissions before text reaches the model. Do not rely on the model to redact what it has already received.',
  },
  {
    id: 'quiz-4',
    scenario:
      'A store system flags a shopper as a known offender from a blurry camera image, and staff are told to act on every alert.',
    stageId: 'ship',
    options: [
      'Raise the camera frame rate and keep the instruction to act on every alert',
      'Add a sign telling shoppers that AI is in use',
      'Block release until accuracy is measured on real image quality and across affected groups, and let staff reject alerts',
    ],
    correctIndex: 2,
    explanation:
      'An alert is a probability, not an identification. Test it on the inputs it will really get and keep a person able to say no.',
  },
];
