import { expect, test, type Page } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import { PAGES } from '../../src/routes/meta';
import { CASES, DECISION_STEPS, EVAL_DATE, handle } from '../../src/example/thinSlice';

const reasons = DECISION_STEPS.flatMap((s) => (s.exit ? [s.exit.reason] : []));

test('VIS-01: every escalation the code can give is in the diagram, in the order it is checked', () => {
  expect(reasons).toEqual(['invalid date', 'sensitive topic', 'no permitted source', 'invalid date', 'source out of date']);
  expect(DECISION_STEPS.map((s) => s.exit?.when)).toEqual(['No', 'Yes', undefined, 'No', 'No', 'No']);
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
      // Arrows and icons need 3:1 against the page. Icons on cards and gradient tiles are not on the page background; VIS-12 covers the gradients.
      const ratios = await page.locator('figure svg:not(.art-card svg):not(.tile-icon):not(.tile-icon svg)').evaluateAll((svgs) => svgs.map((svg) => {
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

const bridgeOf = (page: Page) => page.getByRole('figure', { name: /five stages/ });
const animations = (page: Page) => bridgeOf(page).evaluate((f) => f.getAnimations({ subtree: true }).map((a) => a.effect!.getComputedTiming().iterations));

test('VIS-04: each card shows its short line and first deliverable', async ({ page }) => {
  for (const path of ['./', './roadmap/']) {
    await page.goto(path);
    for (const s of STAGES) {
      const card = bridgeOf(page).locator(`[data-stage-id="${s.id}"]`);
      await expect(card).toContainText(s.tagline);
      await expect(card).toContainText(`${s.proofOfWork[0].title}`);
      await expect(card).toContainText('First deliverable');
    }
  }
});

test('VIS-05: reduced motion gets the diagram with no animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('./roadmap/');
  await bridgeOf(page).locator('ol').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  expect(await animations(page)).toEqual([]);
  await expect(bridgeOf(page)).toHaveAttribute('data-anim', 'idle');
});

for (const width of [1440, 375]) {
  test(`VIS-06: at ${width}px the animation runs once, finishes and never hides text`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('./roadmap/');
    const bridge = bridgeOf(page);
    // The sideways line belongs to the side-by-side layout only.
    await expect(bridge.locator('.rail-x').first()).toBeVisible({ visible: width >= 1024 });
    await bridge.locator('ol').scrollIntoViewIfNeeded();
    await expect(bridge).toHaveAttribute('data-anim', 'running');
    const iterations = await animations(page);
    expect(iterations.length).toBeGreaterThan(0);
    expect(iterations.filter((n) => n !== 1)).toEqual([]);
    // While it runs: every piece of text is visible and fully opaque.
    const faded = await bridge.evaluate((figure) =>
      [...figure.querySelectorAll('*')].filter((el) => {
        if (![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent!.trim())) return false;
        if (getComputedStyle(el).visibility !== 'visible') return true;
        for (let node: Element | null = el; node; node = node.parentElement) if (getComputedStyle(node).opacity !== '1') return true;
        return false;
      }).map((el) => el.textContent)
    );
    expect(faded).toEqual([]);
    // Stacked cards play as they are reached, so walk down the diagram.
    for (const part of await bridge.locator('[data-step]').all()) await part.scrollIntoViewIfNeeded();
    await expect(bridge).toHaveAttribute('data-anim', 'done');
  });
}

test.describe('diagram without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('VIS-07: every box and the caption are visible', async ({ page }) => {
    await page.goto('./roadmap/');
    const bridge = bridgeOf(page);
    for (const s of STAGES) await expect(bridge.locator(`[data-stage-id="${s.id}"]`)).toBeVisible();
    for (const text of ['Customer problem', 'System in daily use', 'go back to the product team']) {
      await expect(bridge.getByText(text)).toBeVisible();
    }
  });
});

test('VIS-08: the home page shows the roadmap early, the example result and the five outputs', async ({ page }) => {
  await page.goto('./');
  for (const [width, height] of [[1366, 768], [1536, 730], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await expect(page.locator('[data-stage-id="hear"]'), `${width}x${height}`).toBeInViewport({ ratio: 1 });
  }
  await expect(page.getByRole('button', { name: 'Take the 60-second self-check' })).toBeInViewport();
  await expect(page.getByText(/synthetic control cases behave as expected/)).toBeVisible();
  await expect(page.getByText(/not a real deployment/)).toBeVisible();
  await expect(page.getByRole('list', { name: 'What you will have produced' }).locator('> li')).toHaveCount(5);
});

test('VIS-09: a stage can be highlighted on the topic tracks, and the sweep leaves everything drawn', async ({ page }) => {
  await page.goto('./roadmap/');
  const tracks = page.getByRole('region', { name: 'What to watch at each stage' });
  const build = tracks.getByRole('button', { name: '3. Build' });
  await build.click();
  await expect(build).toHaveAttribute('aria-pressed', 'true');
  await expect(tracks.getByText('Enforced permissions')).toHaveClass(/font-bold/);
  await expect(tracks.getByText('Release gate')).toHaveClass(/muted/);
  await build.click();
  await expect(build).toHaveAttribute('aria-pressed', 'false');
  await expect.poll(() => tracks.evaluate((el) => el.getAnimations({ subtree: true }).filter((a) => a.playState !== 'finished').length)).toBe(0);
  for (const dot of await tracks.locator('[data-track-dot]').all()) await expect(dot).toBeVisible();
});

test('VIS-10: on a phone the deliverables are a short list with every item readable', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('./');
  const list = page.getByRole('list', { name: 'What you will have produced' });
  for (const s of STAGES) for (const item of s.proofOfWork) await expect(list.getByText(item.title, { exact: true })).toBeVisible();
  expect((await list.boundingBox())!.height).toBeLessThanOrEqual(450);
});

test('VIS-11: the home page follows one project through all five stages, without claiming results', async ({ page }) => {
  await page.goto('./');
  const story = page.getByRole('list', { name: 'The project in five steps' }).locator('> li');
  await expect(story).toHaveCount(5);
  for (const [i, s] of STAGES.entries()) {
    await expect(story.nth(i)).toContainText(s.name);
    await expect(story.nth(i).getByRole('link')).toHaveAttribute('href', new RegExp(`/example/#${s.slug}$`));
  }
  for (const [i, word] of [[2, 'Planned:'], [3, 'Rule:'], [4, 'Plan:']] as const) await expect(story.nth(i)).toContainText(word);
});

for (const theme of ['light', 'dark']) {
  test(`VIS-12: ${theme} gradient text and gradient fills stay readable`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null })), theme);
    await page.goto('./');
    await expect(page.locator('html')).toHaveAttribute('data-theme', theme);
    const worst = await page.evaluate(() => {
      const lum = (rgb: number[]) => rgb.map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4)).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
      const ratio = (a: number[], b: number[]) => (Math.max(lum(a), lum(b)) + 0.05) / (Math.min(lum(a), lum(b)) + 0.05);
      const stops = (selector: string) => [...getComputedStyle(document.querySelector(selector)!).backgroundImage.matchAll(/rgb\((\d+), (\d+), (\d+)\)/g)].map((m) => m.slice(1).map(Number));
      const hex = getComputedStyle(document.documentElement).getPropertyValue('--hero-base').trim();
      const hero = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
      return {
        headline: Math.min(...stops('.grad-text').map((c) => ratio(c, hero))),
        button: Math.min(...stops('.btn-primary').map((c) => ratio(c, [255, 255, 255]))),
        stops: stops('.grad-text').length + stops('.btn-primary').length,
      };
    });
    expect(worst.stops).toBe(6);
    expect(worst.headline).toBeGreaterThanOrEqual(4.5);
    expect(worst.button).toBeGreaterThanOrEqual(4.5);
  });
}

for (const theme of ['light', 'dark']) {
  test(`VIS-13: ${theme} no page draws anything in the old blue`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'azure', completedProofIds: [], completedLabIds: [], diagnosticScores: null })), theme);
    for (const { path } of PAGES) {
      await page.goto(`.${path}`);
      const blue = await page.evaluate(() => {
        const isBlue = (css: string) => [...css.matchAll(/rgba?\(([^)]+)\)/g)].some((m) => {
          const [r, g, b, a = 1] = m[1].split(/[ ,/]+/).map(Number);
          const max = Math.max(r, g, b), d = max - Math.min(r, g, b);
          if (!a || max < 90 || d / max < 0.4) return false;
          const hue = 60 * (max === r ? ((g - b) / d + 6) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4);
          return hue >= 190 && hue <= 255;
        });
        return [...document.querySelectorAll('body *')].filter((el) => {
          const s = getComputedStyle(el);
          return el.getClientRects().length > 0 && [s.color, s.backgroundColor, s.backgroundImage, s.borderTopWidth === '0px' ? '' : s.borderTopColor, s.fill, s.stroke].some(isBlue);
        }).map((el) => `${el.tagName} ${el.getAttribute('class') ?? ''}`);
      });
      expect(blue, path).toEqual([]);
    }
  });
}

test('VIS-14: select.field controls stay single-line without wrapping the caret', async ({ page }) => {
  for (const width of [1280, 390]) {
    await page.setViewportSize({ width, height: 800 });
    for (const path of ['./example/', './resources/governance/', './resources/tools/', './path/assess/']) {
      await page.goto(path);
      const selects = await page.locator('select.field').all();
      expect(selects.length, `${path} ${width}`).toBeGreaterThan(0);
      for (const select of selects) {
        if (!(await select.isVisible())) continue;
        const box = await select.boundingBox();
        expect(box, `${path} ${width}`).not.toBeNull();
        expect(box!.height, `${path} ${width}`).toBeLessThanOrEqual(48);
      }
    }
  }
});

