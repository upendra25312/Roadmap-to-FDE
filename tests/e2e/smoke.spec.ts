import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { TEMPLATES } from '../../src/data/templates';

async function answerSelfCheck(page: Page, answer: 'Yes' | 'No') {
  const buttons = page.getByRole('dialog').getByRole('button', { name: answer, exact: true });
  for (const button of await buttons.all()) await button.click();
  await page.getByRole('button', { name: 'Show Suggested Focus' }).click();
}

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

    // Resting near the threshold must not make the header shrink and grow in a loop.
    const flips = await page.evaluate(async () => {
      const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
      window.scrollTo(0, 0);
      await wait(400);
      let count = 0;
      const observer = new MutationObserver((records) => (count += records.length));
      observer.observe(document.querySelector('header')!, { attributeFilter: ['data-scrolled'] });
      window.scrollTo(0, 28);
      await wait(1500);
      observer.disconnect();
      return count;
    });
    expect(flips).toBeLessThanOrEqual(1);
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
    await expect(page.getByRole('dialog', { name: /Find Your Suggested Focus/i })).toBeVisible();
    await page.getByRole('button', { name: 'Close self-check modal' }).click();
  });

  test('TC-07: Command Palette, Diagnostic, Progress & Templates Calculator regression', async ({ page }) => {
    await page.goto('./');

    await page.getByRole('button', { name: /Open command palette search/i }).click();
    await page.getByPlaceholder(/Search stages, tools/i).fill('OWASP');
    await expect(page.getByText(/LLM01/i)).toBeVisible();
    await page.keyboard.press('Escape');

    await page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
    await answerSelfCheck(page, 'No');
    await expect(page.getByRole('dialog').getByRole('status')).toContainText('Lowest score 1/5');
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

  for (const width of [320, 375, 768, 1440]) {
    test(`TC-08: no horizontal overflow on any route or template at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      const overflow = () =>
        page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      for (const route of ['', '#/failures', '#/governance', '#/tools', '#/templates', '#/market']) {
        await page.goto(`./${route}`);
        await expect(page.locator('h1')).toBeVisible();
        expect(await overflow(), route).toBeLessThanOrEqual(0);
      }
      await page.goto('./#/templates');
      const templates = page.locator('[data-item-id^="tpl-"]');
      await expect(templates).toHaveCount(8);
      for (const template of await templates.all()) {
        await template.click();
        expect(await overflow(), await template.innerText()).toBeLessThanOrEqual(0);
      }
    });
  }

  test('TC-09: search opens the stage, or focuses the chosen item', async ({ page }) => {
    const search = async (query: string, result: RegExp) => {
      await page.keyboard.press('Control+k');
      await page.getByPlaceholder(/Search stages, tools/i).fill(query);
      await page.getByRole('button', { name: result }).first().click();
    };
    await page.goto('./#/tools');
    await expect(page.locator('h1')).toBeVisible();
    await search('Stage 3', /Stage 03: BUILD/i);
    await expect(page).toHaveURL(/#\/\?stage=build/);

    await page.goto('./#/market');
    await expect(page.locator('h1')).toBeVisible();
    await search('pagerduty', /PagerDuty/);
    await expect(page.locator('[data-item-id="tool-pagerduty"]')).toBeFocused();

    // Searching the same tool again must clear a filter that now hides it.
    await page.getByLabel(/stage/i).selectOption('hear');
    await expect(page.locator('[data-item-id="tool-pagerduty"]')).toHaveCount(0);
    await search('pagerduty', /PagerDuty/);
    await expect(page.locator('[data-item-id="tool-pagerduty"]')).toBeFocused();
    await search('LLM09', /LLM09:/);
    await expect(page.locator('[data-item-id="owasp-LLM09"]')).toBeFocused();
    await search('handover runbook', /08-day2/);
    await expect(page.locator('[data-item-id="tpl-tpl-08"]')).toBeFocused();
    await expect(page.locator('pre')).toContainText('Day-2 Operations');
    await search('Klarna', /Klarna Automation/);
    await expect(page.locator('[data-item-id="cs-klarna"]')).toBeFocused();
  });

  test('TC-10: self-check shows no bottleneck for top answers, names ties, and follows reset', async ({ page }) => {
    await page.goto('./');
    const openCheck = () => page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
    const status = page.getByRole('dialog').getByRole('status');

    await openCheck();
    await answerSelfCheck(page, 'Yes');
    await expect(status).toContainText('No clear bottleneck');
    await answerSelfCheck(page, 'No');
    await expect(status).toContainText('Stage 01: HEAR, Stage 02: PROTOTYPE');

    // Ctrl+K must not replace the self-check and throw away the answers.
    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog', { name: /Find Your Suggested Focus/i })).toBeVisible();
    await expect(page.getByText('12/12 answered')).toBeVisible();
    await page.getByRole('button', { name: 'Close self-check modal' }).click();

    await page.getByRole('button', { name: /Progress:/i }).click();
    await page.getByRole('button', { name: /reset/i }).first().click();
    await page.getByRole('button', { name: /confirm|yes/i }).first().click();
    await page.getByRole('button', { name: 'Close progress modal' }).click();
    await openCheck();
    await expect(status).toHaveCount(0);
  });

  test('TC-11: drawer keeps focus on the tab, locks scroll, and Back closes it', async ({ page }) => {
    await page.goto('./#/market');
    await page.goto('./#/');
    await page.getByRole('button', { name: /Explore Stage 1/i }).click();
    const tab = page.getByRole('tab', { name: 'Proof of Work' });
    await tab.click();
    await page.waitForTimeout(100);
    await expect(tab).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('tab', { name: 'Traps & Fixes' })).toBeFocused();
    await expect(page.locator('html')).toHaveCSS('overflow', 'hidden');

    await page.goBack();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page).not.toHaveURL(/stage=/);
    await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');

    // Escape returns to the entry before the drawer, so Back then leaves the home page.
    await page.getByRole('button', { name: /Explore Stage 1/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.goBack();
    await expect(page).toHaveURL(/#\/market/);

    // A deep link closes to the home page and stays on the site.
    await page.goto('about:blank');
    await page.goto('./#/?stage=ship&tab=traps');
    await page.getByRole('button', { name: 'Close stage drawer' }).click();
    await expect(page).toHaveURL(/Roadmap-to-FDE\/#\/$/);
  });

  test('TC-12: eval matrix holds 20 unique cases in a 10/6/4 mix', async ({ page }) => {
    await page.goto('./#/templates');
    await page.getByRole('button', { name: /02-twenty-case-eval-matrix\.json/i }).click();
    await expect(page.locator('pre')).toContainText('CASE-20');
    const { cases } = JSON.parse(await page.locator('pre').innerText()) as {
      cases: { id: string; group: string }[];
    };
    expect(new Set(cases.map((c) => c.id)).size).toBe(20);
    const count = (group: string) => cases.filter((c) => c.group === group).length;
    expect([count('normal'), count('edge'), count('escalation')]).toEqual([10, 6, 4]);
    expect(new Set(cases.map((c) => Object.keys(c).sort().join()))).toHaveProperty('size', 1);
  });

  test('TC-13: OWASP codes map to the 2026 names', async ({ page }) => {
    const names = [
      'Prompt Injection', 'Sensitive Information Disclosure', 'Excessive Agency', 'Supply Chain',
      'Data and Model Poisoning', 'Unbounded Consumption', 'Misinformation', 'Hidden Context Exposure',
      'Vector and Embedding Weaknesses', 'Improper Output Handling',
    ];
    await page.goto('./#/governance');
    for (const [i, name] of names.entries()) {
      const code = `LLM${String(i + 1).padStart(2, '0')}`;
      await expect(page.locator(`[data-item-id="owasp-${code}"]`)).toContainText(name);
    }
  });

  test('TC-14: calculator shows payback, break-even and negative savings', async ({ page }) => {
    await page.goto('./#/templates');
    const body = page.locator('main');
    for (const text of ['$0.0050', '$0.81', '+$70,275', '$1.3', 'Under 1 month', '1,447']) {
      await expect(body).toContainText(text);
    }
    await page.getByLabel('Manual Baseline ($/task)').fill('0.5');
    await expect(body).toContainText('-$12,225');
    await expect(body).toContainText('Never');
    await expect(body).toContainText('Not reachable');
    await expect(body).not.toContainText('Infinity');
  });

  test('TC-15: every factual source and case study has an https link', async ({ page }) => {
    await page.goto('./');
    await page.getByRole('button', { name: 'Sources & Attribution' }).click();
    const cards = page.getByRole('dialog').locator('div.rounded-xl');
    await expect(cards).toHaveCount(7);
    for (const card of (await cards.all()).slice(0, 6)) {
      await expect(card.locator('a[href^="https://"]').first()).toHaveAttribute('rel', 'noopener noreferrer');
    }
    await page.keyboard.press('Escape');
    for (const route of ['#/failures', '#/market']) {
      await page.goto(`./${route}`);
      await expect(page.locator('main a[href^="https://"]').first()).toBeVisible();
    }
  });

  test('TC-16: skip link, per-route titles, one-line nav', async ({ page }) => {
    await page.goto('./#/tools');
    await expect(page).toHaveTitle('Tools — FDE//MAP');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
    await expect(page).toHaveURL(/#\/tools$/);
    for (const width of [1280, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      const links = page.getByRole('navigation', { name: 'Main navigation' }).getByRole('link');
      for (const link of await links.all()) {
        expect((await link.boundingBox())!.height).toBeLessThan(40);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    }
    await page.setViewportSize({ width: 1024, height: 800 });
    await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeVisible();
  });

  for (const [theme, lens] of [['light', 'vendor-neutral'], ['light', 'azure'], ['dark', 'azure']]) {
  test(`TC-17: ${theme} ${lens} text meets 4.5:1 and nothing is below 12px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript((state) => {
      localStorage.setItem('fde_map_state_v1', state);
    }, JSON.stringify({ version: 1, theme, stackLens: lens, completedProofIds: [], completedLabIds: [], diagnosticScores: null }));
    const routes = ['', '#/failures', '#/governance', '#/tools', '#/templates', '#/market'];
    if (lens === 'azure') routes.push('#/?stage=build', '#/?stage=ship');
    for (const route of routes) {
      await page.goto(`./${route}`);
      await expect(page.locator('h1')).toBeVisible();
      for (const d of await page.locator('details:not([open]) summary').all()) await d.click();
      await page.waitForTimeout(400);
      const problems = await page.evaluate(() => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        const ctx = canvas.getContext('2d', { willReadFrequently: true })!;
        // Composite every ancestor background onto white, then the text colour on top.
        const paint = (colors: string[]) => {
          ctx.fillStyle = '#fff';
          ctx.fillRect(0, 0, 1, 1);
          for (const color of colors) {
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, 1, 1);
          }
          return Array.from(ctx.getImageData(0, 0, 1, 1).data).slice(0, 3);
        };
        const lum = (rgb: number[]) => {
          const [r, g, b] = rgb.map((v) => {
            const c = v / 255;
            return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const found: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>('body *')) {
          const text = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim();
          if (!text || el.closest('.sr-only, svg') || el.getClientRects().length === 0) continue;
          const style = getComputedStyle(el);
          if (parseFloat(style.fontSize) < 12) found.push(`size ${style.fontSize}: ${text}`);
          const backgrounds: string[] = [];
          let faded = false;
          for (let node: HTMLElement | null = el; node; node = node.parentElement) {
            const s = getComputedStyle(node);
            backgrounds.unshift(s.backgroundColor);
            if (parseFloat(s.opacity) < 1) faded = true;
          }
          if (faded) continue; // dimmed, inactive thread chips
          const fg = lum(paint([...backgrounds, style.color]));
          const bg = lum(paint(backgrounds));
          const ratio = (Math.max(fg, bg) + 0.05) / (Math.min(fg, bg) + 0.05);
          if (ratio < 4.5) found.push(`contrast ${ratio.toFixed(2)}: ${text}`);
        }
        return found;
      });
      expect(problems, route).toEqual([]);
    }
  });
  }

  test('TC-18: two open tabs keep each other\'s progress, and unknown ids are not counted', async ({ page, context }) => {
    const other = await context.newPage();
    for (const tab of [page, other]) {
      await tab.goto('./#/?stage=hear&tab=proof');
      await tab.getByRole('dialog').getByRole('checkbox').first().waitFor();
    }
    await page.getByRole('checkbox').nth(0).click();
    await other.getByRole('checkbox').nth(1).click();
    await expect(page.getByRole('button', { name: /Progress: 2 of 30/i })).toBeVisible();
    await expect(other.getByRole('button', { name: /Progress: 2 of 30/i })).toBeVisible();
    await other.close();

    await page.evaluate(() => {
      const state = JSON.parse(localStorage.getItem('fde_map_state_v1')!);
      state.completedProofIds.push('no-such-item', state.completedProofIds[0]);
      localStorage.setItem('fde_map_state_v1', JSON.stringify(state));
    });
    await page.reload();
    await expect(page.getByRole('button', { name: /Progress: 2 of 30/i })).toBeVisible();
  });

  test('TC-19: search keys act on what is focused, and reset disarms on close', async ({ page }) => {
    await page.goto('./');
    await expect(page.locator('h1')).toBeVisible();
    const input = page.getByPlaceholder(/Search stages/i);

    await page.keyboard.press('Control+k');
    await expect(input).toBeFocused();
    await input.fill('a');
    for (let i = 0; i < 11; i++) await input.press('ArrowDown');
    await expect(page.getByRole('dialog').locator('[aria-current="true"]')).toBeInViewport({ ratio: 1 });

    await page.getByRole('button', { name: 'Close search' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page).not.toHaveURL(/stage=|item=/);

    await page.getByRole('button', { name: /Progress:/ }).click();
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByRole('button', { name: 'Close progress modal' }).click();
    await page.getByRole('button', { name: /Progress:/ }).click();
    await expect(page.getByRole('button', { name: 'Confirm Reset' })).toHaveCount(0);
  });

  test('TC-20: Copy says so when the browser refuses to copy', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } });
      document.execCommand = () => false;
    });
    await page.goto('./#/templates');
    await page.getByRole('button', { name: /^Copy/ }).first().click();
    await expect(page.getByRole('button', { name: 'Copy failed' })).toBeVisible();
  });

  test('TC-21: every template downloads as a PDF', async ({ page }) => {
    await page.goto('#/templates');
    for (const tpl of TEMPLATES) {
      await page.getByRole('button', { name: tpl.title }).click();
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('button', { name: 'Download PDF' }).click(),
      ]);
      expect(download.suggestedFilename()).toBe(tpl.filename.replace(/\.\w+$/, '.pdf'));
      const pdf = readFileSync(await download.path(), 'latin1');
      expect(pdf.startsWith('%PDF-')).toBe(true);
      // The end of each template must reach the file, and no markdown marks may be printed.
      const last = tpl.format === 'json' ? 'CASE-20' : 'Page 1';
      expect(pdf).toContain(last);
      expect(pdf).not.toContain('**');
      if (process.env.PDF_DIR) await download.saveAs(`${process.env.PDF_DIR}/${download.suggestedFilename()}`);
    }
  });
});
