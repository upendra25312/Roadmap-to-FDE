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
      'Azure AI Foundry Model Catalog with structured output schemas',
      'Azure API Management AI Gateway enforcing token & rate quotas',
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
      'Microsoft Entra ID user claims + Azure AI Search security-trimming filters',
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
      'APIM policy-based routing across Foundry model deployments',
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
    name: 'Prompt Injection',
    mitigation: 'Separate system instructions from untrusted retrieved data; validate tool arguments deterministically.',
    azureControl: 'Azure AI Content Safety Prompt Shields + strict MCP input schemas',
  },
  {
    code: 'LLM02',
    name: 'Sensitive Information Disclosure',
    mitigation: 'Enforce index-time ACLs and scrub PII/secrets before prompts or telemetry leave the boundary.',
    azureControl: 'Azure AI Search ACL filters + Microsoft Presidio & Purview DLP',
  },
  {
    code: 'LLM03',
    name: 'Supply Chain',
    mitigation: 'Pin model versions, container digests, and MCP server packages; scan dependencies in CI.',
    azureControl: 'Azure Container Registry signed images + Defender for Cloud',
  },
  {
    code: 'LLM04',
    name: 'Data and Model Poisoning',
    mitigation: 'Authenticate ingestion pipelines, quarantine untrusted external docs, and monitor retrieval drift.',
    azureControl: 'Managed Identity ingestion + Azure Storage immutable audit logs',
  },
  {
    code: 'LLM05',
    name: 'Improper Output Handling',
    mitigation: 'Treat all LLM output as untrusted: encode HTML/Markdown and validate schemas before downstream execution.',
    azureControl: 'Strict Pydantic/JSON schema validation + CSP headers',
  },
  {
    code: 'LLM06',
    name: 'Excessive Agency',
    mitigation: 'Grant least-privilege read scopes by default; require HITL approval for any destructive or financial write.',
    azureControl: 'Entra ID least-privilege tokens + APIM MCP tool allow-lists',
  },
  {
    code: 'LLM07',
    name: 'System Prompt Leakage',
    mitigation: 'Never embed secrets or hidden business logic in system prompts; enforce rules in deterministic code.',
    azureControl: 'Azure Key Vault for secrets + deterministic policy engine',
  },
  {
    code: 'LLM08',
    name: 'Vector and Embedding Weaknesses',
    mitigation: 'Isolate tenant namespaces, bind ACL metadata at index time, and validate citation provenance.',
    azureControl: 'Azure AI Search document-level ACL filtering',
  },
  {
    code: 'LLM09',
    name: 'Misinformation',
    mitigation: 'Require grounded citations, abstain on low confidence, and block forbidden promises via policy gates.',
    azureControl: 'Foundry Groundedness detection + golden-set CI eval gates',
  },
  {
    code: 'LLM10',
    name: 'Unbounded Consumption',
    mitigation: 'Cap max tokens, loop iterations, per-user rate limits, and monthly budget circuit breakers.',
    azureControl: 'Azure APIM AI Gateway token-rate-limit & cost alerts',
  },
];
