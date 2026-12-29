import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { TEMPLATES } from '../../src/data/templates';
import { STAGES } from '../../src/data/stages';
import { PAGES, documentTitle } from '../../src/routes/meta';

const ROUTES = PAGES.map((p) => `.${p.path}`);
const KEY = 'fde_map_state_v1';
const state = (over: object = {}) =>
  JSON.stringify({ version: 1, theme: 'light', stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null, ...over });

const seed = (page: Page, value: string) =>
  page.addInitScript(([k, v]) => {
    if (!localStorage.getItem(k)) localStorage.setItem(k, v);
  }, [KEY, value]);

const open = async (page: Page, route: string) => {
  await page.goto(route);
  await expect(page.locator('h1')).toBeVisible();
};

const checklist = (page: Page) => page.getByRole('button', { name: /My progress:/ });

async function answerSelfCheck(page: Page, answer: 'Yes' | 'No') {
  const buttons = page.getByRole('dialog').getByRole('button', { name: answer, exact: true });
  for (const button of await buttons.all()) await button.click();
  await page.getByRole('button', { name: 'Show suggested focus' }).click();
}

test.describe('Roadmap to FDE', () => {
  test('TC-01: first visit goes from homepage to the first task and on to the next stage', async ({ page }) => {
    await open(page, './');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.locator('h1')).toHaveText('Take enterprise AI from problem to production.');
    await expect(page.locator('[data-stage-id] .text-lg')).toHaveText(['Discover', 'Prototype', 'Build', 'Launch', 'Operate']);
    await page.getByRole('link', { name: 'Start the roadmap' }).click();
    await expect(page).toHaveURL(/\/roadmap\/discover\/$/);
    await expect(page.locator('#main-content')).toBeFocused();
    await page.getByRole('checkbox', { name: 'Done: One-page outcome spec' }).check();
    await expect(checklist(page)).toHaveAccessibleName('My progress: 1/30 done');
    await page.getByRole('link', { name: 'Next: Prototype' }).click();
    await expect(page.locator('h1')).toHaveText('Prototype');
    await page.getByRole('button', { name: 'Switch to dark mode' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('TC-02: a returning learner finds the checklist and resumes', async ({ page }) => {
    await open(page, './roadmap/discover/');
    for (const box of await page.locator('#deliverables input[type="checkbox"]').all()) {
      if (!(await box.isVisible())) await page.getByText('Practice exercises').click();
      await box.check();
    }
    await page.reload();
    await open(page, './');
    await expect(page.locator('[data-stage-id="hear"]')).toHaveAttribute('data-stage-status', 'done');
    await expect(page.locator('[data-stage-id="hear"]')).toContainText('6 of 6 checklist items done');
    await page.locator('[data-stage-id="hear"]').click();
    await expect(page.getByRole('checkbox', { name: 'Done: One-page outcome spec' })).toBeChecked();
  });

  test('TC-03: old bookmarks land on the new page with progress kept', async ({ page }) => {
    await seed(page, state({ theme: 'dark', completedProofIds: ['hear-pow-1'], completedLabIds: ['run-lab-3'] }));
    const cases: [string, RegExp][] = [
      ['./#/', /:4173\/$/],
      ['./#/?stage=hear', /roadmap\/discover\/$/],
      ['./#/?stage=build&tab=proof', /roadmap\/build\/#deliverables$/],
      ['./#/?stage=ship&tab=traps', /roadmap\/launch\/#mistakes$/],
      ['./#/failures', /resources\/lessons\/$/],
      ['./#/governance?item=owasp-LLM09', /resources\/governance\/\?item=owasp-LLM09$/],
      ['./#/tools', /resources\/tools\/$/],
      ['./#/templates', /resources\/templates\/$/],
      ['./#/market', /resources\/career\/$/],
    ];
    for (const [from, to] of cases) {
      await page.goto('about:blank');
      await page.goto(from);
      await expect(page, from).toHaveURL(to);
      await expect(page.locator('h1')).toBeVisible();
      await expect(checklist(page), from).toHaveAccessibleName('My progress: 2/30 done');
    }
    // Typed into an already open tab.
    await page.evaluate(() => (window.location.hash = '#/tools'));
    await expect(page).toHaveURL(/resources\/tools\/$/);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('TC-04: every stage answers the same questions', async ({ page }) => {
    for (const stage of STAGES) {
      await open(page, `./roadmap/${stage.slug}/`);
      await expect(page.locator('article h2')).toContainText([
        'What to do', 'In the worked example', 'What to produce',
        'Ready to move on?', 'Common mistakes', 'Tools and implementation options', 'Templates', 'Sources',
      ]);
      for (const label of ['Decision it supports', 'Evidence it should contain', 'Who reviews it', 'What would change the decision']) {
        await expect(page.locator('#deliverables').getByText(label)).toHaveCount(3);
      }
      // Direct load and refresh both work.
      await page.reload();
      await expect(page.locator('h1')).toHaveText(stage.name);
    }
  });

  test('TC-05: a shared link decides which examples are shown', async ({ page }) => {
    await open(page, './roadmap/build/?examples=azure');
    await expect(page.getByRole('button', { name: 'Azure', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { name: 'Week-1 Core' })).toBeVisible();
    await page.getByRole('button', { name: 'General', exact: true }).click();
    await expect(page).toHaveURL(/examples=general/);
    await expect(page.getByRole('heading', { name: 'Week-1 Core' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Azure', exact: true }).click();
    // The saved choice follows to the next page and into its address.
    await page.getByRole('link', { name: 'Next: Launch' }).click();
    await expect(page).toHaveURL(/roadmap\/launch\/\?examples=azure/);
  });

  test('TC-06: reduced motion loads cleanly and dialogs restore focus', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, './');
    const trigger = page.getByRole('button', { name: /Take the 60-second self-check/ });
    await trigger.click();
    await expect(page.getByRole('dialog', { name: /suggested focus/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test('TC-07: a backup can be saved and restored, and a wrong file is explained', async ({ page }) => {
    await seed(page, state({ completedProofIds: ['ship-pow-2'] }));
    await open(page, './');
    await checklist(page).click();
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save backup' }).click()]);
    const backup = readFileSync(await download.path(), 'utf8');
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByRole('button', { name: 'Confirm Reset' }).click();
    await expect(checklist(page)).toHaveAccessibleName('My progress: 0/30 done'); await expect(checklist(page)).toHaveText('My progress');
    const file = page.locator('input[type="file"]');
    await file.setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('{"a":1}') });
    await expect(page.getByRole('alert')).toContainText('not a checklist backup');
    await file.setInputFiles({ name: 'backup.json', mimeType: 'application/json', buffer: Buffer.from(backup) });
    await expect(checklist(page)).toHaveAccessibleName('My progress: 1/30 done'); await expect(checklist(page)).toHaveText('My progress1/30');
  });

  for (const width of [320, 375, 768, 1024, 1440]) {
    test(`TC-08: no horizontal overflow on any page or template at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      const overflow = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      for (const route of [...ROUTES, './roadmap/build/?examples=azure', './resources/tools/?examples=azure']) {
        await open(page, route);
        await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
        expect(await overflow(), route).toBeLessThanOrEqual(0);
      }
      await open(page, './resources/templates/');
      const templates = page.locator('[data-item-id^="tpl-"]');
      await expect(templates).toHaveCount(8);
      for (const template of await templates.all()) {
        await template.click();
        expect(await overflow(), await template.innerText()).toBeLessThanOrEqual(0);
      }
    });
  }

  test('TC-09: search opens the page, or focuses the chosen item', async ({ page }) => {
    const search = async (query: string, result: RegExp) => {
      await page.keyboard.press('Control+k');
      await page.getByPlaceholder(/Search stages, tools/i).fill(query);
      await page.getByRole('dialog').getByRole('button', { name: result }).first().click();
    };
    await open(page, './resources/tools/');
    await search('Stage 3', /Stage 3: Build/);
    await expect(page).toHaveURL(/roadmap\/build\/$/);
    await search('pagerduty', /PagerDuty/);
    await expect(page.locator('[data-item-id="tool-pagerduty"]')).toBeFocused();
    // Searching the same tool again must clear a filter that now hides it.
    await page.getByLabel('Filter by stage').selectOption('hear');
    await expect(page.locator('[data-item-id="tool-pagerduty"]')).toHaveCount(0);
    await search('pagerduty', /PagerDuty/);
    await expect(page.locator('[data-item-id="tool-pagerduty"]')).toBeFocused();
    await search('LLM09', /LLM09:/);
    await expect(page.locator('[data-item-id="owasp-LLM09"]')).toBeFocused();
    await search('handover runbook', /08-day2/);
    await expect(page.locator('[data-item-id="tpl-tpl-08"]')).toBeFocused();
    await expect(page.locator('#template-preview')).toContainText('Weekly Business');
    await search('Klarna', /Klarna Automation/);
    await expect(page.locator('[data-item-id="cs-klarna"]')).toBeFocused();
    await search('cherry-picked', /cherry-picked/);
    await expect(page.locator('#mistakes')).toBeFocused();
  });

  test('TC-10: self-check shows no bottleneck for top answers, names ties, and follows reset', async ({ page }) => {
    await open(page, './');
    const openCheck = () => page.getByRole('button', { name: /Take the 60-second self-check/ }).click();
    const status = page.getByRole('dialog').getByRole('status');
    await openCheck();
    await answerSelfCheck(page, 'Yes');
    await expect(status).toContainText('No clear bottleneck');
    await expect(status).toBeInViewport({ ratio: 1 });
    await answerSelfCheck(page, 'No');
    // A tie still gives one place to start; the rest are links.
    await expect(status).toContainText('Start with Stage 1: Discover. 5 stages share your lowest score, 1/5');
    await expect(status.locator('.btn-primary')).toHaveText('Open Discover');
    await expect(status.getByRole('button', { name: 'Operate' })).toBeVisible();
    // A changed answer removes the old result instead of leaving a wrong one.
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('button', { name: 'Yes', exact: true }).first().click();
    await expect(status).toHaveCount(0);
    await dialog.getByRole('button', { name: 'No', exact: true }).first().click();
    await dialog.getByRole('button', { name: 'Show suggested focus' }).click();
    await expect(status).toBeInViewport({ ratio: 1 });
    // Ctrl+K must not replace the self-check and throw away the answers.
    await page.keyboard.press('Control+k');
    await expect(page.getByRole('dialog', { name: /suggested focus/i })).toBeVisible();
    await expect(page.getByText('12/12 answered')).toBeVisible();
    await page.getByRole('button', { name: 'Close self-check modal' }).click();
    // Answers and result survive a reload, and My progress carries on from them.
    await page.reload();
    await checklist(page).click();
    await expect(page.getByTestId('progress-next').getByRole('link')).toHaveText('Discover: One-page outcome spec');
    await page.getByRole('button', { name: /^60-second self-check.*Focus: Discover and 4 more/ }).click();
    await expect(page.getByText('12/12 answered')).toBeVisible();
    await expect(page.getByRole('dialog').getByRole('button', { name: 'No', exact: true, pressed: true })).toHaveCount(12);
    await status.getByRole('link', { name: 'rate the skills behind Discover' }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page.locator('[data-item-id="comp-discovery"]')).toHaveAttribute('open', '');
    await expect(page.getByText('Your 60-second self-check suggests starting with Discover.')).toBeVisible();
    await open(page, './');
    await checklist(page).click();
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByRole('button', { name: 'Confirm Reset' }).click();
    await page.getByRole('button', { name: 'Close my progress' }).click();
    await openCheck();
    await expect(status).toHaveCount(0);
  });

  test('TC-10b: a stage row in My progress opens that stage’s tick boxes', async ({ page }) => {
    await open(page, './');
    await checklist(page).click();
    await page.getByRole('dialog').getByRole('link', { name: /Build/ }).click();
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await expect(page).toHaveURL(/roadmap\/build\/#deliverables$/);
    await expect(page.locator('#deliverables')).toBeFocused();
    await expect(page.locator('#deliverables-h')).toBeInViewport();
    // All 6 counted items can be ticked without opening anything.
    await expect(page.locator('#deliverables input[type="checkbox"]:visible')).toHaveCount(6);
  });

  test('TC-10d: My progress names one next step in every situation', async ({ page }) => {
    await open(page, './');
    const next = page.getByTestId('progress-next');
    const show = async (over: object | null, path?: object) => {
      await page.evaluate(([v, p]) => { localStorage.clear(); if (v) localStorage.setItem('fde_map_state_v1', v); if (p) localStorage.setItem('fde_path_state_v1', p); }, [over && state(over), path && JSON.stringify({ version: 1, role: '', pathway: 'application', hours: null, ecosystem: 'Any', evidence: {}, done: [], ...path })]);
      await page.reload();
      await checklist(page).click();
    };
    const proof = STAGES.flatMap((s) => s.proofOfWork.map((p) => p.id));
    const labs = STAGES.flatMap((s) => s.starterLabs.map((l) => l.id));
    const scores = { hear: 5, prototype: 5, build: 1, ship: 3, run: 5 };
    const build = STAGES.find((s) => s.id === 'build')!;

    await show({ completedProofIds: [proof[0]] });
    await expect(next.getByRole('link')).toHaveText(`Discover: ${STAGES[0].proofOfWork[1].title}`);
    await show({ diagnosticScores: scores });
    await expect(next.getByRole('link')).toHaveText(`Build: ${build.proofOfWork[0].title}`);
    await show({ diagnosticScores: scores, completedProofIds: proof, completedLabIds: labs });
    await expect(next.getByRole('link')).toHaveText('Rate yourself on Programming');
    await expect(next).toContainText('You have not rated this skill yet.');
    await next.getByRole('link').click();
    await expect(page.locator('[data-item-id="comp-programming"]')).toHaveAttribute('open', '');
    await show(null, { ratings: { programming: 0 } });
    await expect(next.getByRole('link')).toHaveText('Work on Programming');
    await next.getByRole('link').click();
    await expect(page.locator('#result-h')).toBeInViewport();
    // A half-finished check is kept, and a damaged one is refused rather than guessed at.
    await show({ selfCheckAnswers: { 'hear-1': true } });
    await expect(page.getByRole('button', { name: /^60-second self-check.*Not finished/ })).toBeVisible();
    await next.getByRole('button', { name: 'Finish the 60-second self-check' }).click();
    await expect(page.getByText('1/12 answered')).toBeVisible();
    await show(null);
    await next.getByRole('button', { name: 'Take the 60-second self-check' }).click();
    await expect(page.getByText('0/12 answered')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(checklist(page)).toBeFocused();
    await show({ selfCheckAnswers: { 'hear-1': 'yes' } });
    expect(await page.evaluate(() => localStorage.getItem('fde_map_state_v1_unreadable'))).toContain('hear-1');
  });

  test('TC-10c: the menu stays on one line with every item ticked', async ({ page }) => {
    await seed(page, state({ completedProofIds: STAGES.flatMap((s) => s.proofOfWork.map((p) => p.id)), completedLabIds: STAGES.flatMap((s) => s.starterLabs.map((l) => l.id)) }));
    for (const width of [320, 768, 859, 860, 1023, 1024, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      await open(page, './');
      await expect(checklist(page)).toHaveAccessibleName('My progress: 30/30 done');
      const nav = page.getByRole('navigation', { name: 'Main navigation' });
      await expect(nav).toBeVisible({ visible: width >= 860 });
      await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible({ visible: width < 860 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `${width}`).toBeLessThanOrEqual(width);
      if (width < 860) continue;
      const [links, button] = [(await nav.boundingBox())!, (await page.getByRole('button', { name: /^Search/ }).boundingBox())!];
      expect(links.height, `${width}`).toBeLessThanOrEqual(45);
      expect(links.x + links.width, `${width}`).toBeLessThanOrEqual(button.x);
    }
  });

  test('TC-11: the mobile menu opens, closes with Escape and after navigation', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await open(page, './');
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('navigation', { name: 'Menu' });
    await expect(menu.getByRole('link', { name: 'Start the roadmap' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
    await page.getByRole('button', { name: 'Open menu' }).click();
    await menu.getByRole('link', { name: 'About' }).click();
    await expect(menu).toHaveCount(0);
    await expect(page.locator('h1')).toHaveText('About this guide');
    await expect(page.locator('#main-content')).toBeFocused();
    // Controls in the header are at least 44px on a phone.
    for (const button of await page.locator('header button').all()) {
      expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    }
    // So are the close buttons, which long text beside them must not squeeze.
    await checklist(page).click();
    expect((await page.getByRole('button', { name: 'Close my progress' }).boundingBox())!.width).toBeGreaterThanOrEqual(44);
    await page.getByRole('button', { name: /^60-second self-check/ }).click();
    expect((await page.getByRole('button', { name: 'Close self-check modal' }).boundingBox())!.width).toBeGreaterThanOrEqual(44);
  });

  test('TC-12: eval matrix holds 20 unique cases in a 10/6/4 mix', async ({ page }) => {
    await page.goto('./resources/templates/');
    await page.getByRole('button', { name: /20-Case/ }).click();
    const { cases } = JSON.parse(TEMPLATES.find((t) => t.format === 'json')!.content) as {
      cases: { id: string; group: string }[];
    };
    // Every case is shown on the page, not only held in the data.
    for (const c of cases) await expect(page.locator('#template-preview')).toContainText(c.id);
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
    await page.goto('./resources/governance/');
    for (const [i, name] of names.entries()) {
      const code = `LLM${String(i + 1).padStart(2, '0')}`;
      await expect(page.locator(`[data-item-id="owasp-${code}"]`)).toContainText(name);
    }
  });

  test('TC-14: calculator shows payback, break-even and negative savings', async ({ page }) => {
    await page.goto('./resources/calculator/');
    const body = page.locator('main');
    for (const text of ['$0.0050', '$0.81', '+$70,275', '$1.3', 'Under 1 month', '1,447']) {
      await expect(body).toContainText(text);
    }
    await page.getByLabel('Manual Baseline ($/task)').fill('0.5');
    await expect(body).toContainText('-$12,225');
    await expect(body).toContainText('Unreached');
    await expect(body).toContainText('Not reachable');
    await expect(body).not.toContainText('Infinity');

    // A cleared box stays empty, so the next digit is not typed after a 0.
    const tasks = page.getByLabel('Monthly Tasks');
    await tasks.fill('');
    await expect(tasks).toHaveValue('');
    await expect(body).not.toContainText(/(Above|Below) Manual Baseline/);
    await tasks.pressSequentially('3');
    await expect(tasks).toHaveValue('3');
    const escalated = page.getByLabel('% Escalated to Human');
    await escalated.fill('150');
    await expect(escalated).toHaveValue('100');
  });

  test('TC-15: every factual source and case study has an https link', async ({ page }) => {
    await open(page, './about/');
    const cards = page.locator('[data-source-id]');
    await expect(cards).toHaveCount(6);
    for (const card of await cards.all()) {
      await expect(card.locator('a[href^="https://"]').first()).toHaveAttribute('rel', 'noopener noreferrer');
    }
    for (const route of ['./resources/lessons/', './resources/career/']) {
      await open(page, route);
      await expect(page.locator('main a[href^="https://"]').first()).toBeVisible();
    }
  });

  test('TC-16: every page is static HTML with its own title, description and canonical', async ({ request, page }) => {
    const sitemap = await (await request.get('./sitemap.xml')).text();
    const titles = new Set<string>();
    for (const meta of PAGES) {
      const html = await (await request.get(`.${meta.path}`)).text();
      expect(html, meta.path).toContain(`<title>${documentTitle(meta).replaceAll('&', '&amp;')}</title>`);
      expect(html, meta.path).toContain(`<link rel="canonical" href="https://fde.upendrakumar.com${meta.path}" />`);
      expect(html.match(/<h1[ >]/g), meta.path).toHaveLength(1);
      expect(sitemap, meta.path).toContain(`fde.upendrakumar.com${meta.path}</loc>`);
      titles.add(documentTitle(meta));
    }
    expect(titles.size).toBe(PAGES.length);
    await open(page, './about/');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  });

  for (const [theme, lens] of [['light', 'vendor-neutral'], ['light', 'azure'], ['dark', 'vendor-neutral'], ['dark', 'azure']]) {
    test(`TC-17: ${theme} ${lens} text meets 4.5:1 and nothing is below 12px`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await seed(page, state({ theme, stackLens: lens }));
      for (const route of ROUTES) {
        await open(page, route);
        await page.locator('details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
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
            if (!text || el.closest('.sr-only, svg, option') || el.getClientRects().length === 0) continue;
            const style = getComputedStyle(el);
            if (parseFloat(style.fontSize) < 12) found.push(`size ${style.fontSize}: ${text}`);
            const backgrounds: string[] = [];
            for (let node: HTMLElement | null = el; node; node = node.parentElement) backgrounds.unshift(getComputedStyle(node).backgroundColor);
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

  test("TC-18: two open tabs keep each other's progress, and unknown ids are not counted", async ({ page, context }) => {
    const other = await context.newPage();
    for (const tab of [page, other]) await open(tab, './roadmap/discover/');
    await page.getByRole('checkbox', { name: 'Done: One-page outcome spec' }).check();
    await other.getByRole('checkbox', { name: 'Done: Stakeholder and blocker map' }).check();
    await expect(checklist(page)).toHaveAccessibleName('My progress: 2/30 done');
    await expect(checklist(other)).toHaveAccessibleName('My progress: 2/30 done');
    await other.close();
    await page.evaluate((k) => {
      const saved = JSON.parse(localStorage.getItem(k)!);
      saved.completedProofIds.push('no-such-item', saved.completedProofIds[0]);
      localStorage.setItem(k, JSON.stringify(saved));
    }, KEY);
    await page.reload();
    await expect(checklist(page)).toHaveAccessibleName('My progress: 2/30 done');
  });

  test('TC-23: saved progress the site cannot read is copied before it is replaced', async ({ page }) => {
    await open(page, './');
    for (const raw of ['{"version":2,"completedProofIds":["hear-pow-1"]}', 'not json']) {
      await page.evaluate(([k, v]) => localStorage.setItem(k, v), [KEY, raw]);
      await page.reload();
      await expect.poll(() => page.evaluate((k) => localStorage.getItem(`${k}_unreadable`), KEY)).toBe(raw);
    }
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
    await expect(page).not.toHaveURL(/roadmap|item=/);

    await page.goto('./roadmap/discover/');
    await page.getByRole('checkbox', { name: /^Done:/ }).first().check();
    await page.getByRole('button', { name: /My progress:/ }).click();
    await page.getByRole('button', { name: 'Reset' }).click();
    await page.getByRole('button', { name: 'Close my progress' }).click();
    await page.getByRole('button', { name: /My progress:/ }).click();
    await expect(page.getByRole('button', { name: 'Confirm Reset' })).toHaveCount(0);
  });

  test('TC-20: Copy says so when the browser refuses to copy', async ({ page }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: () => Promise.reject(new Error('blocked')) } });
      document.execCommand = () => false;
    });
    await page.goto('./resources/templates/');
    await page.getByRole('button', { name: /^Copy/ }).first().click();
    await expect(page.getByRole('button', { name: 'Copy failed' })).toBeVisible();
  });

  test('TC-21: every template downloads as a PDF', async ({ page }) => {
    await page.goto('./resources/templates/');
    for (const tpl of TEMPLATES) {
      await page.getByRole('button', { name: tpl.title }).first().click();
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
      expect(pdf).toContain('Roadmap to FDE - ');
      expect(pdf).not.toContain('**');
      if (process.env.PDF_DIR) await download.saveAs(`${process.env.PDF_DIR}/${download.suggestedFilename()}`);
    }
  });
});

test('TC-22: toggle keeps the filter, repeat anchors scroll, merged tool bookmarks resolve', async ({ page }) => {
  await page.goto('resources/tools/?item=tool-mcp');
  const filter = page.getByRole('searchbox', { name: 'Filter tools' });
  await expect(page.locator('[data-item-id="tool-mcp"]')).toBeFocused();
  await filter.fill('trace');
  await page.getByRole('button', { name: 'Azure', exact: true }).click();
  await expect(filter).toHaveValue('trace');
  await expect(page).not.toHaveURL(/item=/);

  await page.goto('roadmap/discover/');
  const link = page.locator('a[href$="#tools"]').first();
  await link.click();
  await expect(page.locator('#tools')).toBeInViewport();
  await page.evaluate(() => window.scrollTo(0, 0));
  await link.click();
  await expect(page.locator('#tools')).toBeInViewport();

  await page.goto('#/tools?item=tool-github-issues');
  await expect(page.locator('[data-item-id="tool-linear"]')).toBeFocused();
});
