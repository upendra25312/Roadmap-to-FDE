import type { GovernanceNode, OwaspItem } from '../types/roadmap';

export const GOVERNANCE_NODES: GovernanceNode[] = [
  { id: 'schema', title: 'Schema validation', behaviour: 'Deterministic', summary: 'Checks that output has the right shape and types. It says nothing about whether the content is true or allowed.', controls: ['JSON Schema or Pydantic validation with a bounded number of retries', 'Structured output where the model supports it'], azure: 'Structured outputs on supporting Foundry models, plus validation in your code' },
  { id: 'authz', title: 'Authentication and authorisation', behaviour: 'Deterministic', summary: 'Who is asking, and what may they read or do. Preserve source permissions at ingestion, then enforce them at retrieval and at tool execution. Storing access metadata alone enforces nothing.', controls: ['Access tags on every chunk at ingestion (tenant, groups)', 'Short-lived, scoped tokens for each user session'], azure: 'Microsoft Entra ID, document-level access in Azure AI Search, on-behalf-of tokens for tools' },
  { id: 'policy', title: 'Policy checks', behaviour: 'Deterministic', summary: 'Rules in code for eligibility, limits and allowed actions. Reliable only for what can be written as a rule; free text can still slip past a pattern match.', controls: ['An explicit state machine or an allow-listed tool registry', 'Block rules for financial or legal promises; they catch patterns, not every phrasing'], azure: 'Rules in your service; tool allow-lists and limits at Azure AI Gateway' },
  { id: 'grounding', title: 'Grounding checks', behaviour: 'Probabilistic', summary: 'Asks whether an answer is supported by its sources. Model-based checks can be wrong in both directions.', controls: ['Require citations and check that each one supports the claim', 'Measure the check itself against labelled examples'], azure: 'Foundry groundedness evaluation and detection' },
  { id: 'sensitive', title: 'Sensitive-data detection', behaviour: 'Mixed', summary: 'Patterns catch fixed formats; models catch more and still miss some. Minimise what you collect as well.', controls: ['Redact before content leaves your boundary or reaches logs', 'Presidio or a similar detector, tested on your own data'], azure: 'Microsoft Presidio or Azure AI Language PII detection; Microsoft Purview policies' },
  { id: 'human', title: 'Human review', behaviour: 'Human judgment', summary: 'A person approves risky actions and handles unclear cases, with enough context to judge. Reviewers also make mistakes, especially when rushed.', controls: ['Approval before tools that change state', 'Pass a summary, citations and user state to the reviewer'], azure: 'Approval steps in your workflow; audit trail in Application Insights or Log Analytics' },
];

export const REGULATED_FLOW_STEPS = [
  {
    step: '1. Collect evidence',
    actor: 'Connectors (code) and model extraction, which needs checking',
    detail: 'Gather verified account records, policy documents, and structured risk signals with immutable source IDs.',
  },
  {
    step: '2. Decide by policy',
    actor: 'Rules engine or policy code, not the model',
    detail: 'Apply eligibility, threshold and compliance rules to output APPROVE, DECLINE, or HOLD FOR REVIEW.',
  },
  {
    step: '3. Execute with controls',
    actor: 'Idempotent APIs with reconciliation',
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
    azureControl: "Foundry groundedness detection (can miss) + evaluation gates in CI",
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
