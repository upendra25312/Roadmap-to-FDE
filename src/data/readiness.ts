/**
 * Role comparison, stage gates, the break-in plan and interview preparation.
 * Gates, build tasks, hours and checklists are this guide's judgement, not measurements.
 * Outside figures that could not be traced to a source are deliberately left out.
 */
import type { StageId } from '../types/roadmap';
import { VERIFIED_ON } from './verification';

export const READINESS_CHECKED_ON = VERIFIED_ON;

export const PUBLIC_GUIDES = {
  playbook: { label: 'The Forward-Deployed Engineer Playbook (DEV Community, June 2026)', url: 'https://dev.to/truongpx396/the-forward-deployed-engineer-playbook-23d9' },
  interview: { label: 'ombharatiya: FDE interview role guide (GitHub)', url: 'https://github.com/ombharatiya/AI-Engineer-Interview-Questions/blob/main/15-role-guides/forward-deployed-engineer.md' },
  aws: { label: 'Amazon: AWS Forward Deployed Engineering announcement (30 June 2026)', url: 'https://www.aboutamazon.com/news/aws/aws-1-billion-forward-deployed-ai-engineers' },
};

export const ROLE_COLUMNS = ['Question', 'Forward Deployed Engineer', 'Software engineer', 'AI engineer', 'Solutions architect', 'Sales engineer', 'Consultant'];
export const ROLE_ROWS = [
  ['Main output', 'Software running where the customer works', 'Features and services in a product', 'Model, retrieval and evaluation features', 'Designs and proofs of concept', 'Demos that help close a sale', 'Advice and plans'],
  ['After signature', 'Stays until it works in daily use', 'Rarely tied to one customer’s contract', 'Depends on product or customer work', 'Often advises, rarely operates', 'Usually hands off', 'As far as the statement of work says'],
  ['Production code', 'Yes', 'Yes', 'Usually', 'Sometimes', 'Rarely', 'Varies'],
  ['Feedback to a product team', 'Part of the job', 'Often part of that team', 'Varies', 'Informal', 'Feature requests', 'Usually no channel'],
];

export interface StageGate {
  /** Practice budget for reading the stage and doing the smallest version of the build task. */
  hours: number;
  moveOn: string;
  fails: string;
  /** Short form of `fails` for the home page map. */
  failsShort: string;
  build: string;
  explain: string;
}

export const STAGE_GATES: Record<StageId, StageGate> = {
  hear: {
    hours: 3,
    moveOn: 'A named business owner agrees in writing what “better” means, and an operator confirms that your description of today’s work is right.',
    fails: 'Discovery talks only to managers, or scopes a problem whose data the team cannot get.',
    failsShort: 'No access to real users or data',
    build: 'Write a one-page outcome spec for one workflow you can watch.',
    explain: 'If a customer asked tomorrow why this problem and not another, I could explain and decide.',
  },
  prototype: {
    hours: 4,
    moveOn: 'The thin slice has run on real data you are permitted to use, and someone has written down: proceed, reframe or stop.',
    fails: 'A demo goes well in a leadership meeting and is quietly treated as the product.',
    failsShort: 'A demo becomes the product',
    build: 'Build one path from question to answer on a small, permitted data set.',
    explain: 'I could explain what the prototype proved, what it did not, and what I would do next.',
  },
  build: {
    hours: 6,
    moveOn: 'It handles errors, uses the real systems and access rules, has an evaluation baseline and passes automated checks before merge.',
    fails: 'Hardening is skipped, or retrieval returns documents the person asking is not allowed to read.',
    failsShort: 'Access rules not enforced',
    build: 'Add a permission filter to retrieval and a test that fails when it is removed.',
    explain: 'I could explain whose permissions every read and write uses.',
  },
  ship: {
    hours: 4,
    moveOn: 'A real user finishes a real task without you in the room, alerts work, and one named person can roll back.',
    fails: 'The pilot has no owner on the customer side, or failures surface only when users complain.',
    failsShort: 'No customer owner or alerts',
    build: 'Write a pilot scorecard and rehearse the rollback once.',
    explain: 'I could explain what would stop the rollout and who makes that call.',
  },
  run: {
    hours: 3,
    moveOn: 'Someone outside your team has changed something in the running system and it worked.',
    fails: 'Operations is handed to people who were never involved while it was built.',
    failsShort: 'Handover to people never involved',
    build: 'Turn one failure into a regression case that blocks a release.',
    explain: 'I could explain the quality, cost and latency trend and what to fix first.',
  },
};

export const TOTAL_HOURS = Object.values(STAGE_GATES).reduce((sum, g) => sum + g.hours, 0);

/** Extra depth shown on a stage page. */
export const STAGE_DEPTH: Partial<Record<StageId, { title: string; points: string[]; link?: { to: string; label: string } }[]>> = {
  build: [
    {
      title: 'Agents that act: whose permissions do they use?',
      points: [
        'Act with the signed-in person’s rights where you can, not a shared service account that can read everything.',
        'Check access where the data is read and where the change is made. A prompt instruction is not a control.',
        'Give each tool one narrow job. Require human approval for writes that are costly or hard to undo.',
        'MCP connects a model to tools. It does not authorise anything by itself.',
        'Log who asked, which tool ran, with what input and who approved it.',
      ],
      link: { to: '/resources/governance/', label: 'Try the attack exercise' },
    },
    {
      title: 'Messy customer data and old systems',
      points: [
        'Profile real files early: missing fields, duplicates, scans, mixed encodings.',
        'Reject or quarantine bad records and report them. Do not silently drop them.',
        'Make writes to older systems safe to retry.',
      ],
    },
  ],
  ship: [
    {
      title: 'Deploying where the customer requires',
      points: [
        'Ask early: may data leave their network, region or tenancy? The answer decides the architecture.',
        'Customer cloud network or on-premises can mean no hosted model, so test the model you will actually be allowed to run.',
        'Plan how you will see logs and ship fixes when you cannot connect from outside.',
      ],
    },
    {
      title: 'Cost and latency before you scale',
      points: [
        'Cost per completed task, including retries, retrieval and human review, not only tokens per call.',
        'A response time target for typical and slow requests, split by step.',
        'The business measure that should move, and the volume at which running it pays off.',
      ],
      link: { to: '/resources/calculator/', label: 'Open the cost calculator' },
    },
  ],
  run: [
    {
      title: 'Configuration, not forks',
      points: [
        'After about three similar deployments, turn what repeats into a template or playbook.',
        'Keep customer differences in configuration, so one fix reaches every customer.',
        'Send what you had to work around back to the product team, with the evidence.',
      ],
    },
  ],
};

/** What a software engineer usually still has to learn; their hours come from the competency model. */
export const ENGINEER_GAPS = ['ai', 'evaluation', 'agents', 'security', 'reliability', 'discovery', 'outcomes', 'communication', 'cost', 'adoption'] as const;

export const RAMP = [
  { when: 'Days 1–30', title: 'Build the missing technical layer', do: 'Ship two or three small systems that really run, not notebooks: for example document questions and answers, an evaluation set for it, and a support workflow. Practise with an AI coding assistant and review every change it makes.' },
  { when: 'Days 31–60', title: 'Add a real user', do: 'Find one person or team with a problem. Watch the work, pick the bottleneck, deliver something small in the first week, then the whole path. Write it up with what failed.' },
  { when: 'Days 61–90', title: 'Show it and interview', do: 'Put architecture, evaluation results and monitoring in a portfolio. Prepare short true stories about ownership and unclear problems. Practise scenario and live coding rounds.' },
];

/** The longer plan: one of each, and each one proved with a real deployment. */
export const MASTERY_HEAD = ['Pillar', 'What it covers', 'Proof before you move on'];
export const MASTERY_ROWS = [
  ['One craft skill', 'Retrieval over company data, agents that act, MCP integrations and evaluation', 'A deployed, tested system with a fixed evaluation set and its known failures written down'],
  ['One field skill', 'Discovery and scoping, messy customer data, restricted networks and security boundaries', 'A deployment used by a real internal or outside user, where access rules are enforced'],
  ['One outcome skill', 'Expectations, pilot to production, latency and cost, and showing the value', 'A runbook, a cost per task, and proof that another person can operate it'],
];

export const BACKGROUNDS = [
  { from: 'Software engineer', have: 'Production and reliability habits', add: 'Model behaviour, evaluation and talking with customers', to: '/path/assess/' },
  { from: 'Data scientist or ML engineer', have: 'Evaluation discipline', add: 'Full-stack deployment and scoping with users', to: '/path/projects/' },
  { from: 'Consultant or sales engineer', have: 'Stakeholders and executive communication', add: 'Production code and deployment in real infrastructure', to: '/path/projects/' },
];

export const INTERVIEW_ROUNDS = [
  { name: 'Decomposition', what: 'A vague problem, such as “we want fewer missed deliveries”, with the interviewer as the customer.', practise: 'Ask where time and money go, then narrow to a first version you could build.' },
  { name: 'Timed build', what: 'A short session or take-home with a model API and untidy data, often with AI assistants allowed.', practise: 'Get one path working, handle failures, and review generated changes aloud. Be ready for: how would you work if the customer bans external AI tools?' },
  { name: 'Customer role-play', what: 'Objections arrive halfway: no data may leave our network; it made something up in front of my director; why not just fine-tune it?', practise: 'Agree on the concern, say what you would check, and offer an option with its cost.' },
  { name: 'System design', what: 'Retrieval, an agent that acts, or voice, under quality, latency, cost and security limits.', practise: 'State assumptions, name one trade-off and say how you would measure the result.' },
];

/** Written as the habit to have, so a tick means "I do this". */
export const SELF_AUDIT = [
  'I ask about the business and the users before I draw an architecture.',
  'I can show work with permissions, evaluation, cost and what happened after real users arrived.',
  'I treat model output as uncertain and can say how I measure it and what happens when it fails.',
  'I can turn down an unsafe or impossible demand and offer an alternative.',
  'I can answer security questions: training on our data, where it runs, access-aware retrieval, prompt injection.',
  'I have recent code I wrote and can explain, not only slides and frameworks.',
];

/** Ids saved with the reader's other self-review ticks. */
export const buildId = (stage: StageId) => `${stage}:build`;
export const explainId = (stage: StageId) => `${stage}:explain`;
export const auditId = (n: number) => `audit:${n + 1}`;
export const READINESS_IDS = [
  ...(Object.keys(STAGE_GATES) as StageId[]).flatMap((id) => [buildId(id), explainId(id)]),
  ...SELF_AUDIT.map((_, n) => auditId(n)),
];
