import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { COMPETENCIES, EVIDENCE_LEVELS, PATHWAYS, ROLES, need, type CompetencyId } from '../../src/data/path/model';
import { CREDENTIALS, INTERVIEWS, JOBS, PROJECTS } from '../../src/data/path/evidence';
import { PATH_QUESTIONS } from '../../src/data/path/questions';
import { PATH_KEY, assess, emptyPath, fromBackup, nextStep, sanitize, type PathState, ECOSYSTEMS } from '../../src/lib/path';
import { PAGES } from '../../src/routes/meta';

const PATH_ROUTES = PAGES.filter((p) => p.path.startsWith('/path/')).map((p) => `.${p.path}`);
const state = (over: Partial<PathState> = {}): PathState => ({ ...emptyPath(), ...over });
const ratings = (level: number) => Object.fromEntries(COMPETENCIES.map((c) => [c.id, level]));
const open = async (page: Page, route: string) => {
  await page.goto(route);
  await expect(page.locator('h1')).toBeVisible();
};
const openAll = (page: Page) => page.locator('main details').evaluateAll((els) => els.forEach((e) => ((e as HTMLDetailsElement).open = true)));
const errorsOf = (page: Page) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  return errors;
};
/** One level choice; '' is Not assessed. */
const level = (page: Page, name: string, value: string) => page.getByRole('group', { name: `${name}: your level`, includeHidden: true }).locator(`input[value="${value}"]`);
const rate = async (page: Page, name: string, value: string) => {
  const choice = level(page, name, value);
  if (!(await choice.isVisible())) await page.locator('summary', { hasText: name }).first().click();
  await choice.check();
};

test.describe('Your path: rules', () => {
  test('F11: ids are unique and every reference resolves', () => {
    const competencies = COMPETENCIES.map((c) => c.id);
    expect(competencies).toHaveLength(16);
    for (const list of [competencies, PATHWAYS.map((p) => p.id), ROLES.map((r) => r.id), PROJECTS.map((p) => p.id), INTERVIEWS.map((i) => i.id), CREDENTIALS.map((c) => c.id)]) {
      expect(new Set(list).size).toBe(list.length);
    }
    for (const p of PATHWAYS) {
      for (const [id] of [...p.essential, ...p.recommended]) expect(competencies).toContain(id);
      for (const id of p.credentials) expect(CREDENTIALS.map((c) => c.id), id).toContain(id);
    }
    for (const r of ROLES) {
      for (const id of [...r.strengths, ...r.gaps]) expect(competencies).toContain(id);
      for (const id of r.projects) expect(PROJECTS.map((p) => p.id)).toContain(id);
      for (const id of r.pathways) expect(PATHWAYS.map((p) => p.id)).toContain(id);
      for (const id of r.interviews) expect(INTERVIEWS.map((i) => i.id)).toContain(id);
    }
    for (const c of COMPETENCIES) for (const id of c.prerequisites) expect(competencies).toContain(id);
  });

  test('F08: a customer success manager starts with discovery, code and APIs to develop', () => {
    expect(ROLES.find((r) => r.id === 'csm')!.gaps).toEqual(expect.arrayContaining(['discovery', 'programming', 'apis', 'ai']));
  });

  test('every engineering pathway needs the fundamentals, and agents stay role-dependent', () => {
    const baseline: CompetencyId[] = ['programming', 'software', 'apis', 'security', 'deployment', 'reliability', 'ai', 'evaluation', 'discovery', 'outcomes', 'communication'];
    for (const p of PATHWAYS.filter((x) => !x.adjacent)) {
      for (const id of baseline) expect(['Essential', 'Baseline'], `${p.id} ${id}`).toContain(need(p, id).label);
      expect(need(p, 'security').level, p.id).toBe(3);
      expect(['Recommended', 'Not listed'], p.id).toContain(need(p, 'agents').label);
    }
  });

  test('prerequisites come first in the model and in every role', () => {
    const position = (id: CompetencyId) => COMPETENCIES.findIndex((c) => c.id === id);
    for (const c of COMPETENCIES) {
      for (const p of c.prerequisites) expect(position(p), c.id).toBeLessThan(position(c.id));
      expect(PROJECTS.map((p) => p.id)).toContain(c.project);
    }
    for (const r of ROLES) {
      r.gaps.forEach((id, i) => {
        for (const p of COMPETENCIES[position(id)].prerequisites) expect([...r.strengths, ...r.gaps.slice(0, i)], `${r.id}: ${id} needs ${p}`).toContain(p);
      });
    }
  });

  test('next step: prerequisite, gap, rating, evidence, then a posting', () => {
    expect(nextStep(state())).toMatchObject({ kind: 'assess', id: 'programming' });
    expect(nextStep(state({ role: 'swe' }))).toMatchObject({ kind: 'assess', id: 'discovery' });
    expect(nextStep(state({ ratings: { evaluation: 1, programming: 1 } }))).toMatchObject({ kind: 'gap', id: 'programming' });
    // An unrated prerequisite is mentioned, not treated as a weakness.
    expect(nextStep(state({ ratings: { evaluation: 1 } }))).toMatchObject({ kind: 'gap', id: 'evaluation', unrated: ['ai'] });
    // A strategist only needs a little code, but AI builds on it.
    expect(nextStep(state({ pathway: 'strategist', ratings: { ai: 1, programming: 0 } }))).toMatchObject({ kind: 'gap', id: 'programming', unlocks: 'ai' });
    // A programme manager's list leaves out software engineering, which architecture builds on.
    expect(nextStep(state({ pathway: 'tpm', ratings: { architecture: 1, software: 0, programming: 1 } }))).toMatchObject({ id: 'software', unlocks: 'architecture' });
    expect(nextStep(state({ ratings: { programming: 4 } }))).toMatchObject({ kind: 'assess' });
    expect(nextStep(state({ ratings: ratings(3) }))).toMatchObject({ kind: 'evidence', id: 'programming' });
    expect(nextStep(state({ ratings: ratings(3), evidence: ratings(2) }))).toMatchObject({ kind: 'compare' });
    expect(nextStep(state({ ratings: { programming: 1 }, done: PROJECTS[0].acceptance.map((_, i) => `P01-${i + 1}`) })).projectDone).toBe(true);
  });

  test('counts separate rated from relevant, and optional ratings do not count', () => {
    const domain = assess(state({ pathway: 'domain', ratings: { agents: 4, programming: 0 } }));
    expect(domain.relevant).toEqual({ rated: 1, total: COMPETENCIES.length - 1 });
    expect(domain.essentials.rated).toBe(1);
  });

  test('a backup with missing or impossible answers is refused; a good one from before this change is kept', () => {
    const good = { ...emptyPath(), ratings: { programming: 0, data: 2 }, evidence: { data: 3 }, done: ['P01-1', 'P06-3'] };
    expect(fromBackup(good)).toEqual(good);
    expect(fromBackup({ version: 1, completedProofIds: [], path: good })).toEqual(good);
    for (const bad of [{ version: 1 }, { ...good, ratings: { programming: 9 } }, { ...good, evidence: { data: '3' } }, { ...good, ratings: null }, { ...good, done: 'P01-1' }, { ...good, version: 2 }, [], null, 'x']) {
      expect(fromBackup(bad), JSON.stringify(bad)).toBeNull();
    }
  });

  test('saved ticks keep their meaning: the first three criteria never move', () => {
    expect(PROJECTS.map((p) => p.acceptance.slice(0, 3))).toEqual([
      ['Invalid records are rejected with a clear reason', 'Repeating a request does not duplicate an order', 'Automated tests cover timeout and bad input'],
      ['Output matches a schema or is rejected', 'An evaluation reports errors by field', 'Uncertain cases go to a person'],
      ['A user never retrieves a forbidden document', 'Every answer cites a source or says it does not know', 'Injection attempts in documents are tested'],
      ['No state change happens without approval', 'Tools reject calls outside the user’s rights', 'Every action is in the audit log'],
      ['A quality regression fails the pipeline', 'Latency, errors and cost are visible', 'A rollback has been rehearsed'],
      ['The success measure was written before building', 'One rejected alternative is explained', 'Someone else followed your runbook'],
    ]);
  });

  test('F09: areas already met are left out of the plan', () => {
    const result = assess(state({ ratings: { architecture: 4, programming: 1 } }));
    const planned = [...result.essentialGaps, ...result.recommendedGaps].map(([id]) => id);
    expect(planned).toEqual(['programming']);
  });

  test('F10: data depth is essential for the data pathway only', () => {
    expect(assess(state({ pathway: 'data', ratings: { data: 2 } })).essentialGaps.map(([id]) => id)).toContain('data');
    expect(assess(state({ pathway: 'application', ratings: { data: 2 } })).essentialGaps).toEqual([]);
  });

  test('F12: an unanswered competency is not scored as zero', () => {
    const result = assess(state({ hours: 10 }));
    expect(result.readiness).toBe('not-assessed');
    expect(result.hours).toBe(0);
    expect(result.essentialGaps).toEqual([]);
  });

  test('F13: strengths elsewhere never cancel a mandatory gap', () => {
    const result = assess(state({ ratings: { ...ratings(4), programming: 2 }, evidence: ratings(2) }));
    expect(result.readiness).toBe('developing');
    expect(result.mandatoryOpen.map(([id]) => id)).toEqual(['programming']);
    const missing = { ...ratings(4) };
    delete missing.security;
    expect(assess(state({ ratings: missing, evidence: ratings(2) })).readiness).toBe('exploring');
  });

  test('readiness needs documented work, not confidence alone', () => {
    expect(assess(state({ ratings: ratings(4) })).readiness).toBe('evidence');
    expect(assess(state({ ratings: ratings(4), evidence: ratings(2) })).readiness).toBe('compare');
  });

  test('F16: estimates follow weekly hours', () => {
    const at = (hours: number) => assess(state({ hours, ratings: { programming: 0 } }));
    expect(at(10)).toMatchObject({ hours: 80, weeks: 8 });
    expect(at(20).weeks).toBe(4);
  });

  test('F29: stored state is cleaned, and cleaning twice changes nothing', () => {
    const dirty = { version: 1, role: 'wizard', pathway: 'nope', hours: 999, ecosystem: 'X', ratings: { programming: 9, data: 2, fake: 1 }, evidence: null, done: ['P01-1', 'P01-1', 'P99-1'] };
    const clean = sanitize(dirty)!;
    expect(clean).toEqual({ ...emptyPath(), ratings: { data: 2 }, done: ['P01-1'] });
    expect(sanitize(clean)).toEqual(clean);
    expect(sanitize({ version: 2 })).toBeNull();
    expect(sanitize(null)).toBeNull();
  });

  test('F18/F19: unverified entries claim no details, and postings carry a status', () => {
    for (const c of CREDENTIALS.filter((x) => !x.verified)) expect(c.facts, c.id).toEqual([]);
    for (const c of CREDENTIALS) expect(c.url).toMatch(/^https:\/\//);
    for (const j of JOBS) {
      expect(j.status).toBeTruthy();
      if (j.status !== 'Open when checked') expect(j.mandatory, j.employer).toEqual([]);
      else expect(j.url).toMatch(/^https:\/\//);
    }
  });

  test('F20: every project states its criteria, tests and security', () => {
    for (const p of PROJECTS) {
      expect(p.acceptance.length, p.id).toBeGreaterThanOrEqual(3);
      for (const text of [p.problem, p.context, p.tests, p.security, p.rubric, p.deliverables, p.mistakes, p.effort]) expect(text).toBeTruthy();
    }
  });
});

test.describe('Your path: in the browser', () => {
  test('F01-F03: home, navigation and roadmap still work without errors', async ({ page }) => {
    const errors = errorsOf(page);
    await open(page, './');
    for (const name of ['Roadmap', 'Your path', 'Worked example', 'Resources', 'About']) {
      const phone = page.viewportSize()!.width < 768;
      if (phone) await page.getByRole('button', { name: 'Open menu' }).click();
      await page.getByRole('navigation', { name: phone ? 'Menu' : 'Main navigation', exact: true }).getByRole('link', { name, exact: true }).click();
      await expect(page.locator('h1')).toBeVisible();
    }
    expect(errors).toEqual([]);
  });

  test('F06/F35: all fifteen roles, by direct address and back and forward', async ({ page }) => {
    await open(page, './path/roles/');
    await expect(page.locator('main details')).toHaveCount(15);
    await page.getByRole('navigation', { name: 'Your path pages' }).getByRole('link', { name: 'Certifications' }).click();
    await expect(page.locator('h1')).toHaveText('Certifications');
    await page.goBack();
    await expect(page.locator('h1')).toHaveText('Start from your role');
    await page.goForward();
    await expect(page.locator('h1')).toHaveText('Certifications');
  });

  test('F07/F14/F15/F16/F22: a project manager without code gets gaps, keeps them and changes goal', async ({ page }) => {
    await open(page, './path/assess/');
    await page.getByLabel('Current role').selectOption('pm');
    await page.getByLabel('Study hours a week').fill('10');
    await rate(page, 'Programming', '0');
    await rate(page, 'Communication', '4');
    const result = page.locator('section[aria-labelledby="result-h"]');
    await expect(result).toContainText('Exploring');
    await expect(result.locator('h3:has-text("Essentials still open") + ul')).toContainText('Programming');
    await expect(page.locator('section[aria-labelledby="plan-h"]')).toContainText('80 hours');
    await expect(page.locator('section[aria-labelledby="plan-h"]')).toContainText('8 weeks');
    await page.reload();
    await expect(page.locator('[data-item-id="comp-programming"] summary')).toContainText('Programming You: level 0');
    await expect(page.getByLabel('Current role')).toHaveValue('pm');
    await page.getByLabel('Target pathway').selectOption('strategist');
    await page.locator('summary', { hasText: 'Programming' }).click();
    await expect(level(page, 'Programming', '0')).toBeChecked();
  });

  for (const [device, width, height] of [['desktop', 1440, 900], ['phone', 390, 844]] as const) {
    test(`${device}: role, rating, next step, project, evidence and back`, async ({ page }) => {
      const errors = errorsOf(page);
      const failed: string[] = [];
      page.on('response', (r) => { if (r.status() >= 400) failed.push(r.url()); });
      await page.setViewportSize({ width, height });
      const saved = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), PATH_KEY);
      const next = page.getByTestId('next-step');

      await open(page, './path/');
      await page.getByRole('list', { name: 'The path in seven steps' }).getByRole('link', { name: 'Your role' }).click();
      await page.locator('[data-item-id="role-ba"] summary').click();
      expect(await saved()).toBeNull();
      await page.getByRole('link', { name: 'Assess yourself from this role' }).click();
      await expect(page.getByLabel('Current role')).toHaveValue('ba');
      await expect(next).toContainText('Rate Programming.');
      await expect(page.locator('section[aria-labelledby="result-h"]')).toContainText('Not assessed yet');

      // Opening an entry rates nothing; level 0 is an answer, Not assessed is not.
      await next.getByRole('link', { name: 'Rate Programming' }).click();
      await expect(page.locator('[data-item-id="comp-programming"]')).toHaveAttribute('open', '');
      await expect(level(page, 'Programming', '')).toBeChecked();
      expect((await saved()).ratings).toEqual({});
      await level(page, 'Programming', '0').check();
      await expect(next).toContainText('Work on Programming.');
      await expect(page.locator('section[aria-labelledby="result-h"]')).toContainText('This is a partial result.');
      await level(page, 'Programming', '').check();
      expect((await saved()).ratings).toEqual({});
      await level(page, 'Programming', '0').check();

      await next.getByRole('link', { name: 'Open P01 API integration' }).click();
      const project = page.locator('[data-item-id="P01"]');
      await expect(project).toHaveAttribute('open', '');
      await project.getByRole('link', { name: 'Programming', exact: true }).click();
      // Evidence is asked for once the level is reached, and saved evidence stays visible after that.
      await expect(page.getByLabel('Programming: your evidence')).toHaveCount(0);
      await level(page, 'Programming', '3').check();
      await page.getByLabel('Programming: your evidence').selectOption({ label: EVIDENCE_LEVELS[2] });
      await level(page, 'Programming', '0').check();
      await page.reload();
      await expect(page.getByLabel('Programming: your evidence')).toHaveValue('2');
      await expect(level(page, 'Programming', '0')).toBeChecked();
      await page.goBack();
      await expect(page.locator('h1')).toHaveText('Projects and evidence');

      // Another pathway keeps the answers and changes what is asked for.
      await open(page, './path/?item=path-domain');
      await page.locator('[data-item-id="path-domain"]').getByRole('link', { name: 'Assess yourself for this pathway' }).click();
      await expect(page.getByLabel('Target pathway')).toHaveValue('domain');
      expect(await saved()).toMatchObject({ role: 'ba', pathway: 'domain', ratings: { programming: 0 }, evidence: { programming: 2 } });
      await expect(page.locator('[data-item-id="comp-security"] summary')).toContainText('You: not assessed · Essential · needs level 3');
      await expect(page.locator('[data-item-id="comp-software"] summary')).toContainText('Baseline · needs level 2');
      expect(errors).toEqual([]);
      expect(failed).toEqual([]);
    });
  }

  test('rating walks through the essentials, then the recommended skills, and says how far you are', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await open(page, './path/assess/');
    const entry = (id: string) => page.locator(`[data-item-id="comp-${id}"]`);
    const essentials = COMPETENCIES.filter((c) => PATHWAYS[0].essential.some(([id]) => id === c.id));
    const recommended = COMPETENCIES.filter((c) => PATHWAYS[0].recommended.some(([id]) => id === c.id));
    // Starting from the second skill, the first one is still offered before any recommended skill.
    const route = [...essentials.slice(1), essentials[0], recommended[0]];
    await entry(route[0].id).locator('summary').click();
    for (const [i, c] of route.slice(0, -1).entries()) {
      await level(page, c.name, '2').check();
      await expect(entry(c.id)).toContainText(`${i + 1} of ${essentials.length} essentials rated`);
      if (i === 0) await expect(page.locator('section[aria-labelledby="result-h"]').getByRole('status')).toContainText(`So far, from 1 of ${essentials.length} essentials`);
      await entry(c.id).getByRole('link', { name: `Next skill: ${route[i + 1].name}` }).click();
      await expect(entry(route[i + 1].id)).toBeFocused();
      await expect(entry(route[i + 1].id)).toHaveAttribute('open', '');
      await expect(entry(c.id)).not.toHaveAttribute('open', '');
    }
    await expect(page.getByText('So far, from')).toHaveCount(0);
    await entry(recommended[0].id).getByRole('link', { name: 'See my result' }).click();
    await expect(page.locator('#result-h')).toBeInViewport();
  });

  test('journey tiles reach their section, clear of the header', async ({ page }) => {
    for (const [label, id] of [['Your goal', 'matrix-h'], ['Assess', 'rate-h'], ['Plan', 'plan-h'], ['Evidence', 'evidence-h'], ['Readiness', 'result-h']]) {
      await open(page, './path/');
      await page.getByRole('list', { name: 'The path in seven steps' }).getByRole('link', { name: label }).click();
      const top = () => page.locator(`#${id}`).evaluate((e) => e.getBoundingClientRect().top);
      await expect.poll(top, { message: label }).toBeLessThan(500);
      const header = await page.locator('header').first().evaluate((e) => e.getBoundingClientRect().bottom);
      expect(await top(), label).toBeGreaterThanOrEqual(header - 1);
    }
  });

  test('a well-formed file that is not a real backup changes nothing, in either place', async ({ page }) => {
    await open(page, './path/assess/');
    await rate(page, 'Programming', '1');
    const before = await page.evaluate(() => JSON.stringify(localStorage));
    const file = (value: unknown) => ({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(value)) });
    await page.getByLabel('Restore a backup').setInputFiles(file({ version: 1 }));
    await expect(page.getByText('Nothing changed.')).toBeVisible();
    await page.getByRole('button', { name: /My progress:/ }).click();
    await page.getByRole('dialog').locator('input[type="file"]').setInputFiles(file({ version: 1, theme: 'light', stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null, path: { version: 1, ratings: { programming: 77 }, evidence: {}, done: [] } }));
    await expect(page.getByRole('dialog')).toContainText('Nothing changed.');
    expect(await page.evaluate(() => JSON.stringify(localStorage))).toBe(before);
  });

  test('after a reset no pathway is marked as yours', async ({ page }) => {
    await open(page, './path/assess/');
    await rate(page, 'Programming', '1');
    await page.getByRole('button', { name: 'Reset answers' }).click();
    await page.getByRole('button', { name: 'Yes, delete my answers' }).click();
    await open(page, './path/');
    await expect(page.getByRole('region', { name: 'Competencies by pathway' }).getByText('Saved goal')).toHaveCount(0);
  });

  test('study hours changed in another tab show in this one', async ({ page, context }) => {
    await page.goto('./path/assess/');
    const other = await context.newPage();
    await other.goto('./path/assess/');
    await page.getByLabel('Study hours a week').fill('5');
    await expect(other.getByLabel('Study hours a week')).toHaveValue('5');
    await other.getByLabel('Study hours a week').fill('20');
    await expect(page.getByLabel('Study hours a week')).toHaveValue('20');
  });

  test('F17/F33: bad hours and a bad backup file are refused', async ({ page }) => {
    await open(page, './path/assess/');
    await rate(page, 'Programming', '1');
    await page.getByLabel('Study hours a week').fill('90');
    await expect(page.getByLabel('Study hours a week')).toHaveAttribute('aria-invalid', 'true');
    await page.getByLabel('Restore a backup').setInputFiles({ name: 'x.json', mimeType: 'application/json', buffer: Buffer.from('not json') });
    await expect(page.getByText('Nothing changed.')).toBeVisible();
    await expect(level(page, 'Programming', '1')).toBeChecked();
  });

  test('F30/F31: backup, confirmed reset and restore leave roadmap progress alone', async ({ page }) => {
    const progress = JSON.stringify({ version: 1, theme: 'light', stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null });
    await page.addInitScript((v) => { if (!localStorage.getItem('fde_map_state_v1')) localStorage.setItem('fde_map_state_v1', v); }, progress);
    await open(page, './path/assess/');
    await rate(page, 'Programming', '2');
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup' }).click()]);
    const file = readFileSync(await download.path(), 'utf8');
    expect(JSON.parse(file).ratings.programming).toBe(2);
    await page.getByRole('button', { name: 'Reset answers' }).click();
    await page.getByRole('button', { name: 'Keep them' }).click();
    await expect(level(page, 'Programming', '2')).toBeChecked();
    await page.getByRole('button', { name: 'Reset answers' }).click();
    await page.getByRole('button', { name: 'Yes, delete my answers' }).click();
    await expect(level(page, 'Programming', '')).toBeChecked();
    await page.getByLabel('Restore a backup').setInputFiles({ name: 'b.json', mimeType: 'application/json', buffer: Buffer.from(file) });
    await expect(level(page, 'Programming', '2')).toBeChecked();
    expect(await page.evaluate(() => localStorage.getItem('fde_map_state_v1'))).toBe(progress);
  });

  test('My progress backup holds Your path answers, and each restore accepts it', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await open(page, './path/assess/');
    await rate(page, 'Programming', '2');
    await page.getByLabel('Study hours a week').fill('7');
    await page.getByRole('button', { name: /My progress:/ }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toContainText(`1 of ${COMPETENCIES.length} skills rated`);
    const [download] = await Promise.all([page.waitForEvent('download'), dialog.getByRole('button', { name: 'Save backup' }).click()]);
    const file = { name: 'b.json', mimeType: 'application/json', buffer: readFileSync(await download.path()) };
    expect(JSON.parse(file.buffer.toString()).path.ratings.programming).toBe(2);
    await page.getByRole('button', { name: 'Close my progress' }).click();
    await page.getByRole('button', { name: 'Reset answers' }).click();
    await page.getByRole('button', { name: 'Yes, delete my answers' }).click();

    await page.getByRole('button', { name: /My progress:/ }).click();
    await dialog.locator('input[type="file"]').setInputFiles(file);
    await expect(dialog).toContainText('Backup restored.');
    await page.getByRole('button', { name: 'Close my progress' }).click();
    await expect(level(page, 'Programming', '2')).toBeChecked();
    await expect(page.getByLabel('Study hours a week')).toHaveValue('7');
    expect(await page.evaluate(() => localStorage.getItem('fde_map_state_v1'))).not.toContain('"path"');

    await page.getByLabel('Restore a backup').setInputFiles(file);
    await expect(page.getByText('Answers restored.')).toBeVisible();
    await expect(level(page, 'Programming', '2')).toBeChecked();
    const bare = { ...file, buffer: Buffer.from(JSON.stringify({ version: 1, completedProofIds: [] })) };
    await page.getByLabel('Restore a backup').setInputFiles(bare);
    await expect(page.getByText('Nothing changed.')).toBeVisible();
    await expect(level(page, 'Programming', '2')).toBeChecked();
  });

  test('Resources links to the Your path pages', async ({ page }) => {
    await open(page, './resources/');
    await page.getByRole('region', { name: 'Also in Your path' }).getByRole('link', { name: /Certifications/ }).click();
    await expect(page).toHaveURL(/path\/credentials/);
  });

  test('F28: corrupted and blocked storage do not break the page', async ({ page }) => {
    const errors = errorsOf(page);
    await page.addInitScript((k) => { if (!sessionStorage.getItem('x')) { localStorage.setItem(k, '{broken'); sessionStorage.setItem('x', '1'); } }, PATH_KEY);
    await open(page, './path/assess/');
    await expect(page.getByLabel('Current role')).toHaveValue('');
    expect(await page.evaluate((k) => localStorage.getItem(`${k}_unreadable`), PATH_KEY)).toBe('{broken');
    await page.addInitScript(() => { Storage.prototype.setItem = () => { throw new Error('blocked'); }; });
    await page.reload();
    await rate(page, 'Programming', '1');
    await expect(page.getByText('could not save your answers')).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('F18/F21: certifications show verification, and project ticks export', async ({ page }) => {
    await open(page, './path/credentials/');
    await openAll(page);
    await expect(page.locator('[data-item-id="cred-pmi-cpmai"]')).toContainText('160 minutes');
    await expect(page.locator('[data-item-id="cred-databricks-genai"]')).toContainText('Valid 2 years');
    await open(page, './path/projects/');
    await openAll(page);
    await page.getByLabel(PROJECTS[0].acceptance[0]).check();
    await expect(page.locator('[data-item-id="P01"] summary')).toContainText(`1 of ${PROJECTS[0].acceptance.length} self-checks ticked`);
    const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export my portfolio' }).click()]);
    expect(readFileSync(await download.path(), 'utf8')).toContain(`- [x] ${PROJECTS[0].acceptance[0]}`);
  });

  test('F23/F24/F25: search opens a role by keyboard and says when nothing matches', async ({ page }) => {
    await open(page, './');
    // The page is prerendered, so the shortcut is retried until the app is listening.
    await expect(async () => {
      await page.keyboard.press('Control+k');
      await expect(page.getByLabel('Search the site')).toBeVisible({ timeout: 500 });
    }).toPass();
    await page.getByLabel('Search the site').fill('Customer Success Manager');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/path\/roles\/\?item=role-csm$/);
    await expect(page.locator('[data-item-id="role-csm"]')).toHaveAttribute('open', '');
    await page.keyboard.press('Control+k');
    await page.getByLabel('Search the site').fill('zzzzqqq');
    await expect(page.getByRole('dialog')).toContainText('Nothing matched');
  });

  test('F27: reduced motion still shows every step', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, './path/');
    for (const label of ['Your role', 'Readiness']) await expect(page.getByRole('list', { name: 'The path in seven steps' }).getByText(label, { exact: true })).toBeVisible();
  });

  test('F32: every internal link on the new pages is a real page', async ({ page }) => {
    const known = new Set(PAGES.map((p) => p.path));
    for (const route of PATH_ROUTES) {
      await open(page, route);
      await openAll(page);
      for (const href of await page.locator('a[href^="/"]').evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).pathname))) {
        expect(known.has(href.endsWith('/') ? href : `${href}/`), `${route} → ${href}`).toBe(true);
      }
    }
  });

  test('F34: nothing is sent to another origin', async ({ page }) => {
    const outside: string[] = [];
    await open(page, './path/assess/');
    const own = new URL(page.url()).origin;
    page.on('request', (r) => { if (/^https?:/.test(r.url()) && new URL(r.url()).origin !== own) outside.push(r.url()); });
    await rate(page, 'Programming', '1');
    await page.getByLabel('Study hours a week').fill('5');
    for (const route of PATH_ROUTES) await open(page, route);
    expect(outside).toEqual([]);
  });

  for (const theme of ['light', 'dark']) {
    test(`F26: ${theme} theme has no axe violations on the new pages`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem('fde_map_state_v1', JSON.stringify({ version: 1, theme: t, stackLens: 'vendor-neutral', completedProofIds: [], completedLabIds: [], diagnosticScores: null })), theme);
      for (const route of PATH_ROUTES) {
        await open(page, route);
        await openAll(page);
        const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
        expect(violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`), route).toEqual([]);
      }
    });
  }

  for (const [device, width, height] of [['small Android', 360, 780], ['iPhone', 390, 844], ['large phone', 430, 932], ['tablet', 768, 1024], ['laptop', 1024, 768], ['desktop', 1280, 800], ['wide', 1440, 900], ['full HD', 1920, 1080]] as const) {
    test(`F36: ${device} ${width}px has no sideways scroll on the new pages`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      for (const route of PATH_ROUTES) {
        await open(page, route);
        await openAll(page);
        expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), route).toBeLessThanOrEqual(0);
      }
    });
  }

  test('every listed ecosystem has its own practice suggestion', async ({ page }) => {
    await open(page, './path/assess/');
    const select = page.getByLabel('Preferred ecosystem');
    const seen = new Set<string>();
    for (const value of ECOSYSTEMS.slice(1)) {
      await select.selectOption(value);
      seen.add(await page.locator('p', { hasText: 'Practise the same skills' }).innerText());
    }
    expect(seen.size).toBe(ECOSYSTEMS.length - 1);
  });

  test('pathway table shows only the differences and marks the saved pathway', async ({ page }) => {
    await open(page, './path/');
    const table = page.getByRole('region', { name: 'Competencies by pathway' });
    await expect(table.locator('th[scope="row"]')).toHaveCount(9);
    await expect(page.getByRole('list', { name: 'Every pathway needs' }).getByRole('listitem')).toHaveCount(6);
    await expect(table.getByText('Saved goal')).toHaveCount(0);
    await page.getByRole('button', { name: 'Show all 16 competencies' }).click();
    await expect(table.locator('th[scope="row"]')).toHaveCount(16);
    await expect(table.getByTitle('Programming for Data-focused FDE: Essential')).toBeVisible();
    await page.getByRole('button', { name: 'Show differences only (9)' }).click();
    await expect(table.locator('th[scope="row"]')).toHaveCount(9);
    await table.getByRole('link', { name: 'Data-focused FDE: read more' }).click();
    await expect(page.locator('[data-item-id="path-data"]')).toHaveAttribute('open', '');
    await page.getByRole('link', { name: 'Rate yourself on these' }).click();
    await page.getByLabel('Target pathway').selectOption('cloud');
    await open(page, './path/');
    await expect(table.getByRole('columnheader', { name: /Cloud/ })).toContainText('Saved goal');
  });

  test('phone: with all 16 rows open the pathway names stay in view', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, './path/');
    await page.getByRole('button', { name: 'Show all 16 competencies' }).click();
    const gap = await page.getByRole('region', { name: 'Competencies by pathway' }).evaluate((box) => {
      box.scrollTop = box.scrollHeight;
      return { names: box.querySelector('thead')!.getBoundingClientRect().top - box.getBoundingClientRect().top, spare: innerHeight - box.getBoundingClientRect().height, scrolled: box.scrollTop };
    });
    expect(gap.scrolled).toBeGreaterThan(0);
    expect(Math.abs(gap.names)).toBeLessThanOrEqual(2);
    expect(gap.spare).toBeGreaterThanOrEqual(90);
  });

  test('phone width: a pathway link is named by what it shows', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    await open(page, './path/');
    await expect(page.getByRole('link', { name: /^App\b.*Application-focused FDE: read more$/ })).toBeVisible();
  });

  test('phone width: no table is cut off', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 800 });
    for (const path of ['./path/', './path/credentials/', './path/jobs/']) {
      await open(page, path);
      const hidden = await page.locator('[role="region"]:has(table)').evaluateAll((boxes) => boxes.filter((b) => b.scrollWidth > b.clientWidth).map((b) => b.getAttribute('aria-label')));
      expect(hidden, path).toEqual([]);
    }
  });

  test('/path/ opens Question 1 by default, toggles Expand all, and exposes h3 subheadings', async ({ page }) => {
    await open(page, './path/');
    await expect(page.locator('[data-item-id="path-question-1"]')).toHaveAttribute('open', '');
    await expect(page.locator('[data-item-id="path-question-2"]')).not.toHaveAttribute('open', '');

    await page.getByRole('button', { name: 'Expand all' }).click();
    for (let i = 1; i <= PATH_QUESTIONS.length; i++) {
      await expect(page.locator(`[data-item-id="path-question-${i}"]`)).toHaveAttribute('open', '');
    }
    await page.getByRole('button', { name: 'Collapse all' }).click();
    for (let i = 1; i <= PATH_QUESTIONS.length; i++) {
      await expect(page.locator(`[data-item-id="path-question-${i}"]`)).not.toHaveAttribute('open', '');
    }

    for (const heading of ['Five FDE pathways', 'Four adjacent roles', 'Illustrative ownership by activity', 'How ownership often differs by organisation']) {
      await expect(page.getByRole('heading', { level: 3, name: heading })).toBeVisible();
    }
  });

  test('prerendered /path/ HTML includes BreadcrumbList and FAQPage JSON-LD', () => {
    const html = readFileSync('dist/path/index.html', 'utf8');
    const matches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
    expect(matches.length).toBe(2);
    const schemas = matches.map((m) => JSON.parse(m[1]));
    expect(schemas.find((s) => s['@type'] === 'BreadcrumbList')).toBeTruthy();
    const faq = schemas.find((s) => s['@type'] === 'FAQPage');
    expect(faq?.mainEntity).toHaveLength(PATH_QUESTIONS.length);
  });
});
