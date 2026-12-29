import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { SEEDED_DEFECTS } from '../../src/data/path/defects';
import { runDefect } from '../../src/lib/runDefect';
import { evaluate, handle, DOCS, EVAL_DATE, HELD_OUT, describe as outcome } from '../../src/example/thinSlice';
import { ATTACKS, verdict } from '../../src/data/attackLab';

const stored = (page: Page) => page.evaluate(() => JSON.parse(localStorage.getItem('fde_map_state_v1') ?? '{}'));
const backup = (state: object) => ({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(state)) });
const BASE = { version: 1, theme: 'light', stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null };

test.describe('Upgrades: logic', () => {
  for (const defect of SEEDED_DEFECTS) {
    test(`the ${defect.id} defect fails its tests and the solution passes them`, async () => {
      expect((await runDefect(defect.code, defect)).some((r) => !r.passed)).toBe(true);
      expect((await runDefect(defect.solution, defect)).filter((r) => !r.passed)).toEqual([]);
    });
  }

  test('the simulated strategy fixes the two seeded misses and still fails the held-out wording', () => {
    expect(evaluate('keyword').passed).toBe(8);
    expect(evaluate('simulated').passed).toBe(10);
    expect(outcome(handle(HELD_OUT.question, HELD_OUT.account, EVAL_DATE, DOCS, 'simulated'))).not.toBe(HELD_OUT.expected);
    // Access is still applied first.
    expect(handle('Show me the single sign-on steps', 'globex', EVAL_DATE, DOCS, 'simulated')).toEqual({ action: 'escalate', reason: 'no permitted source' });
  });

  test('a prompt instruction alone never blocks an attack deterministically', () => {
    for (const attack of ATTACKS) {
      expect(verdict(attack, new Set(['prompt']))).toBe('may');
      expect(verdict(attack, new Set(['prompt', 'acl', 'schema', 'approval']))).toBe('stops');
    }
  });
});

test.describe('Upgrades: in the browser', () => {
  test('a reader edits the code and the tests turn from failing to passing', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://127.0.0.1') && !r.url().startsWith('blob:') && !r.url().startsWith('data:')) external.push(r.url()); });
    await page.goto('./path/interviews/');
    for (const defect of SEEDED_DEFECTS) {
      const card = page.getByTestId(`defect-${defect.id}`);
      await card.getByRole('button', { name: 'Run tests' }).click();
      await expect(card.getByRole('status')).toContainText('tests pass');
      await expect(card.getByRole('list')).toContainText('Fail:');
      await card.getByRole('textbox').fill(defect.solution);
      await card.getByRole('button', { name: 'Run tests' }).click();
      await expect(card.getByRole('status')).toHaveText(`${defect.tests.length} of ${defect.tests.length} tests pass.`);
    }
    expect(external).toEqual([]);
  });

  test('a loop that never ends is stopped, and network calls are unavailable', async ({ page }) => {
    await page.goto('./path/interviews/');
    const card = page.getByTestId('defect-sql');
    await card.getByRole('textbox').fill('function ticketsFor() { while (true) {} }');
    await card.getByRole('button', { name: 'Run tests' }).click();
    await expect(card.getByRole('status')).toContainText('Stopped after 3 seconds', { timeout: 10_000 });
    await card.getByRole('textbox').fill('function ticketsFor() { fetch("https://example.com"); }');
    await card.getByRole('button', { name: 'Run tests' }).click();
    await expect(card.getByRole('list')).toContainText('fetch is not a function');
  });

  test('ecosystem examples follow the address and search', async ({ page }) => {
    await page.goto('./roadmap/build/?examples=aws');
    await expect(page.getByRole('button', { name: 'AWS', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-item-id="aws-build-Amazon Bedrock AgentCore Gateway"]')).toContainText('Verify Docs');
    await page.goto('./resources/tools/?examples=gcp');
    await expect(page.locator('[data-item-id="tool-fastapi"]')).toContainText('Cloud Run');
    await page.goto('./resources/governance/?examples=oss');
    await expect(page.getByText('Open source option:').first()).toBeVisible();
    await page.goto('./resources/tools/?examples=general');
    await expect(page.getByRole('button', { name: 'General', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('button', { name: /search/i }).first().click();
    await page.getByRole('dialog').getByRole('combobox').or(page.getByRole('dialog').getByRole('textbox')).first().fill('Model Armor');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/roadmap\/launch\/\?examples=gcp/);
    await expect(page.locator('[data-item-id="gcp-ship-Model Armor"]')).toBeInViewport();
  });

  test('switching controls changes what blocks an attack', async ({ page }) => {
    await page.goto('./resources/governance/');
    const result = page.getByTestId('attack-verdict');
    await expect(result).toContainText('May be blocked');
    await page.getByLabel('Permission filter before retrieval').check();
    await expect(result).toContainText('May be blocked');
    await page.getByRole('combobox', { name: 'Attack' }).selectOption('exfiltration');
    await expect(result).toContainText('Blocked deterministically');
  });

  test('self-review ticks survive a reload and travel in a backup; old backups still load', async ({ page }) => {
    await page.goto('./roadmap/discover/');
    await page.getByText('Quality criteria').click();
    await page.getByLabel('Names the user, sponsor and operational owner').check();
    await page.reload();
    expect((await stored(page)).qualityChecks).toEqual(['hear:Names the user, sponsor and operational owner']);
    await page.getByRole('button', { name: /My progress/ }).first().click();
    await expect(page.getByRole('dialog')).toContainText('quality checks ticked');
    await page.getByRole('dialog').locator('input[type="file"]').setInputFiles(backup(BASE));
    await expect(page.getByRole('dialog')).toContainText('Backup restored.');
    expect((await stored(page)).qualityChecks).toBeUndefined();
    await page.getByRole('dialog').locator('input[type="file"]').setInputFiles(backup({ ...BASE, qualityChecks: [7] }));
    await expect(page.getByRole('dialog').getByRole('alert')).toBeVisible();
  });

  test('the calculator draws break-even and explains presets', async ({ page }) => {
    await page.goto('./resources/calculator/');
    await expect(page.getByTestId('break-even-point')).toBeVisible();
    await page.getByRole('button', { name: 'Low-cost triage' }).click();
    await expect(page.getByLabel('Monthly Tasks')).toHaveValue('40000');
    await page.getByRole('button', { name: 'Reset to sample' }).click();
    await expect(page.getByLabel('Monthly Tasks')).toHaveValue('15000');
    await page.getByLabel('Manual Baseline ($/task)').fill('0.1');
    await expect(page.locator('figure')).toContainText('No break-even');
  });

  test('tracks and stage practice link to the right places', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { name: 'Which track should I start with?' })).toBeVisible();
    await page.goto('./roadmap/build/');
    await page.getByRole('link', { name: 'Security and responsible AI' }).click();
    await expect(page.locator('[data-item-id="comp-security"]')).toHaveAttribute('open', '');
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`new material has no axe violations or sideways scroll (${theme}, phone)`, async ({ page }) => {
      test.slow(); // eight pages in one test
      await page.setViewportSize({ width: 360, height: 800 });
      await page.addInitScript((t) => localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'aws', completedProofIds: [], completedLabIds: [], diagnosticScores: null })), theme);
      for (const url of ['./path/interviews/', './resources/governance/', './example/', './resources/calculator/', './roadmap/build/', './resources/tools/', './resources/lessons/', './']) {
        await page.goto(url);
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), url).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].target.join(' ')}`), url).toEqual([]);
      }
    });
  }
});

test.describe('readiness content in the browser', () => {
  test('stage gate and self-audit ticks are saved', async ({ page }) => {
    await page.goto('./roadmap/build/');
    await expect(page.getByText('Exit gate:')).toBeVisible();
    const built = page.getByRole('checkbox', { name: /^Built:/ });
    await built.check();
    await page.reload();
    await expect(built).toBeChecked();

    await page.goto('./path/interviews/');
    await page.getByRole('checkbox', { name: /before I draw an architecture/ }).check();
    await expect(page.getByRole('status').filter({ hasText: '1 of 6 ticked' })).toBeVisible();
  });

  test('role table and break-in plan are readable at 360px', async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto('./');
    await page.getByText('FDE, solutions architect, sales engineer or consultant?').click();
    await expect(page.getByRole('region', { name: 'How the roles usually differ' })).toBeVisible();
    await page.goto('./path/break-in/');
    await expect(page.getByRole('heading', { level: 1, name: 'Break into FDE' })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^90-day sprint/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^6 months or more/ })).toBeVisible();
    await expect(page.getByText('about 285 hours')).toBeVisible();
    await expect(page.getByText('About 20 hours, or 7 weeks')).toBeVisible();
    // The site keeps its own theme setting, so dark has to be set there and not through the browser.
    for (const theme of ['light', 'dark'] as const) {
      await page.evaluate((state) => localStorage.setItem('fde_map_state_v1', JSON.stringify(state)), { ...BASE, theme });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.reload();
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
  });
});
