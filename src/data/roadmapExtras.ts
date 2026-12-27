import type { StageId } from '../types/roadmap';

export const DEMO_VS_PRODUCTION = [
  ['Data', 'A few clean documents', 'Messy, changing documents with owners'],
  ['Access', 'One developer account', 'Each user’s own permissions, enforced'],
  ['Quality', 'It looked right', 'Results on representative and held-out cases'],
  ['Failure', 'Restart it', 'Timeouts, fallbacks and a person to escalate to'],
  ['Security', 'Not tested', 'Misuse tested; remaining risk accepted by name'],
  ['Cost', 'Unknown', 'Measured per task, with a limit'],
  ['Ownership', 'You', 'The customer’s team'],
];

export const STAKEHOLDERS = [
  { side: 'customer', role: 'Business owner or sponsor', caresAbout: 'A measurable result, and early warning of legal or reputational risk', question: 'Which single measure would make this a clear win in 90 days?' },
  { side: 'customer', role: 'Daily users and operators', caresAbout: 'Fewer steps, answers they can check, and an easy override', question: 'Show me the last three tickets that sent you across several systems.' },
  { side: 'customer', role: 'IT, security, privacy and legal', caresAbout: 'Access control, personal data, audit trail and what the system may promise', question: 'What data must never cross a boundary, and what may the system never commit to?' },
  { side: 'yours', role: 'Your product team', caresAbout: 'Reusable capability, not one-off builds', question: 'Which pattern from this deployment should move into the product?' },
  { side: 'yours', role: 'Model and platform teams', caresAbout: 'Latency, evaluation gates, cost and quotas', question: 'What is the smallest model that meets our acceptance bar?' },
  { side: 'yours', role: 'Your delivery team', caresAbout: 'A clear spec, tests and a clean handover', question: 'Have we tested the failure paths and the rollback?' },
];

/** What to watch, keyed by stage id. A stage without an entry has nothing special for that topic. */
export const THREADS: { name: string; at: Partial<Record<StageId, string>>; note?: string }[] = [
  { name: 'Evaluation', at: { hear: 'Starter cases', ship: 'Release gate', run: 'Regression cases' } },
  { name: 'Access and security', at: { hear: 'Intake', build: 'Enforced permissions', ship: 'Misuse testing' } },
  { name: 'Cost', at: { prototype: 'First estimate', build: 'Limits', run: 'Trend review' } },
  // An empty string marks the stage without repeating the words under every dot.
  { name: 'Visibility', at: { hear: '', prototype: '', build: '', ship: '', run: '' }, note: 'Every stage ends with something the client can inspect.' },
];
