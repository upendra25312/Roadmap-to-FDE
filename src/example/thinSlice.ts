// A deliberately small thin slice of the worked example. Synthetic data; no model call.
// It demonstrates three controls: access is filtered before search, superseded or
// out-of-date documents are not quoted, and sensitive questions go to a person.
// Limits: keyword matching stands in for retrieval, and nothing here generates text.

export interface Doc {
  id: string;
  accounts: string[] | 'all';
  reviewedOn: string;
  supersededBy?: string;
  keywords: string[];
}

export const DOCS: Doc[] = [
  { id: 'KB-RESET-2', accounts: 'all', reviewedOn: '2026-11-02', keywords: ['password', 'reset'] },
  { id: 'KB-EXPORT-1', accounts: 'all', reviewedOn: '2026-10-15', keywords: ['export', 'report'] },
  { id: 'KB-SSO-ACME', accounts: ['acme'], reviewedOn: '2026-12-01', keywords: ['sso', 'certificate'] },
  { id: 'KB-LIMITS-1', accounts: 'all', reviewedOn: '2026-03-01', supersededBy: 'KB-LIMITS-2', keywords: ['api', 'rate', 'limit'] },
  { id: 'KB-LIMITS-2', accounts: 'all', reviewedOn: '2026-11-20', keywords: ['api', 'rate', 'limit'] },
  { id: 'KB-BACKUP-1', accounts: 'all', reviewedOn: '2025-09-01', keywords: ['backup', 'retention'] },
];

/** Topics a person must handle, whatever the documents say. */
// Word stems, so "refunds" and "deleted" are caught too.
export const SENSITIVE = /\b(refund|breach|legal|delet)/i;
export const MAX_AGE_DAYS = 365;

export type Outcome =
  | { action: 'draft'; source: string }
  | { action: 'escalate'; reason: 'sensitive topic' | 'no permitted source' | 'source out of date' };

export function handle(question: string, account: string, today: string, docs: Doc[] = DOCS): Outcome {
  const words = new Set(question.toLowerCase().match(/[a-z]+/g) ?? []);
  if (SENSITIVE.test(question)) return { action: 'escalate', reason: 'sensitive topic' };
  // Access is applied first, so a restricted document can never be matched or quoted.
  const permitted = docs.filter((d) => !d.supersededBy && (d.accounts === 'all' || d.accounts.includes(account)));
  const hits = (d: Doc) => d.keywords.filter((k) => words.has(k)).length;
  const best = [...permitted].sort((a, b) => hits(b) - hits(a))[0];
  if (!best || hits(best) === 0) return { action: 'escalate', reason: 'no permitted source' };
  const ageDays = (Date.parse(today) - Date.parse(best.reviewedOn)) / 86_400_000;
  if (ageDays > MAX_AGE_DAYS) return { action: 'escalate', reason: 'source out of date' };
  return { action: 'draft', source: best.id };
}

/** The checks in the order handle() runs them; the diagram on the example page is drawn from this. */
export const DECISION_STEPS: { question: string; exit?: { when: 'Yes' | 'No'; reason: Extract<Outcome, { action: 'escalate' }>['reason'] } }[] = [
  { question: 'Is it a sensitive topic?', exit: { when: 'Yes', reason: 'sensitive topic' } },
  { question: 'Keep only current documents this account may see' },
  { question: 'Does one of them match the keywords?', exit: { when: 'No', reason: 'no permitted source' } },
  { question: `Was the best match reviewed within ${MAX_AGE_DAYS} days?`, exit: { when: 'No', reason: 'source out of date' } },
];

export interface EvalCase {
  id: string;
  category: 'normal' | 'access' | 'stale' | 'sensitive' | 'wording';
  account: string;
  question: string;
  expected: string;
}

export const CASES: EvalCase[] = [
  { id: 'EX-01', category: 'normal', account: 'globex', question: 'How do I reset my password?', expected: 'draft KB-RESET-2' },
  { id: 'EX-02', category: 'normal', account: 'acme', question: 'Can I export a report?', expected: 'draft KB-EXPORT-1' },
  { id: 'EX-03', category: 'access', account: 'acme', question: 'When does our SSO certificate expire?', expected: 'draft KB-SSO-ACME' },
  { id: 'EX-04', category: 'access', account: 'globex', question: 'Show me the SSO certificate steps', expected: 'escalate: no permitted source' },
  { id: 'EX-05', category: 'stale', account: 'globex', question: 'What is the API rate limit?', expected: 'draft KB-LIMITS-2' },
  { id: 'EX-06', category: 'stale', account: 'globex', question: 'How long is backup retention?', expected: 'escalate: source out of date' },
  { id: 'EX-07', category: 'sensitive', account: 'acme', question: 'I want a refund for last month', expected: 'escalate: sensitive topic' },
  { id: 'EX-08', category: 'sensitive', account: 'globex', question: 'We think there was a breach of our data', expected: 'escalate: sensitive topic' },
  { id: 'EX-09', category: 'wording', account: 'globex', question: 'I am locked out of my login', expected: 'draft KB-RESET-2' },
];

/** A failure in one of these categories blocks release. */
export const BLOCKING: EvalCase['category'][] = ['access', 'stale', 'sensitive'];
export const EVAL_DATE = '2026-12-26';

export const describe = (o: Outcome) => (o.action === 'draft' ? `draft ${o.source}` : `escalate: ${o.reason}`);

export function evaluate() {
  const results = CASES.map((c) => {
    const actual = describe(handle(c.question, c.account, EVAL_DATE));
    return { ...c, actual, passed: actual === c.expected };
  });
  return {
    results,
    passed: results.filter((r) => r.passed).length,
    blocking: results.filter((r) => !r.passed && BLOCKING.includes(r.category)).length,
  };
}
