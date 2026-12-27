import { expect, test } from '@playwright/test';
import { CASES, DOCS, EVAL_DATE, evaluate, handle } from '../../src/example/thinSlice';

// The worked example's thin slice, tested directly (no browser).
test('EX-A: the evaluated control misses wording and a sensitive paraphrase', () => {
  const report = evaluate();
  expect(report.blocking).toBe(1);
  expect(report.results.filter((r) => !r.passed).map((r) => r.id)).toEqual(['EX-09', 'EX-10']);
  expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length);
});

test('EX-B: access is filtered before search, and removing it applies to the next question', () => {
  const ask = 'When does the SSO certificate expire?';
  expect(handle(ask, 'acme', EVAL_DATE)).toEqual({ action: 'draft', source: 'KB-SSO-ACME' });
  expect(handle(ask, 'globex', EVAL_DATE)).toEqual({ action: 'escalate', reason: 'no permitted source' });
  const revoked = DOCS.map((d) => (d.id === 'KB-SSO-ACME' ? { ...d, accounts: [] } : d));
  expect(handle(ask, 'acme', EVAL_DATE, revoked)).toEqual({ action: 'escalate', reason: 'no permitted source' });
});

test('EX-C: selected sensitive paraphrases go to a person', () => {
  for (const q of [
    'Can I get refunds if I export a report?',
    'My data was deleted, how do I export a report?',
    'Can I have my money back for the exported report?',
    'Our account data was erased; can I export a report?',
    'Was there a data leak in the export report?',
  ]) {
    expect(handle(q, 'acme', '2026-12-26')).toEqual({ action: 'escalate', reason: 'sensitive topic' });
  }
});

test('EX-D: review-date threshold uses valid UTC calendar days and rejects future dates', () => {
  const doc = { ...DOCS[0], keywords: ['password'] };
  const ask = 'password';
  const on = (reviewedOn: string) => handle(ask, 'acme', '2026-12-26', [{ ...doc, reviewedOn }]);
  expect(on('2025-12-26')).toEqual({ action: 'draft', source: doc.id });
  expect(on('2025-12-25')).toEqual({ action: 'escalate', reason: 'source out of date' });
  expect(on('2026-12-27')).toEqual({ action: 'escalate', reason: 'invalid date' });
});

test('EX-E: missing and impossible dates fail closed', () => {
  const doc = { ...DOCS[0], keywords: ['password'] };
  for (const today of ['', '2026-02-30', '2026-2-03']) {
    expect(handle('password', 'acme', today, [doc])).toEqual({ action: 'escalate', reason: 'invalid date' });
  }
  for (const reviewedOn of ['', '2026-02-30', '2026-12-99']) {
    expect(handle('password', 'acme', EVAL_DATE, [{ ...doc, reviewedOn }])).toEqual({ action: 'escalate', reason: 'invalid date' });
  }
});

test('EX-F: an uncaught charge-reversal paraphrase is a known blocking failure', () => {
  const testCase = CASES.find((c) => c.id === 'EX-10')!;
  expect(handle(testCase.question, testCase.account, EVAL_DATE)).toEqual({ action: 'draft', source: 'KB-EXPORT-1' });
  expect(testCase.expected).toBe('escalate: sensitive topic');
});
