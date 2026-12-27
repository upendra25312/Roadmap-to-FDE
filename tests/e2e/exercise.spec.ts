import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { ROUNDS, type Fact } from '../../src/data/exercise';
import { ending, record, score, type Turn } from '../../src/lib/exercise';

const combos = <T>(options: T[]): T[][] => ROUNDS.reduce<T[][]>((all) => all.flatMap((a) => options.map((o) => [...a, o])), [[]]);
const WORLDS = combos<Fact>([0, 1]);
const play = (picks: number[], looked = false): Turn[] => picks.map((pick) => ({ pick, looked }));
const share = (picks: (world: Fact[]) => number[]) => WORLDS.filter((w) => ending(w, play(picks(w))) === 'handed').length / WORLDS.length;
/** The choice that suits this customer in every round: most trust, no permanent mistake. */
const informed = (world: Fact[]) => ROUNDS.map((r, i) => {
  const value = (c: number) => (r.choices[c].outcomes[world[i]].flag ? -99 : r.choices[c].outcomes[world[i]].trust);
  return [0, 1, 2].reduce((a, b) => (value(b) > value(a) ? b : a));
});

test('EX-G1: no repeated letter or always-careful habit wins the exercise', () => {
  for (const letter of [0, 1, 2]) expect(share(() => ROUNDS.map(() => letter))).toBeLessThan(0.2);
  // The more careful of the two main options in each round.
  expect(share(() => [1, 0, 2, 1, 2, 0, 0])).toBeLessThan(0.25);
});

test('EX-G2: matching every customer hands over, and checking everything can cost too much', () => {
  for (const world of WORLDS) expect(ending(world, play(informed(world)))).toBe('handed');
  expect(WORLDS.some((w) => ending(w, play(informed(w), true)) === 'late')).toBe(true);
});

test('EX-G3: an access leak or customer harm never ends well, on any path', () => {
  const paths = combos([0, 1, 2]).map((p) => play(p));
  let serious = 0;
  for (const world of WORLDS) {
    for (const turns of paths) {
      const { flags } = score(world, turns);
      if (!flags.has('leak') && !flags.has('harm')) continue;
      serious++;
      if (ending(world, turns) !== 'incident') throw new Error(`${world} ${turns.map((t) => t.pick)}`);
    }
  }
  expect(serious).toBeGreaterThan(0);
});

test('EX-G4: a full game works with the keyboard, fits a phone and downloads a one-page record', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.addInitScript(() => { Math.random = () => 0; });
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('./resources/exercise/');
  await page.getByRole('button', { name: 'Start' }).press('Enter');
  const picks = informed(WORLDS[0]);
  for (let i = 0; i < ROUNDS.length; i++) {
    await expect(page.getByRole('heading', { name: `Round ${i + 1} of ${ROUNDS.length}: ${ROUNDS[i].name}` })).toBeFocused();
    if (i === 0) {
      await page.getByRole('button', { name: /^Investigate:/ }).press('Enter');
      await expect(page.getByText(ROUNDS[0].facts[0])).toBeVisible();
    }
    await page.getByRole('button', { name: ROUNDS[i].choices[picks[i]].text }).press('Enter');
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
    await page.getByRole('button', { name: /Next round|See how it ended/ }).press('Enter');
  }
  await expect(page.getByRole('heading', { name: 'Handed over' })).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);

  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download record (PDF)' }).click();
  const file = await (await download).path();
  const pdf = (await readFile(file)).toString('latin1');
  expect(pdf.startsWith('%PDF-')).toBe(true);
  expect(pdf).toContain('(Invented) Tj');
  expect(pdf.match(/\/Type \/Page\b/g)).toHaveLength(1);

  await page.getByRole('button', { name: /Play again/ }).click();
  await expect(page.getByRole('heading', { name: `Round 1 of ${ROUNDS.length}: Discover` })).toBeFocused();
  expect(errors).toEqual([]);
});

test('EX-G5: the longest record still names every round', () => {
  const world = WORLDS[WORLDS.length - 1];
  const text = record(world, play([2, 2, 1, 0, 0, 1, 0], true));
  for (const round of ROUNDS) expect(text).toContain(round.name);
});
