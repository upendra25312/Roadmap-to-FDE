import type { StageId } from '../types/roadmap';
import { loadingText } from './resourceLoading';

export interface PresalesArtifact {
  id: string;
  title: string;
  stageId: StageId;
  decision: string;
  reviewer: string;
  good: string[];
  mistake: string;
  starter: string;
  example: string;
}

/** Optional commercial artifacts. Every filled example describes the invented support-assistant engagement. */
export const PRESALES_ARTIFACTS: PresalesArtifact[] = [
  {
    id: 'discovery-questionnaire', title: 'Discovery questionnaire', stageId: 'hear',
    decision: 'Which workflow is worth observing and who can explain it?',
    reviewer: 'Sponsor and daily operator',
    good: ['Separates the sponsor\'s desired result from the operator\'s actual steps.', 'Asks how the baseline will be measured.', 'Names data and access blockers before promising a solution.'],
    mistake: 'Collecting feature requests without observing the current workflow.',
    starter: `# Discovery questionnaire\nWorkflow and users: [ ]\nSponsor and operational owner: [ ]\nWhat happens from request to outcome? [ ]\nWhere do people wait, rework, or escalate? [ ]\nBaseline measure, denominator, and period: [ ]\nAvailable data and permission owner: [ ]\nForbidden actions and commitments: [ ]\nNext observation and owner: [ ]`,
    example: `# Synthetic example: support assistant\nWorkflow and users: First-line agents answer product questions from tickets.\nSponsor and operational owner: Head of support; support operations lead.\nCurrent steps: Read ticket, search knowledge base and drive, check account, draft reply.\nFriction: Agents search several repositories and may find old articles.\nBaseline: Measure handling and search time across two ordinary weeks; not yet collected.\nAccess: Customer account documents differ. Security approval for real tickets is pending.\nForbidden actions: Autonomous replies, refunds, legal commitments, deletion.\nNext: Observe 20 tickets with agents and record search time and repeat contacts.`,
  },
  {
    id: 'qualification-brief', title: 'Qualification brief', stageId: 'hear',
    decision: 'Pursue a limited discovery, defer, or stop?',
    reviewer: 'Sponsor and delivery lead',
    good: ['States business importance and an owner.', 'Shows readiness and the next evidence gate.', 'Records a reason to decline or defer.'],
    mistake: 'Treating sponsor interest as proof of value or delivery readiness.',
    starter: `# Qualification brief\nProblem and affected users: [ ]\nWhy now: [ ]\nSponsor and budget owner: [ ]\nOperational owner: [ ]\nMeasured baseline: [ ]\nData and access readiness: [ ]\nAlternatives to AI: [ ]\nPursue / defer / stop, with reason: [ ]\nNext evidence gate: [ ]`,
    example: `# Synthetic example: support assistant\nProblem: Agents spend time finding current, permitted answers.\nWhy now: Support leadership wants to examine avoidable search effort.\nSponsor: Head of support. Budget owner: unverified.\nOperational owner: Support operations lead.\nBaseline: Not measured. Observation and ticket analysis are required.\nReadiness: Synthetic documents available; real ticket access not approved.\nAlternative: Improve knowledge-base search and article ownership first.\nDecision: Pursue short discovery only; defer build commitment.\nGate: Sponsor validates baseline and security approves data use.`,
  },
  {
    id: 'use-case-prioritisation', title: 'Use-case prioritisation', stageId: 'hear',
    decision: 'Which use case deserves a first experiment?',
    reviewer: 'Sponsor, operator, and risk owner',
    good: ['Compares workflow value with data and policy risk.', 'Explains a deferred use case.', 'Keeps scoring as an aid to discussion, not an objective ranking.'],
    mistake: 'Assigning precise scores to assumptions that have not been checked.',
    starter: `# Use-case prioritisation\nCandidate: [ ]\nUser and desired outcome: [ ]\nValue evidence and baseline: [ ]\nData availability and permission: [ ]\nPolicy or harm risk: [ ]\nSimpler option: [ ]\nFirst experiment / defer, with reason: [ ]`,
    example: `# Synthetic example: support assistant\nCandidate A: Agent-reviewed sourced drafts for product questions.\nValue: May reduce search effort; baseline still unmeasured.\nData: Synthetic articles available; account permissions must be enforced.\nRisk: Wrong or stale drafts reach an agent, who reviews before sending.\nSimpler option: Better knowledge-base search.\nDecision: Test permitted-source finding before any answer-quality claim.\nCandidate B: Autonomous customer refunds.\nDecision: Defer. Policy decisions and financial commitments need a separate owner and controls.`,
  },
  {
    id: 'platform-options', title: 'Platform options assessment', stageId: 'build',
    decision: 'Which minimum architecture satisfies the tested need?',
    reviewer: 'Customer architect and security lead',
    good: ['Compares process change, existing product, search, rules, and custom AI.', 'Draws identity and data boundaries.', 'Names dependencies that would change the choice.'],
    mistake: 'Selecting a model service before confirming the problem needs one.',
    starter: `# Platform options assessment\nRequired outcome and constraints: [ ]\nProcess change: fit / gap / evidence [ ]\nExisting product: fit / gap / evidence [ ]\nSearch: fit / gap / evidence [ ]\nRules-based automation: fit / gap / evidence [ ]\nCustom AI: fit / gap / evidence [ ]\nIdentity, data, and failure boundaries: [ ]\nRecommended option and assumptions: [ ]`,
    example: `# Synthetic example: support assistant\nOutcome: Help an agent find permitted, current material and prepare a draft.\nProcess change: Article ownership helps freshness but not cross-repository search.\nExisting product: Capabilities and licensing need customer verification.\nSearch: Smallest useful first experiment for permitted-source finding.\nRules: Keep refund and eligibility decisions in policy code and human review.\nCustom AI: Consider drafting only after retrieval passes representative cases.\nBoundary: Backend validates identity; retrieval filters access before content is read.\nRecommendation: Start with search and a human-reviewed draft path, no autonomous tools.\nDependency: Real identity and document access approval may change scope and estimate.`,
  },
  {
    id: 'proof-of-value-charter', title: 'Proof-of-value charter', stageId: 'prototype',
    decision: 'What will the experiment prove, and what result stops it?',
    reviewer: 'Sponsor, daily operator, and customer engineer',
    good: ['Uses representative cases and an explicit stop condition.', 'Names customer participation.', 'Separates control tests from answer-quality evaluation.'],
    mistake: 'Calling a polished demo a proof of value without a decision rule.',
    starter: `# Proof-of-value charter\nHypothesis: [ ]\nIn-scope workflow and exclusions: [ ]\nCustomer participants and data approvals: [ ]\nCases and expected outcomes: [ ]\nMeasures, denominators, and success threshold: [ ]\nStop conditions: [ ]\nTimebox and decision date: [ ]\nProceed / reframe / stop decision owner: [ ]`,
    example: `# Synthetic example: support assistant\nHypothesis: An agent can find a permitted, current source for common product questions.\nScope: Sourced draft for agent review. Exclude refunds and autonomous replies.\nParticipants: Support operations lead and two agents; real data approval pending.\nCases: Normal, ambiguous, stale, access-restricted, and sensitive questions.\nMeasure: Permitted-source match rate = correct source selections / evaluated questions.\nThreshold: Sponsor and operator must agree before running real-data trials.\nStop: Any restricted source is exposed, or no owner will maintain articles.\nDecision: Timebox the experiment; record failures and decide whether to continue.`,
  },
  {
    id: 'business-case-estimate', title: 'Business-case and estimation worksheet', stageId: 'build',
    decision: 'Is the expected benefit credible enough to fund the proposed scope?',
    reviewer: 'Sponsor, finance partner, and engineering lead',
    good: ['Separates one-time, recurring, variable, review, and support costs.', 'States volume, period, and uncertainty.', 'Does not equate released capacity with cash savings.'],
    mistake: 'Double-counting saved time and avoided staffing as separate benefits.',
    starter: `# Business-case and estimate\nPeriod and eligible volume: [ ]\nMeasured baseline and source: [ ]\nOne-time delivery cost: [ ]\nRecurring fixed cost: [ ]\nVariable cost per question: [ ]\nHuman review and escalation cost: [ ]\nSupport and content upkeep: [ ]\nBenefit type: capacity / cash / service quality [ ]\nExpected, optimistic, adverse assumptions: [ ]\nDependency, range, and owner: [ ]`,
    example: `# Synthetic example: support assistant\nPeriod: Monthly; eligible ticket volume is unverified.\nBaseline: Search and handling time must be measured before estimating savings.\nOne-time: Integration, access testing, evaluation, training, and rollout.\nRecurring fixed: Hosting, monitoring, and support ownership.\nVariable: Model and retrieval calls per question plus retries.\nHuman: Every draft is reviewed; escalations retain manual handling cost.\nBenefit: Potential agent capacity released, not assumed cash saved.\nScenarios: Vary eligible volume, source match, adoption, review time, and retries.\nDependency: Security approval and real document access may extend implementation.\nDecision: Do not quote payback until baseline, cost, and benefit inputs are validated.`,
  },
  {
    id: 'resource-loading', title: 'Resource loading by phase', stageId: 'build',
    decision: 'Can the planned roles and customer time support this scope, phase by phase?',
    reviewer: 'Delivery manager, FDE lead, and customer product owner',
    good: ['States scope, unknowns, and weekly hours before any total.', 'Keeps customer time visible and outside vendor services hours.', 'Is revised after discovery and reviewed before any commitment.'],
    mistake: 'Turning example FTE values into a price, a firm range, or one full-time person per title.',
    starter: loadingText('starter'),
    example: loadingText('example'),
  },
  {
    id: 'proposal-scope', title: 'Proposal and scope template', stageId: 'build',
    decision: 'What can the delivery team commit to, and what remains conditional?',
    reviewer: 'Customer sponsor, delivery lead, and security lead',
    good: ['Makes deliverables and acceptance evidence inspectable.', 'Excludes untested capabilities explicitly.', 'Separates dependencies and change control from commitments.'],
    mistake: 'Promising answer quality or a launch date before data and access are ready.',
    starter: `# Proposal and scope\nCustomer problem and desired outcome: [ ]\nIn scope and deliverables: [ ]\nOut of scope: [ ]\nAcceptance cases and approvers: [ ]\nCustomer dependencies and dates: [ ]\nDelivery assumptions and estimate range: [ ]\nRisks and change process: [ ]\nHandover owner and artifacts: [ ]`,
    example: `# Synthetic example: support assistant\nOutcome: Reduce agent search effort while retaining human review.\nIn scope: Permitted-source retrieval, draft display, escalation reason, test report.\nOut: Customer-facing auto-send, refund decisions, account-changing tools.\nAcceptance: Representative cases, zero access leaks, operator review, rollback rehearsal.\nDependencies: Customer supplies document owners, identity integration, and approved test data.\nEstimate: Range to be supplied after dependency checks; no fixed price is implied here.\nChange: Scope or data gaps require a written impact review before commitment.\nHandover: Support operations lead receives runbook, alerts, and regression cases.`,
  },
  {
    id: 'delivery-handover', title: 'Delivery handover checklist', stageId: 'ship',
    decision: 'Can the customer accept and operate the limited release?',
    reviewer: 'Operational owner, security approver, and sponsor',
    good: ['Names an owner for every control and alert.', 'Records approvals and residual risks.', 'Includes a rollback drill and a benefits review date.'],
    mistake: 'Treating a signed launch checklist as proof the system works in operation.',
    starter: `# Delivery handover checklist\nAcceptance evidence and open failures: [ ]\nSecurity, privacy, and business approvals: [ ]\nResidual risks and owner: [ ]\nRunbook and alert owner: [ ]\nRollback method and rehearsal: [ ]\nDocument and model update process: [ ]\nSupport training and contact: [ ]\nBenefits review date and denominator: [ ]\nProduct feedback owner: [ ]`,
    example: `# Synthetic example: support assistant\nAcceptance: Control tests on synthetic cases exist; real answer quality is not evaluated.\nApprovals: Real-data and pilot approvals pending.\nRisk: Permission-update delay must be measured and tested.\nRunbook: Support operations lead to own alerts and document review cadence.\nRollback: Hide drafts and return agents to manual search; rehearsal required.\nUpdates: Re-run retrieval, model, application, and security tests after changes.\nTraining: Agents practice opening sources and escalating uncertain cases.\nBenefits: Compare a defined pilot period with the measured baseline; date pending.\nProduct feedback: Delivery lead groups recurring failures and sends evidence to product team.`,
  },
];
