/** "You are the FDE": an invented engagement. All numbers are game points, not estimates for real work. */

export const BUDGET_DAYS = 36;
export const START_TRUST = 5;

export type Flag = 'nobase' | 'stale' | 'leak' | 'cost' | 'harm';
export type Fact = 0 | 1;

export interface Outcome {
  trust: number;
  text: string;
  flag?: Flag;
}

export interface Choice {
  text: string;
  days: number;
  /** What happens, by the round's hidden fact. */
  outcomes: [Outcome, Outcome];
}

export interface Round {
  name: string;
  speaker: string;
  message: string;
  investigate: { action: string; days: number };
  facts: [string, string];
  choices: [Choice, Choice, Choice];
}

const out = (trust: number, text: string, flag?: Flag): Outcome => ({ trust, text, flag });

export const ROUNDS: Round[] = [
  {
    name: 'Discover',
    speaker: 'Head of support',
    message: 'We want an AI chatbot for support. Can you show me something on Friday?',
    investigate: { action: 'Ask what happens on Friday', days: 1 },
    facts: ['The funding decision is made on Friday.', 'Funding is already approved. Nobody has measured where the time goes.'],
    choices: [
      { text: 'Show a clickable mock-up on Friday, using invented documents', days: 3, outcomes: [out(0, 'Funding holds.'), out(0, 'You have momentum and no baseline.', 'nobase')] },
      { text: 'Spend the week watching agents work, then report what you saw', days: 3, outcomes: [out(-2, 'Friday passes with nothing to show.'), out(1, 'You find where the time goes.')] },
      { text: 'Watch for three days, then show a mock-up the following week', days: 6, outcomes: [out(0, 'The sponsor agrees to wait, at a cost in days.'), out(0, 'You get the baseline and a picture.')] },
    ],
  },
  {
    name: 'Choose the first slice',
    speaker: 'Support operations lead',
    message: 'Where do we start? We get every kind of ticket.',
    investigate: { action: 'Sample 100 tickets', days: 2 },
    facts: ['Most tickets repeat a few fixed questions.', 'Most tickets are varied and need several documents.'],
    choices: [
      { text: 'A drafting assistant that reads documents and cites them', days: 6, outcomes: [out(-2, 'You built a model where a page would do.'), out(1, 'It matches the work.')] },
      { text: 'Approved answers for the top 30 questions, with no model', days: 4, outcomes: [out(1, 'Agents use it at once.'), out(-2, 'It covers little of the queue.')] },
      { text: 'The approved answers first, then drafting for the rest', days: 9, outcomes: [out(0, 'Useful, and more than you needed.'), out(0, 'Useful, and slower to reach the real problem.')] },
    ],
  },
  {
    name: 'Prototype',
    speaker: 'Support operations lead',
    message: 'Ticket history has customer details and is not approved yet. What will you test on?',
    investigate: { action: 'Open 20 articles and check their dates and owners', days: 1 },
    facts: ['The articles are current and each has an owner.', 'Old and conflicting versions sit side by side.'],
    choices: [
      { text: 'Test on current knowledge base articles, which are approved for use', days: 3, outcomes: [out(1, 'You learn how retrieval behaves quickly.'), out(0, 'Old versions never showed up in your test.', 'stale')] },
      { text: 'Wait for approved ticket history', days: 9, outcomes: [out(0, 'A realistic test, late.'), out(0, 'You find the old versions, late.')] },
      { text: 'Write test cases with old and conflicting articles', days: 4, outcomes: [out(-2, 'You tested failures this library does not have.'), out(1, 'You show the failure and fix it early.')] },
    ],
  },
  {
    name: 'Build',
    speaker: 'Security reviewer',
    message: 'An agent must only see documents for accounts they serve. How will you do that?',
    investigate: { action: 'Ask the identity team how often access changes', days: 1 },
    facts: ["Access changes a few times a year, and a day's delay is accepted in writing.", 'Agents are moved between accounts every day.'],
    choices: [
      { text: 'Sync most permissions nightly and check restricted documents at query time', days: 8, outcomes: [out(0, 'Safe, with two paths to maintain.'), out(0, 'Safe, if every document is labelled correctly.')] },
      { text: "Check the agent's access at query time for every document", days: 6, outcomes: [out(-2, 'It works, and you waited on the identity team for nothing.'), out(1, 'Changes apply at once.')] },
      { text: 'Copy permissions into the search index and sync them nightly', days: 3, outcomes: [out(1, 'Simple, and within the accepted delay.'), out(0, 'An agent who was moved still sees the old account.', 'leak')] },
    ],
  },
  {
    name: 'Cost',
    speaker: 'Finance partner',
    message: 'What will this cost each month, and why that model?',
    investigate: { action: 'Pull monthly volume from the ticket system', days: 1 },
    facts: ['Volume is low, so model cost is small beside agent time.', 'Volume is high and seasonal.'],
    choices: [
      { text: 'Compare two models on your test cases, then decide on evidence', days: 6, outcomes: [out(0, 'A fair answer to a small question.'), out(0, 'A sound choice after some delay.')] },
      { text: 'Use the strongest model for every draft', days: 2, outcomes: [out(1, 'Best drafts, small bill.'), out(-1, 'The bill at peak is several times the estimate.', 'cost')] },
      { text: 'Use a small model and send hard cases to a larger one', days: 4, outcomes: [out(-2, 'Extra routing to maintain for little saving.'), out(1, 'Cost stays inside the estimate.')] },
    ],
  },
  {
    name: 'Launch',
    speaker: 'Head of support',
    message: 'Eight of ten test cases pass. Can we start on Monday?',
    investigate: { action: 'Read the two failures', days: 1 },
    facts: ['Both are ordinary questions worded unusually. The draft says it found nothing.', 'One is a complaint that needed a senior agent, and the assistant drafted a reply.'],
    choices: [
      { text: 'Fix both failures and rerun before anyone uses it', days: 6, outcomes: [out(-2, 'A delay for a harmless miss.'), out(1, 'You close the gap before anyone meets it.')] },
      { text: 'Pilot with all complaints routed to people until the rule is fixed', days: 8, outcomes: [out(0, 'Safe, and the pilot tells you less.'), out(0, 'Safe, and the pilot tells you less.')] },
      { text: 'Pilot with five agents who review every draft', days: 4, outcomes: [out(1, 'You learn from real use.'), out(-2, 'An agent sends a drafted reply to an angry customer.', 'harm')] },
    ],
  },
  {
    name: 'Operate',
    speaker: 'Support operations lead',
    message: 'A draft quoted an article that was replaced yesterday. What now?',
    investigate: { action: 'Search the logs for earlier cases', days: 1 },
    facts: ['This is the first time.', 'It is the third time this month, from the same content team.'],
    choices: [
      { text: 'Pause that document set and agree an owner and review date with the content team', days: 3, outcomes: [out(-1, 'A process for a single slip.'), out(1, 'The source of the problem has an owner.')] },
      { text: 'Remove the old version when a new one is published, and add a test case', days: 2, outcomes: [out(1, 'Fixed, and guarded against return.'), out(-2, 'The content team keeps publishing copies under new names.')] },
      { text: 'Turn the assistant off until every document is reviewed', days: 7, outcomes: [out(-1, 'Safe, and agents go back to searching by hand.'), out(-1, 'Safe, and agents go back to searching by hand.')] },
    ],
  },
];
