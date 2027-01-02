import { readFileSync } from 'node:fs';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { STAGES } from '../../src/data/stages';
import { PRESALES_ARTIFACTS } from '../../src/data/presales';
import { LOADING_ROLES, PHASES, totals } from '../../src/data/resourceLoading';
import { TEMPLATES } from '../../src/data/templates';
import { STAGE_LEARNING } from '../../src/data/stageLearning';

test('roadmap explorer keeps a selected stage in the URL without completing a checkpoint', async ({ page }) => {
  await page.goto('./?stage=build');
  const explorer = page.getByRole('group', { name: 'Choose a roadmap stage' });
  await expect(explorer.getByRole('button', { name: 'Build' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('link', { name: 'Open the Build lesson' })).toHaveAttribute('href', '/roadmap/build/');
  await explorer.getByRole('button', { name: 'Operate' }).click();
  await expect(page).toHaveURL(/stage=run/);
  await expect(page.getByRole('button', { name: /My progress: 0\/30 done/ })).toBeVisible();
});

test('each stage exposes a task, example, rubric, and readable visual', async ({ page }) => {
  for (const stage of STAGES) {
    await page.goto(`./roadmap/${stage.slug}/`);
    await expect(page.locator('article header')).toContainText('Start here:');
    await expect(page.locator('#visual figure')).toBeVisible();
    await expect(page.locator('#visual li')).toHaveCount(stage.id === 'build' || stage.id === 'ship' ? 5 : 4);
    await expect(page.locator('#artifact')).toContainText('Download starter');
    await expect(page.locator('#artifact')).toContainText('Quality criteria');
    await expect(page.locator('#artifact')).toContainText('Download starter');
  }
});

test.describe('core learning without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the task, diagram, example, starter, and rubric are in prerendered HTML', async ({ page }) => {
    await page.goto('./roadmap/build/');
    await expect(page.locator('#visual')).toContainText('Request and trust boundaries');
    for (const text of ['Start here:', 'Completed synthetic example', 'Download starter', 'Quality criteria']) await expect(page.locator('main')).toContainText(text);
  });
});

test('optional toolkit is deep linked, searchable, and has nine complete artifacts', async ({ page }) => {
  expect(PRESALES_ARTIFACTS).toHaveLength(9);
  await page.goto('./resources/presales/#proof-of-value-charter');
  await expect(page.locator('#proof-of-value-charter')).toBeInViewport();
  for (const artifact of PRESALES_ARTIFACTS) {
    const section = page.locator(`#${artifact.id}`);
    for (const text of ['Download starter', 'Completed synthetic example', 'What good looks like', 'Common mistake']) await expect(section).toContainText(text);
    await expect(section.getByRole('link', { name: /Apply this in/ })).toHaveAttribute('href', new RegExp(`/roadmap/`));
  }
  await page.goto('./');
  await page.getByRole('button', { name: /Search/ }).first().click();
  await page.getByRole('textbox', { name: /Search/ }).fill('qualification brief');
  await expect(page.getByText('Qualification brief').first()).toBeVisible();
});

test('resource loading keeps customer hours out of the vendor total and downloads CSV', async ({ page }) => {
  // Independent of the page's own arithmetic: sum weeks x hours x FTE from the role data.
  const sum = (customer: boolean) =>
    LOADING_ROLES.filter((r) => (r.by === 'Customer') === customer)
      .reduce((total, r) => total + r.cells.reduce((s, [fte], i) => s + PHASES[i].weeks * 40 * fte, 0), 0);
  const [vendor, customer] = [Math.round(sum(false)), Math.round(sum(true))];
  expect(totals(40)).toMatchObject({ vendor, customer });

  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('./practice/#operating-model');
  await page.getByText(/^Roles \(/).click();
  await page.getByRole('link', { name: 'Resource loading by phase (synthetic example)' }).click();
  const section = page.locator('#resource-loading');
  await expect(section).toBeInViewport();
  await expect(section).toContainText('7 of 9');
  const all = section.getByRole('region', { name: 'Effort totals by phase' }).getByRole('row').last();
  await expect(all.getByRole('cell').nth(3)).toHaveText(String(vendor));
  await expect(all.getByRole('cell').nth(4)).toHaveText(String(customer));

  await section.getByLabel('Weekly hours per FTE (assumption)').fill('20');
  await expect(all.getByRole('cell').nth(3)).toHaveText(String(vendor / 2));
  await section.getByText('Build: 6 weeks').click();
  await expect(section.getByRole('region', { name: 'Build loading by role' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);

  for (const [name, file] of [['template', 'template'], ['example', 'synthetic-example']]) {
    const started = page.waitForEvent('download');
    await section.getByRole('button', { name: `Download ${name} (CSV)` }).press('Enter');
    const download = await started;
    expect(download.suggestedFilename()).toBe(`presales-resource-loading-${file}.csv`);
    const csv = readFileSync(await download.path(), 'utf8');
    expect(csv.split('\r\n')).toHaveLength(1 + PHASES.length * LOADING_ROLES.length);
    if (name === 'example') expect(csv).toContain('"Discover","FDE Lead","Delivery team","3","20","0.8","48"');
  }
});

test('control demo exposes identity, source, decision, limitation, and reset', async ({ page }) => {
  await page.goto('./example/');
  await page.getByLabel('Simulated account').selectOption('globex');
  await page.getByLabel('Seeded question').selectOption('Show me the SSO certificate steps');
  await expect(page.getByText('no permitted source').first()).toBeVisible();
  await page.getByLabel('Seeded question').selectOption('Can you reverse this charge and export a report?');
  await expect(page.getByText('Known limitation:')).toBeVisible();
  const strategies = page.locator('input[name="strategy"]');
  await strategies.last().check();
  await page.getByRole('button', { name: 'Reset demo' }).click();
  await expect(strategies.first()).toBeChecked();
  await expect(page.getByLabel('Question', { exact: true })).toHaveValue('How do I reset my password?');
});

test('calculator pauses estimates on incomplete input and can reset', async ({ page }) => {
  await page.goto('./resources/calculator/');
  await page.getByLabel('Monthly Tasks').fill('');
  await expect(page.getByRole('alert')).toContainText('Monthly Tasks');
  await expect(page.getByText('Theoretical Monthly Capacity Value')).toHaveCount(0);
  await page.getByRole('button', { name: 'Reset to sample' }).click();
  await expect(page.getByRole('alert')).toHaveCount(0);
  await expect(page.getByText('Theoretical Monthly Capacity Value')).toBeVisible();
  const table = page.getByRole('region', { name: 'Monthly cost range table' });
  await table.focus();
  await expect(table).toBeFocused();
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

test('human review and who-delivers sections open on a phone without sideways scroll', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  const sideways = () => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  await page.goto('./resources/governance/?item=human-review');
  const review = page.getByRole('region', { name: 'When human review stops working' });
  await expect(review.getByRole('list', { name: 'Six steps for human review' }).getByRole('listitem')).toHaveCount(6);
  await expect(review).toBeInViewport();
  await review.getByText('Read more: limits, testing and an example').click();
  await expect(review.getByText('not a real deployment')).toBeVisible();
  expect(await sideways()).toBeLessThanOrEqual(0);
  await page.goto('./resources/presales/');
  await page.getByRole('link', { name: 'Vendor, partner or your own team?' }).click();
  await expect(page.getByRole('heading', { name: 'Vendor, partner or your own team?' })).toBeInViewport();
  await page.getByText('Read more: who owns what, and what to agree first').click();
  await expect(page.getByText('Handover gate')).toBeVisible();
  expect(await sideways()).toBeLessThanOrEqual(0);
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

/** The text drawn in an uncompressed jsPDF file, without spaces (line wraps drop them). */
const squash = (value: string) => value.replace(/\s/g, '');
const drawnText = (pdf: string) => squash([...pdf.matchAll(/\(((?:\\.|[^\\)])*)\) Tj/g)].map((m) => m[1].replace(/\\(.)/g, '$1')).join(''));

async function downloadText(page: Page, button: Locator, filename: string) {
  // Separate steps and short limits, so a stall names the file and whether the click or the download hung.
  const started = page.waitForEvent('download', { timeout: 10_000 }).catch(() => null);
  await button.click({ timeout: 10_000 }).catch((error: Error) => { throw new Error(`${filename}: click failed. ${error.message}`); });
  const download = await started;
  if (!download) throw new Error(`${filename}: no download. Button says "${await button.textContent().catch(() => 'not found')}".`);
  expect(download.suggestedFilename()).toBe(filename);
  const pdf = readFileSync(await download.path(), 'latin1');
  expect(pdf.startsWith('%PDF-'), filename).toBe(true);
  if (process.env.PDF_DIR) await download.saveAs(`${process.env.PDF_DIR}/${filename}`);
  return drawnText(pdf);
}

function expectDocument(text: string, filename: string, kind: 'starter' | 'example', expected: string[]) {
  for (const value of [...expected, 'fde.upendrakumar.com']) expect(text, `${filename}: ${value}`).toContain(squash(value));
  for (const mark of ['**', '[]', '___', '~', '^']) expect(text, `${filename}: ${mark}`).not.toContain(mark);
  const starterOnly = ['Preparedby', 'Verified', 'Unknown', 'Reviewedby', 'Proceed'];
  for (const value of starterOnly) expect(text.includes(value), `${filename}: ${value}`).toBe(kind === 'starter');
  expect(text.includes('Syntheticexample'), filename).toBe(kind === 'example');
}

/** Field name of a starter line, or the answer of an example line. */
const fieldName = (line: string) => line.replace(/:?\s*(\[ \]|___)$/, '');
const lastLine = (value: string) => value.split('\n').at(-1) ?? '';

test('every pre-sales artifact downloads as a formatted PDF', async ({ page }) => {
  for (const artifact of PRESALES_ARTIFACTS) {
    // Reloaded for each artifact: Chromium drops downloads past about ten a second from one page.
    await page.goto('./resources/presales/');
    const section = page.locator(`#${artifact.id}`);
    for (const kind of ['starter', 'example'] as const) {
      const filename = `presales-${artifact.id}-${kind === 'starter' ? 'starter' : 'synthetic-example'}.pdf`;
      const text = await downloadText(page, section.getByRole('button', { name: `Download ${kind} (PDF)` }), filename);
      const last = lastLine(artifact[kind]);
      expectDocument(text, filename, kind, [
        artifact.title,
        artifact.reviewer,
        artifact.decision,
        kind === 'starter' ? fieldName(last) : last.slice(last.indexOf(': ') + 2),
        artifact.good.at(-1) ?? '',
        artifact.mistake,
      ]);
    }
  }
});

test('every stage artifact downloads as a formatted PDF', async ({ page }) => {
  for (const stage of STAGES) {
    await page.goto(`./roadmap/${stage.slug}/`);
    const model = STAGE_LEARNING[stage.id];
    for (const kind of ['starter', 'example'] as const) {
      const filename = `${stage.name.toLowerCase()}-${kind}.pdf`;
      const text = await downloadText(page, page.getByRole('button', { name: `Download ${kind} (PDF)` }), filename);
      expectDocument(text, filename, kind, [
        stage.name,
        model.decision,
        kind === 'starter' ? fieldName(lastLine(model.starter)) : model.example,
        model.rubric.at(-1) ?? '',
      ]);
    }
  }
});


test('the short stage layout moves text and drops none of it', async ({ page }) => {
  for (const stage of STAGES) {
    await page.goto(`./roadmap/${stage.slug}/`);
    const all = (await page.locator('article').textContent()) ?? '';
    const learning = STAGE_LEARNING[stage.id];
    const content = [
      learning.outcome, learning.relevance, learning.decision, learning.firstTask, learning.visualNote, stage.why, ...stage.completion, ...stage.coreSkills,
      ...TEMPLATES.filter((tpl) => tpl.stageIds.includes(stage.id)).flatMap((tpl) => [tpl.title, tpl.summary]),
      ...stage.actions.flatMap((a) => [a.title, a.detail]),
      ...stage.proofOfWork.flatMap((p) => [p.title, p.decision, ...p.evidence, p.reviewer, p.changes]),
      ...stage.traps.flatMap((t) => [t.trap, t.doInstead, t.consequence]),
    ];
    for (const text of content) expect(all, `${stage.slug}: ${text}`).toContain(text);
    // Decisions and warnings are read without opening anything.
    for (const text of [learning.decision, ...stage.proofOfWork.map((p) => p.changes), ...stage.traps.map((t) => t.consequence)]) {
      await expect(page.getByText(text).first()).toBeVisible();
    }
  }
});

test('every stage picture lights up in order, and stays still with motion off', async ({ page }) => {
  for (const stage of STAGES) {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(`./roadmap/${stage.slug}/`);
    const parts = page.locator('#visual [data-seq]');
    const names = () => parts.evaluateAll((els) => els.map((el) => getComputedStyle(el).animationName));
    const count = STAGE_LEARNING[stage.id].steps.length;
    await expect(parts).toHaveCount(count);
    await page.locator('#visual').evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await expect.poll(names, { message: stage.slug }).toEqual(Array(count).fill('lit'));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await names(), stage.slug).toEqual(Array(count).fill('none'));
  }
});

test('the worked example links to the Pre-sales Toolkit and names Azure services', async ({ page }) => {
  await page.goto('./example/');
  await expect(page.locator('main').getByRole('link', { name: 'Pre-sales Toolkit' })).toBeVisible();
  await expect(page.getByRole('region', { name: 'One way to build this on Azure' }).getByRole('row')).toHaveCount(7);
  await page.setViewportSize({ width: 320, height: 800 });
  const results = page.getByRole('region', { name: 'Thin slice results on synthetic cases' });
  expect(await results.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(1);
  const links = page.locator('main a[href*="learn.microsoft.com"], main a[href*="/resources/presales/"], main a[href*="/roadmap/"]');
  for (const link of await links.all()) expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(24);
});
