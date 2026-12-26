import { expect, test } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import { CASES, DECISION_STEPS, EVAL_DATE, handle } from '../../src/example/thinSlice';

const reasons = DECISION_STEPS.flatMap((s) => (s.exit ? [s.exit.reason] : []));

test('VIS-01: every escalation the code can give is in the diagram, in the order it is checked', () => {
  expect(reasons).toEqual(['sensitive topic', 'no permitted source', 'source out of date']);
  expect(DECISION_STEPS.map((s) => s.exit?.when)).toEqual(['Yes', undefined, 'No', 'No']);
  for (const c of CASES) {
    const outcome = handle(c.question, c.account, EVAL_DATE);
    if (outcome.action === 'escalate') expect(reasons).toContain(outcome.reason);
  }
  // A sensitive question stops at the first check even when a document matches.
  expect(handle('refund for my export report', 'acme', EVAL_DATE)).toEqual({ action: 'escalate', reason: 'sensitive topic' });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('VIS-02: the diagrams are readable in the built HTML', async ({ page }) => {
    for (const path of ['./', './roadmap/']) {
      await page.goto(path);
      const bridge = page.getByRole('figure', { name: /five stages/ });
      await expect(bridge).toContainText('Customer problem');
      await expect(bridge).toContainText('go back to the product team');
      for (const s of STAGES) await expect(bridge.locator(`[data-stage-id="${s.id}"]`)).toContainText(s.proofOfWork[0].title);
    }
    await page.goto('./example/');
    const tree = page.getByRole('figure', { name: 'How a question is handled' });
    for (const step of DECISION_STEPS) await expect(tree).toContainText(step.question);
    for (const reason of reasons) await expect(tree).toContainText(`To a person: ${reason}`);
    await expect(tree).toContainText('no AI model');
  });
});

for (const theme of ['light', 'dark']) {
  test(`VIS-03: ${theme} diagrams fit at every width, with visible arrows and focus`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null })), theme);
    for (const path of ['./', './roadmap/', './example/']) {
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      for (const width of [320, 375, 768, 1024, 1440]) {
        await page.setViewportSize({ width, height: 800 });
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${path} ${width}`).toBeLessThanOrEqual(0);
        const clipped = await page.locator('figure *').evaluateAll((els) => els.filter((e) => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 1).length);
        expect(clipped, `${path} ${width} clipped`).toBe(0);
      }
      // Arrows and icons need 3:1 against the page.
      const ratios = await page.locator('figure svg').evaluateAll((svgs) => svgs.map((svg) => {
        const lum = (css: string) => (css.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number).map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
        const [a, b] = [lum(getComputedStyle(svg).color), lum(getComputedStyle(document.documentElement).backgroundColor)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      }));
      expect(Math.min(...ratios), path).toBeGreaterThanOrEqual(3);
    }
    await page.goto('./');
    await page.locator('[data-stage-id="hear"]').focus();
    await page.keyboard.press('Tab');
    await expect(page.locator('[data-stage-id="prototype"]')).toBeFocused();
    await expect(page.locator('[data-stage-id="prototype"]')).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/roadmap\/prototype\/$/);
  });
}
