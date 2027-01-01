import type { StageData, StageId } from '../types/roadmap';

// Ids ("hear", "ship"…) and checkpoint ids are saved in visitors' browsers and old links.
// Change labels and slugs freely; never change ids.
export const STAGES: StageData[] = [
  {
    id: 'hear',
    slug: 'discover',
    number: '1',
    name: 'Discover',
    summary: 'Agree on the problem and how success will be measured.',
    tagline: 'Agree the goal',
    fieldStories: [
      { title: '“We Need AI” Is a Clue, Not a Requirement', date: 'Oct 27, 2026', readTime: '13 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-10-27-ai-presales-playbook-from-interest-to-next-step.html' },
      { title: 'How to Prepare for Microsoft AB-730 and AB-731', date: 'May 24, 2026', readTime: '10 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-05-24-how-to-prepare-for-microsoft-ab-730-and-ab-731.html' },
    ],
    why: 'A request for a feature rarely names the real bottleneck. If the problem, the baseline and the owner are unclear now, no later test can show whether the system helped.',
    actions: [
      { title: 'Talk to the sponsor and the operators separately', detail: 'Ask the sponsor which business result matters. Ask daily operators where the work actually slows down and what they do to get around it.' },
      { title: 'Watch real work', detail: 'Observe several complete tasks. Note every copy-paste, side spreadsheet and unwritten rule.' },
      { title: 'Write a one-page outcome spec', detail: 'State the outcome, baseline, non-goals, commitments the system must never make, and the operational owner.' },
      { title: 'Start the security review', detail: 'Raise data classification, access rules and legal limits in the first week, not before launch.' },
    ],
    proofOfWork: [
      {
        id: 'hear-pow-1',
        title: 'One-page outcome spec',
        decision: 'Whether this problem is worth solving, and whether AI is a reasonable way to solve it.',
        evidence: ['One outcome metric with a measured baseline', 'Non-goals and commitments the system must never make', 'Named sponsor, operations lead and operational owner'],
        reviewer: 'Business sponsor and operations lead',
        changes: 'The baseline shows the problem is small, or a rule or form change would solve it.',
      },
      {
        id: 'hear-pow-2',
        title: 'Starter set of acceptance cases',
        decision: 'What “correct” means before anything is built.',
        evidence: ['Real or realistic cases, including ambiguous, incomplete and hostile ones', 'Expected action, required sources and escalation rule for each', 'Start with about 20; grow the set as you learn'],
        reviewer: 'Subject-matter experts who handle these cases today',
        changes: 'Experts disagree about the right answer. Resolve the policy before testing the system.',
      },
      {
        id: 'hear-pow-3',
        title: 'Stakeholder and blocker map',
        decision: 'Who decides, who operates, and who can stop the launch.',
        evidence: ['Security, privacy and legal contacts', 'Day-2 operational owner', 'Long-lead items such as access, quota and network changes'],
        reviewer: 'Sponsor',
        changes: 'No one will own the system after launch.',
      },
    ],
    completion: [
      'The sponsor and operations lead agree on one outcome and its baseline.',
      'You can say who operates the system after you leave.',
      'You have written down why AI is, or is not, appropriate here.',
    ],
    traps: [
      { id: 'hear-trap-1', trap: 'Building exactly what was asked for ("build us a chatbot")', doInstead: 'Specify the business outcome and the workflow decision first.', consequence: 'A polished chat box that operators bypass because it does not fit their queue.' },
      { id: 'hear-trap-2', trap: 'Only talking to the executive sponsor', doInstead: 'Observe daily operators to find messy data and unwritten exceptions.', consequence: 'The demo works on clean examples and fails on ordinary tickets.' },
      { id: 'hear-trap-3', trap: 'Starting without a definition of done', doInstead: 'Agree on acceptance cases and hard policy limits before writing code.', consequence: 'Scope keeps growing and no one can say whether the system is ready.' },
    ],
    coreSkills: ['Discovery interviewing', 'Workflow observation', 'Scoping policy limits', 'Early security intake'],
    starterLabs: [
      { id: 'hear-lab-1', title: 'Write a one-page AI spec', task: 'Complete template 01-one-page-ai-spec.md for a real or realistic workflow.', azureTask: 'Create an Azure DevOps Epic from 01-one-page-ai-spec.md and link the Week-1 Responsible AI intake.' },
      { id: 'hear-lab-2', title: 'Build a 20-case starter matrix', task: 'Adapt 02-twenty-case-eval-matrix.json: 10 normal, 6 edge and 4 escalation cases.', azureTask: 'Format your cases as JSONL ready for Microsoft Foundry evaluations.' },
      { id: 'hear-lab-3', title: 'Run a Week-1 security intake', task: 'Fill out 03-week-1-security-questionnaire.md: access rules, personal data and forbidden commitments.', azureTask: 'Map data classification and Entra ID group boundaries in 03-week-1-security-questionnaire.md.' },
    ],
  },
  {
    id: 'prototype',
    slug: 'prototype',
    number: '2',
    name: 'Prototype',
    summary: 'Test the riskiest assumption with realistic data.',
    tagline: 'Test the biggest risk',
    fieldStories: [
      { title: 'The Enterprise AI Model Layer: When to Use Azure AI Foundry Model Router and When Not To', date: 'May 20, 2026', readTime: '11 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-05-20-the-enterprise-ai-model-layer-azure-model-router.html', note: 'Uses the Azure names current when it was written.' },
    ],
    why: 'A prototype is an experiment, not an early product. Its job is to show what is hard, such as poor documents or missing access, while changing course is still cheap.',
    actions: [
      { title: 'Name the riskiest assumption', detail: 'For example: the answer exists in documents the user is allowed to read.' },
      { title: 'Build one thin slice', detail: 'One path from question to answer, on realistic data you are permitted to use.' },
      { title: 'Let the operator drive', detail: 'Watch where they hesitate, distrust the output or ask for missing context.' },
      { title: 'Decide in writing', detail: 'Proceed, reframe, escalate a blocker, or stop.' },
    ],
    proofOfWork: [
      {
        id: 'proto-pow-1',
        title: 'Thin slice tested on realistic data',
        decision: 'Whether the riskiest assumption holds.',
        evidence: ['Results on representative and difficult cases', 'Failures listed with their cause', 'Operator feedback from hands-on use'],
        reviewer: 'Daily operators and a client engineer',
        changes: 'Failures come from missing or wrong data that the project cannot fix.',
      },
      {
        id: 'proto-pow-2',
        title: 'Written proceed, reframe or stop decision',
        decision: 'Whether to spend engineering weeks on this.',
        evidence: ['What worked and what failed', 'Open assumptions', 'Scope changes'],
        reviewer: 'Sponsor',
        changes: 'A key assumption remains untested, or a policy owner has not approved the use.',
      },
      {
        id: 'proto-pow-3',
        title: 'First cost-per-task estimate',
        decision: 'Whether the economics can work at the expected volume.',
        evidence: ['Model calls and retries per task', 'Human review and escalation cost', 'Comparison with the current process'],
        reviewer: 'Sponsor and engineering lead',
        changes: 'Volume, escalation rate or model price differs materially from the estimate.',
      },
    ],
    completion: [
      'The riskiest assumption has a result, not an opinion.',
      'An operator has used the slice.',
      'The decision and its open assumptions are written down.',
    ],
    traps: [
      { id: 'proto-trap-1', trap: 'Polishing the prototype into the production product', doInstead: 'Decide deliberately what to keep and rebuild the rest from the spec.', consequence: 'Fragile shortcuts become production technical debt.' },
      { id: 'proto-trap-2', trap: 'Demonstrating on clean, cherry-picked data', doInstead: 'Test scanned files, truncated tables and ambiguous tickets.', consequence: 'Stakeholders approve something that fails in the first week of the pilot.' },
      { id: 'proto-trap-3', trap: 'Reaching for the largest model by default', doInstead: 'Compare a smaller model on the same cases and keep it if it meets the bar.', consequence: 'Higher latency and cost than the task needs.' },
    ],
    coreSkills: ['Thin-slice delivery', 'Model behaviour: tokens, context, structured output', 'Observing users', 'Unit economics'],
    starterLabs: [
      { id: 'proto-lab-1', title: 'Compare two models', task: 'Run your cases against a smaller and a larger model. Record pass rate, latency and cost.', azureTask: 'Compare two models from the Microsoft Foundry model catalog and record the same three measures.' },
      { id: 'proto-lab-2', title: 'Let the user drive', task: 'Record three points of friction while an operator uses the prototype.', azureTask: 'Deploy a preview to Azure Static Web Apps and capture operator feedback.' },
      { id: 'proto-lab-3', title: 'Record the decision and cost', task: 'Fill out 05-prototype-triage-record.md and run the cost-per-task calculator.', azureTask: 'Record the Azure hosting and Foundry token budget in 05-prototype-triage-record.md.' },
    ],
  },
  {
    id: 'build',
    slug: 'build',
    number: '3',
    name: 'Build',
    summary: 'Connect the solution to the customer’s systems.',
    tagline: 'Connect real systems',
    fieldStories: [
      { title: 'Enterprise AI Architecture Patterns: From Business Workflow to Solution Blueprint', date: 'Dec 31, 2026', readTime: '7 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-12-31-ai-architecture-patterns-before-you-say-agent.html' },
      { title: 'Who Is Your AI Agent, Really? The Zero Standing Privilege Fix for Agentic AI', date: 'Jul 14, 2026', readTime: '9 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-07-14-ai-agent-zero-standing-privilege.html' },
      { title: 'The Universal Translator: Rewiring AI with MCP', date: 'Dec 27, 2025', readTime: '12 min read', url: 'https://portfolio.upendrakumar.com/blog/2025-12-27-model-context-protocol.html' },
    ],
    why: 'Most of the engineering is around the model: identity, permissions, data freshness, failures and deployment. Some of these controls can be deterministic. The model’s behaviour remains probabilistic, so the whole system still needs testing and monitoring.',
    actions: [
      { title: 'Draw the boundaries', detail: 'Show the interface, backend, retrieval and tools, and which identity each call uses.' },
      { title: 'Preserve and enforce permissions', detail: 'Capture source permissions at ingestion, then check them at retrieval and again at tool execution. Stored metadata alone enforces nothing.' },
      { title: 'Design the failure paths', detail: 'Timeouts, limited retries, safe fallbacks and escalation to a person.' },
      { title: 'Automate build and deployment', detail: 'Tests on every change, and configuration kept outside the code.' },
    ],
    proofOfWork: [
      {
        id: 'build-pow-1',
        title: 'Reviewed architecture design',
        decision: 'Where model judgment ends and code, policy or people take over.',
        evidence: ['Data flow with identities and permission checks', 'What happens on each failure', 'Options rejected, with reasons'],
        reviewer: 'Client platform and security engineers',
        changes: 'A new data source, a write action or a residency requirement.',
      },
      {
        id: 'build-pow-2',
        title: 'Retrieval and access test results',
        decision: 'Whether users get the right sources and only the ones they may see.',
        evidence: ['Retrieval results on representative questions', 'Access tests for users who must be refused', 'Behaviour after a permission change or document update'],
        reviewer: 'Data owner and security',
        changes: 'Any unauthorised result, or a permission change that takes longer to apply than agreed.',
      },
      {
        id: 'build-pow-3',
        title: 'Automated tests that block bad merges',
        decision: 'Whether a change is safe to merge.',
        evidence: ['Unit and contract tests', 'Failure-path tests: timeout, rate limit, bad output, tool error', 'A recent run in CI'],
        reviewer: 'Engineering lead',
        changes: 'A production failure that no test would have caught.',
      },
    ],
    completion: [
      'A user without access cannot retrieve or act on restricted data in your tests.',
      'Every dependency failure has a defined, tested behaviour.',
      'Someone other than you can deploy it from the repository.',
    ],
    traps: [
      { id: 'build-trap-1', trap: 'Adding several agents before one path works reliably', doInstead: 'Prove one workflow first. Add orchestration only when the steps cannot be written down in advance.', consequence: 'Errors compound, debugging gets harder and cost rises.' },
      { id: 'build-trap-2', trap: 'Adding access control at the end', doInstead: 'Design ingestion and query-time enforcement together from the start.', consequence: 'People retrieve records they should never see.' },
      { id: 'build-trap-3', trap: 'Ignoring the unhappy path', doInstead: 'Design timeouts, retries, rate limits, fallbacks and hand-off early.', consequence: 'A downstream outage causes silent failures or invented answers.' },
    ],
    coreSkills: ['Service design', 'Retrieval and authorisation', 'Typed tool interfaces', 'CI and deployment automation'],
    starterLabs: [
      { id: 'build-lab-1', title: 'Enforce permissions at query time', task: 'Filter retrieval by the caller’s groups before any text reaches the model, and write a test that proves refusal.', azureTask: 'Choose native ACL trimming where the source supports it, or an application-managed security filter in Azure AI Search. Test a refused caller and permission-update lag.' },
      { id: 'build-lab-2', title: 'Gate a write tool with approval', task: 'Implement a tool where a refund or update requires explicit human confirmation and an authorisation check.', azureTask: 'Publish the tool through Azure AI Gateway with Entra ID and test that policy rejects an unapproved call.' },
      { id: 'build-lab-3', title: 'Test the failure paths', task: 'Simulate model timeout, invalid JSON and a tool 503, and check the fallback.', azureTask: 'Run those tests in GitHub Actions on every pull request.' },
    ],
  },
  {
    id: 'ship',
    slug: 'launch',
    number: '4',
    name: 'Launch',
    summary: 'Release with evidence and a recovery plan.',
    tagline: 'Release safely',
    fieldStories: [
      { title: 'The Compliance Gap in AI Platforms Is Not Security. It Is Proof.', date: 'Mar 21, 2026', readTime: '15 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-03-21-ai-compliance-gap.html' },
      { title: '95% of AI Pilots Fail. Microsoft\'s Citadel Governance Hub Is Built for the 5% That Won\'t.', date: 'Aug 8, 2026', readTime: '12 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-08-08-citadel-governance-hub-ai-at-scale.html' },
    ],
    why: 'Launch is a decision someone must be able to defend. That takes results on cases the team did not tune against, a list of failures that block release, and a way back.',
    actions: [
      { title: 'Evaluate on representative and held-out cases', detail: 'Keep some cases out of day-to-day tuning. Use human review where automated scoring is unreliable.' },
      { title: 'Define release-blocking failures', detail: 'For example, any unauthorised disclosure or any commitment the system may not make.' },
      { title: 'Test misuse', detail: 'Try prompt injection, data exfiltration and runaway consumption.' },
      { title: 'Plan the rollout and the rollback', detail: 'Start with a small group, name who can switch it off, and rehearse it.' },
    ],
    proofOfWork: [
      {
        id: 'ship-pow-1',
        title: 'Evaluation report and pilot scorecard',
        decision: 'Whether quality is good enough for this risk level.',
        evidence: ['Results by category, not one average', 'Critical failures listed individually', 'Latency and cost against the baseline'],
        reviewer: 'Sponsor, operations lead and subject-matter experts',
        changes: 'A new failure category, or live traffic that differs from the test set.',
      },
      {
        id: 'ship-pow-2',
        title: 'Security test and mitigation report',
        decision: 'Whether remaining security risk is accepted, and by whom.',
        evidence: ['Attacks attempted and results', 'Mapping to the OWASP GenAI LLM Top 10 (2026)', 'Known gaps and their owner'],
        reviewer: 'Security and privacy',
        changes: 'A new tool, data source or model, or a newly published attack that applies.',
      },
      {
        id: 'ship-pow-3',
        title: 'Release gate and named rollback owner',
        decision: 'Who approves release and who can reverse it.',
        evidence: ['Automated gate in the pipeline', 'Rehearsed rollback with its measured duration', 'Named on-call owner'],
        reviewer: 'Operational owner',
        changes: 'The owner leaves or the rollback rehearsal fails.',
      },
    ],
    completion: [
      'No release-blocking failure is open.',
      'Users have accepted it on their own tasks.',
      'A named person approved the release, and rollback has been rehearsed.',
    ],
    traps: [
      { id: 'ship-trap-1', trap: 'Judging quality by impression ("looks good to me")', doInstead: 'Keep a versioned evaluation set and compare before and after.', consequence: 'Regressions reach production with a prompt or model change.' },
      { id: 'ship-trap-2', trap: 'Treating security review as a launch-week task', doInstead: 'Involve security from the first week and test misuse yourself first.', consequence: 'Late findings force rework and delay the launch.' },
      { id: 'ship-trap-3', trap: 'Going live without an owner or rollback plan', doInstead: 'Assign the operational owner and rehearse rollback before cutover.', consequence: 'During an incident, no one knows who can turn the system off.' },
    ],
    coreSkills: ['Evaluation design', 'OWASP GenAI risks', 'Sensitive-data handling', 'Release automation'],
    starterLabs: [
      { id: 'ship-lab-1', title: 'Gate a release on evaluations', task: 'Run your cases in CI and block the deploy on any critical failure or a drop below your agreed pass rate.', azureTask: 'Run Microsoft Foundry evaluations in GitHub Actions as a deployment gate.' },
      { id: 'ship-lab-2', title: 'Check what reaches your logs', task: 'Send synthetic email, phone and ID values through the system and inspect traces and logs for them.', azureTask: 'Test content safety and data-loss rules on staging payloads and inspect Application Insights.' },
      { id: 'ship-lab-3', title: 'Rehearse a rollback', task: 'Roll back to the previous known-good version and record how long it takes.', azureTask: 'Shift Azure Container Apps traffic to the previous revision and record the time.' },
    ],
  },
  {
    id: 'run',
    slug: 'operate',
    number: '5',
    name: 'Operate',
    summary: 'Measure adoption, improve quality, and transfer ownership.',
    tagline: 'Keep it healthy',
    fieldStories: [
      { title: 'Designing DR for Azure APIM and AI Foundry: UAE North to Sweden Central', date: 'Apr 18, 2026', readTime: '12 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-04-18-azure-apim-ai-foundry-dr-uae-sweden.html', note: 'Uses the Azure names current when it was written.' },
      { title: 'Well-Architected AI: The "Go-Live" Playbook', date: 'Jan 19, 2026', readTime: '14 min read', url: 'https://portfolio.upendrakumar.com/blog/2026-01-19-well-architected-ai-go-live-playbook.html' },
    ],
    why: 'A system can be available and still be wrong or unused. The goal is reliable operation by the customer, with appropriate human oversight and clear ownership.',
    actions: [
      { title: 'Review a small dashboard with the business', detail: 'Task success, adoption, latency, cost and escalation, in plain language.' },
      { title: 'Turn incidents into tests', detail: 'Record impact and cause, fix it, and add a case that would catch it again.' },
      { title: 'Re-evaluate every change', detail: 'Model, prompt, data and tool changes all go through the same gate.' },
      { title: 'Hand over on purpose', detail: 'The client team runs drills without you before you leave.' },
    ],
    proofOfWork: [
      {
        id: 'run-pow-1',
        title: 'Quality, cost and latency report',
        decision: 'Whether to expand, fix, pause or retire the system.',
        evidence: ['Task success and repeat contacts', 'Adoption among intended users', 'Escalation, latency and cost trends'],
        reviewer: 'Sponsor and operational owner, on a regular schedule',
        changes: 'A metric crosses its agreed threshold.',
      },
      {
        id: 'run-pow-2',
        title: 'Incident note with a regression case',
        decision: 'What changes so this failure is caught next time.',
        evidence: ['Customer impact and cause, including what is still unknown', 'Fix applied: code, policy, data or prompt', 'New case in the evaluation set'],
        reviewer: 'Operational owner',
        changes: 'The failure recurs.',
      },
      {
        id: 'run-pow-3',
        title: 'Handover runbook and next-step brief',
        decision: 'Whether the client team can operate without you.',
        evidence: ['Named owners for alerts, upgrades and rollback', 'Drills completed by the client team', 'Field feedback sent to the product team'],
        reviewer: 'Operational owner and sponsor',
        changes: 'A drill fails or an owner changes.',
      },
    ],
    completion: [
      'The client team has handled a drill incident and an upgrade on their own.',
      'Every alert has a named owner.',
      'Feedback from the field reaches the people who can change the product.',
    ],
    traps: [
      { id: 'run-trap-1', trap: 'Monitoring uptime but not answer quality', doInstead: 'Watch wrong answers, repeat contacts, data leaks and abandonment.', consequence: 'Successful responses hide a poor customer experience.' },
      { id: 'run-trap-2', trap: 'Changing the model without re-running evaluations', doInstead: 'Send every model or prompt change through the regression set.', consequence: 'Output format or behaviour shifts without anyone noticing.' },
      { id: 'run-trap-3', trap: 'Being the only person who can operate the system', doInstead: 'Pair-operate, write runbooks and hand over ownership.', consequence: 'You become permanent support and the client stays dependent.' },
    ],
    coreSkills: ['Observability', 'Incident review', 'Change control', 'Team enablement'],
    starterLabs: [
      { id: 'run-lab-1', title: 'Build a four-metric dashboard', task: 'Chart task success, repeat contacts, time to a person, and cost per task.', azureTask: 'Build the same four measures in an Azure Monitor workbook.' },
      { id: 'run-lab-2', title: 'Write an incident note', task: 'Complete 07-post-incident-eval-note.md and add one regression case.', azureTask: 'Add the incident case to a scheduled Foundry evaluation run.' },
      { id: 'run-lab-3', title: 'Hand over with a drill', task: 'Complete 08-day2-handover-runbook.md and run a tabletop drill with the operational owner.', azureTask: 'Transfer Azure Monitor alert ownership and complete an Entra access review.' },
    ],
  },
];

export const stageById = (id: StageId) => STAGES.find((s) => s.id === id)!;
export const stagePath = (id: StageId) => `/roadmap/${stageById(id).slug}/`;

export const TOTAL_DELIVERABLES = STAGES.reduce((n, s) => n + s.proofOfWork.length, 0);
export const TOTAL_EXERCISES = STAGES.reduce((n, s) => n + s.starterLabs.length, 0);
export const TOTAL_CHECKPOINTS = TOTAL_DELIVERABLES + TOTAL_EXERCISES;

/** Shown with the Azure examples. */
export const AZURE_STAGE_TIPS: Record<StageId, string> = {
  hear: 'Start with a workflow observation, a measured baseline and named owners. Track security and data questions before moving real records.',
  prototype: 'Test representative cases with the smallest suitable model and approved data. Compare models only after the task and pass criteria are clear.',
  build: 'Start with backend identity checks, permitted-source retrieval and one model call. In Azure AI Search, native ACL trimming depends on the source; security filters are enforced by your application.',
  ship: 'Gate the release on agreed evaluation and security cases, then rehearse rollback. Add specialist controls for risks the threat review identifies.',
  run: 'Review quality, eligible-user adoption, cost and incidents with the operational owner. Automate regression checks before expanding usage.',
};

/** The self-check's weakest stages, in roadmap order. Empty when every answer was yes. */
export function focusStages(scores: Record<StageId, number>): StageData[] {
  const lowest = Math.min(...STAGES.map((s) => scores[s.id]));
  return lowest >= 5 ? [] : STAGES.filter((s) => scores[s.id] === lowest);
}
