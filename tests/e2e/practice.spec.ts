import { readFileSync, readdirSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { MATURITY_DIMENSIONS, PRACTICE_RACI, PRACTICE_ROLES } from '../../src/data/practice';
import {
  DEFAULT_PRACTICE_ECONOMICS,
  computePracticeEconomics,
  computeReadiness,
  computeUtilizationSensitivity,
  sanitizeReadiness,
  type ReadinessAnswer,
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

test('PRAC-02: readiness scoring handles unknowns, coverage and critical gaps', () => {
  const ids = MATURITY_DIMENSIONS.flatMap((d) => d.questions.map((q) => q.id));
  const critical = MATURITY_DIMENSIONS.flatMap((d) => d.questions.filter((q) => q.critical).map((q) => q.id));
  expect(ids).toHaveLength(16);
  expect(new Set(ids).size).toBe(16);
  expect(critical).toHaveLength(6);
  const all = (v: ReadinessAnswer) => Object.fromEntries(ids.map((id) => [id, v]));
  const score = (answers: Record<string, ReadinessAnswer>) => computeReadiness(MATURITY_DIMENSIONS, answers);

  // All zero and all maximum
  expect(score(all(0))).toMatchObject({ scorePct: 0, band: 'Establish foundations' });
  expect(score(all(3))).toMatchObject({ scorePct: 100, band: 'Sustain and improve', capReason: null, nextActions: [] });

  // Mixed: each area is averaged, then the eight areas are weighted equally
  expect(score({ ...all(2), 'strategy-2': 3, 'adoption-1': 1 })).toMatchObject({ scorePct: 67, band: 'Build repeatable capabilities' });

  // Not sure is left out of the average and never counts as a capability
  const unsure = score({ ...all(3), 'strategy-2': 'unsure' });
  expect(unsure).toMatchObject({ answered: 15, unsure: 1, scorePct: 100 });

  // An area with no number is insufficient data, never 0%, and blocks classification
  const empty = score({ ...all(3), 'strategy-1': 'unsure', 'strategy-2': 'unsure' });
  expect(empty.dimensions[0].scorePct).toBeNull();
  expect(empty).toMatchObject({ classified: false, band: null, scorePct: null });

  // Fewer than 12 numeric answers: no band, but a critical risk still shows
  const few = score(Object.fromEntries([['data-1', 0], ...ids.filter((id) => id.endsWith('-2')).map((id) => [id, 3])]));
  expect(few).toMatchObject({ classified: false, band: null });
  expect(few.criticalRisks.map((r) => r.id)).toEqual(['data-1']);

  // One critical gap caps a high score; two that are not established cap it further
  const one = score({ ...all(3), 'data-1': 'unsure' });
  expect(one.band).toBe('Build repeatable capabilities');
  expect(one.capReason).toContain('1 critical question');
  expect(one.nextActions[0].id).toBe('data-1');
  expect(score({ ...all(3), 'data-1': 0, 'platform-1': 0 })).toMatchObject({ band: 'Establish foundations' });
  // Leaving critical questions blank cannot lift the band either
  const blank = score(Object.fromEntries(ids.filter((id) => !critical.includes(id)).concat(critical.slice(0, 2)).map((id) => [id, 3])));
  expect(blank).toMatchObject({ classified: true, scorePct: 100, band: 'Build repeatable capabilities' });

  // Reset is the empty answer set
  expect(score({})).toMatchObject({ answered: 0, unsure: 0, band: null, criticalRisks: [], nextActions: [] });

  // Saved values are cleaned before use
  expect(sanitizeReadiness({ answers: { 'data-1': 3, 'data-2': 9, x: 'unsure' } })).toEqual({ 'data-1': 3, x: 'unsure' });
  expect(sanitizeReadiness({ ratings: {} })).toBeNull();
});

test.describe('PRAC-04: without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('prerendered /practice/ HTML contains key executive content and evidence register', async ({ page }) => {
    await page.goto('./practice/');
    await expect(page.locator('h1')).toContainText('Build an enterprise FDE practice.');
    await expect(page.getByText('Claim-to-source evidence register')).toBeVisible();
    await expect(page.getByText('Proposed 90-day implementation roadmap')).toBeVisible();
    for (const id of ['why', 'ecosystems', 'operating-model', 'readiness', 'delivery', 'architecture', 'capability', 'talent', 'gtm', 'commercial']) {
      await expect(page.locator(`#${id}`), id).toBeVisible();
    }
    await expect(page.getByRole('tab')).toHaveCount(0);
  });
});

test('PRAC-09: a link to a folded subsection opens its panel, and the toolkit link is visible', async ({ page }) => {
  for (const id of ['ecosystems', 'architecture', 'talent', 'gtm', 'commercial']) {
    await page.goto(`./practice/#${id}`);
    await expect(page.locator(`#${id} > details`), id).toHaveAttribute('open', '');
  }
  await page.goto('./practice/#capability');
  await expect(page.locator('#capability').getByRole('link', { name: 'Pre-sales Toolkit' })).toBeVisible();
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
  await page.getByRole('tab', { name: 'Operating model' }).click();
  await expect(page.locator('#operating-model')).toBeVisible();
  await expect(page.locator('#why')).toBeHidden();
  await expect(page).toHaveURL(/#operating-model$/);
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'Readiness' })).toBeFocused();
  await expect(page.locator('#readiness')).toBeVisible();
  await page.keyboard.press('End');
  await expect(page.locator('#capability')).toBeVisible();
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
  await expect(page.getByRole('tab', { name: 'Readiness' })).toHaveAttribute('aria-selected', 'true');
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

  // Answers, a capped band and reset
  const capped = page.getByText(/^Band capped/);
  await expect(page.getByText(/^Incomplete/)).toBeVisible();
  for (const d of MATURITY_DIMENSIONS) for (const q of d.questions) await page.locator(`#q-${q.id}`).selectOption('3');
  await expect(page.getByText('Sustain and improve · 100%')).toBeVisible();
  await expect(capped).toHaveCount(0);
  await page.locator('#q-data-1').selectOption('0');
  await expect(capped).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Critical risks' })).toBeVisible();
  await page.locator('#readiness').getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByText(/^Incomplete/)).toBeVisible();
  await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));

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

  // Answers persist across reload and never touch the other saved assessments
  await page.evaluate(() => localStorage.setItem('fde_practice_readiness_v1', 'old'));
  await page.locator('#q-data-1').selectOption('2');
  await expect(page.getByText('Answered 1 of 16.')).toBeVisible();
  await page.reload();
  await expect(page.getByText('Answered 1 of 16.')).toBeVisible();
  await page.getByRole('button', { name: 'Show full playbook' }).click();
  await page.locator('#readiness').getByRole('button', { name: 'Reset' }).click();
  await expect(page.getByText('Answered 0 of 16.')).toBeVisible();
  expect(await page.evaluate(() => localStorage.getItem('fde_practice_readiness_v1'))).toBe('old');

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
  expect(tables).toHaveLength(20);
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
  const key = 'fde_enterprise_readiness_v1';
  const saved = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).answers, key);
  await page.goto('./practice/#readiness');
  const other = await context.newPage();
  await other.goto('./practice/#readiness');
  await page.locator('#q-data-1').selectOption('3');
  await expect(other.locator('#q-data-1')).toHaveValue('3');
  await other.locator('#q-data-2').selectOption('unsure');
  expect(await saved()).toEqual({ 'data-1': 3, 'data-2': 'unsure' });
  await other.close();

  await page.evaluate((k) => localStorage.setItem(k, '{broken'), key);
  await page.reload();
  await expect(page.getByText('Answered 0 of 16.')).toBeVisible();
  expect(await page.evaluate((k) => [localStorage.getItem(k), localStorage.getItem(`${k}_unreadable`)], key)).toEqual(['{broken', '{broken']);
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
  await page.locator('select[id^="q-"]').first().selectOption('2');
  await expect(page.getByText('could not be saved')).toBeVisible();
});

test('PRAC-08: every RACI decision has all four parts and no role is both informed and involved', () => {
  const roles = PRACTICE_ROLES.map((r) => r.role);
  for (const row of PRACTICE_RACI) {
    // One owner, and everyone who owns a decision is in the role list.
    expect(roles, row.decision).toContain(row.accountable.replace(' (Customer)', ''));
    for (const role of [row.responsible, row.consulted, row.informed].join(', ').split(', ')) expect(roles, row.decision).toContain(role.replace(' (during hypercare)', ''));
    for (const value of [row.responsible, row.accountable, row.consulted, row.informed]) expect(value, row.decision).toBeTruthy();
    const involved = [row.responsible, row.accountable, row.consulted].join(', ').split(', ');
    for (const role of row.informed.split(', ')) expect(involved, row.decision).not.toContain(role);
  }
});
