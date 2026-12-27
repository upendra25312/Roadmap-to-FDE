import { CASES, evaluate } from '../example/thinSlice';
import type { StageId } from '../types/roadmap';

/** The continuing example, one short beat per stage. The full version is at /example/. */
export const EXAMPLE_BEATS: Record<StageId, { problem: string; constraint: string; decision: string; evidence: string; next: string }> = {
  hear: {
    problem: 'Support agents search several repositories to answer one customer question.',
    constraint: 'Some documents are out of date, and access differs by customer account.',
    decision: 'Help the agent draft a sourced answer. A person still sends it.',
    evidence: 'Baseline to collect: handling time, search time, repeat contacts and escalation share.',
    next: 'Test whether the answers are findable in documents the agent may see.',
  },
  prototype: {
    problem: 'It is unknown whether retrieval finds the right, current document.',
    constraint: 'Only synthetic documents may be used until data access is approved.',
    decision: 'Build one thin slice: access filter, search, escalate when unsure.',
    evidence: `${evaluate().passed} of ${CASES.length} synthetic control cases behave as expected; one sensitive paraphrase is missed and blocks this proposed gate.`,
    next: 'Reframe the routing rule and test real retrieval and generated answers separately before a build commitment.',
  },
  build: {
    problem: 'A permission change must take effect before the next answer.',
    constraint: 'The knowledge base and the ticket system have separate identities.',
    decision: 'Filter by the agent’s access at query time, and re-check before any tool call.',
    evidence: 'Access tests that expect refusal, including after a permission is removed.',
    next: 'Write the failure paths and automate deployment.',
  },
  ship: {
    problem: 'An average score can hide one unacceptable answer.',
    constraint: 'Any access, stale-source or sensitive-topic failure blocks release.',
    decision: 'Gate on zero blocking failures, then pilot with a small agent group.',
    evidence: 'To collect: evaluation by category, user acceptance and a rollback rehearsal.',
    next: 'Expand only after the pilot review.',
  },
  run: {
    problem: 'Documents change every week, so quality can drift.',
    constraint: 'The support team must run it without the delivery team.',
    decision: 'Weekly review, named owners and a regression case for every incident.',
    evidence: 'To collect: an illustrative dashboard and a handover drill.',
    next: 'Send repeated failure patterns to the product team.',
  },
};

/** Hypothetical weekly operating counts, shared by the report and stage examples. Not observed results. */
export const EXAMPLE_WEEK = {
  period: 'one hypothetical week',
  questions: 400,
  drafted: 310,
  sentAsIs: 217,
  edited: 71,
  discarded: 22,
  escalated: 90,
  incidents: 1,
  modelAndHostingUsd: 180,
};
