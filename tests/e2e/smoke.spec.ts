import { expect, test } from '@playwright/test';

test.describe('Roadmap to FDE E2E Validation Suite', () => {
  test('TC-01: renders hero, Light Beam CTA, theme & stack lens, and navigates all 6 routes', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { name: /Same models\. Same APIs\./i })).toBeVisible();

    const primaryCta = page.getByRole('button', { name: /Take 60-Second Self-Check/i });
    await expect(primaryCta).toBeVisible();
    await expect(primaryCta).toHaveClass(/light-beam-btn/);

    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: /Switch to light mode/i }).click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: /Switch to dark mode/i }).click();

    await page.getByRole('button', { name: 'Azure Enterprise' }).click();
    await expect(page.getByRole('button', { name: 'Azure Enterprise' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: /Above Waterline/i }).click();
    await expect(page.getByText(/WEEKEND OF WORK/i)).toBeVisible();

    for (const label of ['Why Projects Fail', 'Governance', 'Tools', 'Templates', 'Market', 'Roadmap']) {
      await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: label }).click();
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('TC-02: Timeline Horizontal Roadmap rail and stage states progress from planned -> in-progress -> done', async ({ page }) => {
    await page.goto('./');
    const hearNode = page.locator('[data-stage-id="hear"]');
    const railFill = page.getByTestId('roadmap-rail-fill');

    await expect(hearNode).toHaveAttribute('data-stage-status', 'planned');
    await expect(railFill).toHaveAttribute('data-progress-pct', '0');

    // Complete 1 proof item in Stage 01 (HEAR)
    await hearNode.click();
    await page.getByRole('tab', { name: 'Proof of Work' }).click();
    await page.getByRole('checkbox').first().click();
    await expect(page.getByRole('button', { name: /Progress: 1 of 30/i })).toBeVisible();

    // Complete remaining 2 proof items + 3 starter labs for Stage 01 -> done (6/6)
    const proofBoxes = page.getByRole('checkbox');
    await proofBoxes.nth(1).click();
    await proofBoxes.nth(2).click();
    await page.getByRole('tab', { name: 'Skills & Tools' }).click();
    const labBoxes = page.getByRole('checkbox');
    await labBoxes.nth(0).click();
    await labBoxes.nth(1).click();
    await labBoxes.nth(2).click();

    await page.getByRole('button', { name: 'Close stage drawer' }).click();
    await expect(hearNode).toHaveAttribute('data-stage-status', 'done');
    await expect(railFill).toHaveAttribute('data-progress-pct', '20');
  });

  test('TC-03: Shrinking Sticky Header compacts on scroll', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { name: /Same models\. Same APIs\./i })).toBeVisible();
    const header = page.locator('header');
    await expect(header).toHaveAttribute('data-scrolled', 'false');

    await page.evaluate(() => window.scrollTo(0, 320));
    await expect(header).toHaveAttribute('data-scrolled', 'true');
  });

  test('TC-04: Mobile 375x812 viewport has zero horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('./');
    const homeOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(homeOverflow).toBe(false);

    await page.goto('./#/governance');
    await expect(page.locator('h1')).toBeVisible();
    const govOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(govOverflow).toBe(false);
  });

  test('TC-05: Governance Sticky Content Switch updates controls across lenses', async ({ page }) => {
    await page.goto('./#/governance');
    await page.getByRole('button', { name: /1\. Permissions \(Pre-Retrieval\)/i }).click();
    await expect(page.getByText(/Index-time ACL tags/i)).toBeVisible();

    await page.getByRole('button', { name: 'Azure Enterprise' }).click();
    await expect(page.getByText(/Microsoft Entra ID user claims/i)).toBeVisible();
  });

  test('TC-06: prefers-reduced-motion reduce loads cleanly with interactive controls working', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('./');
    await expect(page.getByRole('heading', { name: /Same models\. Same APIs\./i })).toBeVisible();
    await page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
    await expect(page.getByRole('dialog', { name: /Find Your Last-Mile Bottleneck/i })).toBeVisible();
    await page.getByRole('button', { name: 'Close self-check modal' }).click();
  });

  test('TC-07: Command Palette, Diagnostic, Progress & Templates Calculator regression', async ({ page }) => {
    await page.goto('./');

    await page.getByRole('button', { name: /Open command palette search/i }).click();
    await page.getByPlaceholder(/Search stages, tools/i).fill('OWASP');
    await expect(page.getByText(/LLM01/i)).toBeVisible();
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
    await page.getByRole('button', { name: /Save & Reveal Bottleneck/i }).click();
    await expect(page.getByText(/Recommended Next Focus/i)).toBeVisible();
    await page.getByRole('button', { name: 'Close self-check modal' }).click();

    await page.getByRole('button', { name: /Progress:/i }).click();
    await expect(page.getByRole('dialog', { name: /Checkpoints Completed/i })).toBeVisible();
    await page.getByRole('button', { name: 'Close progress modal' }).click();

    await page.goto('./#/templates');
    await page.getByRole('button', { name: /02-twenty-case-eval-matrix\.json/i }).click();
    await expect(page.locator('pre')).toContainText('CASE-01');
    await page.getByLabel('Monthly Tasks').fill('30000');
    await expect(page.getByText(/Monthly Run-Rate/i)).toBeVisible();
  });
});
