import type { GovernanceNode, OwaspItem } from '../types/roadmap';

export const GOVERNANCE_NODES: GovernanceNode[] = [
  {
    id: 'model-core',
    title: 'Probabilistic Model (Center)',
    role: 'probabilistic',
    summary: 'One judgment call in the middle: interprets intent, classifies signals, drafts responses, and recommends next actions.',
    controls: [
      'Constrained via strict JSON schemas and temperature controls',
      'Never holds direct database write credentials or raw policy authority',
    ],
    azureControls: [
      'Microsoft Foundry Model Catalog with structured output schemas',
      'Azure AI Gateway enforcing token & rate quotas',
    ],
  },
  {
    id: 'guard-permissions',
    title: '1. Permissions (Pre-Retrieval)',
    role: 'deterministic',
    summary: 'Identity and document ACLs are evaluated deterministically before any chunk enters the context window.',
    controls: [
      'Index-time ACL tags on every chunk (`tenant_id`, `group_ids`)',
      'Short-lived scoped tokens per user session',
    ],
    azureControls: [
      'Microsoft Entra ID user claims + Foundry IQ (Azure AI Search) security-trimming filters',
      'Microsoft Purview sensitivity label enforcement',
    ],
  },
  {
    id: 'guard-routing',
    title: '2. Deterministic Routing',
    role: 'deterministic',
    summary: 'Code decides which model tier, workflow branch, or MCP tool is eligible—not open-ended model improvisation.',
    controls: [
      'Explicit state machine / allow-listed tool registry',
      'Small fast model by default; escalate only on verified complexity',
    ],
    azureControls: [
      'Microsoft Agent Framework deterministic workflow edges',
      'Azure AI Gateway policy-based routing across Foundry model deployments',
    ],
  },
  {
    id: 'guard-validation',
    title: '3. Validation & Policy Gate',
    role: 'deterministic',
    summary: 'Every output passes schema checks, citation grounding, PII redaction, and forbidden-promise rules before reaching the user.',
    controls: [
      'Pydantic / JSON Schema validation with bounded retries',
      'Regex/classifier blocklist for forbidden financial or legal promises',
    ],
    azureControls: [
      'Azure AI Content Safety (Prompt Shields & groundedness)',
      'Microsoft Presidio PII scrubbing before egress & logging',
    ],
  },
  {
    id: 'guard-handoff',
    title: '4. Human Hand-Off (With Context)',
    role: 'deterministic',
    summary: 'Risky writes, low-confidence answers, and frustrated users route immediately to a human with full structured context.',
    controls: [
      'MCP human-in-the-loop approval for state-changing tools',
      'Structured summary + citations + user state passed to agent queue',
    ],
    azureControls: [
      'Durable Functions / Service Bus escalation queue with Teams or CRM context',
      'Audit trail logged to Application Insights / Log Analytics',
    ],
  },
];

export const REGULATED_FLOW_STEPS = [
  {
    step: '01 · Evidence Collection',
    actor: 'Deterministic Connectors + LLM Extraction',
    detail: 'Gather verified account records, policy documents, and structured risk signals with immutable source IDs.',
  },
  {
    step: '02 · Deterministic Policy Decision',
    actor: 'Rules Engine / Policy Code (No LLM Authority)',
    detail: 'Evaluate eligibility, thresholds, and compliance rules deterministically to output APPROVE, DECLINE, or HOLD FOR REVIEW.',
  },
  {
    step: '03 · Controlled Service Execution',
    actor: 'Idempotent APIs + Async Reconciliation',
    detail: 'Execute authorized state changes with idempotency keys, full audit logs, and asynchronous drift monitoring.',
  },
];

export const OWASP_2026_ITEMS: OwaspItem[] = [
  {
    code: 'LLM01',
    name: "Prompt Injection",
    mitigation: "Treat retrieved content, tool output, and memory as untrusted; hold credentials in application code; require human confirmation for privileged or irreversible actions.",
    azureControl: "Azure AI Content Safety Prompt Shields + strict MCP input schemas",
  },
  {
    code: 'LLM02',
    name: "Sensitive Information Disclosure",
    mitigation: "Authorize before retrieval, minimize context, and scrub PII and secrets from outputs, tool arguments, traces, and logs.",
    azureControl: "Foundry IQ (Azure AI Search) ACL filters + Microsoft Presidio & Purview DLP",
  },
  {
    code: 'LLM03',
    name: "Excessive Agency",
    mitigation: "Minimize tools and their permissions, run them in the user’s context, check authorization downstream, and require approval for high-impact actions.",
    azureControl: "Entra ID on-behalf-of, least-privilege tokens + Azure AI Gateway MCP tool allow-lists",
  },
  {
    code: 'LLM04',
    name: "Supply Chain",
    mitigation: "Vet suppliers, verify model, adapter, and MCP package integrity, keep a signed SBOM and AI BOM, and pin versions.",
    azureControl: "Azure Container Registry signed images + Defender for Cloud",
  },
  {
    code: 'LLM05',
    name: "Data and Model Poisoning",
    mitigation: "Track data and model lineage, authenticate ingestion, quarantine untrusted documents, and keep versioned data you can roll back.",
    azureControl: "Managed Identity ingestion + Azure Storage immutable audit logs",
  },
  {
    code: 'LLM06',
    name: "Unbounded Consumption",
    mitigation: "Rate-limit requests and input size, set hard spending caps, and add circuit breakers for agent loops and tool calls.",
    azureControl: "Azure AI Gateway token limits + budget alerts",
  },
  {
    code: 'LLM07',
    name: "Misinformation",
    mitigation: "Ground claims in current authoritative sources and verify them before any action; introduce approval for high-impact steps.",
    azureControl: "Foundry Groundedness detection + golden-set CI eval gates",
  },
  {
    code: 'LLM08',
    name: "Hidden Context Exposure",
    mitigation: "Assume system prompts, retrieved policy text, and tool schemas can be extracted: keep secrets out and enforce authorization and rules outside the model.",
    azureControl: "Azure Key Vault for secrets + authorization enforced in services, not prompts",
  },
  {
    code: 'LLM09',
    name: "Vector and Embedding Weaknesses",
    mitigation: "Enforce permissions in the index, validate and trace ingested sources, segregate data by trust tier, and monitor retrieval for anomalies.",
    azureControl: "Foundry IQ (Azure AI Search) document-level ACL filtering + separate indexes per trust tier",
  },
  {
    code: 'LLM10',
    name: "Improper Output Handling",
    mitigation: "Treat model output as untrusted input: validate, encode for its destination, parameterize queries, and block automatic outbound requests.",
    azureControl: "Strict Pydantic/JSON schema validation + CSP headers",
  },
];
