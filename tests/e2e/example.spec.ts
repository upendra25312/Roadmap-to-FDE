import { expect, test } from '@playwright/test';
import { CASES, DOCS, EVAL_DATE, evaluate, handle } from '../../src/example/thinSlice';

// The worked example's thin slice, tested directly (no browser).
test('EX-A: no blocking failures, and the one miss is the reworded question', () => {
  const report = evaluate();
  expect(report.blocking).toBe(0);
  expect(report.results.filter((r) => !r.passed).map((r) => r.id)).toEqual(['EX-09']);
  expect(new Set(CASES.map((c) => c.id)).size).toBe(CASES.length);
});

test('EX-B: access is filtered before search, and removing it applies to the next question', () => {
  const ask = 'When does the SSO certificate expire?';
  expect(handle(ask, 'acme', EVAL_DATE)).toEqual({ action: 'draft', source: 'KB-SSO-ACME' });
  expect(handle(ask, 'globex', EVAL_DATE)).toEqual({ action: 'escalate', reason: 'no permitted source' });
  const revoked = DOCS.map((d) => (d.id === 'KB-SSO-ACME' ? { ...d, accounts: [] } : d));
  expect(handle(ask, 'acme', EVAL_DATE, revoked)).toEqual({ action: 'escalate', reason: 'no permitted source' });
});

test('EX-C: plural and past-tense sensitive words still go to a person', () => {
  for (const q of ['Can I get refunds if I export a report?', 'My data was deleted, how do I export a report?']) {
    expect(handle(q, 'acme', '2026-12-26')).toEqual({ action: 'escalate', reason: 'sensitive topic' });
  }
});
