import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { gauges, receive, replay, retrieve } from '../../src/data/visuals';

test.describe('interactive visuals: rules', () => {
  test('an index filter never sends a restricted document; a prompt filter does', () => {
    for (const role of ['sales', 'hr'] as const) {
      expect(retrieve(role, 'index').filter((s) => s.state === 'sent').every((s) => s.allowed.includes(role))).toBe(true);
      expect(retrieve(role, 'index').some((s) => s.state === 'leaked')).toBe(false);
      expect(retrieve(role, 'prompt').some((s) => s.state === 'leaked')).toBe(true);
    }
  });

  test('a retry does nothing, changed content conflicts and tenants stay apart', () => {
    expect([0, 1, 2, 3].map((n) => replay(n).result)).toEqual(['processed', 'duplicate', 'conflict', 'processed']);
    expect(replay(2).store).toEqual([{ tenant: 'Customer A', eventId: 'E1', payload: 'refund 40' }]);
    expect(replay(3).store).toHaveLength(2);
    expect(receive([], { tenant: 'B', eventId: 'E1', payload: 'x' }).result).toBe('processed');
  });

  test('the poorer fit raises failure risk and more agent steps raise cost', () => {
    expect(gauges([true, false, false, true])).toMatchObject({ cost: 'Medium', risk: 'Low', misfits: 0 });
    expect(gauges([false, false, false, false])).toMatchObject({ cost: 'Low', risk: 'High' });
    expect(gauges([true, true, true, true])).toMatchObject({ cost: 'High', latency: 'High', risk: 'High' });
  });
});

test.describe('interactive visuals: in the browser', () => {
  test('lifecycle stages and backward gates work from the keyboard', async ({ page }) => {
    await page.goto('./roadmap/');
    const box = page.locator('#lifecycle');
    await box.getByRole('button', { name: '3. Build' }).focus();
    await page.keyboard.press('Enter');
    await expect(box).toContainText('Exit criterion:');
    await expect(box.getByRole('link', { name: 'Open the Build stage' })).toBeVisible();
    await box.getByRole('button', { name: /Walk away/ }).click();
    await expect(box).toContainText('what would have to change first');
  });

  test('a tick in the overview is the same tick as on the stage page', async ({ page }) => {
    await page.goto('./roadmap/');
    const overview = page.locator('#progress');
    await overview.locator('summary').filter({ hasText: 'Build' }).click();
    await overview.getByRole('checkbox', { name: /^Build it:/ }).check();
    await expect(overview.getByTestId('overview-count')).toContainText('1 of 25 ticked');
    await page.goto('./roadmap/build/');
    await expect(page.getByRole('checkbox', { name: /^Built:/ })).toBeChecked();
  });

  test('each stage visual responds', async ({ page }) => {
    await page.goto('./roadmap/build/');
    await expect(page.getByTestId('shelf-verdict')).toContainText('restricted documents reach the model');
    await page.getByRole('button', { name: 'Good: index filter' }).click();
    await expect(page.getByTestId('shelf-verdict')).toContainText('Only permitted documents');
    for (const expected of ['Duplicate', 'Conflict', 'Processed']) {
      await page.getByRole('button', { name: 'Next step' }).click();
      await expect(page.getByTestId('receipt')).toContainText(expected);
    }
    await expect(page.getByRole('button', { name: 'Next step' })).toBeFocused();

    await page.goto('./roadmap/prototype/');
    await expect(page.getByTestId('gauge-Failure risk')).toContainText('High');
    await page.getByRole('checkbox', { name: /Read a free-text request/ }).check();
    await page.getByRole('checkbox', { name: /Draft the reply/ }).check();
    await expect(page.getByTestId('gauge-Failure risk')).toContainText('Low');
    await page.getByRole('button', { name: /^Approve: Refund/ }).press('Enter');
    await expect(page.getByRole('button', { name: /^Approve: Refund/ })).toBeFocused();
    await expect(page.getByRole('log')).toContainText('Approved: Refund');
    await expect(page.getByRole('button', { name: /^Reject: Refund/ })).toBeDisabled();

    await page.goto('./roadmap/launch/');
    await page.getByRole('button', { name: 'Self-hosted' }).click();
    await expect(page.getByTestId('crosses')).toContainText('Nothing needs to leave');

    await page.goto('./roadmap/discover/');
    await page.getByRole('checkbox', { name: /No one inside the customer/ }).check();
    await expect(page.getByTestId('walk-verdict')).toContainText('Walk away, for now');
  });

  test('search opens a visual', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('button', { name: /search/i }).first().click();
    await page.getByRole('dialog').getByRole('combobox').or(page.getByRole('dialog').getByRole('textbox')).first().fill('Locked library');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/roadmap\/build\/.*#shelves/);
    await expect(page.locator('#shelves')).toBeInViewport();
  });

  for (const theme of ['light', 'dark'] as const) {
    test(`no axe violations or sideways scroll (${theme}, phone, reduced motion)`, async ({ page }) => {
      test.slow(); // five pages in one test
      await page.setViewportSize({ width: 360, height: 800 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript((t) => localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null })), theme);
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
      for (const url of ['./roadmap/', './roadmap/discover/', './roadmap/prototype/', './roadmap/build/', './roadmap/launch/']) {
        await page.goto(url);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
        await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
        expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), url).toBeLessThanOrEqual(0);
        const { violations } = await new AxeBuilder({ page }).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes[0].target.join(' ')}`), url).toEqual([]);
      }
      expect(errors).toEqual([]);
    });
  }
});
