// Azure Enterprise lens content, as of Dec 2026.
// Statuses not stated by a source are "Verify Docs". Open items are listed in VERIFICATION_CHECKLIST.md.
import type { AzureGotcha, AzureService, AzureStageContent, PracticeLink, StageId } from '../types/roadmap';

const LEARN = 'https://learn.microsoft.com/en-us';
const ASN = 'https://aiskillsnavigator.microsoft.com/';

/** The only Microsoft and partner links the site may render. No tracking parameters. */
export const LINKS = {
  ignite: 'https://devblogs.microsoft.com/foundry/whats-new-in-microsoft-foundry-ignite-2026/',
  rbac: `${LEARN}/azure/foundry/concepts/rbac-foundry`,
  projectsRef: `${LEARN}/azure/templates/microsoft.cognitiveservices/accounts/projects`,
  foundryIq: `${LEARN}/azure/foundry/agents/concepts/what-is-foundry-iq`,
  searchWhatsNew: `${LEARN}/azure/search/whats-new`,
  webIq: 'https://www.microsoft.com/en-us/webiq',
  agentFramework: 'https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/',
  aiGateway: 'https://techcommunity.microsoft.com/blog/integrationsonazureblog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644',
  agent365: 'https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753',
  entraAgentId: `${LEARN}/entra/agent-id/agent-identities`,
  routerWhatsNew: `${LEARN}/azure/foundry/foundry-models/whats-new-model-router`,
  router: `${LEARN}/azure/foundry/openai/concepts/model-router`,
  promptShields: `${LEARN}/azure/foundry/openai/concepts/content-filter-prompt-shields`,
  redTeaming: `${LEARN}/azure/foundry/concepts/ai-red-teaming-agent`,
  observability: `${LEARN}/azure/foundry/concepts/observability`,
  voiceObservability: `${LEARN}/azure/foundry/agents/concepts/voice-agent-observability`,
  landingZones: 'https://azure.github.io/AI-Landing-Zones/',
  defenderNotes: `${LEARN}/azure/defender-for-cloud/release-notes`,
  asn: ASN,
  ab731: `${LEARN}/credentials/certifications/ai-transformation-leader/`,
  ai901: `${LEARN}/credentials/certifications/azure-ai-fundamentals/`,
  appsAgentsPath: `${LEARN}/training/paths/get-started-ai-apps-agents/`,
  skillAgents: `${LEARN}/credentials/applied-skills/get-started-developing-agents-in-microsoft-foundry/`,
  skillMcp: `${LEARN}/credentials/applied-skills/integrate-model-context-protocol-tools-with-agents-in-microsoft-foundry/`,
  agentFrameworkModule: `${LEARN}/training/modules/develop-ai-agent-with-semantic-kernel/`,
  ai103: `${LEARN}/credentials/certifications/azure-ai-apps-and-agents-developer-associate/`,
  ai103Guide: `${LEARN}/credentials/certifications/resources/study-guides/ai-103`,
  finops: `${ASN}en-us/playlists/precreated/precreatedplaylist-ff0ee36feb59e98babf17c9e9df8217c77d92340c1b31557311bbdb51cbe28b4`,
  ab100: `${LEARN}/credentials/certifications/agentic-ai-business-solutions-architect/`,
  proBadge: `${ASN}en-us/playlists/precreated/precreatedplaylist-fea5f324ae713ca1696aca167ad50c221745ff5c6fd017f8efe2ee15353de958`,
  wafAi: `${LEARN}/azure/well-architected/ai/`,
  cafPlan: `${LEARN}/azure/cloud-adoption-framework/ai/plan`,
  toolbox: `${LEARN}/azure/foundry/agents/how-to/tools/toolbox`,
  defenderFoundry: `${LEARN}/training/paths/defender-for-cloud-ai-foundry-protect/`,
  purviewAi: `${LEARN}/training/paths/purview-protect-ai/`,
  frontier: 'https://skillupwithlevelup.com/frontier',
} as const;

export const NAMING_NOTE =
  'Updated for Dec 2026 Microsoft naming (post-Ignite Nov 2026 · verify current GA/Preview status & regional pricing before procurement)';

export const DISCLAIMER =
  'Independent personal curation by Upendra Kumar—not official Microsoft or employer guidance. Verify GA/Preview statuses, API versions, exam outlines, and regional pricing via Microsoft Learn, AI Skills Navigator, and the Azure Pricing Calculator before procurement or production commitments.';

const FOUNDRY: AzureService = {
  name: 'Microsoft Foundry (ai.azure.com)',
  legacyNames: ['Azure AI Foundry'],
  releaseStatus: 'GA',
  detail:
    'Foundry (New) projects live under Microsoft.CognitiveServices/accounts/projects; Foundry (Classic) is Hubs and legacy ML. Built-in roles: Foundry Agent Consumer, Foundry User, Foundry Project Manager, Foundry Account Owner, Foundry Owner. Role IDs are unchanged, so use GUIDs in IaC during the rename rollout. Projects on one resource share some resource-level capabilities: use separate resources when resource-scoped files need independent access.',
  learnUrl: LINKS.rbac,
};

const GATEWAY: AzureService = {
  name: 'Azure AI Gateway',
  legacyNames: ['custom APIM policies for LLMs'],
  releaseStatus: 'GA',
  detail:
    'OpenAI-compatible and Anthropic Messages API access, MCP tool governance (incl. the July 2026 spec), Entra ID access, Content Safety screening, token attribution and enforced cost limits (ai.gateway.azure.com). 10,000 free requests per subscription each month. Paid billing starts January 1, 2027: above 10,000 and up to 10M requests is $500 per gateway per month (billed hourly); above 10M adds $20 per additional million. Regional USD prices finalize at billing start.',
  featureStatuses: [{ capability: 'Model Router auto selection', status: 'Preview' }],
  verifyPricingOrTerms: true,
  learnUrl: LINKS.aiGateway,
};

export const STAGE_AZURE: Record<StageId, AzureStageContent> = {
  hear: {
    core: [
      FOUNDRY,
      { name: 'Microsoft Entra Agent ID sponsor', releaseStatus: 'Verify Docs', detail: 'Assign a human or group sponsor to each agent identity.', learnUrl: LINKS.entraAgentId },
      { name: 'Microsoft Purview DSPM for AI intake', releaseStatus: 'Verify Docs', detail: 'Start the data-security intake with InfoSec in Week 1.' },
    ],
    scaleOut: [
      { name: 'Azure AI Landing Zones', releaseStatus: 'Verify Docs', detail: 'Private Endpoints, hub-spoke networking and Private DNS zones, CMK planning, Microsoft Cloud Security Benchmark alignment. Verify the Bicep AVM module name before copying it into IaC.', learnUrl: LINKS.landingZones },
    ],
    replaces: 'Linear, Granola, ad-hoc security docs',
    playbooks: [
      {
        title: 'Week-1 long-lead blockers',
        items: [
          'Token/model quota requests and region capacity checks (Model Router is not in Azure Government)',
          'Hub-spoke Private DNS zone and outbound firewall/proxy tickets',
          'InfoSec intake slot and sample-data legal approval',
          'Deployment type and data residency decision: Global Standard vs. Data Zone Standard vs. Regional Standard (critical for regulated BFSI and healthcare)',
          'Modified Abuse Monitoring exemption check for sensitive workloads',
          'Responsible AI Impact Assessment / Transparency Note, with local regulatory hooks such as RBI, DPDP or the EU AI Act where applicable',
        ],
      },
    ],
  },
  prototype: {
    core: [
      { name: 'Microsoft Foundry Model Catalog', legacyNames: ['Azure AI Foundry'], releaseStatus: 'GA', detail: 'More than 11,000 models.', learnUrl: LINKS.ignite },
      { name: 'Foundry IQ serverless prototyping', legacyNames: ['Azure AI Search'], releaseStatus: 'Verify Docs', detail: 'Consumption-style retrieval for prototypes. Check the portal before calling it GA.', learnUrl: LINKS.searchWhatsNew },
      GATEWAY,
    ],
    scaleOut: [
      { name: 'Foundry Dev Pack and Foundry CLI (azd ai)', releaseStatus: 'GA', detail: 'Windows: winget install Microsoft.FoundryDevPack. macOS: brew install --cask microsoft/foundry/devpack && foundry-devpack install. Foundry Skill works in GitHub Copilot, Claude Code and Cursor.', learnUrl: LINKS.ignite },
      { name: 'Model Router', featureStatuses: [{ capability: 'Auto (model="auto")', status: 'Preview' }, { capability: 'Messages API and per-request controls', status: 'Preview' }, { capability: 'Base router', status: 'Verify' }], detail: '45-model pool with Responses API support. Auto processes data as Global Standard. Not available in Azure Government.', learnUrl: LINKS.router },
      { name: 'Web IQ', iqWorkload: 'Web IQ', releaseStatus: 'Verify Docs', verifyPricingOrTerms: true, detail: '$1 per 1,000 Browse calls; $7 per 1,000 Web, News, Images, Videos and Places calls. Other tiers exist: verify the full pricing table.', learnUrl: LINKS.webIq },
    ],
    replaces: 'Cursor + FastAPI + LiteLLM + Supabase',
    playbooks: [
      { title: 'Field tip: locked-down VDI fallback', items: ['If laptops block admin installs, SSL inspection breaks CLIs or egress is restricted, move to a pre-approved sandbox subscription, GitHub Codespaces or Microsoft Dev Box, or prototype in the browser. Do not lose Sprint 1 to proxy tickets.'] },
      { title: 'Sizing tip', items: ['Benchmark the smallest passing model on messy real records and capture a rough PTU vs. pay-as-you-go estimate before executive expectations are set.'] },
    ],
  },
  build: {
    core: [
      { name: 'Microsoft Agent Framework 1.0', legacyNames: ['Semantic Kernel', 'AutoGen'], releaseStatus: 'GA', detail: 'Python (agent-framework) and .NET (Microsoft.Agents.AI). Keep reasoning Agents separate from graph Workflows (sequential, concurrent, group chat, handoff, magentic). DevUI debugger and migration guides from Semantic Kernel and AutoGen.', featureStatuses: [{ capability: 'Go SDK', status: 'Preview' }], learnUrl: LINKS.agentFramework },
      { name: 'Foundry IQ (Azure AI Search)', legacyNames: ['Azure AI Search'], iqWorkload: 'Foundry IQ', releaseStatus: 'GA / Preview', detail: '2026-10-01 stable REST API: hybrid and agentic retrieval with Entra token ACL trimming. No code migration for the rename: search resource providers, SDKs, SKUs, Bicep/Terraform resources, meters and indexer terms remain in infrastructure code.', featureStatuses: [{ capability: 'Indexed SharePoint', status: 'GA' }, { capability: 'Azure SQL indexed source', status: 'Verify' }, { capability: 'Knowledge graphs', status: 'Preview' }, { capability: 'Purview label checks', status: 'Preview' }, { capability: 'File source async ingestion', status: 'Preview' }], learnUrl: LINKS.foundryIq },
      GATEWAY,
    ],
    scaleOut: [
      { name: 'Foundry Agent Service', detail: 'Managed agent hosting.', featureStatuses: [{ capability: 'Voice agents', status: 'GA' }, { capability: 'A2A tool', status: 'GA' }, { capability: 'Hosted-agent egress controls', status: 'GA' }, { capability: 'Autonomous agents', status: 'Preview' }, { capability: 'Memory snapshots', status: 'Preview' }, { capability: 'Hosted agents on AKS', status: 'Verify' }], learnUrl: LINKS.ignite },
      { name: 'Foundry toolbox', releaseStatus: 'Verify Docs', detail: 'Gives hosted agents their tools through one managed, versioned endpoint. Connecting a non-Foundry tool can add cost and send data outside Foundry’s compliance boundary, so clear it with InfoSec first.', learnUrl: LINKS.toolbox },
      { name: 'Fabric IQ', iqWorkload: 'Fabric IQ', detail: 'OneLake and Power BI ontologies.', featureStatuses: [{ capability: 'OneLake item-level permissions', status: 'Preview' }] },
      { name: 'Azure Content Understanding', releaseStatus: 'GA', detail: 'Semantic chunking and image descriptions in the 2026-10-01 API.', learnUrl: LINKS.searchWhatsNew },
    ],
    replaces: 'pgvector, LangGraph, Unstructured, raw MCP servers',
    playbooks: [
      { title: '3-plane identity', items: ['Workload / infra identity: Managed Identity or Workload Identity Federation (app-to-storage, search, CI/CD OIDC)', 'Agent identity: Microsoft Entra Agent ID (blueprint credentials, human or group sponsor, disable/revoke)', 'Delegated user identity: On-Behalf-Of (OBO) user tokens, enforcing document-level ACL trimming'] },
      { title: 'Brownfield coexistence', items: ['Expect Foundry Classic Hubs beside new Projects, standalone Azure OpenAI resources, running Semantic Kernel .NET or AutoGen services, and App Registrations that migrate incrementally.'] },
      { title: 'Transactional tool safety', items: ['Idempotency keys and compensating rollback for timed-out writes', 'Externalized, durable HITL approval checkpoints (waits of hours or days)', 'Tier read-only tools apart from state-changing tools', 'Test for confused deputy and MCP tool poisoning (see Agent Framework FIDES prompt-injection protection)'] },
      { title: '3-step eval-set debugging recipe', items: ['1. In one working session, pull 30–50 real failed or escalated tickets with subject-matter experts.', '2. Tag expected outcome, forbidden claims and required citations.', '3. Sort each miss into retrieval fault, model reasoning fault, tool/integration fault or policy gap, so nobody rewrites prompts to fix broken chunking.'] },
    ],
  },
  ship: {
    core: [
      { name: 'Microsoft Foundry Evaluations', legacyNames: ['Azure AI Foundry'], detail: 'Golden-set and agent evaluations as release gates.', featureStatuses: [{ capability: 'Multi-turn evaluation', status: 'GA' }], learnUrl: LINKS.observability },
      { name: 'AI Red Teaming Agent', releaseStatus: 'Verify Docs', detail: 'PyRIT-based attack success rate across prohibited actions, sensitive data leakage, task adherence (agents, cloud only), multi-turn and Crescendo. Limits: synthetic data only, mock tools do not behave like real sandboxes, and judge scores are non-deterministic, so review false positives before acting.', learnUrl: LINKS.redTeaming },
      { name: 'Microsoft Purview DLP', detail: 'For Microsoft and local agents.', featureStatuses: [{ capability: 'Agent DLP', status: 'Preview' }] },
    ],
    scaleOut: [
      { name: 'Defender for AI Services / Foundry posture', releaseStatus: 'Verify Docs', detail: 'Confirm the current release ring.', learnUrl: LINKS.defenderNotes },
      { name: 'Prompt Shields + Spotlighting', detail: 'Indirect prompt-injection defence. Verify the exact API scope.', featureStatuses: [{ capability: 'Spotlighting', status: 'Preview' }], learnUrl: LINKS.promptShields },
      { name: 'Azure AI Content Safety', releaseStatus: 'Verify Docs', detail: 'Wired through Azure AI Gateway.', learnUrl: LINKS.aiGateway },
      { name: 'Dynamic agent risk', detail: 'Check Point, Cyera, Darktrace and Zenity signals via Sentinel.', featureStatuses: [{ capability: 'Dynamic risk', status: 'Preview' }] },
    ],
    replaces: 'promptfoo, garak, Presidio, Semgrep, raw Docker CI',
    playbooks: [
      { title: 'Environment promotion and release hygiene', items: ['Isolate Dev, UAT and Prod by subscription or project', 'Version prompts, tool schemas, model IDs and eval datasets immutably', 'Shadow or replay test on live traffic before users depend on it', 'Run a tested kill-switch / circuit-breaker rollback'] },
      { title: 'Production SOW rule', tone: 'warn', items: ['Keep Preview features behind feature flags with a GA fallback, and get explicit sponsor risk acceptance before signing mission-critical production SLAs.'] },
    ],
  },
  run: {
    core: [
      { name: 'OpenTelemetry to Azure Monitor and Application Insights', releaseStatus: 'Verify Docs', detail: 'Resource-level tokens and latency plus project-level eval and agent traces.', learnUrl: LINKS.observability },
      { name: 'Foundry Insights', releaseStatus: 'GA', detail: 'Clusters traces and evaluations.', learnUrl: LINKS.observability },
      { name: 'Azure AI Gateway budget limits', releaseStatus: 'GA', detail: 'Enforced cost limits per gateway.', learnUrl: LINKS.aiGateway },
    ],
    scaleOut: [
      { name: 'External-agent registration', releaseStatus: 'GA', detail: 'Brings external agents’ traces and evals into Insights. Foundry gives guidance on external agents; it does not change their code.', learnUrl: LINKS.ignite },
      { name: 'Microsoft Agent 365', releaseStatus: 'Verify Docs', detail: 'Control plane (launched May 2026) over Foundry, Copilot Studio, Salesforce Agentforce, Amazon AgentCore, Google Vertex AI, Databricks and Snowflake agents. Fleet inventory, delegated Cost Management budgets, Graph APIs and Fabric exports for chargeback.', featureStatuses: [{ capability: 'Tools Registry', status: 'GA' }, { capability: 'Action Center', status: 'Preview' }, { capability: 'Local/shadow agent governance', status: 'Preview' }], learnUrl: LINKS.agent365 },
    ],
    replaces: 'Langfuse, Grafana, PagerDuty, Sentry',
    playbooks: [
      { title: 'FinOps and BCDR', items: ['Apply chargeback/showback tags (cost center, business unit, app ID) so finance sees real unit economics', 'Document RPO/RTO and a failover plan for regional model outages, index rebuilds and durable session-state recovery', 'enable_sensitive_data=True records prompts and responses: decide retention and redaction first'] },
      { title: '4 handover exit drills (the client team does each one alone)', items: ['Handle a simulated quality or security incident', 'Promote a prompt or model upgrade through the CI regression eval gate', 'Review the weekly quality, cost and latency dashboard', 'Sign the operational on-call RACI'] },
    ],
  },
};

const COOLDOWN = '45-min interactive lab (72-hr retake cooldown)';
const EXAM_UPDATE = 'English-language exam update scheduled January 11, 2027.';

export const PRACTICE_LINKS: Record<StageId, PracticeLink[]> = {
  hear: [
    { title: 'Plan for AI adoption', type: 'Guide', level: 'All Roles', durationOrFormat: 'Cloud Adoption Framework article', valueNote: 'Use it in discovery to trace each use case back to business value before anyone picks a model.', url: LINKS.cafPlan },
    { title: 'AI Transformation Leader (Exam AB-731)', type: 'Certification', level: 'Beginner', durationOrFormat: '45 min exam', valueNote: 'Business leaders: build/buy/extend, AI council, token ROI, governance, Copilot billing.', url: LINKS.ab731, examUpdateNote: EXAM_UPDATE },
    { title: 'Optional foundation: Azure AI Fundamentals (Exam AI-901)', type: 'Certification', level: 'Beginner', durationOrFormat: '~$99 USD, varies by region', valueNote: 'Updated April 15, 2026 around Microsoft Foundry.', url: LINKS.ai901 },
  ],
  prototype: [
    { title: 'See How Far One Agent Goes in Copilot Studio', type: 'Interactive Lab', level: 'Beginner', durationOrFormat: '1 hr 15 min', valueNote: 'Supplier-assurance agent: SharePoint grounding, live MCP, reusable skills, sandboxed Python invoice review, evals, workflow, human accountability.', url: ASN, searchHintOnAsn: 'See How Far One Agent Goes in Copilot Studio' },
    { title: 'Get started with AI applications and agents on Azure', type: 'Learning Path', level: 'Beginner', durationOrFormat: '8 modules (~6 hr 29 min)', valueNote: 'Microsoft Foundry, a voice returns assistant and Foundry IQ retrieval.', url: LINKS.appsAgentsPath },
    { title: 'Applied Skill: Get started developing agents in Microsoft Foundry', type: 'Applied Skill', level: 'Beginner', durationOrFormat: COOLDOWN, valueNote: 'Deploy a model, then create and test an agent.', url: LINKS.skillAgents },
  ],
  build: [
    { title: 'Azure Well-Architected guidance for AI workloads', type: 'Guide', level: 'All Roles', durationOrFormat: 'Reference docs and assessment tool', valueNote: 'Check your design against it before architecture review. Includes a baseline Foundry chat architecture, with a landing-zone version.', url: LINKS.wafAi },
    { title: 'Applied Skill: Integrate MCP tools with agents in Microsoft Foundry', type: 'Applied Skill', level: 'Intermediate', durationOrFormat: COOLDOWN, valueNote: 'Connect an agent to an MCP server and monitor tool usage.', url: LINKS.skillMcp },
    { title: 'Develop an AI agent with Microsoft Agent Framework', type: 'Learning Path', level: 'Intermediate', durationOrFormat: '55 min module', valueNote: 'Hands-on engineering start. The URL still says semantic-kernel.', url: LINKS.agentFrameworkModule },
    { title: 'What’s the deal with these IQs?', type: 'Video', level: 'All Roles', durationOrFormat: '1 min (Sep 2026)', valueNote: 'Quick explainer for the Microsoft IQ workloads.', url: ASN, searchHintOnAsn: "What's the deal with these IQs?" },
  ],
  ship: [
    { title: 'Protect Microsoft Foundry solutions by using Microsoft Defender for Cloud', type: 'Learning Path', level: 'Intermediate', durationOrFormat: '4 modules (2 hr 42 min)', valueNote: 'Security posture, runtime threat protection and model guardrails: useful before the InfoSec gate.', url: LINKS.defenderFoundry },
    { title: 'Azure AI Apps and Agents Developer Associate (Exam AI-103)', type: 'Certification', level: 'Intermediate', durationOrFormat: '100 min (~$165 USD, varies by region)', valueNote: '25–30% plan and manage, 30–35% generative AI and agentic. AI-102 retired June 30, 2026 (AI-102T00 to AI-103T00); no transition credit, the full exam is required.', url: LINKS.ai103 },
    { title: 'AI-103 study guide', type: 'Learning Path', level: 'Intermediate', durationOrFormat: 'Skills measured', valueNote: 'Quotas, drift, safety events, keyless credentials, indirect prompt injection in images, hybrid LLM and rules.', url: LINKS.ai103Guide },
  ],
  run: [
    { title: 'Tokenomics and FinOps Concepts', type: 'Playlist', level: 'Beginner', durationOrFormat: '13 items (~7 hr 30 min), beginner to intermediate', valueNote: 'Usage-based AI economics, consumption control, Agent 365 governance, spend and value analytics.', url: LINKS.finops },
    { title: 'Agentic AI Business Solutions Architect Expert (Exam AB-100)', type: 'Certification', level: 'Expert', durationOrFormat: 'AI-103 is one eligible prerequisite', valueNote: 'Architecture trade-offs, ROI, ALM, telemetry, cross-platform strategy.', url: LINKS.ab100, examUpdateNote: EXAM_UPDATE },
  ],
};

export const FURTHER_WATCHING: PracticeLink = {
  title: 'Why do AI Agents Fail', type: 'Video', level: 'All Roles', durationOrFormat: '42 min (Oct 2026)', valueNote: 'Further watching alongside the two case studies.', url: ASN, searchHintOnAsn: 'Why do AI Agents Fail',
};

export const PRO_BADGE: PracticeLink = {
  title: 'Get recognized for your GitHub Copilot skills: Meet Pro Badge', type: 'Pro Badge', level: 'All Roles', durationOrFormat: '27 items, ~14 hr 24 min', valueNote: 'Real-usage proficiency note: finishing playlists alone does not raise mastery. Shipping real systems, and knowing when plain code beats AI, does.', url: LINKS.proBadge,
};

export const PURVIEW_PATH: PracticeLink = {
  title: 'Secure AI interactions and environments with Microsoft Purview', type: 'Learning Path', level: 'Intermediate', durationOrFormat: '4 modules (3 hr 30 min)', valueNote: 'For the client’s data-security team: protecting sensitive data in Copilot, other AI apps and developer AI.', url: LINKS.purviewAi,
};

export const FRONTIER_BADGE: PracticeLink = {
  title: 'Frontier Transformation Engineer badge', type: 'Partner Badge', level: 'Expert', durationOrFormat: '11 courses, ~86 hours (LevelUp by Technofocus, sponsored by Microsoft)', valueNote: 'Builds on AI-103 (an active AI-102 also counts), AB-100, and GH-300 or GH-600, then five project assessments and one on Hypervelocity Engineering (80% to pass each). Aimed at Microsoft partner staff: setup asks for a work email and Partner Center linking. Access and funding vary by partner program, so check with your partner admin first.', url: LINKS.frontier,
};

export const AZURE_GOTCHAS: AzureGotcha[] = [
  { id: 'router-auto', anchor: 'model-router', status: 'Preview', title: 'Model Router Auto processes data as Global Standard', impact: 'Even in a regulated subscription, model="auto" bypasses Data Zone or Regional data residency.', mitigation: 'Use Auto only for prototypes or unrestricted traffic. For residency-bound workloads, deploy your own model-router (Data Zone Standard or Provisioned).' },
  { id: 'sharepoint-drift', anchor: 'sharepoint-drift', status: 'Verify', title: 'Parent-scope SharePoint permission drift is not auto-detected', impact: 'Permissions are captured at indexing, so inherited or parent-scope changes can drift. Purview retrieval checks fail closed if a policy cannot be verified.', mitigation: 'Trigger a permissions-only resync after parent-scope changes (verify the SharePoint REST payload in the docs) and check ACL fields on indexed test chunks before launch.' },
  { id: 'spotlighting', anchor: 'spotlighting', status: 'Preview', title: 'Spotlighting carries encoding and token trade-offs', impact: 'Base64-encoding documents adds token overhead and can make the model mention base64 unasked. Verify the current API/agent scope and limits.', mitigation: 'Benchmark token cost and context size before enabling broadly. Pair with output validation and Content Safety.' },
  { id: 'hosted-state', anchor: 'hosted-memory', status: 'Verify', title: 'Idle hosted-agent memory and private-endpoint voice storage', impact: 'Session memory and local files in hosted agents do not reliably survive idle periods. BYO storage restricted to a private endpoint does not currently receive copied voice recordings.', mitigation: 'Keep durable state in a database or session store, and confirm voice-recording retention (verify the current window) at architecture review.' },
  { id: 'no-trace', anchor: 'trace-data', status: 'Architecture', title: '"No trace data found" does not only mean RBAC', impact: 'Teams lose hours re-granting permissions. Azure also does not define your business policy (forbidden refund promises, escalation SLAs, golden dispute cases).', mitigation: 'Check all 5: Application Insights connection, ingestion delay, time window, agent/version filter, reader identity/RBAC. Give business policy an owner during Discover.' },
];

export const IQ_WORKLOADS = [
  { name: 'Work IQ', use: 'Microsoft 365 collaboration context' },
  { name: 'Fabric IQ', use: 'OneLake and Power BI semantic analytics' },
  { name: 'Foundry IQ', use: 'Institutional documents, policies, SQL, SharePoint' },
  { name: 'Web IQ', use: 'Live web grounding API' },
];
export const IQ_FOOTNOTE =
  'Some Foundry IQ Learn pages list 3 core IQ workloads and treat Web IQ as the separate web-grounding offering. Either way: do not cram every enterprise source into one vector index.';

export const PLATFORM_CHOICES = [
  { name: 'Copilot Studio', when: 'Rapid business-user agents inside Microsoft 365.' },
  { name: 'Microsoft Agent Framework 1.0', when: 'Custom graph-orchestrated production workflows in Python or .NET.' },
  { name: 'Microsoft Foundry + Agent 365', when: 'Hosting, evaluation, security and cross-platform fleet governance.' },
];

export const CERT_PATH = [
  { label: 'AI-901 / AB-731', links: [{ label: 'AI-901', url: LINKS.ai901 }, { label: 'AB-731', url: LINKS.ab731 }] },
  { label: 'Applied Skills labs', links: [{ label: 'Foundry agents', url: LINKS.skillAgents }, { label: 'MCP tools', url: LINKS.skillMcp }] },
  { label: 'AI-103', links: [{ label: 'AI-103', url: LINKS.ai103 }] },
  { label: 'AB-100', links: [{ label: 'AB-100', url: LINKS.ab100 }] },
];
export const CERT_TIP =
  'Tip: Microsoft moved actively updated Practice Assessments onto AI Skills Navigator (legacy Learn Practice Assessments are no longer updated). Sign in there before sitting AI-901, AI-103, AB-100 or AB-731.';

export const GOVERNANCE_MAPPING = [
  { control: 'Pre-retrieval ACLs', azure: 'Foundry IQ + Entra OBO/user token, plus Purview fail-closed checks (Preview)' },
  { control: 'Routing and quotas', azure: 'Azure AI Gateway + Model Router (Auto is Preview)' },
  { control: 'Validation and prompt injection', azure: 'Prompt Shields + Content Safety + Purview DLP + workflow checks. Detection can miss, so keep authorisation and approval outside the model' },
  { control: 'Identity and kill-switch', azure: 'Entra Agent ID blueprints + Agent 365' },
];
export const GOVERNANCE_EXAMPLE =
  'Example: an agent reads risk evidence and recommends a refund; deterministic policy authorizes or holds it; a controlled service pays out and writes the audit log.';
export const SECRETLESS_NOTE =
  'Prefer secretless access: Managed Identity or Workload Identity Federation avoids storing long-lived secrets. For local or shadow agents and MCP servers outside the agent’s control, constrain them with Microsoft Intune / Microsoft Execution Containers (MXC) on Windows and Global Secure Access (Preview).';
export const NOT_DEFAULT_NOTE =
  'Azure-native is not automatically right. Architects reasonably choose otherwise when core data lives in AWS, Snowflake or GCP, when air-gapped or open-weight self-hosting wins on economics, or when another hyperscaler commitment already exists.';

export const RACI_PARTIES = ['Microsoft', 'Client Platform & InfoSec', 'FDE Pod', 'Business Owner'];
export const RACI_ROWS: [string, string, string, string, string][] = [
  ['Platform and model baseline', 'Owns', 'Reviews', 'Uses', 'Informed'],
  ['Landing zone, Private DNS, Entra, Purview', 'Provides', 'Owns', 'Specifies needs', 'Informed'],
  ['Workflow, evals, integration, tests', 'Provides tooling', 'Reviews', 'Owns', 'Consulted'],
  ['Policy rules, golden cases, go-live risk acceptance', '—', 'Consulted', 'Facilitates', 'Owns'],
];
