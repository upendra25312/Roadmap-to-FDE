// Content and rules for the interactive visuals. Every example is invented and no model runs.

/** Lifecycle: the two ways an engagement goes backwards or stops. */
export const BACKWARD_GATES = [
  { id: 'rescope', title: 'Re-scope', when: 'Real data or real users show the request is not the problem.', then: 'Write down the reframe, update the outcome spec and go back to Discover.' },
  { id: 'walk', title: 'Walk away', when: 'No one will own the system, the blocker is political, or the value cannot pay for the work.', then: 'Say so in writing, with what would have to change first.' },
] as const;

/** Permission shelves. */
export type Role = 'sales' | 'hr';
export const SHELVES: { title: string; allowed: Role[]; text: string }[] = [
  { title: 'Sales playbook', allowed: ['sales', 'hr'], text: 'Discounts above the standard band need a director to sign.' },
  { title: 'Discount matrix', allowed: ['sales'], text: 'Larger multi-year orders qualify for a further rebate.' },
  { title: 'Salary bands', allowed: ['hr'], text: 'Confidential pay ranges for directors.' },
  { title: 'Severance policy', allowed: ['hr'], text: 'Confidential leaving terms for leadership.' },
];

/** `prompt`: every match reaches the model, which is only asked to keep quiet. `index`: the search itself filters. */
export function retrieve(role: Role, filter: 'prompt' | 'index') {
  const permitted = (s: (typeof SHELVES)[number]) => s.allowed.includes(role);
  return SHELVES.map((shelf) => ({
    ...shelf,
    state: permitted(shelf) ? ('sent' as const) : filter === 'index' ? ('locked' as const) : ('leaked' as const),
  }));
}

/** Script or agent, step by step. */
export const WORKFLOW = [
  { name: 'Read a free-text request', fit: 'agent', script: 'Keyword rules miss unusual wording.', agent: 'It can misread. Check its output against a fixed format.' },
  { name: 'Look up the order', fit: 'script', script: 'A lookup returns the record or nothing.', agent: 'It can ask for the wrong record or describe one that does not exist.' },
  { name: 'Apply the refund limit', fit: 'script', script: 'Code applies the same limit every time.', agent: 'A persuasive message can talk it past the limit.' },
  { name: 'Draft the reply', fit: 'agent', script: 'A template cannot answer the case in front of it.', agent: 'It can state things the records do not support. A person checks before sending.' },
] as const;
export type Level = 'Low' | 'Medium' | 'High';

/** Relative levels only: more model calls cost more and take longer; a poor fit fails more often. */
export function gauges(agent: readonly boolean[]) {
  const calls = agent.filter(Boolean).length;
  const misfits = WORKFLOW.filter((step, i) => (step.fit === 'agent') !== agent[i]).length;
  const spend: Level = calls === 0 ? 'Low' : calls < 3 ? 'Medium' : 'High';
  const risk: Level = misfits === 0 ? 'Low' : misfits === 1 ? 'Medium' : 'High';
  return { cost: spend, latency: spend, risk, misfits };
}

export const WRITES = [
  { id: 'reply', title: 'Send the drafted reply to the customer', blocked: false, note: 'Waits for a person.' },
  { id: 'refund', title: 'Refund an order within the limit', blocked: false, note: 'Changes money, so it waits for a person.' },
  { id: 'bank', title: 'Change a supplier’s bank details, as asked inside a ticket', blocked: true, note: 'Refused by policy code: instructions found in data are not requests.' },
] as const;

/** Retries and tenant boundaries. The key is the tenant and the event together. */
export interface EventRecord { tenant: string; eventId: string; payload: string }
export type Receipt = 'processed' | 'duplicate' | 'conflict';

export function receive(store: EventRecord[], event: EventRecord): { store: EventRecord[]; result: Receipt } {
  const seen = store.find((r) => r.tenant === event.tenant && r.eventId === event.eventId);
  if (!seen) return { store: [...store, event], result: 'processed' };
  return { store, result: seen.payload === event.payload ? 'duplicate' : 'conflict' };
}

export const DELIVERIES: (EventRecord & { title: string; lesson: string })[] = [
  { tenant: 'Customer A', eventId: 'E1', payload: 'refund 40', title: 'Customer A sends event E1', lesson: 'New key, so the action runs once and the result is recorded.' },
  { tenant: 'Customer A', eventId: 'E1', payload: 'refund 40', title: 'The same event arrives again', lesson: 'Same key, same content: return the earlier result. No second refund.' },
  { tenant: 'Customer A', eventId: 'E1', payload: 'refund 400', title: 'Same id, different content', lesson: 'Same key, changed content: reject it and raise it for a person. Do not overwrite.' },
  { tenant: 'Customer B', eventId: 'E1', payload: 'refund 40', title: 'Customer B also uses the id E1', lesson: 'The tenant is part of the key, so this is a separate event and cannot read Customer A’s record.' },
];
export const RECEIPT_LABEL: Record<Receipt, string> = { processed: 'Processed', duplicate: 'Duplicate: nothing done again', conflict: 'Conflict: rejected' };

export function replay(upTo: number) {
  let store: EventRecord[] = [];
  let result: Receipt = 'processed';
  for (const delivery of DELIVERIES.slice(0, upTo + 1)) ({ store, result } = receive(store, { tenant: delivery.tenant, eventId: delivery.eventId, payload: delivery.payload }));
  return { store, result };
}

/** Where the model runs. Qualitative on purpose: measure your own. */
export const BOUNDARIES = [
  { id: 'api', name: 'Provider API', inside: false, host: 'The model provider’s service', crosses: 'Prompts, retrieved text and answers leave the customer’s boundary, under the provider’s terms.', quality: 'The provider’s current models', latency: 'Includes a round trip to an outside service', cost: 'Pay for what you use', ops: 'Lowest' },
  { id: 'cloud', name: 'Customer cloud account', inside: true, host: 'A managed model in the customer’s cloud', crosses: 'Traffic can stay on private endpoints. Check where the region and the service process it.', quality: 'What that cloud offers in your region', latency: 'Depends on region and network design', cost: 'Pay per use or reserve capacity', ops: 'Moderate: identity, network and quotas' },
  { id: 'vpc', name: 'Self-hosted', inside: true, host: 'An open-weight model on your own machines', crosses: 'Nothing needs to leave, including in a network with no outside connection.', quality: 'Open-weight models your hardware can run', latency: 'Depends on your hardware and load', cost: 'Hardware is paid for whether it is busy or not', ops: 'Highest: serving, scaling and updates' },
] as const;

/** Walk-away check. */
export const WALK_SIGNALS = [
  { id: 'small', label: 'The contract is too small to pay for an embedded engineer', fix: 'agree a smaller, remote scope' },
  { id: 'politics', label: 'The real blocker is political, not technical', fix: 'get the disagreeing owners to one decision first' },
  { id: 'champion', label: 'No one inside the customer will own it', fix: 'name an owner before building' },
] as const;
