import type { MaturityDimension } from '../lib/practice';
import { PRACTICE_CHECKED_ON } from './verification';

export type EvidenceClassification =
  | 'Verified external fact'
  | 'Official program requirement'
  | 'Announced program'
  | 'Announced partnership'
  | 'Vendor-reported deployment result'
  | 'Proposed reference model'
  | 'Illustrative scenario';

export interface PracticeEvidenceClaim {
  id: string;
  claim: string;
  section: string;
  classification: EvidenceClassification;
  publisher: string;
  url: string;
  verifiedOn: string;
  scope: string;
  reviewCadence: string;
}

export const PRACTICE_VERIFIED_ON = PRACTICE_CHECKED_ON;

export const AUDIENCE_JOURNEYS = [
  { audience: 'CIO / CTO', targetHash: 'why', decision: 'Should we establish or engage an FDE practice?' },
  { audience: 'Practice Director', targetHash: 'operating-model', decision: 'How do we build and scale the capability?' },
  { audience: 'Partner GTM Leader', targetHash: 'ecosystems', decision: 'What offerings and ecosystem opportunities should we pursue?' },
  { audience: 'Chief Architect', targetHash: 'architecture', decision: 'What architecture and engineering standards are needed?' },
  { audience: 'Delivery Leader', targetHash: 'readiness-roadmap', decision: 'How do we move engagements into production?' },
  { audience: 'Talent Leader', targetHash: 'talent', decision: 'How do we transform existing workforce capabilities?' },
  { audience: 'Security Leader', targetHash: 'architecture', decision: 'How do we establish appropriate safeguards?' },
  { audience: 'Enterprise Buyer', targetHash: 'gtm', decision: 'How do we evaluate an FDE service provider?' },
];

export const DELIVERY_MODEL_COMPARISON = [
  {
    model: 'Forward deployed engineering',
    when: 'The work is valuable but unclear, and the data is messy',
    watch: 'It needs scarce senior engineers',
    fits: 'High-value, ambiguous workflows requiring embedded discovery, custom integration, evaluation and handover.',
    fails: 'Commodity IT operations, pure advisory studies or organisations without a named operational owner.',
    ownership: 'Joint discovery and build; explicit transition to customer operations before exit.',
    tradeOff: 'High engineering intensity and scarce senior talent; must be reserved for qualified problems.',
  },
  {
    model: 'Traditional professional services',
    when: 'The requirements are clear and fixed',
    watch: 'Changes are slow',
    fits: 'Well-defined requirements, standard enterprise software rollouts, predictable scope.',
    fails: 'Ambiguous AI workflows where data quality, permissions and model behaviour are unverified.',
    ownership: 'Vendor delivers to the milestones in the statement of work; customer operates after handover.',
    tradeOff: 'Change requests slow discovery; teams optimise for specification sign-off over production outcomes.',
  },
  {
    model: 'Staff augmentation',
    when: 'You have the design but not enough people',
    watch: 'You still carry the result',
    fits: 'Known backlog where the customer already owns architecture, security and delivery management.',
    fails: 'First-of-a-kind AI systems needing cross-functional discovery, evaluation and governance design.',
    ownership: 'Customer owns architecture, delivery pace and production results.',
    tradeOff: 'Lower coordination overhead, but no reusable practice assets or shared outcome accountability.',
  },
  {
    model: 'Platform consulting',
    when: 'Many teams need the same foundations',
    watch: 'It does not build the workflow',
    fits: 'Standardising cloud landing zones, data foundations or governance tooling across teams.',
    fails: 'The final fit into a business workflow, where operator habits and domain rules decide adoption.',
    ownership: 'Platform team owns shared infrastructure; product teams still need to build the workflow.',
    tradeOff: 'Builds reusable foundations, but stops short of proving end-to-end task completion.',
  },
  {
    model: 'Product-led implementation',
    when: 'A packaged product already does most of the job',
    watch: 'Limited customisation',
    fits: 'Mature SaaS or packaged copilots where out-of-the-box features cover about 80% or more of the workflow (a rule of thumb).',
    fails: 'Proprietary processes, complex legacy APIs or strict custom policy gates.',
    ownership: 'Vendor owns the product roadmap; customer configures and administers.',
    tradeOff: 'Fastest time to start, limited customisation when edge cases block adoption.',
  },
  {
    model: 'Internal product engineering',
    when: 'The capability sets your business apart for years',
    watch: 'Slow to start without AI skills',
    fits: 'Core differentiating capabilities with stable long-term roadmaps owned by permanent product teams.',
    fails: 'Urgent pilots across several teams, or specialist AI platform gaps where internal teams lack capacity.',
    ownership: 'Internal product and reliability teams own the whole lifecycle indefinitely.',
    tradeOff: 'Strongest long-term domain retention; slower to stand up if AI evaluation and security skills are missing.',
  },
];

export interface PracticeEcosystem {
  id: string;
  name: string;
  modelSummary: string;
  partnerMechanism: string;
  individualVsOrg: string;
  engineeringFocus: string;
  commercialImplications: string;
  restrictions: string;
  classification: EvidenceClassification;
  url: string;
  verifiedOn: string;
}

export const PRACTICE_ECOSYSTEMS: PracticeEcosystem[] = [
  {
    id: 'microsoft',
    name: 'Microsoft',
    modelSummary: 'Partner-led Frontier Transformation: the Frontier Partner specialization validates partners who design, build, deploy, govern and secure AI agents across the Microsoft stack.',
    partnerMechanism: 'Frontier Partner specialization, applied for in Partner Center.',
    individualVsOrg: 'Individual: Frontier Transformation Engineer badge. Organisation: four prerequisite specializations, five badge holders, three DP-600 certification holders and a third-party audit.',
    engineeringFocus: 'Delivery capability across design, build, deploy, govern, secure and operate.',
    commercialImplications: 'The specialization validates capability; it does not by itself guarantee demand.',
    restrictions: 'Requirements must be met under one Partner Global Account, as announced on 30 September 2026.',
    classification: 'Official program requirement',
    url: 'https://techcommunity.microsoft.com/blog/specialization-blog/now-live-earn-the-frontier-partner-specialization/4560493',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'aws',
    name: 'AWS',
    modelSummary: 'Formalised AWS Forward Deployed Engineering (FDE) Competency for Services Partners deploying production agentic AI.',
    partnerMechanism: 'AWS Partner Network (APN) FDE Competency Specialization (Services Partners).',
    individualVsOrg: 'Individual: AWS Partner FDE credentials via AWS Skill Builder hands-on assessments. Organisation: Advanced or Premier APN tier + AWS AI Competency + AWS Data Competency + audited customer deployments.',
    engineeringFocus: '45–90 day pilot-to-production sprints using Amazon Bedrock AgentCore, custom harnesses and AI observability.',
    commercialImplications: 'Signals audited production track record to buyers; requires prior investment in two prerequisite competencies.',
    restrictions: 'Restricted to Advanced/Premier APN Services Partners with verified production customer references.',
    classification: 'Official program requirement',
    url: 'https://aws.amazon.com/partners/programs/specializations/forward-deployed-engineering/',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    modelSummary: 'Partner-ecosystem delivery of the "agentic enterprise" combining Gemini models, Vertex AI, A2A and MCP protocols.',
    partnerMechanism: 'Google Cloud Partner Advantage, agentic AI competencies and partner innovation co-investment.',
    individualVsOrg: 'Individual: Professional Machine Learning Engineer and Professional Agentic Architect tracks. Organisation: Partner tier and validated customer architecture.',
    engineeringFocus: 'Interoperable multi-agent protocols (A2A, MCP), BigQuery/Workspace grounding and native Gemini integration on partner data platforms.',
    commercialImplications: 'Emphasises cross-system agent interoperability; buyers still need explicit portability tests if switching models.',
    restrictions: 'Partner co-investment and early model access programmes depend on partner tier and regional availability.',
    classification: 'Announced program',
    url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'openai',
    name: 'OpenAI',
    modelSummary: 'Direct OpenAI FDE teams embed with strategic customers, alongside the OpenAI Deployment Company and Frontier Alliance Partners.',
    partnerMechanism: 'Multi-year Frontier Alliance partnerships with global consultancies (BCG, McKinsey / QuantumBlack, Accenture, Capgemini) plus OpenAI Deployment Company.',
    individualVsOrg: 'No open public third-party FDE partner certification; OpenAI Academy badges are explicitly not formal certifications.',
    engineeringFocus: 'Turning frontier model capabilities and the Frontier platform into reliable workflows with evaluation harnesses and CRM/data integration.',
    commercialImplications: 'Alliance partners build dedicated practice groups using co-developed FDE playbooks; smaller boutiques cannot join the founding alliance directly.',
    restrictions: 'Frontier Alliance is a closed set of named global consulting alliances; direct OpenAI FDE engagement is reserved for strategic accounts.',
    classification: 'Announced partnership',
    url: 'https://openai.com/index/frontier-alliance-partners/',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    modelSummary: 'Claude Partner Network (Services Track) pairing model engineering with GSI delivery alliances.',
    partnerMechanism: 'Claude Partner Network (e.g., alliance with DXC Technology).',
    individualVsOrg: 'Claude certifications (Associate, Developer, Architect) are restricted to organisations enrolled in the Claude Partner Network.',
    engineeringFocus: 'Integrating Claude into regulated, legacy IT estates (e.g., DXC OASIS managed-services orchestration and security initiatives).',
    commercialImplications: 'Strong emphasis on regulated industries and code-assisted delivery; certification access is gated by partner membership.',
    restrictions: 'Claude Partner Network membership required for official Claude certifications.',
    classification: 'Announced partnership',
    url: 'https://www.anthropic.com/news/claude-partner-network',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'databricks',
    name: 'Databricks',
    modelSummary: 'Data-first FDE model embedding engineers directly on the Databricks Data + AI Platform.',
    partnerMechanism: 'Databricks Forward Deployed Engineering & Professional Services plus Consulting Partner ecosystem.',
    individualVsOrg: 'Individual: Databricks Certified Generative AI Engineer Associate. Organisation: Databricks Partner tiers and joint cloud alliances (e.g., native Gemini on Databricks).',
    engineeringFocus: 'Data and AI engineering on the customer\'s Databricks platform.',
    commercialImplications: 'Best suited when data quality and governance are the primary bottleneck; presupposes lakehouse adoption.',
    restrictions: 'Customer engagements assume Databricks Data + AI Platform as the core data and governance plane.',
    classification: 'Verified external fact',
    url: 'https://www.databricks.com/forward-deployed-engineering',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
];

export const PRACTICE_CASE_EVIDENCE = [
  {
    partner: 'Persistent Systems + Microsoft Foundry',
    model: 'Partner-led FDE',
    objective: 'Announced FDE programme integrated with Microsoft Foundry, Copilot Studio, Agent Framework and GitHub to move pilots into governed production.',
    scope: 'Embedded engineering teams addressing HR, finance, supply chain and customer-service workflow friction.',
    classification: 'Announced program' as EvidenceClassification,
    limitation: 'Press announcement of programme launch; does not constitute independent audit of customer production outcomes.',
    url: 'https://www.prnewswire.com/news-releases/persistent-launches-forward-deployed-engineering-program-integrated-with-microsoft-foundry-to-accelerate-enterprise-agentic-ai-adoption-302953789.html',
  },
  {
    partner: 'AWS FDE Competency Launch Partners (PwC, Caylent, NTT Data, SoftwareOne)',
    model: 'Partner-led FDE',
    objective: 'Validated Services Partners delivering 45–90 day production agentic AI sprints on Amazon Bedrock AgentCore.',
    scope: 'Requires prior AWS AI + Data Competencies, Skill Builder FDE credentials and audited customer deployments.',
    classification: 'Official program requirement' as EvidenceClassification,
    limitation: 'Competency badge verifies baseline audited delivery at assessment time; individual engagement outcomes still depend on buyer scope.',
    url: 'https://aws.amazon.com/blogs/apn/aws-forward-deployed-engineering-competency/',
  },
  {
    partner: 'OpenAI + Frontier Alliance (BCG, McKinsey, Accenture, Capgemini)',
    model: 'Hybrid vendor + GSI FDE',
    objective: 'Co-delivering OpenAI Frontier platform deployments by pairing OpenAI FDEs with GSI change management and systems integration.',
    scope: 'Workflow redesign, CRM/data integration and certified practice groups.',
    classification: 'Announced partnership' as EvidenceClassification,
    limitation: 'Multi-year alliance announcement; commercial terms and realised customer ROI are not publicly disclosed.',
    url: 'https://openai.com/index/frontier-alliance-partners/',
  },
  {
    partner: 'DXC Technology + Anthropic',
    model: 'Partner-led FDE',
    objective: 'Training Claude-certified FDEs to deploy Claude and DXC OASIS inside regulated banking, insurance, aviation and public-sector estates.',
    scope: 'Legacy estate integration, AI-assisted engineering and Project Glasswing security collaboration.',
    classification: 'Announced partnership' as EvidenceClassification,
    limitation: 'Vendor-reported engineering velocity gains on internal platforms; customer-specific production metrics are not independently audited.',
    url: 'https://www.anthropic.com/news/dxc-anthropic-alliance',
  },
];

export const OPERATING_MODELS = [
  {
    name: 'Vendor-led FDE',
    builds: 'Vendor FDEs',
    runs: 'Customer',
    purpose: 'Accelerate adoption of a platform or frontier model inside strategic customer accounts and feed product gaps back to core R&D.',
    ownership: 'Vendor FDEs lead early build; customer owns data access, security sign-off and Day-2 operations.',
    commercial: 'Often bundled into strategic enterprise agreements or dedicated engineering engagements.',
    ipAndData: 'Strict contractual boundary needed so customer failure logs do not train vendor products without consent.',
    fit: 'New or rapidly evolving platforms where core product engineers are essential.',
    limit: 'Risk of vendor lock-in and knowledge departure if customer engineers do not pair from week one.',
  },
  {
    name: 'Partner-led FDE',
    builds: 'Partner pod',
    runs: 'Customer',
    purpose: 'Bridge model capabilities with complex enterprise estates, legacy APIs and multi-cloud governance.',
    ownership: 'Consulting partner pod leads integration and evaluation; customer retains business outcome and risk ownership.',
    commercial: 'Fixed-price discovery, dedicated pod retainers, milestone delivery or managed AgentOps.',
    ipAndData: 'Project-specific code and prompts should land in the customer repository; partner retains pre-existing accelerators.',
    fit: 'Enterprises lacking internal AI platform capacity or spanning multiple cloud and legacy vendors.',
    limit: 'Billable-hour incentives can prolong dependency unless handover drills are contractually gated.',
  },
  {
    name: 'Enterprise-led FDE',
    builds: 'Internal FDE pod',
    runs: 'Product / SRE teams',
    purpose: 'Establish an internal rapid-deployment unit that embeds with business units to ship and hand over AI systems.',
    ownership: 'Internal FDE pod builds alongside business-unit SMEs, then transfers operations to permanent product or SRE teams.',
    commercial: 'Internal chargeback or central transformation budget funded against measured baseline improvements.',
    ipAndData: 'All code, telemetry and evaluation sets remain wholly inside enterprise boundaries.',
    fit: 'Large enterprises with repeated AI demand across business units and strict data-residency rules.',
    limit: 'Requires executive air-cover so FDEs are not pulled into permanent business-as-usual ticket support.',
  },
];

export const PRACTICE_ROLES = [
  { role: 'Practice Director', group: 'Practice leadership', allocation: 'Shared across practice', owns: 'P&L / budget, portfolio priorities, partner alliances, maturity.' },
  { role: 'FDE Lead', group: 'Dedicated pod', allocation: '1 per engagement pod', owns: 'Problem framing, technical trade-offs, customer alignment, handover.' },
  { role: 'AI / Software Engineer', group: 'Dedicated pod', allocation: '1–2 per pod', owns: 'Application code, retrieval, tool contracts, automated evaluation.' },
  { role: 'Data Engineer', group: 'Dedicated pod (or shared)', allocation: 'As data complexity requires', owns: 'Pipelines, data quality, permission metadata, freshness SLAs.' },
  { role: 'Business Product Owner', group: 'Customer-provided', allocation: 'Named from day 1', owns: 'Outcome metric, priority calls, UAT sign-off, adoption.' },
  { role: 'Enterprise Architect', group: 'Shared specialist', allocation: 'Governance & target state', owns: 'Enterprise standards, cross-system alignment, portfolio governance.' },
  { role: 'Solution Architect', group: 'Shared specialist', allocation: 'Design & gate reviews', owns: 'Workload ADRs, integration boundaries, non-functional trade-offs.' },
  { role: 'Cloud Platform Engineer', group: 'Shared specialist', allocation: 'Landing zone & CI/CD', owns: 'Terraform IaC, identity/networking, container runtime.' },
  { role: 'Security Architect', group: 'Shared specialist', allocation: 'Week-1 & launch gates', owns: 'Threat model, Entra/RBAC boundaries, RAI & OWASP sign-off.' },
  { role: 'Delivery Manager', group: 'Shared specialist', allocation: 'Multi-pod governance', owns: 'Scope control, RAID log, dependency tracking, SOW governance.' },
  { role: 'Customer Success / Adoption Lead', group: 'Shared / Customer', allocation: 'Launch & Day-2', owns: 'Operator training, feedback triage, usage-vs-outcome tracking.' },
  { role: 'SRE / Managed Services Lead', group: 'Shared / Day-2', allocation: 'Launch readiness & Operate', owns: 'SLOs, alerting, on-call runbooks, incident drills.' },
  { role: 'External Vendor Specialist', group: 'External vendor', allocation: 'Escalation / advisory', owns: 'Platform limits, roadmap alignment, model deprecation notices.' },
];

export const PRACTICE_RACI = [
  { decision: 'Business outcome & baseline approval', stage: 'Discover', responsible: 'FDE Lead', accountable: 'Business Product Owner (Customer)', consulted: 'Practice Director, Customer Success / Adoption Lead', informed: 'Delivery Manager, Solution Architect, AI / Software Engineer' },
  { decision: 'Data access & classification authorisation', stage: 'Discover', responsible: 'Data Engineer', accountable: 'Data Owner (Customer)', consulted: 'Security Architect, Enterprise Architect', informed: 'FDE Lead, Business Product Owner, Delivery Manager' },
  { decision: 'Architecture & ADR approval', stage: 'Build', responsible: 'FDE Lead', accountable: 'Solution Architect', consulted: 'Enterprise Architect, Cloud Platform Engineer, Security Architect', informed: 'AI / Software Engineer, Data Engineer, SRE / Managed Services Lead' },
  { decision: 'Application, retrieval & eval implementation', stage: 'Prototype / Build', responsible: 'AI / Software Engineer, Data Engineer', accountable: 'FDE Lead', consulted: 'Solution Architect, Business Product Owner, External Vendor Specialist', informed: 'Security Architect, Delivery Manager' },
  { decision: 'Engagement budget & commercial scope', stage: 'Discover', responsible: 'Delivery Manager', accountable: 'Practice Director', consulted: 'Business Product Owner, FDE Lead', informed: 'Solution Architect, Enterprise Architect' },
  { decision: 'Residual risk acceptance', stage: 'Launch', responsible: 'Security Architect', accountable: 'Risk Owner (Customer)', consulted: 'FDE Lead, Solution Architect', informed: 'Practice Director, Delivery Manager, SRE / Managed Services Lead' },
  { decision: 'Production release gate sign-off', stage: 'Launch', responsible: 'FDE Lead', accountable: 'Release Approver (Customer)', consulted: 'SRE / Managed Services Lead, Security Architect', informed: 'Business Product Owner, Delivery Manager, Customer Success / Adoption Lead' },
  { decision: 'Production incident ownership', stage: 'Operate', responsible: 'SRE / Managed Services Lead', accountable: 'SRE / Managed Services Lead', consulted: 'FDE Lead (during hypercare), Cloud Platform Engineer, External Vendor Specialist', informed: 'Business Product Owner, Security Architect, Customer Success / Adoption Lead' },
  { decision: 'Operator adoption & workflow change', stage: 'Launch / Operate', responsible: 'Customer Success / Adoption Lead', accountable: 'Operational Owner (Customer)', consulted: 'Business Product Owner, FDE Lead', informed: 'Practice Director, AI / Software Engineer, SRE / Managed Services Lead' },
  { decision: 'Day-2 service handover completion', stage: 'Operate', responsible: 'FDE Lead, SRE / Managed Services Lead', accountable: 'Operational Owner (Customer)', consulted: 'Security Architect, Cloud Platform Engineer', informed: 'Business Product Owner, Practice Director, Delivery Manager' },
];

export const SERVICE_PORTFOLIO = [
  {
    id: 'svc-discovery',
    name: 'AI Discovery & Value Assessment',
    buyer: 'CIO, BU Leader, Transformation Sponsor',
    trigger: 'AI requests are scattered, and their value or data readiness is unclear.',
    valueProp: 'Avoid spending engineering quarters on unviable or low-value pilots.',
    qualify: 'Named business owner, access to observe real operators, willingness to measure baseline.',
    disqualify: 'No operational owner or predetermined "build us a chatbot" mandate with zero metrics.',
    prerequisites: 'Sponsor availability and permission to interview frontline operators.',
    customerResponsibilities: 'Provide baseline timestamps, sample tickets/documents and SME review hours.',
    exclusions: 'No production software deployment or SLA commitments.',
    deliverables: 'Outcome spec, baseline table, 20-case starter eval set, Week-1 security intake, proceed/stop brief.',
    acceptance: 'Sponsor and operations lead sign off on one metric, non-goals and next-step decision.',
    commercial: 'Fixed-price (2–3 weeks).',
    risk: 'Stakeholders treat discovery as a formality without sharing real messy data.',
  },
  {
    id: 'svc-prototype',
    name: 'Rapid AI Prototyping (Thin Slice)',
    buyer: 'VP Engineering, Product Owner, Innovation Lead',
    trigger: 'you must test the riskiest data, retrieval or model assumption before committing the build budget.',
    valueProp: 'Expose data, permission and unit-economics blockers while changing course is cheap.',
    qualify: 'Approved sample data, agreed acceptance criteria and operator time for hands-on testing.',
    disqualify: 'Expectation to promote an unauthenticated prototype straight into production.',
    prerequisites: 'Signed-off discovery spec and sandbox access to approved representative data.',
    customerResponsibilities: 'Assign daily operators to test the slice and give unvarnished feedback.',
    exclusions: 'Production HA/DR, enterprise SSO integration, Day-2 on-call.',
    deliverables: 'Thin slice on realistic data, model comparison, cost-per-task estimate, written triage decision.',
    acceptance: 'Riskiest assumption answered with measured failure breakdown and written go/no-go.',
    commercial: 'Fixed-price or capped T&M (2–4 weeks).',
    risk: 'Cherry-picked demo data conceals retrieval or permission failures.',
  },
  {
    id: 'svc-landing-zone',
    name: 'Enterprise AI Landing Zones',
    buyer: 'Chief Architect, Cloud Platform & Security Leaders',
    trigger: 'you need identity, networking, a model gateway, monitoring and cost limits in place before scaling.',
    valueProp: 'Standardise identity, logging and cost controls once so every pod ships faster and safer.',
    qualify: 'Target cloud governance standards and security architecture engagement.',
    disqualify: 'Mistaking a landing zone alone for a complete business-outcome FDE engagement.',
    prerequisites: 'Cloud subscription hierarchy, network topology and corporate identity standards.',
    customerResponsibilities: 'Approve firewall/RBAC exemptions and designate platform team maintainer.',
    exclusions: 'Line-of-business workflow UI or domain-specific prompt tuning.',
    deliverables: 'Terraform/Bicep IaC, Entra/IAM boundaries, API gateway rate/token policies, telemetry pipeline.',
    acceptance: 'Clean CI deployment into staging plus verified secretless identity and budget alert tests.',
    commercial: 'Fixed-scope milestone or platform pod.',
    risk: 'Over-engineering network isolation before a single workload proves business value.',
  },
  {
    id: 'svc-agentic',
    name: 'Agentic AI Engineering',
    buyer: 'CTO, Head of AI, Operations Director',
    trigger: 'work takes several steps that call tools, with a person approving the ones that matter.',
    valueProp: 'Safely automate bounded multi-step tasks without giving models unchecked write access.',
    qualify: 'Deterministic APIs for tools, idempotent write paths, explicit escalation policies.',
    disqualify: 'Multi-agent orchestration requested where a single deterministic workflow or prompt suffices.',
    prerequisites: 'Documented API contracts, test environments and risk-tiered approval matrix.',
    customerResponsibilities: 'Define loss caps, escalation owners and policy rules for irreversible actions.',
    exclusions: 'Unattended financial/legal commitments without human or policy-code gates.',
    deliverables: 'Typed tool contracts (or MCP servers), human approval gates, adversarial & refusal test suite.',
    acceptance: 'Zero unapproved write actions or duplicate retries in automated contract & red-team tests.',
    commercial: 'Dedicated engineering pod.',
    risk: 'Compounding errors and runaway token loops across unguarded agent steps.',
  },
  {
    id: 'svc-pilot-prod',
    name: 'Pilot-to-Production Services',
    buyer: 'Delivery Leader, CIO, Product Owner',
    trigger: 'a pilot works on a laptop but lacks sign-in, permission filtering, automated evaluations or rollback.',
    valueProp: 'Close the security, reliability and evaluation gap so the team can launch defensibly.',
    qualify: 'Clear target business metric and operational owner ready to accept Day-2 handover.',
    disqualify: 'Unmaintained source documents with no owner willing to keep knowledge current.',
    prerequisites: 'Production identity provider, CI/CD repo access and held-out evaluation cases.',
    customerResponsibilities: 'Pair internal engineers weekly and participate in rollback/incident drills.',
    exclusions: 'Indefinite vendor dependency without internal pairing.',
    deliverables: 'Query-time ACL enforcement, CI/CD eval release gate, rehearsed rollback, handover runbook.',
    acceptance: 'No open release-blocking failures; named release approver signs off; rollback timed.',
    commercial: 'Milestone-based or dedicated pod.',
    risk: 'Rewriting an entire fragile demo under launch-week pressure.',
  },
  {
    id: 'svc-modernisation',
    name: 'AI-Enabled Application Modernisation',
    buyer: 'VP Application Engineering, Enterprise Architect',
    trigger: 'existing applications need AI extraction, classification or coding help without breaking what works.',
    valueProp: 'Incremental value inside existing applications without risky big-bang rewrites.',
    qualify: 'Existing system contracts, test baselines and engineering team capacity to pair.',
    disqualify: 'Zero automated tests and no tolerance for staged rollout.',
    prerequisites: 'Source control access, contract specs and representative regression datasets.',
    customerResponsibilities: 'Review PRs, maintain downstream contracts and validate business outputs.',
    exclusions: 'Full core-banking/ERP replacement outside the AI integration boundary.',
    deliverables: 'API wrappers, schema-validated AI modules, automated regression suite, telemetry.',
    acceptance: 'Baseline regression suite stays green alongside new AI quality/latency thresholds.',
    commercial: 'Dedicated pod or T&M with milestone gates.',
    risk: 'Hidden coupling in legacy monoliths delays integration timelines.',
  },
  {
    id: 'svc-agentops',
    name: 'AgentOps & Managed AI',
    buyer: 'Head of Operations, SRE Leader, Practice Buyer',
    trigger: 'a live AI system needs ongoing evaluation, drift monitoring, incident response and model upgrades.',
    valueProp: 'Catch silent answer drift, cost spikes and policy regressions before customers report them.',
    qualify: 'Production system with defined SLOs, alert routing and regression evaluation suite.',
    disqualify: 'Unobservable "black-box" apps deployed without telemetry or rollback flags.',
    prerequisites: 'Monitoring access, alert escalation contacts and change-management window.',
    customerResponsibilities: 'Keep source documents current and approve threshold or policy updates.',
    exclusions: 'Net-new feature R&D outside agreed change-request budget.',
    deliverables: 'Quality/cost/latency dashboards, scheduled eval runs, incident-to-regression workflow, monthly reviews.',
    acceptance: 'Every model/prompt change passes regression gate; incidents produce new test cases.',
    commercial: 'Monthly managed-service retainer (tiered by workload/SLA).',
    risk: 'Treating AI operations as uptime-only monitoring while silent answer drift goes unnoticed.',
  },
  {
    id: 'svc-enablement',
    name: 'Enterprise FDE Capability Building',
    buyer: 'Talent / L&D Leader, CTO, Practice Director',
    trigger: 'you want to build your own FDE team from existing architects and engineers.',
    valueProp: 'Convert existing cloud/software staff into production-ready AI delivery pods faster.',
    qualify: 'Executive sponsorship, protected learning/pairing hours and a real pilot workload for capstone.',
    disqualify: 'Certification-only training without hands-on code, eval or production handover.',
    prerequisites: 'Selected cohort, sandbox environments and realistic capstone backlog.',
    customerResponsibilities: 'Protect weekly pairing capacity and enforce architectural review standards.',
    exclusions: 'Guaranteed certification pass or hiring outcomes.',
    deliverables: 'Competency baseline, role transition plans, supervised pod pairing, internal playbook & starter kit.',
    acceptance: 'Cohort ships a tested thin slice, runs an eval gate and leads a rollback drill.',
    commercial: 'Cohort enablement + advisory retainer.',
    risk: 'Engineers return to old silos if leadership does not protect cross-functional pod time.',
  },
];

export const QUALIFICATION_GATES = [
  { criterion: 'Named business owner', required: 'Yes (Go/No-Go)', ifMissing: 'Route to Discovery or Defer until sponsor commits.' },
  { criterion: 'Measurable outcome & baseline', required: 'Yes (Go/No-Go)', ifMissing: 'Offer fixed-price Discovery to establish baseline first.' },
  { criterion: 'Customer SME / operator access', required: 'Yes', ifMissing: 'Reduce scope or pause until real workflow observation is approved.' },
  { criterion: 'Approved representative data', required: 'Yes', ifMissing: 'Do not start Prototype; run data-access intake first.' },
  { criterion: 'Named Day-2 operational owner', required: 'Before Build', ifMissing: 'Pause Build gate; unowned pilots create permanent support debt.' },
  { criterion: 'Security & legal engagement', required: 'Week 1', ifMissing: 'Flag as critical risk; require early RAI & data-classification review.' },
  { criterion: 'Integration API feasibility', required: 'Before Build', ifMissing: 'Switch to manual-assist scope or platform remediation.' },
  { criterion: 'Funding for full path', required: 'Stage-gated', ifMissing: 'Cap spend at Discovery/Thin Slice with explicit stop rule.' },
  { criterion: 'Pairing capacity (internal team)', required: 'Partner/Vendor', ifMissing: 'Slow delivery pace or agree managed AgentOps handover.' },
  { criterion: 'AI appropriateness check', required: 'Yes', ifMissing: 'Recommend SaaS, rules engine or process fix instead of custom AI.' },
];

export const COMMERCIAL_MODELS = [
  { model: 'Fixed-price discovery', bestFor: '2–3 week problem framing, baseline & security intake.', providerRisk: 'Scope creep if stakeholders skip sessions.', buyerRisk: 'Shallow brief if real messy data is withheld.', mitigation: 'Time-boxed deliverables with explicit stop/go gate.' },
  { model: 'Time & materials (capped)', bestFor: 'Uncertain thin-slice prototyping on messy legacy data.', providerRisk: 'Lower margin if senior pods are under-utilised.', buyerRisk: 'Runaway spend without decision gates.', mitigation: 'Weekly demos, explicit cap and written triage at cap.' },
  { model: 'Dedicated engineering pod', bestFor: 'Continuous Build/Launch velocity across prioritised backlog.', providerRisk: 'Staffing continuity and ramp-up overhead.', buyerRisk: 'Paying for idle pod capacity waiting on approvals.', mitigation: 'Track blocked dependencies (access/RBAC) in weekly RAID.' },
  { model: 'Milestone-based delivery', bestFor: 'Well-understood Build → Launch gates with clear acceptance.', providerRisk: 'External customer delays blocking milestone sign-off.', buyerRisk: 'Optimising for paper milestones over adoption.', mitigation: 'Tie milestones to executable tests & rehearsed drills.' },
  { model: 'Managed AI / AgentOps', bestFor: 'Ongoing eval drift monitoring, upgrades and incident response.', providerRisk: 'Unbounded token/upstream API incidents.', buyerRisk: 'Hidden pass-through markups or lock-in.', mitigation: 'Separate retainer fee from pass-through consumption.' },
  { model: 'Outcome-linked component', bestFor: 'Mature workloads with clean attribution & audited baseline.', providerRisk: 'Factors outside pod control (user adoption, data changes).', buyerRisk: 'Disputes over metric definition.', mitigation: 'Keep optional bonus/at-risk slice only when causal attribution is verifiable.' },
];

export const BUYER_EVALUATION_CHECKLIST = [
  'Show me a real or sanitised evaluation report by failure category—not a single overall accuracy percentage.',
  'How do you enforce document and tool permissions at query time before any context reaches the model?',
  'What happens when the model times out, hits a rate limit or returns malformed JSON?',
  'Which parts of your solution are deterministic code vs. probabilistic model judgment?',
  'Who owns the code, prompts, Terraform/IaC and evaluation datasets when the engagement ends?',
  'What is your exit and handover gate? Will our team run an unscripted failure drill before you roll off?',
  'How do you separate vendor-owned pre-existing accelerators from customer-owned project IP?',
  'How do you measure cost per successfully completed task—including human escalation and review time?',
  'What happens if we need to switch foundation model providers or clouds in 12 months?',
  'Can you provide verifiable references or public post-incident learnings from production deployments?',
];

export const PRACTICE_CERTIFICATIONS = [
  { group: 'AI fluency', code: 'AB-730', name: 'AI Business Professional', issuer: 'Microsoft', roleFit: 'Non-coding business & adoption stakeholders', partnerNote: 'Suggested learning; not an engineering proof.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader/' },
  { group: 'Transformation leadership', code: 'AB-731', name: 'AI Transformation Leader', issuer: 'Microsoft', roleFit: 'Directors, strategists & enterprise sponsors', partnerNote: 'Supports Frontier Transformation leadership fluency.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader/' },
  { group: 'Business solution architecture', code: 'AB-100', name: 'Agentic AI Business Solutions Architect Expert', issuer: 'Microsoft', roleFit: 'Solution & Business Architects', partnerNote: 'Aligned to enterprise agentic architecture.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-business-solutions-architect/' },
  { group: 'AI application engineering', code: 'AI-103', name: 'Azure AI Apps and Agents Developer Associate', issuer: 'Microsoft', roleFit: 'FDEs & AI Application Engineers', partnerNote: 'Core technical track for Microsoft Foundry apps & agents.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/' },
  { group: 'Advanced agentic engineering', code: 'AI-200 / AI-500', name: 'Cloud-native AI deployment & advanced agentic tracks', issuer: 'Microsoft', roleFit: 'Senior AI / MLOps Engineers', partnerNote: 'Verify Docs — confirm current exam availability and prerequisites on Microsoft Learn.', url: 'https://learn.microsoft.com/en-us' },
  { group: 'AI-assisted software development', code: 'GH-300', name: 'GitHub Copilot', issuer: 'Microsoft / GitHub', roleFit: 'Software & Forward Deployed Engineers', partnerNote: 'Validates AI pair-programming practices; code review remains mandatory.', url: 'https://learn.microsoft.com/en-us' },
  { group: 'Data engineering', code: 'DP-600', name: 'Fabric Analytics Engineer Associate', issuer: 'Microsoft', roleFit: 'Data Engineers & Lakehouse FDEs', partnerNote: 'Relevant when Microsoft Fabric is the customer data plane.', url: 'https://learn.microsoft.com/en-us' },
  { group: 'Low-code / Power Platform', code: 'PL-900', name: 'Power Platform Fundamentals', issuer: 'Microsoft', roleFit: 'Citizen / Copilot Studio awareness', partnerNote: 'Foundational awareness only; insufficient for custom FDE build.', url: 'https://learn.microsoft.com/en-us' },
  { group: 'Official partner-program requirements', code: 'FTE / APN FDE', name: 'Frontier Transformation Engineer & AWS FDE Competency', issuer: 'Microsoft / AWS', roleFit: 'Partner organisations & credentialed staff', partnerNote: 'Organisation requirements go beyond individual exam passes.', url: 'https://techcommunity.microsoft.com/blog/specialization-blog/now-live-earn-the-frontier-partner-specialization/4560493' },
];

export const PRACTICE_ACCELERATORS = [
  { asset: 'AI Platform Landing Zone (IaC)', purpose: 'Standardise identity, networking, gateway & telemetry.', inputs: 'Subscription IDs, CIDR ranges, RBAC groups.', limits: 'Not a business workflow; requires cloud-specific policy review.', owner: 'Cloud Platform Lead', version: 'v1.x (Git tag)', status: 'Proposed reference' },
  { asset: 'Secure API & Tool Contract Starter', purpose: 'Typed request/response schemas, timeouts, retries & idempotency.', inputs: 'OpenAPI/MCP specs, auth token claims.', limits: 'Cannot compensate for broken upstream APIs.', owner: 'FDE Lead', version: 'v1.x (Git tag)', status: 'Proposed reference' },
  { asset: 'ACL-Trimmed RAG Template', purpose: 'Enforce query-time permissions and document freshness checks.', inputs: 'Source ACLs, owner & review-date metadata.', limits: 'Sync delay must be tested per source system.', owner: 'Data / AI Engineer', version: 'v1.x (Git tag)', status: 'Proposed reference' },
  { asset: 'CI Evaluation Harness', purpose: 'Block merges/deploys on critical failures or regression drops.', inputs: 'Labelled & held-out JSONL cases, grading rubrics.', limits: 'Only as reliable as case coverage & human calibration.', owner: 'AI Engineer', version: 'v1.x (Git tag)', status: 'Proposed reference' },
  { asset: 'Human Approval & Policy Gate', purpose: 'Separate deterministic rules/caps from model recommendations.', inputs: 'Loss caps, escalation queues, safe defaults.', limits: 'Does not replace reviewer attention & calibration tests.', owner: 'Security Architect', version: 'v1.x (Git tag)', status: 'Proposed reference' },
  { asset: 'Observability & FinOps Dashboard', purpose: 'Track task success, latency, escalations & cost per task.', inputs: 'OpenTelemetry traces (PII-scrubbed), token prices.', limits: 'Uptime alone masks silent answer quality drift.', owner: 'SRE Lead', version: 'v1.x (Git tag)', status: 'Proposed reference' },
  { asset: 'Cost & Economics Calculator', purpose: 'Model token/escalation/pod unit economics pre-build.', inputs: 'Measured volume, token counts, loaded rates.', limits: 'Assumptions must be replaced with pilot measurements.', owner: 'Practice Director', version: 'v1.x (web tool)', status: 'Implemented in site' },
  { asset: 'Day-2 Handover Pack', purpose: 'Transfer alerts, rollback drills, upgrade cadence & ownership.', inputs: 'Named customer owners, completed drill log.', limits: 'Signed PDF alone does not prove operational readiness.', owner: 'Delivery / SRE Lead', version: 'v1.x (template)', status: 'Implemented in site' },
];

export const PRODUCTION_RELEASE_GATES = [
  { gate: 'Business outcome & non-goals signed off', nist: 'Govern / Map', cafWaf: 'CAF Plan / Strategy', owasp: '—', failClosed: 'Hold Build if no named sponsor' },
  { gate: 'Authorised data access & query-time ACLs', nist: 'Govern / Manage', cafWaf: 'WAF Security', owasp: 'LLM02, LLM06', failClosed: 'Deny retrieval on missing entitlement' },
  { gate: 'Identity propagation & secretless auth', nist: 'Manage', cafWaf: 'WAF Security', owasp: 'LLM06', failClosed: 'Deny request on invalid token' },
  { gate: 'Threat model & prompt-injection testing', nist: 'Map / Measure', cafWaf: 'WAF Security', owasp: 'LLM01', failClosed: 'Block launch on open critical exploit' },
  { gate: 'Tool execution boundaries & human approval', nist: 'Manage', cafWaf: 'WAF Security', owasp: 'LLM06', failClosed: 'Hold irreversible writes until approved' },
  { gate: 'PII redaction & sensitive-data log audit', nist: 'Manage', cafWaf: 'WAF Security', owasp: 'LLM02', failClosed: 'Block launch if PII leaks to logs' },
  { gate: 'Held-out evaluation & regression gate in CI', nist: 'Measure', cafWaf: 'WAF Reliability', owasp: 'LLM09', failClosed: 'Fail CI deploy on blocking regression' },
  { gate: 'Output schema validation & safe fallbacks', nist: 'Measure / Manage', cafWaf: 'WAF Reliability', owasp: 'LLM05', failClosed: 'Fallback to manual / sources-only' },
  { gate: 'Rate limits, loop caps & cost thresholds', nist: 'Manage', cafWaf: 'WAF Cost Optimisation', owasp: 'LLM10', failClosed: 'Throttle / pause on budget cap breach' },
  { gate: 'Latency & availability SLOs verified', nist: 'Measure', cafWaf: 'WAF Performance', owasp: 'LLM10', failClosed: 'Keep pilot gated to small cohort' },
  { gate: 'Rollback rehearsed & timed', nist: 'Manage', cafWaf: 'WAF Operational Excellence', owasp: '—', failClosed: 'No go-live without proven rollback' },
  { gate: 'Named on-call & Day-2 handover drill passed', nist: 'Govern / Manage', cafWaf: 'CAF Manage / WAF Ops', owasp: '—', failClosed: 'Block FDE roll-off until drill passes' },
];

export const CUSTOMER_VALUE_FRAMEWORK = [
  { step: '1. Current process baseline', method: 'Two-week ticket timestamps + 20 observed tasks.', owner: 'Operations Lead', timing: 'Discover' },
  { step: '2. Target outcome & stop rule', method: 'One primary metric agreed in writing (e.g., time to first reply).', owner: 'Business Sponsor', timing: 'Discover' },
  { step: '3. Successful-task definition', method: 'Verified customer resolution without repeat contact or policy error.', owner: 'SMEs & Product Owner', timing: 'Discover / Build' },
  { step: '4. Eligible-user adoption', method: 'Active users using drafts ÷ eligible operators.', owner: 'Adoption Lead', timing: 'Launch / Operate' },
  { step: '5. Time & quality impact', method: 'Compare pilot cohort vs. baseline (track discarded/edited drafts).', owner: 'Operations Lead', timing: 'Operate (weekly)' },
  { step: '6. Incremental operating cost', method: 'Tokens + hosting + human review/escalation + ongoing evals.', owner: 'FinOps / Service Owner', timing: 'Operate (monthly)' },
  { step: '7. Realised vs. projected value', method: 'Report realised savings separately from unverified forecasts.', owner: 'Business Sponsor', timing: 'Quarterly review' },
];

export const PRACTICE_KPIS = [
  { name: 'Opportunity qualification rate', side: 'Provider GTM', formula: 'Qualified FDE opportunities / Total intake requests', source: 'CRM / Intake log', owner: 'Pre-Sales / Practice Director', freq: 'Weekly', limit: 'High rate without outcomes signals weak gating.' },
  { name: 'Sales pipeline coverage', side: 'Provider GTM', formula: 'Weighted qualified FDE pipeline / Quarterly pod revenue target', source: 'CRM', owner: 'Practice Director', freq: 'Weekly', limit: 'Must filter out unqualified PoC requests.' },
  { name: 'Prototype-to-production conversion', side: 'Provider Delivery', formula: 'Prototypes promoted to Build / Total prototypes started', source: 'Portfolio tracker', owner: 'Practice Director', freq: 'Monthly', limit: '100% conversion signals weak filtering; stopping bad ideas is healthy.' },
  { name: 'Delivery cycle time', side: 'Provider Delivery', formula: 'Median calendar days from Discover sign-off to Launch gate', source: 'Project tracker', owner: 'Delivery Manager', freq: 'Monthly', limit: 'Includes customer access/security waits unless separated.' },
  { name: 'Billable pod utilisation', side: 'Provider Economics', formula: 'Billable pod hours / Available pod capacity hours', source: 'Time tracking', owner: 'Practice Director', freq: 'Weekly', limit: 'Over-utilisation (>85%) starves asset reuse and upskilling.' },
  { name: 'Practice contribution margin', side: 'Provider Economics', formula: '(Services revenue − Total included delivery cost) / Services revenue', source: 'Practice finance ledger', owner: 'Practice Director / CFO', freq: 'Monthly', limit: 'Excludes corporate G&A and pass-throughs unless stated.' },
  { name: 'Engineering asset reuse ratio', side: 'Provider Scale', formula: 'Engagements using ≥1 versioned accelerator / Total engagements', source: 'Git / Asset registry', owner: 'Platform Engineering Lead', freq: 'Quarterly', limit: 'Reuse must still pass workload-specific security tests.' },
  { name: 'Talent progression & pairing', side: 'Talent & Scale', formula: 'Engineers completing supervised thin slice + eval + drill', source: 'LMS / Portfolio reviews', owner: 'Talent / L&D Lead', freq: 'Quarterly', limit: 'Certification counts alone do not measure readiness.' },
  { name: 'Release gate pass rate (first run)', side: 'Engineering Quality', formula: 'PRs/releases passing CI eval & security gates / Total candidates', source: 'CI/CD logs', owner: 'FDE Lead', freq: 'Weekly', limit: 'Only meaningful if held-out and adversarial cases are included.' },
  { name: 'Security & access test pass rate', side: 'Security', formula: 'Refusal/ACL/OWASP tests passed / Total required security tests', source: 'Security CI suite', owner: 'Security Architect', freq: 'Per release', limit: 'Must be 100% for release-blocking access rules.' },
  { name: 'Production reliability (SLO)', side: 'Reliability', formula: 'Successful non-timeout responses within target latency / Total calls', source: 'OpenTelemetry / APM', owner: 'SRE Lead', freq: 'Weekly', limit: 'Availability does not measure answer accuracy.' },
  { name: 'Eligible-user adoption rate', side: 'Customer Value', formula: 'Weekly active operators using drafts / Eligible operators', source: 'App telemetry', owner: 'Adoption Lead', freq: 'Weekly', limit: 'Track alongside discarded-draft rate to catch shelfware.' },
  { name: 'Cost per successfully completed task', side: 'Customer Value', formula: '(Model + hosting + human review/escalation cost) / Verified successful tasks', source: 'Telemetry + ops review', owner: 'Business Product Owner', freq: 'Weekly', limit: 'Undefined if task success is not measured.' },
  { name: 'Handover drill completion', side: 'Operational Readiness', formula: 'Engagements where client team passed unscripted drill / Launched engagements', source: 'Runbook sign-off', owner: 'SRE / Operational Owner', freq: 'Per launch', limit: 'Tabletop drills do not replace live alert ownership.' },
];

export const MATURITY_DIMENSIONS: MaturityDimension[] = [
  {
    id: 'strategy',
    name: '1. Strategy & customer demand',
    actionLink: '/roadmap/discover/',
    actionLabel: 'Stage 1: Discover',
    nextAction: 'Document FDE vs. conventional delivery routing criteria and qualify 1–2 workloads with named sponsors.',
    levels: [
      'No defined FDE charter; ad-hoc PoC requests.',
      'Draft positioning and target-problem criteria written.',
      'At least one qualified engagement scoped with named business owner and baseline.',
      'Consistent intake triage routing problems to FDE, SaaS or conventional delivery.',
      'Demand portfolio reviewed quarterly against realised customer outcomes.',
    ],
  },
  {
    id: 'gtm',
    name: '2. GTM & commercial readiness',
    actionLink: '/resources/presales/',
    actionLabel: 'Pre-sales Toolkit',
    nextAction: 'Adopt standard qualification gates, SOW exclusions and commercial model trade-offs.',
    levels: [
      'No packaged offerings or commercial templates.',
      'Service catalogue and qualification criteria drafted.',
      'Standard discovery/pod commercial structures and buyer checklist used on deals.',
      'Repeatable SOW assumptions, exclusions and ecosystem co-sell alignment.',
      'Win/loss and contribution margin tracked by offering type.',
    ],
  },
  {
    id: 'talent',
    name: '3. Talent & engineering capabilities',
    actionLink: '/path/assess/',
    actionLabel: 'Assess & plan (individual)',
    nextAction: 'Baseline engineer competencies and pair teams on one supervised thin slice, eval and security lab.',
    levels: [
      'Relying on individual heroics; no competency baseline.',
      'Role profiles and learning paths mapped.',
      'Engineers complete supervised thin-slice, eval and security labs.',
      'Multi-disciplinary pods pair with customer engineers on live delivery.',
      'Apprenticeship pipeline, peer code/ADR reviews and verified portfolio evidence.',
    ],
  },
  {
    id: 'foundations',
    name: '4. Cloud & data foundations',
    actionLink: '/roadmap/build/',
    actionLabel: 'Stage 3: Build',
    nextAction: 'Stand up IaC landing-zone starter and validate query-time permission filtering in staging.',
    levels: [
      'Manual environment setup; unverified data permissions.',
      'Reference landing zone and data-classification intake defined.',
      'IaC templates and permission-filtered retrieval demonstrated in staging.',
      'Repeatable multi-environment landing zones and freshness SLAs.',
      'Automated drift detection, cost tagging and portable model-gateway routing.',
    ],
  },
  {
    id: 'security',
    name: '5. Security & governance',
    criticalGate: 'Authorised data access, security ownership & human approval gates',
    actionLink: '/resources/governance/',
    actionLabel: 'Governance & safety',
    nextAction: 'Run Week-1 security intake, test query-time ACL denial and add human approval for write tools.',
    levels: [
      'Security reviewed only at launch week or bypassed in demos.',
      'Week-1 security intake and OWASP threat checklist adopted.',
      'Query-time ACL filtering, secret-store auth and human write-gates tested.',
      'Automated red-teaming, PII log scrubbing and formal risk sign-off.',
      'Continuous compliance evidence, NIST AI RMF mapping and audit trails.',
    ],
  },
  {
    id: 'eval-ops',
    name: '6. Evaluation & operational readiness',
    criticalGate: 'Evaluation gate, production release owner, rollback & incident response',
    actionLink: '/roadmap/launch/',
    actionLabel: 'Stage 4: Launch',
    nextAction: 'Wire held-out eval cases into CI as a blocking release gate and time a rollback rehearsal.',
    levels: [
      'Quality judged by "looks good to me"; no rollback plan.',
      'Starter 20-case eval matrix and incident note template created.',
      'CI eval gate blocks bad merges; rollback rehearsed in staging.',
      'Production quality/cost/latency dashboard and named on-call owner.',
      'Incidents automatically feed regression suites; client teams run drills solo.',
    ],
  },
  {
    id: 'delivery',
    name: '7. Delivery management & handover',
    criticalGate: 'Customer acceptance & Day-2 operational ownership',
    actionLink: '/roadmap/operate/',
    actionLabel: 'Stage 5: Operate',
    nextAction: 'Assign named Day-2 owners and gate FDE roll-off on a client-run incident drill.',
    levels: [
      'PoCs stall with no path to production or handover.',
      'Stage gates (Discover → Operate) and RACI defined.',
      'One engagement completed end-to-end with documented customer acceptance.',
      'Consistent sales-to-delivery handover and Day-2 runbook drills.',
      'Predictable cycle times and clean transition to customer/managed operations.',
    ],
  },
  {
    id: 'reuse',
    name: '8. Engineering asset reuse',
    actionLink: '/resources/templates/',
    actionLabel: 'Starter templates',
    nextAction: 'Version shared IaC, eval harness and runbook assets with named maintainers and IP boundaries.',
    levels: [
      'Every project built from scratch.',
      'Candidate accelerators (eval harness, IaC, templates) identified.',
      'Shared templates and starter repos versioned with clear owners.',
      'Accelerators validated across multiple engagements with IP boundaries.',
      'Dedicated maintainer backlog and deprecation policy for reusable assets.',
    ],
  },
];

export const NINETY_DAY_ROADMAP = [
  {
    phase: 'Days 1–30: Establish the foundation',
    owner: 'Practice Director & Enterprise Architect',
    entry: 'Executive sponsor named and initial discovery capacity allocated.',
    deliverables: 'Practice charter, 8-service qualification rules, Week-1 security intake, baseline talent assessment.',
    dependencies: 'Access to past AI pilot post-mortems and security/legal contacts.',
    exit: '1–2 qualified pilot candidates approved with named customer operational owners.',
    risk: 'Trying to certify everyone before defining target workflows or security gates.',
    mitigation: 'Tie learning directly to the first qualified thin slice.',
    decision: 'Confirm which 1–2 workloads proceed to Days 31–60.',
  },
  {
    phase: 'Days 31–60: Develop delivery capability',
    owner: 'FDE Lead & Platform Engineering Lead',
    entry: 'Qualified workload with approved sample data and named SMEs.',
    deliverables: 'Versioned IaC/gateway starter, CI eval harness, thin-slice prototype, threat model.',
    dependencies: 'Cloud quota, identity/RBAC boundaries and operator observation sessions.',
    exit: 'Thin slice tested on messy realistic data with written proceed/reframe/stop record.',
    risk: 'Polishing a demo instead of testing retrieval permissions and failure paths.',
    mitigation: 'Enforce query-time ACL tests and failure-path simulations in CI.',
    decision: 'Approve production build investment or stop/reframe.',
  },
  {
    phase: 'Days 61–90: Validate & prepare to scale',
    owner: 'FDE Lead, SRE Lead & Customer Operational Owner',
    entry: 'Passed evaluation and security gates on held-out cases.',
    deliverables: 'Controlled pilot release, 4-metric dashboard, rehearsed rollback, handover runbook, practice retrospective.',
    dependencies: 'Customer change management and Day-2 support team pairing.',
    exit: 'Client operational team completes an unscripted incident/rollback drill.',
    risk: 'Declaring victory at launch without measuring adoption or transferring ownership.',
    mitigation: 'Gate FDE roll-off on the client-led handover drill and weekly outcome review.',
    decision: 'Assess readiness for further pod investment and repeatable GTM scaling.',
  },
];

export const PRACTICE_EVIDENCE_REGISTER: PracticeEvidenceClaim[] = [
  {
    id: 'CLM-01',
    claim: 'A partner organisation earns the Microsoft Frontier Partner specialization. It requires four prerequisite specializations, five people with the Frontier Transformation Engineer badge, three with DP-600 and a third-party audit.',
    section: 'Section 2: Microsoft ecosystem',
    classification: 'Official program requirement',
    publisher: 'Microsoft Tech Community',
    url: 'https://techcommunity.microsoft.com/blog/specialization-blog/now-live-earn-the-frontier-partner-specialization/4560493',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Microsoft AI Cloud Partner Program members; requirements as announced on 30 September 2026.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-02',
    claim: 'AWS Forward Deployed Engineering Competency requires Advanced or Premier APN tier, AWS AI and Data Competencies, Skill Builder FDE credentials and audited production deployments.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Official program requirement',
    publisher: 'Amazon Web Services',
    url: 'https://aws.amazon.com/partners/programs/specializations/forward-deployed-engineering/',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'AWS Services Partners.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-03',
    claim: 'Google Cloud partner ecosystem supports the agentic enterprise via Partner Advantage, Gemini/Vertex AI, A2A and MCP protocols.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Announced program',
    publisher: 'Google Cloud',
    url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Partner tier and regional availability apply.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-04',
    claim: 'OpenAI established Frontier Alliance partnerships with BCG, McKinsey, Accenture and Capgemini to co-deliver Frontier platform deployments alongside OpenAI FDEs.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Announced partnership',
    publisher: 'OpenAI',
    url: 'https://openai.com/index/frontier-alliance-partners/',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Named global consulting alliances.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-05',
    claim: 'OpenAI launched the OpenAI Deployment Company to embed FDEs directly inside enterprise customers.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Announced program',
    publisher: 'OpenAI',
    url: 'https://openai.com/index/openai-launches-the-deployment-company/',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Announcement; does not establish independent customer ROI.',
    reviewCadence: 'Semi-annually',
  },
  {
    id: 'CLM-06',
    claim: 'Anthropic and DXC Technology announced a global alliance in the Claude Partner Network deploying Claude-certified FDEs into regulated estates.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Announced partnership',
    publisher: 'Anthropic',
    url: 'https://www.anthropic.com/news/dxc-anthropic-alliance',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Claude certifications are restricted to Claude Partner Network organisations.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-07',
    claim: 'Persistent Systems launched an FDE programme integrated with Microsoft Foundry, Copilot Studio, Agent Framework and GitHub.',
    section: 'Section 2: Case evidence',
    classification: 'Announced program',
    publisher: 'Persistent Systems',
    url: 'https://www.prnewswire.com/news-releases/persistent-launches-forward-deployed-engineering-program-integrated-with-microsoft-foundry-to-accelerate-enterprise-agentic-ai-adoption-302953789.html',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Press release announcement; independent customer outcome audit not publicly available.',
    reviewCadence: 'Semi-annually',
  },
  {
    id: 'CLM-08',
    claim: 'Databricks offers Forward Deployed Engineering and Professional Services.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Verified external fact',
    publisher: 'Databricks',
    url: 'https://www.databricks.com/forward-deployed-engineering',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Databricks Data + AI Platform engagements.',
    reviewCadence: 'Semi-annually',
  },
  {
    id: 'CLM-09',
    claim: 'Microsoft Cloud Adoption Framework (AI), Azure Well-Architected Framework (AI) and Azure AI Landing Zones define cloud governance and reference architecture guidance.',
    section: 'Section 6: Architecture & governance',
    classification: 'Verified external fact',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/azure/well-architected/ai/',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Voluntary architecture guidance; not compliance certification.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-10',
    claim: 'NIST AI Risk Management Framework provides voluntary Govern / Map / Measure / Manage structures for trustworthy AI risk management.',
    section: 'Section 6: Governance',
    classification: 'Verified external fact',
    publisher: 'NIST',
    url: 'https://www.nist.gov/itl/ai-risk-management-framework',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Voluntary framework; mapping does not constitute regulatory certification.',
    reviewCadence: 'Annually',
  },
];

export const PRACTICE_PLAYBOOK_TEMPLATES = [
  {
    id: 'practice-strategy-canvas',
    title: 'FDE Practice Strategy Canvas',
    filename: 'fde-practice-strategy-canvas.md',
    summary: 'One-page executive charter defining target problems, operating model, pod structure, exclusions and 90-day sponsorship.',
    content: `# FDE Practice Strategy Canvas (Template v1.0)
Purpose: Align CIO/CTO, Practice Director and Architecture on why and where an FDE unit operates.
Scope & Limitations: Proposed planning template; not legal, financial or HR policy. Replace all placeholders.

- Practice Mandate & Target Business Outcomes: [e.g., Move high-friction customer/ops workflows from pilot to production]
- Primary Operating Model: [Vendor-led / Partner-led / Enterprise-led]
- Where FDE Applies (In-Scope): [Ambiguous data/workflow integration needing custom evals & handover]
- Where Conventional Delivery Applies (Out-of-Scope): [Commodity IT ops, pure SaaS config, zero-owner requests]
- Dedicated Pod Composition: [1 FDE Lead, 1–2 AI/Software Engineers, fractional Data/Platform/Security]
- Named Customer Prerequisites: [Business Product Owner, Data/Security Sign-off, Day-2 Operational Owner]
- IP & Asset Reuse Boundary: [Customer owns project code/prompts; practice owns generic accelerators]
- 90-Day Validation Gate: [Client team completes unscripted rollback & incident drill before roll-off]`,
  },
  {
    id: 'practice-service-catalogue',
    title: 'GTM Service Catalogue Summary',
    filename: 'fde-gtm-service-catalogue.md',
    summary: 'Eight modular FDE offerings with target buyer, qualification rules, exclusions and commercial models.',
    content: `# FDE GTM Service Catalogue (v1.0)
Scope & Limitations: Proposed service portfolio; adapt scope, terms and SLAs to your organisation.

${SERVICE_PORTFOLIO.map((s) => `## ${s.name}\n- Buyer: ${s.buyer}\n- Commercial: ${s.commercial}\n- Qualify: ${s.qualify}\n- Disqualify: ${s.disqualify}\n- Exclusions: ${s.exclusions}\n- Deliverables: ${s.deliverables}`).join('\n\n')}`,
  },
  {
    id: 'practice-raci',
    title: 'Operating Model & RACI Matrix',
    filename: 'fde-operating-model-raci.md',
    summary: 'Decision-rights matrix assigning one Accountable owner per material decision across Discover → Operate.',
    content: `# FDE Operating Model & RACI Matrix (v1.0)
Note: Illustrative model. Responsible does the work; one Accountable owner decides; Consulted is asked before; Informed is told after. (Customer) marks a person the customer names. Adjust to your customer's governance.

${PRACTICE_RACI.map((r) => `### ${r.decision} (${r.stage})\n- Responsible: ${r.responsible}\n- Accountable: ${r.accountable}\n- Consulted: ${r.consulted}\n- Informed: ${r.informed}`).join('\n\n')}`,
  },
  {
    id: 'practice-readiness-blank',
    title: 'Practice Readiness Assessment (Blank)',
    filename: 'fde-practice-readiness-worksheet.md',
    summary: 'Printable 8-dimension maturity rubric (Levels 0–4) with critical release-gate flags.',
    options: { fill: true },
    content: `# FDE Practice Readiness Assessment Worksheet (v1.0)
Scale: 0 = Absent | 1 = Planned | 2 = Demonstrated | 3 = Repeatable | 4 = Measured & improving | N/A (rationale required; not allowed for a critical gate)

${MATURITY_DIMENSIONS.map((d) => `## ${d.name}${d.criticalGate ? ' [CRITICAL GATE]' : ''}\nLevel 2 Demonstrated target: ${d.levels[2]}\n^ Rating: 0, 1, 2, 3, 4${d.criticalGate ? '' : ', N/A'}\nEvidence / Rationale: ___`).join('\n\n')}`,
  },
  {
    id: 'practice-commercial-worksheet',
    title: 'Practice Economics Worksheet',
    filename: 'fde-practice-economics-worksheet.md',
    summary: 'Formula guide separating provider contribution margin, pass-through costs and customer value.',
    content: `# FDE Practice Economics Worksheet (v1.0)
Note: Contribution is not GAAP gross margin or operating profit. Exclude pass-throughs from margin.

- Available Capacity = Pods × People per Pod × Monthly Hours per Person
- Billable Hours = Available Capacity × Utilisation
- Services Revenue = Billable Hours × Blended Billing Rate
- Personnel Cost = Available Capacity × Loaded Cost per Hour
- Total Included Delivery Cost = Personnel Cost + Direct Expenses + Practice-Funded Cloud/Models + Other Attributable Costs
- Contribution = Services Revenue − Total Included Delivery Cost
- Break-even Utilisation = Total Included Delivery Cost / (Available Capacity × Billing Rate)
- Pass-Through Expenses (tracked separately): [USD / month]`,
  },
  {
    id: 'practice-prod-gates',
    title: 'Production Release Gate Checklist',
    filename: 'fde-production-release-gates.md',
    summary: 'Twelve fail-closed release gates mapped to NIST AI RMF, Microsoft CAF/WAF and OWASP LLM Top 10.',
    content: `# FDE Production Release Gate Checklist (v1.0)
Note: Mapping does not constitute regulatory compliance certification.

${PRODUCTION_RELEASE_GATES.map((g, i) => `- [ ] ${i + 1}. **${g.gate}** (${g.nist} · ${g.cafWaf}${g.owasp !== '—' ? ` · ${g.owasp}` : ''}) — *Fail-closed:* ${g.failClosed}`).join('\n')}`,
  },
  {
    id: 'practice-buyer-checklist',
    title: 'Enterprise Buyer Evaluation Checklist',
    filename: 'fde-buyer-evaluation-checklist.md',
    summary: 'Ten-point due-diligence scorecard for CIOs and procurement leads evaluating an FDE service provider.',
    content: `# Enterprise Buyer Evaluation Checklist for FDE Providers (v1.0)
Purpose: Separate authentic forward-deployed engineering from rebranded staff augmentation or demo-ware.

${BUYER_EVALUATION_CHECKLIST.map((q, i) => `- [ ] ${i + 1}. ${q}`).join('\n')}`,
  },
  {
    id: 'practice-90-day-plan',
    title: '90-Day FDE Practice Implementation Plan',
    filename: 'fde-90-day-practice-plan.md',
    summary: 'Phased 30/60/90-day execution checklist with owners, entry/exit gates, dependencies and risks.',
    content: `# 90-Day FDE Practice Implementation Plan (Template v1.0)
Scope & Limitations: Planning guide; does not guarantee production launch or commercial ROI within 90 days.

${NINETY_DAY_ROADMAP.map((p) => `## ${p.phase}\n- Owner: ${p.owner}\n- Entry: ${p.entry}\n- Deliverables: ${p.deliverables}\n- Dependencies: ${p.dependencies}\n- Exit Gate: ${p.exit}\n- Key Risk & Mitigation: ${p.risk} -> ${p.mitigation}\n- Review Decision: ${p.decision}`).join('\n\n')}`,
  },
];
