import { READINESS_IDS } from './readiness';
import type { StageId } from '../types/roadmap';

export interface LearningModel {
  outcome: string;
  relevance: string;
  decision: string;
  firstTask: string;
  deliveryDecision: string;
  starter: string;
  example: string;
  rubric: string[];
  visualTitle: string;
  visualNote: string;
  steps: { label: string; detail: string }[];
}

/** Teaching prompts and diagrams share one source for each stage. Checkpoint IDs stay in stages.ts. */
export const STAGE_LEARNING: Record<StageId, LearningModel> = {
  hear: {
    outcome: 'Decide whether this workflow deserves an AI solution.',
    relevance: 'Without a baseline and an owner, no later test can show whether the work helped.',
    decision: 'Which bottleneck is worth solving, and what simpler change should be tried first?',
    firstTask: 'Observe one complete support request and record where the agent waits, searches or asks for help.',
    deliveryDecision: 'Confirm the sponsor, baseline, data readiness and whether limited discovery is worth pursuing.',
    starter: 'Workflow: ___\nUser and sponsor: ___\nCurrent steps and friction: ___\nBaseline measure, denominator and period: ___\nCandidate change and reason: ___\nOwner: ___',
    example: 'Synthetic support team: an agent opens a ticket, searches three repositories, checks account access, then drafts a reply. Search time is the suspected bottleneck; a two-week baseline is still needed. The sponsor is the support lead and the operator is a first-line agent.',
    rubric: ['Names the user, sponsor and operational owner', 'Shows the current workflow and a measured baseline or labels it unmeasured', 'Compares a process or search change with custom AI', 'States non-goals and an explicit pursuit decision'],
    visualTitle: 'Current support workflow',
    visualNote: 'Illustrative current state. Observe real work before asserting which step takes longest.',
    steps: [
      { label: 'Ticket', detail: 'Agent receives a customer request' },
      { label: 'Search', detail: 'Knowledge base, drive and old tickets' },
      { label: 'Check', detail: 'Account and policy limits' },
      { label: 'Reply', detail: 'Agent writes or escalates' },
    ],
  },
  prototype: {
    outcome: 'Use an experiment to resolve the riskiest assumption.',
    relevance: 'A failed assumption is cheaper to address before an implementation commitment.',
    decision: 'Does the evidence justify building, changing scope or stopping?',
    firstTask: 'Write one falsifiable assumption and a case set that could disprove it.',
    deliveryDecision: 'Agree proof-of-value scope, customer participation, success criteria and stop conditions.',
    starter: 'Assumption: ___\nRepresentative cases and access approval: ___\nSuccess and stop thresholds: ___\nObserved results, including failures: ___\nDecision and owner: ___',
    example: 'Synthetic assumption: keyword matching finds current permitted articles. The executed sample misses a paraphrase and a sensitive case. The proposed production approach is blocked until retrieval and routing are tested on representative data.',
    rubric: ['Tests realistic and difficult cases', 'Separates executed results from unverified assumptions', 'Records failures by category', 'Makes proceed, reframe or stop follow the evidence'],
    visualTitle: 'Experiment to decision',
    visualNote: 'A failed case changes the next experiment; it is not averaged away.',
    steps: [
      { label: 'Assumption', detail: 'A permitted, current answer can be found' },
      { label: 'Experiment', detail: 'Run representative and hostile cases' },
      { label: 'Result', detail: 'Record passes and failure causes' },
      { label: 'Decision', detail: 'Proceed, reframe or stop' },
    ],
  },
  build: {
    outcome: 'Design a system whose permissions and failure paths can be tested.',
    relevance: 'Identity, permitted data and recovery behavior determine whether the system survives real use.',
    decision: 'Where do code, model judgment and people each take responsibility?',
    firstTask: 'Draw one request path and mark every identity and permission check.',
    deliveryDecision: 'Compare options and record scope, estimate range, assumptions, dependencies and commitments.',
    starter: 'Caller identity: ___\nPermitted source and enforcement point: ___\nRetrieval and model boundary: ___\nTool permissions: ___\nTimeout and fallback: ___\nAccess test: ___',
    example: 'Illustrative design: a backend validates an agent identity, checks account permission before retrieval, sends only permitted text to a model, and requires a second check before a tool action. The repository sample implements only a simulated account filter and keyword search.',
    rubric: ['Names the identity used at each boundary', 'Checks permissions before data reaches the model and again before actions', 'Explains timeout and unavailable-source behavior', 'Labels implemented controls separately from proposed services'],
    visualTitle: 'Request and trust boundaries',
    visualNote: 'The browser does not supply trusted identity. The example demo simulates the filter only.',
    steps: [
      { label: 'Agent', detail: 'Signs in to the application' },
      { label: 'Backend', detail: 'Validates identity and account access' },
      { label: 'Retrieval', detail: 'Filters permitted current sources' },
      { label: 'Model', detail: 'Drafts from allowed context' },
      { label: 'Person', detail: 'Reviews before sending' },
    ],
  },
  ship: {
    outcome: 'Make a release decision that can be defended and reversed.',
    relevance: 'A pilot needs evidence, named approval and a tested route back if a critical failure appears.',
    decision: 'Which evidence and named approvals permit a small rollout?',
    firstTask: 'Define a release-blocking failure, its test, the approver and the rollback owner.',
    deliveryDecision: 'Record acceptance, named approvals, handover evidence and residual-risk owners.',
    starter: 'Evaluation set and version: ___\nBlocking failures and threshold: ___\nSecurity and privacy review: ___\nApprover and date: ___\nPilot audience: ___\nRollback trigger, owner and rehearsal: ___',
    example: 'Synthetic gate: zero access, stale-source and sensitive-topic failures. The executed sample has a sensitive-topic miss, so this gate is closed. A real launch also needs held-out answer evaluation, security tests, acceptance and a rehearsed rollback.',
    rubric: ['Reports results by category and denominator', 'Leaves no critical failure hidden in an average', 'Names the approval and residual-risk owner', 'Shows a tested rollback path and pilot stop condition'],
    visualTitle: 'Release gates',
    visualNote: 'A failed gate stops rollout. Approval and rollback are separate responsibilities.',
    steps: [
      { label: 'Evaluate', detail: 'Held-out quality and access cases' },
      { label: 'Review', detail: 'Security, privacy and operations' },
      { label: 'Approve', detail: 'Named risk and release owners' },
      { label: 'Pilot', detail: 'Small cohort with stop rules' },
      { label: 'Rollback', detail: 'Rehearsed path back' },
    ],
  },
  run: {
    outcome: 'Give the customer a system they can operate and improve.',
    relevance: 'Availability alone does not show quality, use or ownership after handover.',
    decision: 'Expand, fix, pause or retire based on quality, use, cost and incidents.',
    firstTask: 'Define one weekly review with owners, denominators and action thresholds.',
    deliveryDecision: 'Review adoption, realized benefits, ongoing cost and ownership before funding expansion.',
    starter: 'Reporting period: ___\nQuality and denominator: ___\nUsage and eligible users: ___\nCost and successful outcomes: ___\nIncidents and owner: ___\nDecision and product feedback: ___',
    example: 'Hypothetical weekly report: 310 drafts from 400 eligible questions is 77.5% draft coverage, not user adoption. No answer-correctness or customer-resolution result was measured. The support owner reviews discarded drafts and sends repeated source freshness issues to the product team.',
    rubric: ['Separates coverage, use, correctness and resolution', 'Shows period and denominator for every rate', 'Includes fixed and variable cost plus human review', 'Names the operator, improvement decision and product feedback'],
    visualTitle: 'Operating feedback loop',
    visualNote: 'An incident becomes a regression case; repeated platform gaps return to product teams.',
    steps: [
      { label: 'Measure', detail: 'Quality, use, cost and latency' },
      { label: 'Investigate', detail: 'Review failures and incidents' },
      { label: 'Improve', detail: 'Fix, test and release again' },
      { label: 'Share', detail: 'Send reusable lessons to product teams' },
    ],
  },
};

/** The text is part of the id, so rewording a criterion clears its tick. */
export const qualityId = (stageId: StageId, criterion: string) => `${stageId}:${criterion}`;
/** Every self-check a reader can tick: quality criteria, stage build tasks and the interview self-audit. */
export const QUALITY_IDS = new Set([...(Object.keys(STAGE_LEARNING) as StageId[]).flatMap((id) => STAGE_LEARNING[id].rubric.map((item) => qualityId(id, item))), ...READINESS_IDS]);
