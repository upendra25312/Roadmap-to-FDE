import { expect, test, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';

const ALLOWED = new Set(
  readFileSync(new URL('./link-allowlist.txt', import.meta.url), 'utf8').split(/\s+/).filter(Boolean)
);
const ROUTES = ['', '#/failures', '#/governance', '#/tools', '#/templates', '#/market'];
const STAGES = ['hear', 'prototype', 'build', 'ship', 'run'];

async function seed(page: Page, lens: 'azure' | 'vendor-neutral', theme: 'dark' | 'light' = 'dark', proof: string[] = []) {
  await page.addInitScript(
    (state) => {
      if (!localStorage.getItem('fde_map_state_v1')) localStorage.setItem('fde_map_state_v1', state);
    },
    JSON.stringify({ version: 1, theme, stackLens: lens, completedProofIds: proof, completedLabIds: [], diagnosticScores: null })
  );
}

const open = async (page: Page, route: string) => {
  await page.goto(`./${route}`);
  await expect(page.locator('h1')).toBeVisible();
};

test('AZ-01: switching lens announces it and reveals the Azure layer everywhere', async ({ page }) => {
  await open(page, '');
  await expect(page.getByText('Practice & Validate')).toHaveCount(0);
  await expect(page.getByRole('region', { name: 'Azure field gotchas' })).toHaveCount(0);
  await page.getByRole('button', { name: 'Azure Enterprise' }).click();
  await expect(page.locator('[aria-live="polite"]').first()).toContainText('Stack lens switched to Azure Enterprise');
  await expect(page.getByText('Updated for Dec 2026 Microsoft naming').first()).toBeVisible();

  const gotchas = page.getByRole('region', { name: 'Azure field gotchas' });
  for (const title of ['Global Standard', 'permission drift', 'Spotlighting', 'private-endpoint voice', 'No trace data found']) {
    await expect(gotchas).toContainText(title);
  }

  for (const stage of STAGES) {
    await page.goto(`./#/?stage=${stage}`);
    const drawer = page.getByRole('dialog');
    await expect(drawer.getByRole('heading', { name: 'Week-1 Core' })).toBeVisible();
    await expect(drawer.getByRole('heading', { name: 'Enterprise Scale-Out' })).toBeVisible();
    await drawer.getByText('Practice & Validate (Hands-On Labs & Credentials)').click();
    await expect(drawer.locator('details a').first()).toBeVisible();
  }
  await page.goto('./#/?stage=build');
  const build = page.getByRole('dialog');
  for (const name of ['Work IQ', 'Fabric IQ', 'Foundry IQ', 'Web IQ']) {
    await expect(build.getByRole('region', { name: 'Microsoft IQ workloads' })).toContainText(name);
  }
  await expect(build.getByRole('heading', { name: '3-plane identity' })).toBeVisible();
  await expect(build.getByRole('img', { name: 'Status: Autonomous agents: Preview' })).toHaveText('Autonomous agents: Preview');

  await open(page, '#/governance');
  for (const text of ['Azure mapping', 'Shared Responsibility (RACI)', 'When Azure Native Isn’t the Default']) {
    await expect(page.getByRole('heading', { name: new RegExp(text.replace(/[()]/g, '\\$&')) })).toBeVisible();
  }
  await open(page, '#/failures');
  await expect(page.getByRole('heading', { name: 'Further Watching' })).toBeVisible();
  await page.goto('./#/');
  await page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
  await expect(page.getByTestId('pro-badge-note')).toContainText('Pro Badge');
});

test('AZ-02: Tools filter counts are accurate and unbadged tools sit under Verify Docs', async ({ page }) => {
  await seed(page, 'azure');
  await open(page, '#/tools');
  await expect(page.getByRole('region', { name: 'Platform decision' })).toContainText('Copilot Studio');
  await expect(page.getByRole('region', { name: 'Certifications and labs progression' })).toContainText('AB-100');
  const group = page.getByRole('group', { name: 'Filter by release status' });
  const cards = page.locator('[data-item-id^="tool-"]');
  for (const status of ['All', 'GA', 'Preview', 'Verify Docs']) {
    const button = group.getByRole('button', { name: new RegExp(`^${status} \\(`) });
    const count = Number((await button.innerText()).match(/\((\d+)\)/)![1]);
    await button.click();
    await expect(cards).toHaveCount(count);
  }
  await expect(page.locator('[data-item-id="tool-linear"]')).toBeVisible();
});

test('AZ-03: legacy names are never a primary label', async ({ page }) => {
  await seed(page, 'azure');
  const legacy = /^\s*(Azure AI Foundry|Azure AI Search|Semantic Kernel|AutoGen)/;
  for (const route of [...ROUTES, ...STAGES.map((s) => `#/?stage=${s}`)]) {
    await open(page, route);
    const titles = await page.locator('h1, h2, h3, [data-item-id^="tool-"] .font-bold').allInnerTexts();
    expect(titles.filter((t) => legacy.test(t)), route).toEqual([]);
  }
  expect(await page.locator('body').innerText()).not.toContain('Azure AI Foundry Evaluations in');
});

test('AZ-04: search resolves legacy names, shorthands and credentials', async ({ page }) => {
  const expected: [string, RegExp][] = [
    ['Azure AI Search', /Foundry IQ/], ['AutoGen', /Agent Framework/], ['SK', /Agent Framework/], ['AOAI', /Microsoft Foundry/],
    ['PTU', /Model Router/], ['OBO', /3-plane identity/], ['Azure AD', /3-plane identity/], ['Azure Active Directory', /3-plane identity/], ['Private DNS', /Landing Zones/], ['RACI', /RACI/],
    ['Global Standard', /Gotchas/], ['resync', /Gotchas/], ['AI-103', /AI-103|Certifications/], ['Tokenomics', /Tokenomics/], ['FinOps', /FinOps/], ['Frontier', /Frontier/], ['Well-Architected', /Well-Architected/],
  ];
  await open(page, '');
  for (const [query, result] of expected) {
    await page.keyboard.press('Control+k');
    await page.getByPlaceholder(/Search stages, tools/i).fill(query);
    await expect(page.getByRole('dialog').getByRole('listitem').or(page.getByRole('dialog').locator('button[aria-current]')).first(), query).toContainText(result);
    await page.keyboard.press('Escape');
  }
  // Choosing an Azure result from the vendor-neutral lens switches lens so the result exists.
  await page.keyboard.press('Control+k');
  await page.getByPlaceholder(/Search stages, tools/i).fill('resync');
  await page.keyboard.press('Enter');
  await expect(page.getByRole('region', { name: 'Azure field gotchas' })).toBeFocused();
});

test('AZ-05: external Microsoft links match the allowlist, with no tracking parameters', async ({ page }) => {
  await seed(page, 'azure');
  const seen = new Set<string>();
  const audit = async (where: string) => {
    for (const d of await page.locator('details:not([open]) summary').all()) await d.click();
    const links = await page.locator('a[href^="http"]').evaluateAll((els) =>
      els.map((a) => ({ href: a.getAttribute('href')!, target: a.getAttribute('target'), rel: a.getAttribute('rel') }))
    );
    for (const { href, target, rel } of links) {
      expect(href.toLowerCase(), where).not.toMatch(/utm_|gclid|gad_|wt\.mc_/);
      if (!/microsoft\.com|azure\.github\.io|skillupwithlevelup\.com/.test(href)) continue;
      expect(ALLOWED.has(href), `${where}: ${href}`).toBe(true);
      expect(target, href).toBe('_blank');
      expect(rel, href).toBe('noopener noreferrer');
      seen.add(href);
    }
  };
  for (const route of [...ROUTES, ...STAGES.map((s) => `#/?stage=${s}`)]) {
    await open(page, route);
    await audit(route);
  }
  await page.goto('./#/');
  await page.getByRole('button', { name: /Take 60-Second Self-Check/i }).click();
  await audit('self-check');
  expect(seen.size).toBeGreaterThan(20);
  for (const added of ['well-architected/ai/', 'framework/ai/plan', 'tools/toolbox', 'ai-foundry-protect/', 'purview-protect-ai/', 'levelup.com/frontier']) {
    expect([...seen].some((u) => u.endsWith(added)), added).toBe(true);
  }
});

test('AZ-06: no console errors or failed requests, and saved progress survives', async ({ page }) => {
  const problems: string[] = [];
  page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
  page.on('pageerror', (e) => problems.push(e.message));
  page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
  await seed(page, 'azure', 'dark', ['hear-pow-1', 'build-pow-2']);
  for (const route of [...ROUTES, '#/?stage=build']) await open(page, route);
  await expect(page.getByRole('button', { name: /Progress: 2 of 30/i, includeHidden: true })).toBeAttached();
  expect(problems).toEqual([]);
});

for (const theme of ['dark', 'light'] as const) {
  for (const [width, height] of [[375, 812], [1440, 900]]) {
    test(`AZ-07: Azure lens fits ${width}x${height} in ${theme} mode`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await seed(page, 'azure', theme);
      for (const route of [...ROUTES, ...STAGES.map((s) => `#/?stage=${s}`)]) {
        await open(page, route);
        for (const d of await page.locator('details:not([open]) summary').all()) await d.click();
        const overflow = await page.evaluate(() => {
          const panel = document.querySelector('#stage-tabpanel');
          return Math.max(
            document.documentElement.scrollWidth - document.documentElement.clientWidth,
            panel ? panel.scrollWidth - panel.clientWidth : 0
          );
        });
        expect(overflow, route).toBeLessThanOrEqual(0);
      }
    });
  }
}
