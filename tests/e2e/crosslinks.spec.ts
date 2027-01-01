import { expect, test } from '@playwright/test';
import { STAGES } from '../../src/data/stages';

const PORTFOLIO = 'https://portfolio.upendrakumar.com/';

test('XL-01: each stage page links to its field stories in the same tab', async ({ page }) => {
  let total = 0;
  for (const stage of STAGES) {
    await page.goto(`./roadmap/${stage.slug}/`);
    const links = page.getByRole('region', { name: 'Read the Field Story' }).getByRole('link');
    await expect(links).toHaveCount(stage.fieldStories!.length);
    for (const link of await links.all()) {
      await expect(link).toHaveAttribute('href', new RegExp(`^${PORTFOLIO}blog/.+\\.html$`));
      await expect(link).not.toHaveAttribute('target', '_blank');
    }
    total += stage.fieldStories!.length;
  }
  expect(total).toBe(10);
});

test('XL-02: the way back to the portfolio is in the header, or in the menu on a phone', async ({ page }) => {
  for (const [width, height] of [[1440, 900], [1280, 720], [1024, 768], [375, 812]]) {
    await page.setViewportSize({ width, height });
    await page.goto('./roadmap/');
    if (width < 768) await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.locator('header').getByRole('link', { name: 'Portfolio' })).toHaveAttribute('href', PORTFOLIO);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}px`).toBe(true);
    const header = (await page.locator('header > div').first().boundingBox())!;
    expect(header.height, `${width}px header wraps`).toBeLessThan(70);
  }
  await expect(page.locator('footer').getByRole('link', { name: /Portfolio Pulse/ })).toHaveAttribute('href', `${PORTFOLIO}blog.html`);
});
