import { BUDGET_DAYS, ROUNDS, START_TRUST, type Fact, type Flag, type Round } from '../data/exercise';

export interface Turn {
  pick: number;
  looked: boolean;
}

export const ENDINGS = {
  incident: ['Stopped by an incident', 'Someone saw or received something they should not have.'],
  finance: ['Paused by finance', 'The work runs, and nobody agreed to pay what it costs.'],
  late: ['Too late', 'Each delay had a reason. Together they used up the chance.'],
  sponsor: ['Sponsor lost interest', 'The work may be safe, but nobody is waiting for it.'],
  nobase: ['Working, with a blind spot', 'You cannot show what improved, because nothing was measured first.'],
  stale: ['Working, with a blind spot', 'Old answers can still appear, because they were never tested.'],
  handed: ['Handed over', 'The team runs it, knows its limits and can turn it off.'],
} as const;

export const newFacts = (random: () => number = Math.random): Fact[] => ROUNDS.map(() => (random() < 0.5 ? 0 : 1));

/** Totals for the turns played so far. The end penalties apply only to a finished game. */
export function score(facts: Fact[], turns: Turn[]) {
  let trust = START_TRUST;
  let days = 0;
  const flags = new Set<Flag>();
  turns.forEach(({ pick, looked }, i) => {
    const choice = ROUNDS[i].choices[pick];
    const outcome = choice.outcomes[facts[i]];
    trust += outcome.trust;
    days += choice.days + (looked ? ROUNDS[i].investigate.days : 0);
    if (outcome.flag) flags.add(outcome.flag);
  });
  if (turns.length === ROUNDS.length) trust -= (flags.has('nobase') ? 2 : 0) + (flags.has('stale') ? 1 : 0);
  return { trust, days, flags };
}

export function ending(facts: Fact[], turns: Turn[]): keyof typeof ENDINGS {
  const { trust, days, flags } = score(facts, turns);
  if (flags.has('leak') || flags.has('harm')) return 'incident';
  if (flags.has('cost')) return 'finance';
  if (days > BUDGET_DAYS) return 'late';
  if (trust <= 4) return 'sponsor';
  if (flags.has('nobase')) return 'nobase';
  if (flags.has('stale')) return 'stale';
  return 'handed';
}

export const letter = (pick: number) => 'ABC'[pick];

/** When each option fits, worked out from the round itself. */
export function whenEachFits(round: Round): string {
  const best = ([0, 1] as const).map((fact) => {
    const value = (i: number) => (round.choices[i].outcomes[fact].flag ? -99 : round.choices[i].outcomes[fact].trust);
    return [0, 1, 2].reduce((a, b) => (value(b) > value(a) ? b : a));
  });
  const other = [0, 1, 2].find((i) => !best.includes(i));
  return `${letter(best[0])} fits when: ${round.facts[0]} ${letter(best[1])} fits when: ${round.facts[1]}${other === undefined ? '' : ` ${letter(other)} is the hedge: it costs more days.`}`;
}

/** Extra line for a round that depends on what was chosen earlier. */
export function note(index: number, facts: Fact[], turns: Turn[]): string | null {
  if (index === 2 && turns[1]?.pick === 1) return 'Your approved answers are live. The team now asks for help with everything they do not cover.';
  if (index === 5 && score(facts, turns.slice(0, 5)).flags.has('stale')) return 'None of the ten cases uses an old article.';
  return null;
}

/** The learner's one-page record, in the markdown subset the PDF builder reads. */
export function record(facts: Fact[], turns: Turn[]): string {
  const [headline, message] = ENDINGS[ending(facts, turns)];
  const { trust, days } = score(facts, turns);
  return [
    'Invented engagement, not a customer result.',
    `**${headline}.** ${message} Days: ${days} of ${BUDGET_DAYS}. Trust: ${trust}.`,
    ...ROUNDS.flatMap((round, i) => {
      const { pick, looked } = turns[i];
      const choice = round.choices[pick];
      return [
        `## ${i + 1}. ${round.name}`,
        `${letter(pick)}: ${choice.text}. *${choice.outcomes[facts[i]].text}*`,
        `${looked ? 'Checked first' : 'Not checked'}: ${round.facts[facts[i]]}`,
        '~ What I would do differently',
      ];
    }),
  ].join('\n');
}
