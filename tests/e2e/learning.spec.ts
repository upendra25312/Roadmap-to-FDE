import { expect, test } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import { PRESALES_ARTIFACTS } from '../../src/data/presales';

test('roadmap explorer keeps a selected stage in the URL without completing a checkpoint', async ({ page }) => {
  await page.goto('./?stage=build');
  const explorer = page.getByRole('group', { name: 'Choose a roadmap stage' });
  await expect(explorer.getByRole('button', { name: 'Build' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('link', { name: 'Open the Build lesson' })).toHaveAttribute('href', '/roadmap/build/');
  await explorer.getByRole('button', { name: 'Operate' }).click();
  await expect(page).toHaveURL(/stage=run/);
  await expect(page.getByRole('button', { name: /My progress: 0 of 30 done/ })).toBeVisible();
});

test('each stage exposes a task, example, rubric, and readable visual', async ({ page }) => {
  for (const stage of STAGES) {
    await page.goto(`./roadmap/${stage.slug}/`);
    await expect(page.locator('article header')).toContainText('Start here:');
    await expect(page.locator('#visual figure')).toBeVisible();
    await expect(page.locator('#visual li')).toHaveCount(stage.id === 'build' || stage.id === 'ship' ? 5 : 4);
    await expect(page.locator('#artifact')).toContainText('Blank starter');
    await expect(page.locator('#artifact')).toContainText('Quality criteria');
    await expect(page.locator('#artifact')).toContainText('Download starter');
  }
});

test.describe('core learning without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the task, diagram, example, starter, and rubric are in prerendered HTML', async ({ page }) => {
    await page.goto('./roadmap/build/');
    await expect(page.locator('#visual')).toContainText('Request and trust boundaries');
    for (const text of ['Start here:', 'Completed synthetic example', 'Blank starter', 'Quality criteria']) await expect(page.locator('main')).toContainText(text);
  });
});

test('optional toolkit is deep linked, searchable, and has eight complete artifacts', async ({ page }) => {
  await page.goto('./resources/presales/#proof-of-value-charter');
  await expect(page.locator('#proof-of-value-charter')).toBeInViewport();
  for (const artifact of PRESALES_ARTIFACTS) {
    const section = page.locator(`#${artifact.id}`);
    for (const text of ['Blank starter', 'Completed synthetic example', 'What good looks like', 'Common mistake']) await expect(section).toContainText(text);
    await expect(section.getByRole('link', { name: /Apply this in/ })).toHaveAttribute('href', new RegExp(`/roadmap/`));
  }
  await page.goto('./');
  await page.getByRole('button', { name: /Search/ }).first().click();
  await page.getByRole('textbox', { name: /Search/ }).fill('qualification brief');
  await expect(page.getByText('Qualification brief').first()).toBeVisible();
});

test('control demo exposes identity, source, decision, limitation, and reset', async ({ page }) => {
  await page.goto('./example/');
  await page.getByLabel('Simulated account').selectOption('globex');
  await page.getByLabel('Seeded question').selectOption('Show me the SSO certificate steps');
  await expect(page.getByText('no permitted source').first()).toBeVisible();
  await page.getByLabel('Seeded question').selectOption('Can you reverse this charge and export a report?');
  await expect(page.getByText('Known limitation:')).toBeVisible();
  await page.getByRole('button', { name: 'Reset demo' }).click();
  await expect(page.getByLabel('Question', { exact: true })).toHaveValue('How do I reset my password?');
});

test('calculator pauses estimates on incomplete input and can reset', async ({ page }) => {
  await page.goto('./resources/calculator/');
  await page.getByLabel('Monthly Tasks').fill('');
  await expect(page.getByRole('alert')).toContainText('Monthly Tasks');
  await expect(page.getByText('Theoretical Monthly Capacity Value')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset sample values' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(page.getByText('Theoretical Monthly Capacity Value')).toBeVisible();
});

test('failed storage keeps checklist usable and offers backup', async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => { throw new Error('blocked'); };
  });
  await page.goto('./roadmap/discover/');
  await expect(page.getByRole('status')).toContainText('could not save');
  await page.getByLabel('Done: One-page outcome spec').check();
  await expect(page.getByLabel('Done: One-page outcome spec')).toBeChecked();
  await page.getByRole('button', { name: /Open My progress to save a backup/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('Back restores the reading position of a long stage', async ({ page }) => {
  await page.goto('./roadmap/build/');
  await page.locator('#mistakes').scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  expect(before).toBeGreaterThan(200);
  await page.getByRole('banner').getByRole('link', { name: 'Resources' }).evaluate((link: HTMLAnchorElement) => link.click());
  await page.goBack();
  await expect(page).toHaveURL(/roadmap\/build/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(before - 80);
});
