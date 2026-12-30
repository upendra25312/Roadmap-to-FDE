import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { MATURITY_DIMENSIONS } from '../../src/data/practice';
import {
  DEFAULT_PRACTICE_ECONOMICS,
  computePracticeEconomics,
  computePracticeReadiness,
  computeUtilizationSensitivity,
  type PracticeRating,
} from '../../src/lib/practice';

test('PRAC-01: practice economics formulas handle defaults, pass-throughs, zero capacity and sensitivity', () => {
  const sample = computePracticeEconomics(DEFAULT_PRACTICE_ECONOMICS);
  expect(sample.valid).toBe(true);
  expect(sample.availableCapacityHours).toBe(1280);
  expect(sample.billableHours).toBeCloseTo(921.6, 4);
  expect(sample.servicesRevenueUsd).toBeCloseTo(193536, 2);
  expect(sample.personnelCostUsd).toBe(140800);
  expect(sample.totalIncludedCostUsd).toBe(150800);
  expect(sample.contributionUsd).toBeCloseTo(42736, 2);
  expect(sample.breakEvenFeasible).toBe(true);

  // Pass-throughs change total invoice only — never revenue or contribution margin
  const withPassThrough = computePracticeEconomics({ ...DEFAULT_PRACTICE_ECONOMICS, passThroughExpensesUsd: 10000 });
  expect(withPassThrough.servicesRevenueUsd).toBeCloseTo(sample.servicesRevenueUsd, 2);
  expect(withPassThrough.contributionUsd).toBeCloseTo(sample.contributionUsd, 2);
  expect(withPassThrough.contributionMarginPct).toBeCloseTo(sample.contributionMarginPct!, 4);
  expect(withPassThrough.totalClientInvoiceUsd).toBeCloseTo(sample.servicesRevenueUsd + 10000, 2);

  const sens = computeUtilizationSensitivity(DEFAULT_PRACTICE_ECONOMICS);
  expect(sens.map((r) => r.utilizationPct)).toEqual([55, 65, 72, 80, 85]);
  expect(sens[0].contributionUsd).toBeLessThan(sens[4].contributionUsd);

  const zeroCap = computePracticeEconomics({ ...DEFAULT_PRACTICE_ECONOMICS, pods: 0 });
  expect(zeroCap.valid).toBe(true);
  expect(zeroCap.servicesRevenueUsd).toBe(0);
  expect(zeroCap.breakEvenUtilizationPct).toBeNull();
  expect(zeroCap.breakEvenFeasible).toBe(false);

  const infeasible = computePracticeEconomics({ ...DEFAULT_PRACTICE_ECONOMICS, billingRateUsd: 80 });
  expect(infeasible.valid).toBe(true);
  expect(infeasible.breakEvenUtilizationPct!).toBeGreaterThan(100);
  expect(infeasible.breakEvenFeasible).toBe(false);

  const invalid = computePracticeEconomics({ ...DEFAULT_PRACTICE_ECONOMICS, utilizationPct: 120 });
  expect(invalid.valid).toBe(false);
  expect(invalid.errors.length).toBeGreaterThan(0);
});

test('PRAC-02: readiness assessment prevents masking critical gates and orders action plan', () => {
  const ratings: Record<string, PracticeRating> = {
    strategy: 4,
    gtm: 4,
    talent: 4,
    foundations: 4,
    security: 1, // Below Level 2 minimum for critical gate
    'eval-ops': 4,
    delivery: 4,
    reuse: 4,
  };
  const res = computePracticeReadiness(MATURITY_DIMENSIONS, ratings, {});
  expect(res.assessedCount).toBe(8);
  expect(res.coveragePct).toBe(100);
  expect(res.criticalGaps.map((g) => g.id)).toEqual(['security']);
  expect(res.actionPlan[0].id).toBe('security');
  expect(res.actionPlan[0].priority).toBe(1);

  // N/A without rationale is not excluded
  const naMissing = computePracticeReadiness(MATURITY_DIMENSIONS, { ...ratings, reuse: 'na' }, {});
  expect(naMissing.unassessedIds).toContain('reuse');
});

test.describe('PRAC-04: without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('prerendered /practice/ HTML contains key executive content and evidence register', async ({ page }) => {
    await page.goto('./practice/');
    await expect(page.locator('h1')).toContainText('Build an enterprise FDE practice.');
    await expect(page.getByText('Claim-to-source evidence register')).toBeVisible();
    await expect(page.getByText('Proposed 90-day implementation roadmap')).toBeVisible();
  });
});

test('PRAC-03: /practice/ renders, persists readiness, switches architectures and passes a11y/viewports', async ({ page }) => {
  const errors: string[] = [];
  const externalRequests: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', (req) => {
    const url = req.url();
    if (/^https?:\/\//.test(url) && !url.startsWith('http://127.0.0.1:4173')) externalRequests.push(url);
  });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./');
  await expect(page.getByRole('link', { name: 'Practice', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Practice playbook' })).toBeVisible();
  await page.getByRole('link', { name: 'Practice playbook' }).click();
  await expect(page).toHaveURL(/\/practice\/$/);
  await expect(page.locator('h1')).toContainText('Build an enterprise FDE practice.');

  // Architecture pattern switcher
  await page.getByRole('button', { name: /Tool-using workflow agent/i }).click();
  await expect(page.getByText('4. Human approval gate')).toBeVisible();

  // Calculator interaction (including pass-through & sensitivity table)
  const podsInput = page.getByLabel('Delivery pods');
  await podsInput.fill('3');
  await expect(page.getByText('1,920 hrs')).toBeVisible();
  await page.getByRole('button', { name: /Reset sample assumptions/i }).click();
  await expect(page.getByText('1,280 hrs')).toBeVisible();
  await expect(page.getByRole('region', { name: 'Utilisation sensitivity table' })).toBeVisible();

  // Readiness assessment interaction + localStorage persistence across reload
  await page.locator('#mat-security').selectOption('1');
  await expect(page.getByText('1 / 8 (13%)')).toBeVisible();
  await expect(page.getByText(/Prioritised improvement plan/i)).toBeVisible();
  await page.reload();
  await expect(page.getByText('1 / 8 (13%)')).toBeVisible();
  await page.locator('#readiness').getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByText('0 / 8 (0%)')).toBeVisible();

  // Zero outbound network requests during interactive use
  expect(externalRequests).toEqual([]);

  // 6 representative viewports + single-line select height check
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 800 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `overflow ${width}`).toBeLessThanOrEqual(0);
    for (const sel of await page.locator('select.field').all()) {
      const box = await sel.boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height, `select ${width}`).toBeLessThanOrEqual(48);
    }
  }

  // Open all disclosures and run axe in light & dark mode
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
  for (const theme of ['light', 'dark']) {
    await page.evaluate((t) => document.documentElement.setAttribute('data-theme', t), theme);
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations, `axe ${theme}`).toEqual([]);
  }

  expect(errors).toEqual([]);
});
