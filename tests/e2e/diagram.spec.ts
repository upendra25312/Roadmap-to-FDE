import { expect, test, type Page } from '@playwright/test';

const diagramOf = (page: Page) => page.getByRole('region', { name: 'Roadmap: Enterprise Agentic AI on Azure' });

async function open(page: Page, theme: 'light' | 'dark' = 'light') {
  await page.addInitScript((t) => {
    if (!localStorage.getItem('fde_map_state_v1'))
      localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null }));
  }, theme);
  await page.goto('./roadmap/?examples=azure');
  await expect(diagramOf(page)).toBeVisible();
}

test('DG-01: the diagram follows the Examples switch, and the gotchas are on the Tools page', async ({ page }) => {
  await open(page);
  await expect(page.getByRole('region', { name: 'Azure field gotchas' })).toHaveCount(0);
  await expect(diagramOf(page)).not.toContainText(/Azure AI Studio|Semantic Kernel|AutoGen|Azure AI Agent Service/);
  await page.getByRole('button', { name: 'General', exact: true }).click();
  await expect(diagramOf(page)).toHaveCount(0);
});

test('DG-02: every diagram link lands on an element that exists and takes focus', async ({ page }) => {
  test.setTimeout(120_000);
  await open(page);
  const hrefs = await diagramOf(page).locator('[data-diagram-link]').evaluateAll((links) => links.map((a) => a.getAttribute('href')!));
  expect(hrefs).toHaveLength(5 * 10 + 3);
  for (const href of new Set(hrefs)) {
    expect(href).not.toMatch(/utm_|gclid|gad_|^https?:/i);
    await page.goto(href);
    await expect(page.locator('h1'), href).toBeVisible();
    const url = new URL(page.url());
    const item = url.searchParams.get('item');
    if (item) {
      const target = page.locator(`[data-item-id="${item}"]`);
      await expect(target, href).toHaveAttribute('data-highlight', 'true');
      await expect(target, href).toBeFocused();
      await expect(target, href).toBeInViewport();
    } else if (url.hash) {
      await expect(page.locator(url.hash), href).toBeInViewport();
    }
  }
});

test('DG-03: a gotcha link clicked on the page scrolls its card below the header', async ({ page }) => {
  await open(page);
  await diagramOf(page).getByRole('link', { name: /Spotlighting base64/ }).click();
  const card = page.locator('#gotcha-spotlighting');
  await expect(card).toBeFocused();
  await expect(card).toBeInViewport({ ratio: 1 });
  const header = (await page.locator('header').first().boundingBox())!;
  expect((await card.boundingBox())!.y).toBeGreaterThan(header.y + header.height);
});

test('DG-07: the fifth gotcha card spans both columns on the Tools page', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 720 });
  await page.goto('./resources/tools/?examples=azure');
  const cards = page.locator('[data-item-id^="gotcha-"]');
  await expect(cards).toHaveCount(5);
  const width = async (i: number) => (await cards.nth(i).boundingBox())!.width;
  expect(await width(4)).toBeGreaterThan((await width(0)) * 1.9);
});

test('DG-04: search opens the diagram', async ({ page }) => {
  await open(page);
  await page.keyboard.press('Control+k');
  await page.getByRole('combobox').or(page.getByRole('dialog').getByRole('textbox')).first().fill('step roadmap');
  await page.keyboard.press('Enter');
  await expect(diagramOf(page)).toBeFocused();
});

for (const [width, height] of [[1440, 900], [1280, 720], [375, 812]]) {
  for (const theme of ['light', 'dark'] as const) {
    test(`DG-05: ${theme} at ${width}px has no overflow, clipping, errors or weak contrast`, async ({ page }) => {
      const problems: string[] = [];
      page.on('pageerror', (e) => problems.push(e.message));
      page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
      page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
      await page.setViewportSize({ width, height });
      await open(page, theme);
      await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
      const report = await diagramOf(page).evaluate((root) => {
        const canvas = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!;
        const rgba = (c: string) => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = c; canvas.fillRect(0, 0, 1, 1); return [...canvas.getImageData(0, 0, 1, 1).data]; };
        const background = (e: Element | null) => {
          const layers: number[][] = [];
          for (; e; e = e.parentElement) { const c = rgba(getComputedStyle(e).backgroundColor); if (c[3]) { layers.push(c); if (c[3] === 255) break; } }
          return layers.reverse().reduce((base, c) => base.map((v, i) => v + ((c[i] - v) * c[3]) / 255), rgba(getComputedStyle(document.body).backgroundColor));
        };
        const lum = (c: number[]) => { const [r, g, b] = c.slice(0, 3).map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
        const weak: string[] = [];
        const clipped: string[] = [];
        for (const e of root.querySelectorAll('*')) {
          const text = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent!.trim()).join('');
          if (!text || !e.getClientRects().length || e.closest('.sr-only')) continue;
          const a = lum(rgba(getComputedStyle(e).color)), b = lum(background(e));
          const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
          if (ratio < 4.5) weak.push(`${text}: ${ratio.toFixed(2)}`);
          const box = e.getBoundingClientRect();
          const card = (e.closest('.card') ?? root).getBoundingClientRect();
          if (box.right > card.right + 1 || box.left < card.left - 1) clipped.push(text);
        }
        const heights = [...root.querySelectorAll('[data-step-card] .card')].map((c) => Math.round(c.getBoundingClientRect().height));
        return { weak, clipped, heights, overflow: document.documentElement.scrollWidth > innerWidth };
      });
      expect(report.weak).toEqual([]);
      expect(report.clipped).toEqual([]);
      expect(report.overflow).toBe(false);
      if (width >= 1024) {
        expect(new Set(report.heights).size).toBe(1);
        await expect(diagramOf(page).locator('.chevron-strip').first()).toBeVisible();
      }
      expect(problems).toEqual([]);
    });
  }
}

test('DG-06: Tab walks the diagram in reading order with a visible focus ring', async ({ page }) => {
  await open(page);
  const expected = await diagramOf(page).locator('a').evaluateAll((links) => links.map((a) => a.textContent));
  await diagramOf(page).focus();
  for (const text of expected) {
    await page.keyboard.press('Tab');
    const focused = await page.evaluate(() => ({ text: document.activeElement!.textContent, outline: getComputedStyle(document.activeElement!).outlineStyle }));
    expect(focused.text).toBe(text);
    expect(focused.outline, text!).not.toBe('none');
  }
});
