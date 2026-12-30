import { readFileSync, readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { MATURITY_DIMENSIONS, PRACTICE_RACI, PRACTICE_ROLES } from '../../src/data/practice';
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
  expect(computePracticeReadiness(MATURITY_DIMENSIONS, {}, {}).actionPlan[0].nextAction).toMatch(/^Gather evidence to assess \D/);

  // N/A without rationale is not excluded
  const naMissing = computePracticeReadiness(MATURITY_DIMENSIONS, { ...ratings, reuse: 'na' }, {});
  expect(naMissing.unassessedIds).toContain('reuse');

  // A critical gate stays open even with a rationale for N/A
  const naGate = computePracticeReadiness(MATURITY_DIMENSIONS, { ...ratings, security: 'na' }, { security: 'Owned elsewhere' });
  expect(naGate.criticalGaps.map((g) => g.id)).toEqual(['security']);
});

test.describe('PRAC-04: without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('prerendered /practice/ HTML contains key executive content and evidence register', async ({ page }) => {
    await page.goto('./practice/');
    await expect(page.locator('h1')).toContainText('Build an enterprise FDE practice.');
    await expect(page.getByText('Claim-to-source evidence register')).toBeVisible();
    await expect(page.getByText('Proposed 90-day implementation roadmap')).toBeVisible();
    for (const id of ['why', 'ecosystems', 'operating-model', 'gtm', 'talent', 'architecture', 'commercial', 'readiness']) {
      await expect(page.locator(`#${id}`), id).toBeVisible();
    }
    await expect(page.getByRole('tab')).toHaveCount(0);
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
  // Phones keep the header links in a menu.
  const menu = page.getByRole('button', { name: 'Open menu' });
  await page.locator('#main-content').waitFor();
  if (await menu.isVisible()) await menu.click();
  await expect(page.getByRole('link', { name: 'Practice', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Practice playbook' })).toBeVisible();
  await page.getByRole('link', { name: 'Practice playbook' }).click();
  await expect(page).toHaveURL(/\/practice\/$/);
  await expect(page.locator('h1')).toContainText('Build an enterprise FDE practice.');

  // Tabs: one panel at a time, by click and by keyboard
  await expect(page.locator('#why')).toBeVisible();
  await expect(page.locator('#operating-model')).toBeHidden();
  await page.getByRole('tab', { name: 'Operating Model' }).click();
  await expect(page.locator('#operating-model')).toBeVisible();
  await expect(page.locator('#why')).toBeHidden();
  await expect(page).toHaveURL(/#operating-model$/);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'GTM & Talent' })).toBeFocused();
  await expect(page.locator('#gtm')).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.locator('#readiness')).toBeVisible();
  await page.keyboard.press('Home');
  await expect(page.locator('#why')).toBeVisible();

  // Audience card opens the right tab and moves to the section
  await page.getByRole('link', { name: /^Talent Leader/ }).click();
  await expect(page).toHaveURL(/#talent$/);
  await expect(page.locator('#talent')).toBeFocused();
  await expect(page.locator('#talent')).toBeInViewport();

  // Deep link loads straight into its tab; full view and print show everything
  await page.goto('./practice/#readiness');
  await expect(page.locator('#readiness')).toBeInViewport();
  await expect(page.getByRole('tab', { name: 'Readiness & Evidence' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('#why')).toBeHidden();
  await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
  await expect(page.locator('#why')).toBeVisible();
  await page.emulateMedia({ media: 'screen', reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'Show full playbook' }).click();
  await expect(page.locator('#why')).toBeVisible();
  await expect(page.locator('#commercial')).toBeVisible();
  // The click has to show: the tabs move to the top and the button offers the way back.
  await expect.poll(async () => (await page.getByRole('tablist').boundingBox())!.y).toBeLessThan(200);
  await page.getByRole('button', { name: 'Show one section at a time' }).click();
  await expect(page.locator('#commercial')).toBeHidden();
  await page.getByRole('button', { name: 'Show full playbook' }).click();

  // Unrated gates are not warnings
  const warning = page.getByText('Critical readiness gates cannot be masked');
  const prompt = page.getByText(/Rate the 3 critical gates/);
  await expect(warning).toHaveCount(0);
  await expect(prompt).toBeVisible();
  await page.locator('#mat-reuse').selectOption('1');
  await expect(warning).toHaveCount(0);
  await page.locator('#mat-security').selectOption('1');
  await expect(warning).toBeVisible();
  await expect(page.getByText('1 below L2')).toBeVisible();
  await page.locator('#readiness').getByRole('button', { name: 'Reset' }).click();
  await expect(prompt).toBeVisible();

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
  await expect(page.locator('#mat-security option[value="na"]')).toHaveCount(0); // critical gate
  await expect(page.locator('#mat-reuse option[value="na"]')).toHaveCount(1);
  await page.locator('#mat-security').selectOption('1');
  await expect(page.getByText('1 / 8 (13%)')).toBeVisible();
  await expect(page.getByText(/Prioritised improvement plan/i)).toBeVisible();
  await page.reload();
  await expect(page.getByText('1 / 8 (13%)')).toBeVisible();
  await page.getByRole('button', { name: 'Show full playbook' }).click();
  await page.locator('#readiness').getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByText('0 / 8 (0%)')).toBeVisible();

  // Zero outbound network requests during interactive use
  expect(externalRequests).toEqual([]);

  // Phone: links are tall enough to tap, and the two wide tables stack instead of squeezing
  await page.setViewportSize({ width: 390, height: 800 });
  await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
  const short = await page.locator('.practice-panel a.link:visible').evaluateAll((els) => els.filter((e) => e.getBoundingClientRect().height < 24).map((e) => e.textContent));
  expect(short).toEqual([]);
  // Every shared table is one card per row, with no sideways scroll.
  const tables = await page.locator('.practice-panel [role="region"]:has(> table[role="table"])').evaluateAll((els) =>
    els.map((e) => ({ name: e.getAttribute('aria-label'), cell: getComputedStyle(e.querySelector('td')!).display, sideways: e.scrollWidth - e.clientWidth })),
  );
  expect(tables).toHaveLength(13);
  expect(tables.filter((t) => t.cell !== 'block' || t.sideways > 0)).toEqual([]);
  // The calculator's short numeric table stays a table and still fits.
  expect(await page.getByRole('region', { name: 'Utilisation sensitivity table' }).evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);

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
  for (const theme of ['light', 'dark']) {
    // The dark page is loaded as dark, so axe never reads colours in the middle of a switch.
    if (theme === 'dark') {
      await page.getByRole('button', { name: /switch to dark/i }).click();
      await page.reload();
    }
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    const full = page.getByRole('button', { name: 'Show full playbook' });
    if (await full.isVisible()) await full.click();
    await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
    const axe = await new AxeBuilder({ page }).analyze();
    expect(axe.violations, `axe ${theme}`).toEqual([]);
  }

  expect(errors).toEqual([]);
});

test('PRAC-05: readiness answers survive a second tab and a damaged saved value', async ({ context, page }) => {
  const key = 'fde_practice_readiness_v1';
  const saved = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).ratings, key);
  await page.goto('./practice/#readiness');
  const other = await context.newPage();
  await other.goto('./practice/#readiness');
  await page.locator('#mat-security').selectOption('3');
  await expect(other.locator('#mat-security')).toHaveValue('3');
  await other.locator('#mat-reuse').selectOption('2');
  expect(await saved()).toEqual({ security: 3, reuse: 2 });
  await other.close();

  await page.evaluate((k) => localStorage.setItem(k, '{broken'), key);
  await page.reload();
  await expect(page.getByText('0 / 8 (0%)')).toBeVisible();
  expect(await page.evaluate((k) => [localStorage.getItem(k), localStorage.getItem(`${k}_unreadable`)], key)).toEqual(['{broken', '{broken']);

  await page.evaluate((k) => localStorage.setItem(k, '{"ratings":{"security":99,"reuse":"4","gtm":2}}'), key);
  await page.reload();
  await expect(page.getByText('1 / 8 (13%)')).toBeVisible();
});

test('PRAC-06: site data has no character the PDF fonts cannot draw', () => {
  // WinAnsi, plus the three that buildPdf replaces.
  const bad = /[^\t\n\r\x20-\x7E\xA0-\xFF€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ→−≥]/gu;
  const found = readdirSync('src/data', { recursive: true, encoding: 'utf8' })
    .filter((file) => file.endsWith('.ts'))
    .flatMap((file) => (readFileSync(`src/data/${file}`, 'utf8').match(bad) ?? []).map((c) => `${file}: ${c}`));
  expect(found).toEqual([]);
});

test('PRAC-07: readiness says so when an answer cannot be saved', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('full', 'QuotaExceededError');
    };
  });
  await page.goto('/practice/#readiness');
  await page.locator('select[id^="mat-"]').first().selectOption('2');
  await expect(page.getByText('could not be saved')).toBeVisible();
});

test('PRAC-08: every RACI decision has all four parts and no role is both informed and involved', () => {
  const roles = PRACTICE_ROLES.map((r) => r.role);
  for (const row of PRACTICE_RACI) {
    // One owner: a team role, or one person the customer names.
    if (!roles.includes(row.accountable)) expect(row.accountable, row.decision).toMatch(/^[^/,&]+ \(Customer\)$/);
    for (const role of [row.responsible, row.consulted, row.informed].join(', ').split(', ')) expect(roles, row.decision).toContain(role.replace(' (during hypercare)', ''));
    for (const value of [row.responsible, row.accountable, row.consulted, row.informed]) expect(value, row.decision).toBeTruthy();
    const involved = [row.responsible, row.accountable, row.consulted].join(', ').split(', ');
    for (const role of row.informed.split(', ')) expect(involved, row.decision).not.toContain(role);
  }
});
