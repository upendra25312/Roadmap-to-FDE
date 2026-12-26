import type { StageData } from '../types/roadmap';

export const STAGES: StageData[] = [
  {
    id: 'hear',
    number: '01',
    name: 'HEAR',
    tagline: 'Clients ask for features. Find the outcome.',
    objective:
      'Uncover the real operational bottleneck, shadow daily operators, and lock a signed one-page outcome spec plus 20 real acceptance cases before writing production code.',
    azureEnterpriseTip:
      'Pull the Security & Responsible AI intake checklist into Week 1 using Azure DevOps Boards and Microsoft Teams Intelligent Recap so InfoSec and Legal align before any data moves.',
    expertUpgradeNote:
      'Pull the security questionnaire and "what the bot may never promise" policy boundary into Week 1 (Hear), not launch week.',
    fieldPlays: [
      {
        title: 'Two Discovery Calls',
        detail: 'Interview the executive sponsor for business ROI first, then interview daily operators separately for real friction and workarounds.',
      },
      {
        title: 'Sit With the Workflow Screen-by-Screen',
        detail: 'Watch an operator complete 5 real tasks end-to-end. Note every copy-paste, shadow spreadsheet, and unwritten rule.',
      },
      {
        title: 'One-Page Spec Signed Before Code',
        detail: 'Lock the measurable outcome, non-goals, forbidden promises, and named operational owner in a 1-page agreement.',
      },
    ],
    proofOfWork: [
      {
        id: 'hear-pow-1',
        title: 'Signed One-Page AI Spec',
        summary: 'Outcome, non-goals, forbidden promises, and measurable definition of done.',
        whatGoodLooksLike: [
          'Names a single business outcome metric and baseline.',
          'Explicitly lists forbidden promises (e.g., refunds, legal advice, pricing commitments).',
          'Signed off by both sponsor and operations lead before coding.',
        ],
      },
      {
        id: 'hear-pow-2',
        title: '20 Acceptance Cases (With Edge Cases)',
        summary: 'Real historical examples including messy, ambiguous, and adversarial cases.',
        whatGoodLooksLike: [
          'At least 40% are hard, incomplete, or policy-boundary cases.',
          'Each case has expected decision, required citations, and escalation rule.',
        ],
      },
      {
        id: 'hear-pow-3',
        title: 'Stakeholder & Blocker Map',
        summary: 'Identifies who decides, who operates daily, who owns InfoSec/Legal, and who can block launch.',
        whatGoodLooksLike: [
          'InfoSec and Legal contacts engaged in Week 1, not pre-launch.',
          'Named Day-2 operational owner identified.',
        ],
      },
    ],
    traps: [
      {
        id: 'hear-trap-1',
        trap: 'Building exactly what they asked for ("build us a chatbot")',
        doInstead: 'Spec the measurable business outcome and workflow decision first.',
        consequence: 'You ship a polished chat box that operators bypass because it does not fit their queue.',
      },
      {
        id: 'hear-trap-2',
        trap: 'Only talking to the executive sponsor',
        doInstead: 'Shadow daily operators to capture messy data and unwritten exceptions.',
        consequence: 'Demo works on clean slides but collapses on day-one production tickets.',
      },
      {
        id: 'hear-trap-3',
        trap: 'Starting without a definition of done or forbidden-promise list',
        doInstead: 'Agree on 20 acceptance cases and hard policy boundaries before code.',
        consequence: 'Scope creeps endlessly and legal liability (like Air Canada) goes unchecked.',
      },
    ],
    coreSkills: [
      'Outcome-first discovery interviewing',
      'Workflow shadowing & exception mapping',
      'Policy boundary & forbidden-promise scoping',
      'Week-1 Security & Responsible AI intake',
    ],
    starterLabs: [
      {
        id: 'hear-lab-1',
        title: 'Author a 1-Page AI Spec',
        task: 'Complete template 01-one-page-ai-spec.md for a real or target client workflow.',
        azureTask: 'Create an Azure DevOps Epic from 01-one-page-ai-spec.md and link Week-1 RAI intake.',
      },
      {
        id: 'hear-lab-2',
        title: 'Build a 20-Case Acceptance Matrix',
        task: 'Populate 02-twenty-case-eval-matrix.json with 10 normal, 6 edge, and 4 escalation cases.',
        azureTask: 'Format 20 real cases in JSONL ready for Microsoft Foundry Evaluations.',
      },
      {
        id: 'hear-lab-3',
        title: 'Run Week-1 Security Intake',
        task: 'Fill out 03-week-1-security-questionnaire.md covering ACLs, PII, and forbidden promises.',
        azureTask: 'Map data classification and Entra ID group boundaries in 03-week-1-security-questionnaire.md.',
      },
    ],
  },
  {
    id: 'prototype',
    number: '02',
    name: 'PROTOTYPE',
    tagline: 'Show something working, on their data, in days.',
    objective:
      'Prove feasibility fast on their messiest real records, establish a first cost-per-task estimate, and make a disciplined triage call before committing engineering weeks.',
    azureEnterpriseTip:
      'Use VS Code + GitHub Copilot with Microsoft Foundry Model Catalog to benchmark a small, fast model against a frontier model on real messy records before committing.',
    fieldPlays: [
      {
        title: 'Build a Live Vertical Slice During the Call',
        detail: 'Wire a rough, end-to-end slice on 10 real client records to surface data-hygiene surprises immediately.',
      },
      {
        title: 'Reverse Demo (User Drives)',
        detail: 'Hand the keyboard to the daily operator. Watch where they hesitate, distrust outputs, or ask for missing context.',
      },
      {
        title: 'Explicit Triage Call',
        detail: 'Decide in writing: Build Now, Reframe Scope, Escalate Data/Policy Blocker, or Kill Early.',
      },
    ],
    proofOfWork: [
      {
        id: 'proto-pow-1',
        title: 'Clicked-Through Prototype on Messy Data',
        summary: 'Working slice tested against real, uncleaned client records—not synthetic samples.',
        whatGoodLooksLike: [
          'Tested on at least 10–20 real messy records with broken formatting or missing fields.',
          'Operator reverse-demo notes captured.',
        ],
      },
      {
        id: 'proto-pow-2',
        title: 'Written Triage Decision',
        summary: 'Explicit Build / Reframe / Escalate / Kill record signed with sponsor.',
        whatGoodLooksLike: [
          'Documents what worked, what failed on messy data, and scope adjustments.',
        ],
      },
      {
        id: 'proto-pow-3',
        title: 'First Cost-per-Task Estimate',
        summary: 'Unit economics check comparing small vs. frontier models against manual baseline.',
        whatGoodLooksLike: [
          'Includes retry/loop multiplier and human-escalation cost.',
          'Uses smallest model that passes the 20 acceptance cases.',
        ],
      },
    ],
    traps: [
      {
        id: 'proto-trap-1',
        trap: 'Polishing the prototype into the production product',
        doInstead: 'Throw the prototype away on purpose and rebuild cleanly from the spec.',
        consequence: 'Fragile notebook hacks become unmaintainable production technical debt.',
      },
      {
        id: 'proto-trap-2',
        trap: 'Demoing on clean, cherry-picked sample data',
        doInstead: 'Test on the messiest scanned PDFs, truncated tables, and ambiguous tickets.',
        consequence: 'Stakeholders sign off on a mirage that breaks in week one of pilot.',
      },
      {
        id: 'proto-trap-3',
        trap: 'Reaching for the biggest frontier model by default',
        doInstead: 'Benchmark the smallest, cheapest model that passes your 20 cases.',
        consequence: 'Latency and token bills blow past ROI before launch.',
      },
    ],
    coreSkills: [
      'Plan-first coding agents & repo context files',
      'Model mechanics (tokens, context, structured outputs)',
      'Reverse-demo facilitation',
      'Early unit-economics & cost-per-task modeling',
    ],
    starterLabs: [
      {
        id: 'proto-lab-1',
        title: 'Benchmark Small vs. Frontier Models',
        task: 'Run your 20 acceptance cases against 1 small model and 1 frontier model and compare pass rate + cost.',
        azureTask: 'Compare two models in Microsoft Foundry Model Catalog via Azure AI Gateway.',
      },
      {
        id: 'proto-lab-2',
        title: 'Conduct a Reverse Demo',
        task: 'Record 3 usability friction points from letting an operator drive the prototype.',
        azureTask: 'Deploy preview to Azure Static Web Apps and capture operator feedback.',
      },
      {
        id: 'proto-lab-3',
        title: 'Complete Triage Record & Cost Check',
        task: 'Fill out 05-prototype-triage-record.md and run the Cost-per-Task Calculator.',
        azureTask: 'Document Azure Container Apps + Foundry token budget in 05-prototype-triage-record.md.',
      },
    ],
  },
  {
    id: 'build',
    number: '03',
    name: 'BUILD',
    tagline: 'Make it real inside their systems.',
    objective:
      'Engineer deterministic boundaries around the probabilistic model: index-time ACLs, typed MCP tool contracts, unhappy-path resilience, and CI-blocking automated tests.',
    azureEnterpriseTip:
      'Pair Foundry IQ (Azure AI Search: hybrid + semantic ranker + ACL security trimming) with MCP servers governed by Azure AI Gateway and Entra ID least-privilege identities.',
    fieldPlays: [
      {
        title: 'Architecture Design Review With Client Engineers',
        detail: 'Have their platform and security engineers poke holes in boundaries, failure modes, and data flows before scaling code.',
      },
      {
        title: 'Retrieval With Index-Time ACLs',
        detail: 'Tag every chunk with document permissions at ingestion time—never filter permissions after generation.',
      },
      {
        title: 'Safe Tool Calling via MCP + HITL',
        detail: 'Expose typed, stateless MCP tools (`2026-07-28`) with deterministic policy checks and human approval on risky writes.',
      },
    ],
    proofOfWork: [
      {
        id: 'build-pow-1',
        title: 'Reviewed Architecture Design Doc',
        summary: 'Separates probabilistic model judgment from deterministic policy and execution.',
        whatGoodLooksLike: [
          'Explicitly defines Evidence → Policy Decision → Controlled Action.',
          'Documents timeouts, retries, fallbacks, and circuit breakers.',
        ],
      },
      {
        id: 'build-pow-2',
        title: 'Measured Retrieval Quality on Real Corpus',
        summary: 'Hybrid search + reranking + verified ACL isolation on messy enterprise docs.',
        whatGoodLooksLike: [
          'Zero cross-tenant or unauthorized document leakage in ACL tests.',
          'Citations map back to exact source spans.',
        ],
      },
      {
        id: 'build-pow-3',
        title: 'Automated Tests Blocking Bad Merges in CI',
        summary: 'Unit, schema-validation, and recorded-LLM E2E tests running on every PR.',
        whatGoodLooksLike: [
          'Tests cover unhappy paths (timeouts, 429s, bad JSON, tool failures).',
        ],
      },
    ],
    traps: [
      {
        id: 'build-trap-1',
        trap: 'Going multi-agent before one agent works reliably',
        doInstead: 'Prove one single-agent workflow end-to-end first; split only when latency or context forces it.',
        consequence: 'Compounding errors, opaque debugging, and 5x token burn.',
      },
      {
        id: 'build-trap-2',
        trap: 'Bolting on access control rules at the end',
        doInstead: 'Attach ACL metadata to every document before indexing.',
        consequence: 'Employees retrieve confidential HR/finance records they should never see.',
      },
      {
        id: 'build-trap-3',
        trap: 'Ignoring the unhappy path',
        doInstead: 'Design timeouts, retries, rate limits, fallback responses, and human hand-off on day one.',
        consequence: 'First downstream API blip causes silent failures or hallucinated promises.',
      },
    ],
    coreSkills: [
      'Deterministic system boundaries & queues',
      'Hybrid retrieval, reranking & index-time ACLs',
      'Typed tool schemas & MCP (2026-07-28) HITL gates',
      'Recorded-LLM CI testing (unit + E2E)',
    ],
    starterLabs: [
      {
        id: 'build-lab-1',
        title: 'Enforce Index-Time ACL Filtering',
        task: 'Verify retrieval queries filter by user group metadata before returning context to the LLM.',
        azureTask: 'Configure a Foundry IQ (Azure AI Search) security-trimming filter with Entra ID group claims.',
      },
      {
        id: 'build-lab-2',
        title: 'Build a HITL-Gated MCP Tool',
        task: 'Implement a stateless MCP tool where write/refund actions require explicit human confirmation.',
        azureTask: 'Front your MCP server with Azure AI Gateway + Entra ID and test policy rejection.',
      },
      {
        id: 'build-lab-3',
        title: 'Add Unhappy-Path CI Tests',
        task: 'Write pytest cases simulating model timeout, invalid JSON, and tool 503 with graceful fallback.',
        azureTask: 'Wire pytest + Playwright smoke checks into GitHub Actions.',
      },
    ],
  },
  {
    id: 'ship',
    number: '04',
    name: 'SHIP',
    tagline: 'Prove quality, pass security, gate every deploy.',
    objective:
      'Replace launch optimism with quantified pilot scorecards, OWASP GenAI LLM Top 10 (2026) red-teaming, PII masking, and CI eval release gates.',
    azureEnterpriseTip:
      'Gate every release in GitHub Actions using Microsoft Foundry Evaluations, Azure AI Content Safety Prompt Shields, Microsoft Purview DLP, and Bicep/Terraform Landing Zone policies.',
    fieldPlays: [
      {
        title: 'Pilot Scorecard Reviewed Line-by-Line',
        detail: 'Review issues truly solved, escalation quality, and blended cost-per-task with the sponsor.',
      },
      {
        title: 'Red-Team Yourself Before Security Does',
        detail: 'Probe prompt injection, data exfiltration, and unbounded consumption against OWASP GenAI LLM Top 10 (2026).',
      },
      {
        title: 'Gated Deploys',
        detail: 'Automated golden-set evals decide what ships—never gut feel.',
      },
    ],
    proofOfWork: [
      {
        id: 'ship-pow-1',
        title: 'Quantified Pilot Scorecard',
        summary: 'Task resolution rate, split CSAT, latency, and cost-per-task vs. baseline.',
        whatGoodLooksLike: [
          'Shows both AI-only and human-escalated metrics.',
          'Includes 48-hour re-contact rate.',
        ],
      },
      {
        id: 'ship-pow-2',
        title: 'Red-Team & OWASP 2026 Mitigation Report',
        summary: 'Evidence of prompt-injection, PII masking, and consumption-limit controls.',
        whatGoodLooksLike: [
          'Maps controls across OWASP GenAI LLM Top 10 (2026) categories.',
          'PII scrubbed from outbound prompts and telemetry logs.',
        ],
      },
      {
        id: 'ship-pow-3',
        title: 'CI/CD Eval Gate & Named Rollback Owner',
        summary: 'Reproducible deploy pipeline with automated eval gate and 1-click rollback.',
        whatGoodLooksLike: [
          'Named on-call/rollback owner documented before go-live.',
        ],
      },
    ],
    traps: [
      {
        id: 'ship-trap-1',
        trap: 'Measuring quality with vibes ("looks good to me")',
        doInstead: 'Maintain a golden dataset and quantified before/after scorecard.',
        consequence: 'Silent regressions slip into production on every prompt tweak.',
      },
      {
        id: 'ship-trap-2',
        trap: 'Treating security review as a launch-week surprise',
        doInstead: 'Engage InfoSec in Week 1 and self-red-team before formal review.',
        consequence: 'Launch stalls for 6–12 weeks waiting on architecture rework.',
      },
      {
        id: 'ship-trap-3',
        trap: 'Going live without a named operational owner or rollback plan',
        doInstead: 'Assign the Day-2 owner and test rollback prior to cutover.',
        consequence: 'Nobody knows who can disable the bot during a live hallucination incident.',
      },
    ],
    coreSkills: [
      'Golden-set evals & calibrated LLM-as-judge',
      'OWASP GenAI LLM Top 10 (2026) mitigations',
      'PII masking & prompt-shield defenses',
      'IaC & CI/CD eval release gates',
    ],
    starterLabs: [
      {
        id: 'ship-lab-1',
        title: 'Run CI Golden-Set Eval Gate',
        task: 'Execute promptfoo on your 20-case matrix and block deploy if pass rate < 90%.',
        azureTask: 'Run Microsoft Foundry Evaluations in GitHub Actions as a deployment gate.',
      },
      {
        id: 'ship-lab-2',
        title: 'Verify PII Masking in Traces',
        task: 'Send synthetic SSN/email/phone inputs through Presidio and confirm zero raw PII in logs.',
        azureTask: 'Test Azure AI Content Safety + Purview DLP rules on staging payloads.',
      },
      {
        id: 'ship-lab-3',
        title: 'Execute a Rollback Drill',
        task: 'Document and time a full rollback to the previous known-good container tag.',
        azureTask: 'Verify Azure Container Apps revision traffic-shift rollback in under 2 minutes.',
      },
    ],
  },
  {
    id: 'run',
    number: '05',
    name: 'RUN',
    tagline: 'Go-live is halfway.',
    objective:
      'Monitor real business quality (not just uptime), turn every production incident into a permanent regression eval, and hand over operations cleanly so the client runs autonomously.',
    azureEnterpriseTip:
      'Share weekly Azure Monitor Workbooks with business sponsors, run nightly Foundry regression suites, and enforce Entra Access Reviews during client handover.',
    fieldPlays: [
      {
        title: 'Live Weekly Dashboards Read by the Sponsor',
        detail: 'Report true resolution, split CSAT, 48-hr re-contact rate, and cost per task in plain business language.',
      },
      {
        title: 'Post-Incident Notes → New Regression Evals',
        detail: 'Every production miss gets a written root-cause memo, a deterministic guard, and a new regression test.',
      },
      {
        title: 'Structured Handover Until Autonomous',
        detail: 'Pair-operate with client engineers, transfer runbooks, and capture the next high-ROI workflow to restart the loop.',
      },
    ],
    proofOfWork: [
      {
        id: 'run-pow-1',
        title: 'Live Quality + Cost + Latency Dashboard',
        summary: 'Non-engineer-friendly weekly view of split CSAT, re-contact, and spend.',
        whatGoodLooksLike: [
          'Tracks 48-hour re-contact rate and silent abandonment.',
          'Alerts on quality drift, not just HTTP 500s.',
        ],
      },
      {
        id: 'run-pow-2',
        title: 'Written Post-Incident Eval Note',
        summary: 'Root cause, customer impact, deterministic fix, and new regression eval ID.',
        whatGoodLooksLike: [
          'Turns every incident into a permanent CI regression case.',
        ],
      },
      {
        id: 'run-pow-3',
        title: 'Day-2 Handover Runbook & Next-Ask Brief',
        summary: 'Escalation SLAs, model-upgrade gate, and client sign-off for autonomous ops.',
        whatGoodLooksLike: [
          'Client team runs a full incident & upgrade drill without FDE intervention.',
        ],
      },
    ],
    traps: [
      {
        id: 'run-trap-1',
        trap: 'Monitoring uptime instead of answer quality',
        doInstead: 'Alert on wrong answers, 48-hr re-contact spikes, PII leaks, and 2nd-turn abandonment.',
        consequence: '200 OK status hides a broken customer experience for weeks.',
      },
      {
        id: 'run-trap-2',
        trap: 'Upgrading the underlying model without re-running evals',
        doInstead: 'Gate every model or prompt change through the full regression suite.',
        consequence: 'Silent behavior shifts break structured outputs or tone overnight.',
      },
      {
        id: 'run-trap-3',
        trap: 'Becoming the only person who can operate the system',
        doInstead: 'Pair-operate, document runbooks, and hand over ownership deliberately.',
        consequence: 'You stay trapped in permanent L2 support instead of moving to the next problem.',
      },
    ],
    coreSkills: [
      'Real-traffic trace & split-CSAT observability',
      'Blameless incident memos & regression capture',
      'Drift monitoring & model-upgrade gating',
      'Client team enablement & clean handover',
    ],
    starterLabs: [
      {
        id: 'run-lab-1',
        title: 'Build a 4-Metric Sponsor Dashboard',
        task: 'Configure Grafana panels for Split CSAT, 48-hr Re-contact, Time-to-Human, and Cost/Task.',
        azureTask: 'Build an Azure Monitor Workbook with the 4 Klarna Monday operational metrics.',
      },
      {
        id: 'run-lab-2',
        title: 'Write a Post-Incident Eval Note',
        task: 'Complete 07-post-incident-eval-note.md and append 1 new regression case to your eval matrix.',
        azureTask: 'Add the incident case to your nightly Microsoft Foundry regression schedule.',
      },
      {
        id: 'run-lab-3',
        title: 'Complete Day-2 Handover Sign-Off',
        task: 'Finalize 08-day2-handover-runbook.md and run a tabletop handover with the client ops owner.',
        azureTask: 'Complete Entra Access Review and transfer Azure Monitor alert ownership.',
      },
    ],
  },
];

export const TOTAL_CHECKPOINTS = STAGES.reduce(
  (total, stage) => total + stage.proofOfWork.length + stage.starterLabs.length,
  0
);
