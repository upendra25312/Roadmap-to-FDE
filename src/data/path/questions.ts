export interface PathQuestion {
  question: string;
  answer: string;
  to?: string;
  action?: string;
}

/** Twelve common questions on /path/, shared between the UI and build-time FAQPage JSON-LD. */
export const PATH_QUESTIONS: PathQuestion[] = [
  {
    question: 'What does an FDE do?',
    answer:
      'Works embedded with a customer to turn an ambiguous problem into a system in production: discover, prototype, build, launch and operate, including debugging live issues under customer SLA pressure. Employers define the title differently.',
    to: '/roadmap/',
    action: 'See the five stages',
  },
  {
    question: 'Can I transition from my current role?',
    answer: 'Often, yes. What transfers and what is missing depends on the role and on your own experience.',
    to: '/path/roles/',
    action: 'Find your role',
  },
  {
    question: 'Can I transition without coding or data engineering?',
    answer:
      'Without data engineering: often, because advanced data engineering is not needed for every FDE role. Without code: not for engineering roles, which expect programming, testing, debugging and delivery. AI-assisted coding does not remove the need to understand the code. Adjacent deployment roles may suit people who do not want engineering depth.',
    to: '/path/assess/',
    action: 'Check your gaps',
  },
  {
    question: 'Which capabilities are essential?',
    answer:
      'Every engineering pathway here needs programming, testing and debugging, API integration, secure data handling, deployment basics, customer discovery, clear outcomes and communication. Each pathway then goes deeper in its own area.',
    to: '/path/assess/',
    action: 'Pick a pathway',
  },
  {
    question: 'Which skills are transferable?',
    answer: 'Delivery, stakeholder, architecture, security, operations and domain skills can all transfer.',
    to: '/path/roles/',
    action: 'Compare roles',
  },
  {
    question: 'Which skills are employer-specific?',
    answer:
      'A particular cloud, model provider, data platform or language, and often agents, MCP or fine-tuning. No single one is universal.',
    to: '/path/jobs/',
    action: 'Read selected postings',
  },
  {
    question: 'Which certifications are relevant?',
    answer: 'Some support a pathway. None proves you are ready for a job.',
    to: '/path/credentials/',
    action: 'See certifications',
  },
  {
    question: 'Does FDE replace EA, SA, PM or CSM roles?',
    answer: 'No. An FDE overlaps with each and does not automatically replace any of them.',
  },
  {
    question: 'What should I build?',
    answer: 'Six projects, from a small API integration to a full capstone with synthetic data.',
    to: '/path/projects/',
    action: 'Choose a project',
  },
  {
    question: 'When should I apply?',
    answer:
      'When you can answer a specific posting. Check what it requires first, then what it prefers, then its conditions, such as location, travel and work authorisation. Studying a topic, finishing an exercise and doing the work professionally are different things. Say which one you have. The employer decides who is eligible.',
    to: '/path/jobs/',
    action: 'Read selected postings',
  },
  {
    question: 'When can I call myself an FDE?',
    answer:
      'When your actual work is forward deployed engineering. Until then, say what you are building and what you have done.',
  },
  {
    question: 'How should I prepare for interviews?',
    answer: 'Practise coding, debugging, design, discovery and trade-offs out loud, and defend your own projects.',
    to: '/path/interviews/',
    action: 'Practise',
  },
];
