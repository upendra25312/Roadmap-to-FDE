import { expect, test } from '@playwright/test';

test.describe('Roadmap to FDE E2E Smoke Suite', () => {
  test('renders hero, toggles theme & stack lens, and navigates all routes', async ({ page }) => {
    await page.goto('./');
    await expect(page.getByRole('heading', { name: /Same models\. Same APIs\./i })).toBeVisible();

    // Theme toggle
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.getByRole('button', { name: /Switch to light mode/i }).click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await page.getByRole('button', { name: /Switch to dark mode/i }).click();

    // Stack Lens toggle
    await page.getByRole('button', { name: 'Azure Enterprise' }).click();
    await expect(page.getByRole('button', { name: 'Azure Enterprise' })).toHaveAttribute('aria-pressed', 'true');

    // Iceberg toggle
    await page.getByRole('button', { name: /Above Waterline/i }).click();
    await expect(page.getByText(/WEEKEND OF WORK/i)).toBeVisible();

    // Route navigation
    for (const label of ['Why Projects Fail', 'Governance', 'Tools', 'Templates', 'Market', 'Roadmap']) {
      await page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link', { name: label }).click();
      await expect(page.locator('h1')).toBeVisible();
    }
  });

  test('opens Stage Drawer via URL params, checks Proof of Work, and updates Progress', async ({ page }) => {
    await page.goto('./#/?stage=build&tab=proof');
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByText(/BUILD —/)).toBeVisible();

    // Check first proof-of-work item
    const checkboxes = page.getByRole('checkbox');
    await checkboxes.first().click();
    await expect(page.getByRole('button', { name: /Progress: 1 of 30/i })).toBeVisible();

    // Switch tab to Tools & check starter lab
    await page.getByRole('tab', { name: 'Skills & Tools' }).click();
    await expect(page.getByText(/Stage Starter Labs/i)).toBeVisible();

    // Close drawer
    await page.getByRole('button', { name: 'Close stage drawer' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('opens Command Palette, Diagnostic Modal, and Progress Modal', async ({ page }) => {
    await page.goto('./');

    // Command Palette
    await page.getByRole('button', { name: /Open command palette search/i }).click();
    await expect(page.getByRole('dialog', { name: /Command palette search/i })).toBeVisible();
    await page.getByPlaceholder(/Search stages, tools/i).fill('OWASP');
    await expect(page.getByText(/LLM01/i)).toBeVisible();
    await page.keyboard.press('Escape');

    // Diagnostic Modal
    await page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
    await expect(page.getByRole('dialog', { name: /Find Your Last-Mile Bottleneck/i })).toBeVisible();
    await page.getByRole('button', { name: /Save & Reveal Bottleneck/i }).click();
    await expect(page.getByText(/Recommended Next Focus/i)).toBeVisible();
    await page.getByRole('button', { name: 'Close self-check modal' }).click();

    // Progress Modal
    await page.getByRole('button', { name: /Progress:/i }).click();
    await expect(page.getByRole('dialog', { name: /Checkpoints Completed/i })).toBeVisible();
    await page.getByRole('button', { name: 'Close progress modal' }).click();
  });

  test('Templates vault and Cost-per-Task calculator work interactively', async ({ page }) => {
    await page.goto('./#/templates');
    await expect(page.getByText('01-one-page-ai-spec.md').first()).toBeVisible();
    await page.getByRole('button', { name: /02-twenty-case-eval-matrix\.json/i }).click();
    await expect(page.locator('pre')).toContainText('CASE-01');

    const volumeInput = page.getByLabel('Monthly Tasks');
    await volumeInput.fill('30000');
    await expect(page.getByText(/Monthly Run-Rate/i)).toBeVisible();
  });
});
