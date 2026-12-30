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
  { audience: 'Delivery Leader', targetHash: 'delivery', decision: 'How do we move engagements into production?' },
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
  join: string;
  firm: string;
  people: string;
  summary: string;
  limit: string;
  url: string;
  also?: { label: string; url: string };
  verifiedOn: string;
}

export const PRACTICE_ECOSYSTEMS: PracticeEcosystem[] = [
  {
    id: 'microsoft',
    name: 'Microsoft',
    join: 'Yes. Enrol in Partner Center',
    firm: 'Four earlier specialisations and a third-party audit',
    people: 'Five Frontier Transformation Engineer badges and three DP-600 certifications',
    summary: 'The Frontier Partner specialization is for firms that design, build, deploy, govern and secure AI agents on Microsoft platforms.',
    limit: 'All requirements must be met under one Partner Global Account (announced 30 September 2026). Holding it does not guarantee customer demand.',
    url: 'https://techcommunity.microsoft.com/blog/specialization-blog/now-live-earn-the-frontier-partner-specialization/4560493',
    also: { label: 'Example: Persistent Systems announced an FDE programme with Microsoft', url: 'https://www.prnewswire.com/news-releases/persistent-launches-forward-deployed-engineering-program-integrated-with-microsoft-foundry-to-accelerate-enterprise-agentic-ai-adoption-302953789.html' },
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'aws',
    name: 'AWS',
    join: 'Yes, from the Advanced or Premier tier',
    firm: 'AWS AI and Data Competencies, plus proven customer work',
    people: 'AWS Partner FDE credentials, earned in AWS Skill Builder',
    summary: 'The AWS Forward Deployed Engineering Competency is for Services Partners putting agentic AI into production. Engagements are designed to take 45 to 90 days.',
    limit: 'Two earlier competencies come first, so plan for that groundwork.',
    url: 'https://aws.amazon.com/blogs/apn/aws-forward-deployed-engineering-competency/',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'google-cloud',
    name: 'Google Cloud',
    join: 'Yes, through Google Cloud Partner Network',
    firm: 'Not in their announcement',
    people: 'Not in their announcement',
    summary: 'Google Cloud announced a new partner programme, and teams of its own forward deployed engineers who work with global consulting firms.',
    limit: 'Those engineers go to a subset of global partners. The announcement does not say how partners are chosen.',
    url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'openai',
    name: 'OpenAI',
    join: 'No open application: four named consultancies',
    firm: 'Not in their announcement',
    people: 'Teams certified on OpenAI technology',
    summary: 'OpenAI announced multi-year Frontier Alliances with BCG, McKinsey, Accenture and Capgemini, and separately runs the OpenAI Deployment Company.',
    limit: 'Other firms are not offered a way to apply. The announcement says to contact your OpenAI team.',
    url: 'https://openai.com/index/frontier-alliance-partners/',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    join: 'Yes. Free and open to any firm bringing Claude to market',
    firm: 'Membership of the Claude Partner Network',
    people: 'Claude certifications, open to member organisations only',
    summary: 'The Claude Partner Network is Anthropic\u2019s programme for organisations bringing Claude to market.',
    limit: 'The announcement does not say what a firm needs to appear in the partner directory.',
    url: 'https://www.anthropic.com/news/claude-partner-network',
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
  {
    id: 'databricks',
    name: 'Databricks',
    join: 'Yes, as a consulting and system integrator partner',
    firm: 'Signed agreements to start; Gold adds a specialisation, certified people and customer stories',
    people: 'No certification named',
    summary: 'Databricks sells its own forward deployed engineering and works with partners where needed.',
    limit: 'Work assumes the customer uses the Databricks platform.',
    url: 'https://www.databricks.com/partners/partner-program',
    also: { label: 'Databricks forward deployed engineering', url: 'https://www.databricks.com/forward-deployed-engineering' },
    verifiedOn: PRACTICE_VERIFIED_ON,
  },
];

export const OPERATING_MODELS = [
  {
    name: 'Partner-led FDE',
    you: 'A services firm delivering for clients',
    watch: 'Dependency drags on unless handover drills are in the contract',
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
    you: 'An enterprise building your own capability',
    watch: 'Without executive backing, engineers get pulled into ticket support',
    builds: 'Internal FDE pod',
    runs: 'Product / SRE teams',
    purpose: 'Establish an internal rapid-deployment unit that embeds with business units to ship and hand over AI systems.',
    ownership: 'Internal FDE pod builds alongside business-unit SMEs, then transfers operations to permanent product or SRE teams.',
    commercial: 'Internal chargeback or central transformation budget funded against measured baseline improvements.',
    ipAndData: 'All code, telemetry and evaluation sets remain wholly inside enterprise boundaries.',
    fit: 'Large enterprises with repeated AI demand across business units and strict data-residency rules.',
    limit: 'Requires executive air-cover so FDEs are not pulled into permanent business-as-usual ticket support.',
  },
  {
    name: 'Vendor-led FDE',
    you: 'A platform or model vendor',
    watch: 'Lock-in, unless customer engineers pair from week one',
    builds: 'Vendor FDEs',
    runs: 'Customer',
    purpose: 'Accelerate adoption of a platform or frontier model inside strategic customer accounts and feed product gaps back to core R&D.',
    ownership: 'Vendor FDEs lead early build; customer owns data access, security sign-off and Day-2 operations.',
    commercial: 'Often bundled into strategic enterprise agreements or dedicated engineering engagements.',
    ipAndData: 'Strict contractual boundary needed so customer failure logs do not train vendor products without consent.',
    fit: 'New or rapidly evolving platforms where core product engineers are essential.',
    limit: 'Risk of vendor lock-in and knowledge departure if customer engineers do not pair from week one.',
  },
];

export const PRACTICE_ROLES = [
  { role: 'Practice Director', group: 'Practice leadership', allocation: 'Shared across practice', owns: 'P&L / budget, portfolio priorities, partner alliances, maturity.' },
  { role: 'FDE Lead', group: 'Dedicated pod', allocation: '1 per engagement pod', owns: 'Problem framing, technical trade-offs, customer alignment, handover.' },
  { role: 'AI / Software Engineer', group: 'Dedicated pod', allocation: '1–2 per pod', owns: 'Application code, retrieval, tool contracts, automated evaluation.' },
  { role: 'Data Engineer', group: 'Dedicated pod (or shared)', allocation: 'As data complexity requires', owns: 'Pipelines, data quality, permission metadata, freshness SLAs.' },
  { role: 'Business Product Owner', group: 'Customer-provided', allocation: 'Named from day 1', owns: 'Outcome metric, priority calls, UAT sign-off, adoption.' },
  { role: 'Data Owner', group: 'Customer-provided', allocation: 'Named before data access', owns: 'Data access and classification authorisation.' },
  { role: 'Risk Owner', group: 'Customer-provided', allocation: 'Named before launch', owns: 'Residual risk acceptance.' },
  { role: 'Release Approver', group: 'Customer-provided', allocation: 'Named before launch', owns: 'Production release gate sign-off.' },
  { role: 'Operational Owner', group: 'Customer-provided', allocation: 'Named before launch', owns: 'Operator adoption, workflow change and Day-2 handover sign-off.' },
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
    says: '“We have many AI ideas and do not know which one is worth it.”',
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
    commercial: 'Fixed price (2–3 weeks).',
    risk: 'Stakeholders treat discovery as a formality without sharing real messy data.',
  },
  {
    id: 'svc-prototype',
    says: '“Will this work on our own data?”',
    name: 'Rapid AI Prototyping (Thin Slice)',
    buyer: 'VP Engineering, Product Owner, Innovation Lead',
    trigger: 'you must test the riskiest data, retrieval or model assumption before committing the build budget.',
    valueProp: 'Expose data, permission and unit-economics blockers while changing course is cheap.',
    qualify: 'Approved sample data, agreed acceptance criteria and operator time for hands-on testing.',
    disqualify: 'Expectation to promote an unauthenticated prototype straight into production.',
    prerequisites: 'Signed-off discovery spec and sandbox access to approved representative data.',
    customerResponsibilities: 'Assign daily operators to test the slice and give unvarnished feedback.',
    exclusions: 'High availability and disaster recovery, single sign-on integration, on-call after launch.',
    deliverables: 'Thin slice on realistic data, model comparison, cost-per-task estimate, written triage decision.',
    acceptance: 'Riskiest assumption answered with measured failure breakdown and written go/no-go.',
    commercial: 'Fixed price, or time and materials with a cap (2–4 weeks).',
    risk: 'Cherry-picked demo data conceals retrieval or permission failures.',
  },
  {
    id: 'svc-landing-zone',
    says: '“Our platform is not ready for AI in production.”',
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
    commercial: 'Milestone-based delivery or a dedicated engineering pod.',
    risk: 'Over-engineering network isolation before a single workload proves business value.',
  },
  {
    id: 'svc-agentic',
    says: '“We want AI to carry out the steps, not only answer questions.”',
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
    says: '“Our pilot works, but we cannot launch it.”',
    name: 'Pilot-to-Production Services',
    buyer: 'Delivery Leader, CIO, Product Owner',
    trigger: 'a pilot works on a laptop but lacks sign-in, permission filtering, automated evaluations or rollback.',
    valueProp: 'Close the security, reliability and evaluation gap so the team can launch defensibly.',
    qualify: 'Clear target business metric and operational owner ready to accept Day-2 handover.',
    disqualify: 'Unmaintained source documents with no owner willing to keep knowledge current.',
    prerequisites: 'Production identity provider, CI/CD repo access and held-out evaluation cases.',
    customerResponsibilities: 'Pair internal engineers weekly and participate in rollback/incident drills.',
    exclusions: 'Indefinite vendor dependency without internal pairing.',
    deliverables: 'Permission checks on every query, a release gate that runs evaluations, rehearsed rollback, handover runbook.',
    acceptance: 'No open release-blocking failures; named release approver signs off; rollback timed.',
    commercial: 'Milestone-based delivery or a dedicated engineering pod.',
    risk: 'Rewriting an entire fragile demo under launch-week pressure.',
  },
  {
    id: 'svc-modernisation',
    says: '“We want AI inside an application we already run.”',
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
    commercial: 'Dedicated engineering pod, or time and materials with milestone gates.',
    risk: 'Hidden coupling in legacy monoliths delays integration timelines.',
  },
  {
    id: 'svc-agentops',
    says: '“It is live. Who keeps it working?”',
    name: 'AgentOps & Managed AI',
    buyer: 'Head of Operations, SRE Leader, Practice Buyer',
    trigger: 'a live AI system needs ongoing evaluation, checks that answers are not getting worse, incident response and model upgrades.',
    valueProp: 'Catch silent answer drift, cost spikes and policy regressions before customers report them.',
    qualify: 'Production system with defined SLOs, alert routing and regression evaluation suite.',
    disqualify: 'Unobservable "black-box" apps deployed without telemetry or rollback flags.',
    prerequisites: 'Monitoring access, alert escalation contacts and change-management window.',
    customerResponsibilities: 'Keep source documents current and approve threshold or policy updates.',
    exclusions: 'Net-new feature R&D outside agreed change-request budget.',
    deliverables: 'Quality/cost/latency dashboards, scheduled eval runs, incident-to-regression workflow, monthly reviews.',
    acceptance: 'Every model/prompt change passes regression gate; incidents produce new test cases.',
    commercial: 'Managed service, billed monthly and tiered by workload and service level.',
    risk: 'Treating AI operations as uptime-only monitoring while silent answer drift goes unnoticed.',
  },
  {
    id: 'svc-enablement',
    says: '“We want our own FDE team.”',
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
    commercial: 'Cohort training plus an advisory retainer (outside the six models below).',
    risk: 'Engineers return to old silos if leadership does not protect cross-functional pod time.',
  },
];

export const QUALIFICATION_GATES = [
  { criterion: 'Named business owner', before: 'Prototype', ifMissing: 'Route to Discovery or Defer until sponsor commits.' },
  { criterion: 'Measurable outcome & baseline', before: 'Prototype', ifMissing: 'Offer fixed-price Discovery to establish baseline first.' },
  { criterion: 'Customer SME / operator access', before: 'Prototype', ifMissing: 'Reduce scope or pause until real workflow observation is approved.' },
  { criterion: 'Approved representative data', before: 'Prototype', ifMissing: 'Do not start Prototype; run data-access intake first.' },
  { criterion: 'Named Day-2 operational owner', before: 'Build', ifMissing: 'Pause Build gate; unowned pilots create permanent support debt.' },
  { criterion: 'Security & legal engagement', before: 'Build', ifMissing: 'Raise it in week 1 as a critical risk; ask for an early responsible AI and data-classification review.' },
  { criterion: 'Integration API feasibility', before: 'Build', ifMissing: 'Switch to manual-assist scope or platform remediation.' },
  { criterion: 'Funding for full path', before: 'Build', ifMissing: 'Cap spend at Discovery/Thin Slice with explicit stop rule.' },
  { criterion: 'Pairing capacity (internal team)', before: 'Build', ifMissing: 'Slow delivery pace or agree managed AgentOps handover.' },
  { criterion: 'AI appropriateness check', before: 'Prototype', ifMissing: 'Recommend SaaS, rules engine or process fix instead of custom AI.' },
];

export const COMMERCIAL_MODELS = [
  { model: 'Fixed price', bestFor: '2–3 week problem framing, baseline and security intake, or a tightly scoped prototype.', providerRisk: 'Scope creep if stakeholders skip sessions.', buyerRisk: 'Shallow brief if real messy data is withheld.', mitigation: 'Time-boxed deliverables with explicit stop/go gate.' },
  { model: 'Time and materials (capped)', bestFor: 'Uncertain thin-slice prototyping on messy legacy data.', providerRisk: 'Lower margin if senior pods are under-utilised.', buyerRisk: 'Runaway spend without decision gates.', mitigation: 'Weekly demos, explicit cap and written triage at cap.' },
  { model: 'Dedicated engineering pod', bestFor: 'Continuous Build/Launch velocity across prioritised backlog.', providerRisk: 'Staffing continuity and ramp-up overhead.', buyerRisk: 'Paying for idle pod capacity waiting on approvals.', mitigation: 'Track blocked dependencies (access/RBAC) in the weekly risk and issue log.' },
  { model: 'Milestone-based delivery', bestFor: 'Well-understood Build → Launch gates with clear acceptance.', providerRisk: 'External customer delays blocking milestone sign-off.', buyerRisk: 'Optimising for paper milestones over adoption.', mitigation: 'Tie milestones to executable tests & rehearsed drills.' },
  { model: 'Managed service (AgentOps)', bestFor: 'Ongoing eval drift monitoring, upgrades and incident response.', providerRisk: 'Unbounded token/upstream API incidents.', buyerRisk: 'Hidden pass-through markups or lock-in.', mitigation: 'Separate retainer fee from pass-through consumption.' },
  { model: 'Outcome-linked component', bestFor: 'An optional add-on, not a starting model. Mature workloads with clean attribution & audited baseline.', providerRisk: 'Factors outside pod control (user adoption, data changes).', buyerRisk: 'Disputes over metric definition.', mitigation: 'Keep optional bonus/at-risk slice only when causal attribution is verifiable.' },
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
  { code: 'AI-103', name: 'Azure AI Apps and Agents Developer Associate', suits: 'FDEs and AI application engineers', partner: 'The Frontier Transformation Engineer badge builds on it.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/' },
  { code: 'AB-100', name: 'Agentic AI Business Solutions Architect Expert', suits: 'Solution and business architects', partner: 'The badge builds on it.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-business-solutions-architect/' },
  { code: 'GH-300', name: 'GitHub Copilot', suits: 'Software and forward deployed engineers', partner: 'The badge builds on it, or on GH-600.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/github-copilot/' },
  { code: 'DP-600', name: 'Fabric Analytics Engineer Associate', suits: 'Data engineers', partner: 'Yes: the Microsoft Frontier Partner specialization needs three people.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/fabric-analytics-engineer-associate/' },
  { code: 'AI-200', name: 'Azure AI Cloud Developer Associate', suits: 'Developers building AI applications on Azure', partner: 'Not named in the requirements above.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-cloud-developer-associate/' },
  { code: 'AI-500', name: 'Designing and Implementing Multi-Agent AI Solutions (exam)', suits: 'Senior AI engineers', partner: 'Not named in the requirements above.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-500/' },
  { code: 'AB-731', name: 'AI Transformation Leader', suits: 'Directors, strategists and sponsors', partner: 'Not named in the requirements above.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/ai-transformation-leader/' },
  { code: 'AB-730', name: 'AI Business Professional', suits: 'Business and adoption staff who do not code', partner: 'Not named in the requirements above.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/ai-business-professional/' },
  { code: 'PL-900', name: 'Power Platform Fundamentals', suits: 'Copilot Studio awareness; not enough for custom builds', partner: 'Not named in the requirements above.', url: 'https://learn.microsoft.com/en-us/credentials/certifications/power-platform-fundamentals/' },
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
    name: 'Strategy and leadership',
    actionLink: '/roadmap/discover/',
    actionLabel: 'Stage 1: Discover',
    nextAction: 'Name an executive sponsor and tie each AI priority to a business outcome.',
    questions: [
      { id: 'strategy-1', text: 'A named executive sponsor funds AI work and reviews it at least quarterly.' },
      { id: 'strategy-2', text: 'AI priorities are tied to named business outcomes, not to tools.' },
    ],
  },
  {
    id: 'ownership',
    name: 'Business ownership',
    actionLink: '/resources/presales/',
    actionLabel: 'Pre-sales Toolkit',
    nextAction: 'Agree acceptance criteria with the business teams who will use the system.',
    questions: [
      { id: 'ownership-1', text: 'Every AI use case has a named business owner who is accountable for its outcome.', critical: { action: 'Name a business owner for every AI use case before funding it.' } },
      { id: 'ownership-2', text: 'Business teams help define acceptance criteria and test the system.' },
    ],
  },
  {
    id: 'data',
    name: 'Data readiness',
    actionLink: '/resources/presales/',
    actionLabel: 'Pre-sales Toolkit',
    nextAction: 'Record quality, freshness and classification for the data your first use cases need.',
    questions: [
      { id: 'data-1', text: 'The data each use case needs is authorised for that use, and access is checked for each user.', critical: { action: 'Get written authorisation for the data and enforce each user’s permissions before building.' } },
      { id: 'data-2', text: 'Data quality, freshness and classification are known for priority use cases.' },
    ],
  },
  {
    id: 'platform',
    name: 'Secure AI platforms',
    actionLink: '/resources/governance/',
    actionLabel: 'Governance and safety',
    nextAction: 'Give teams one shared route to deploy, with logging and cost limits.',
    questions: [
      { id: 'platform-1', text: 'Identity, secrets and least-privilege access controls are in place for AI workloads.', critical: { action: 'Put identity, secret storage and least-privilege access in place before any live data.' } },
      { id: 'platform-2', text: 'Teams deploy through a shared platform with logging and cost limits.' },
    ],
  },
  {
    id: 'engineering',
    name: 'Engineering capabilities',
    actionLink: '/path/projects/',
    actionLabel: 'FDE projects and evidence',
    nextAction: 'Run evaluations in the release pipeline so a failing release is blocked.',
    questions: [
      { id: 'engineering-1', text: 'Every AI release has written evaluation criteria and is tested against them before launch.', critical: { action: 'Write evaluation criteria and test the next release against them before launch.' } },
      { id: 'engineering-2', text: 'Evaluations run automatically and block a failing release.' },
    ],
  },
  {
    id: 'responsible',
    name: 'Responsible AI and security',
    actionLink: '/resources/governance/',
    actionLabel: 'Governance and safety',
    nextAction: 'Assess prompt injection and data leakage for each system and track the findings.',
    questions: [
      { id: 'responsible-1', text: 'Where a wrong or irreversible action could cause harm, a person must approve it.', critical: { action: 'Add a human approval step before any action that could cause harm or cannot be undone.' } },
      { id: 'responsible-2', text: 'AI risks, including prompt injection and data leakage, are assessed and tracked.' },
    ],
  },
  {
    id: 'operations',
    name: 'Production operations',
    actionLink: '/roadmap/operate/',
    actionLabel: 'Stage 5: Operate',
    nextAction: 'Monitor quality, cost and incidents, and turn incidents into tests.',
    questions: [
      { id: 'operations-1', text: 'Every live AI system has a named operational owner and a rehearsed rollback.', critical: { action: 'Name an operational owner for each live system and rehearse the rollback.' } },
      { id: 'operations-2', text: 'Quality, cost and incidents are monitored, and incidents become new tests.' },
    ],
  },
  {
    id: 'adoption',
    name: 'Adoption and business value',
    actionLink: '/roadmap/launch/',
    actionLabel: 'Stage 4: Launch',
    nextAction: 'Measure a baseline before the build and compare value against it after launch.',
    questions: [
      { id: 'adoption-1', text: 'Users are trained, and their feedback changes the system.' },
      { id: 'adoption-2', text: 'Value is measured against a baseline taken before the build.' },
    ],
  },
];

/** Guide-specific adaptation, not a required sequence. */
export const COE_STAGES = [
  { name: 'Establish', detail: 'Sponsorship, shared expertise, baseline standards, controlled pilots.', coe: 'The CoE does and approves' },
  { name: 'Embed', detail: 'Reusable platforms, engineering and evaluation practice, governance built in.', coe: 'The CoE sets guardrails' },
  { name: 'Scale', detail: 'Teams own delivery, continuous improvement.', coe: 'The CoE advises' },
];

export const DELIVERY_BRIDGE = [
  { stage: 'Discover', slug: 'discover', team: 'Frame the problem and take a baseline', support: 'CoE: intake and qualification rules', business: 'Names the owner and the measure' },
  { stage: 'Prototype', slug: 'prototype', team: 'Test the riskiest assumption', support: 'Platform: sandbox and approved data', business: 'Experts judge the outputs' },
  { stage: 'Build', slug: 'build', team: 'Engineer, integrate and evaluate', support: 'Platform: identity and pipelines. CoE: reusable patterns', business: 'Sets priorities' },
  { stage: 'Launch', slug: 'launch', team: 'Harden and rehearse the rollback', support: 'CoE and security: release gate', business: 'Approves the release' },
  { stage: 'Operate', slug: 'operate', team: 'Monitor, hand over and handle incidents', support: 'Platform: observability. CoE: shares lessons', business: 'Owns the result and adoption' },
];

const CERT = 'https://learn.microsoft.com/en-us/credentials/certifications/';
export const CAPABILITY_GROUPS = [
  { group: 'Strategy and architecture', show: 'A workload choice with a named owner, a baseline and written trade-offs.', projects: ['P06'],
    learn: [{ label: 'AB-731 AI Transformation Leader', url: `${CERT}ai-transformation-leader/` }, { label: 'AB-100 Solutions Architect Expert', url: `${CERT}agentic-ai-business-solutions-architect/` }] },
  { group: 'AI engineering', show: 'A grounded application whose evaluations can fail a release.', projects: ['P03', 'P04'],
    learn: [{ label: 'AI-103 Developer Associate', url: `${CERT}azure-ai-apps-and-agents-developer-associate/` }, { label: 'AI-500 exam, multi-agent', url: `${CERT}exams/ai-500/` }] },
  { group: 'Platform and operations', show: 'A deployment from code with monitoring and a rehearsed rollback.', projects: ['P05'],
    learn: [{ label: 'AI-200 Cloud Developer Associate', url: `${CERT}azure-ai-cloud-developer-associate/` }] },
  { group: 'Governance and value', show: 'Access tests, human approval points and value measured against a baseline.', projects: ['P03', 'P06'],
    learn: [{ label: 'AB-730 AI Business Professional', url: `${CERT}ai-business-professional/` }] },
];

export const OTHER_VENDOR_LEARNING = [
  { label: 'Google Cloud certifications', url: 'https://cloud.google.com/learn/certification', offers: 'Certifications' },
  { label: 'AWS certifications', url: 'https://aws.amazon.com/certification/', offers: 'Certifications and digital badges' },
  { label: 'Claude Academy (Anthropic)', url: 'https://academy.claude.com/', offers: 'Free courses' },
  { label: 'OpenAI Academy', url: 'https://openai.com/academy/', offers: 'Courses, some with a completion certificate' },
  { label: 'OpenAI API docs', url: 'https://developers.openai.com/api/docs/overview', offers: 'Developer documentation' },
  { label: 'NVIDIA learning', url: 'https://www.nvidia.com/en-us/learn/', offers: 'Courses and certifications' },
];

export const STANDARDS = [
  { name: 'Microsoft Cloud Adoption Framework', url: 'https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/center-of-excellence', kind: 'Voluntary guidance', use: 'Operating model and CoE' },
  { name: 'Azure Well-Architected Framework', url: 'https://learn.microsoft.com/en-us/azure/well-architected/ai/get-started', kind: 'Voluntary guidance', use: 'Architecture trade-offs' },
  { name: 'NIST AI Risk Management Framework', url: 'https://www.nist.gov/itl/ai-risk-management-framework', kind: 'Voluntary framework', use: 'Risk and accountability' },
  { name: 'OWASP GenAI Top 10', url: 'https://genai.owasp.org/top-10-for-llm-applications-2026/', kind: 'Community risk list', use: 'Security testing' },
  { name: 'Open FAIR (The Open Group), optional', url: 'https://www.opengroup.org/certifications/openfair', kind: 'Standard with certification', use: 'Putting numbers on cyber risk' },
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
    claim: 'AWS Forward Deployed Engineering Competency requires Advanced or Premier APN tier, AWS AI and Data Competencies and Skill Builder FDE credentials; partners are assessed on proven customer engagements.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Official program requirement',
    publisher: 'Amazon Web Services',
    url: 'https://aws.amazon.com/blogs/apn/aws-forward-deployed-engineering-competency/',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'AWS Services Partners.',
    reviewCadence: 'Quarterly',
  },
  {
    id: 'CLM-03',
    claim: 'Google Cloud announced the Google Cloud Partner Network and new teams of Google forward deployed engineers working with global consulting firms.',
    section: 'Section 2: Vendor ecosystems',
    classification: 'Announced program',
    publisher: 'Google Cloud',
    url: 'https://cloud.google.com/blog/topics/partners/how-google-cloud-partner-ecosystem-is-building-the-agentic-enterprise',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Embedded engineers go to a subset of global partners.',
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
    section: 'Section 2: Vendor ecosystems',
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
  {
    id: 'CLM-11',
    claim: 'An existing Cloud Center of Excellence can take on AI, and an AI CoE should move from central control to an advisory role as adoption matures.',
    section: 'Section 2: Operating model',
    classification: 'Verified external fact',
    publisher: 'Microsoft Learn',
    url: 'https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/center-of-excellence',
    verifiedOn: PRACTICE_VERIFIED_ON,
    scope: 'Guidance, not a required structure. The three maturity stages in this guide are our own adaptation.',
    reviewCadence: 'Semi-annually',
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
Note: Illustrative model. Responsible does the work; one Accountable owner decides; Consulted is asked before; Informed is told after. (Customer) marks a person the customer names. This version assumes a partner-led engagement: your SRE / Managed Services Lead owns incidents only if the customer buys managed operations from you. Adjust to your customer's governance.

${PRACTICE_RACI.map((r) => `### ${r.decision} (${r.stage})\n- Responsible: ${r.responsible}\n- Accountable: ${r.accountable}\n- Consulted: ${r.consulted}\n- Informed: ${r.informed}`).join('\n\n')}`,
  },
  {
    id: 'practice-readiness-blank',
    title: 'Practice Readiness Assessment (Blank)',
    filename: 'fde-practice-readiness-worksheet.md',
    summary: 'Printable 16-question readiness worksheet across 8 areas, with critical questions marked.',
    options: { fill: true },
    content: `# Enterprise AI Readiness Worksheet (v2.0)
Scale: 0 = Not established | 1 = Partially established | 2 = Established | 3 = Established and measured | Not sure. An educational self-check, not an audit or certification.

${MATURITY_DIMENSIONS.map((d) => `## ${d.name}\n${d.questions.map((q) => `${q.critical ? '[CRITICAL] ' : ''}${q.text}\n^ Rating: 0, 1, 2, 3, Not sure\nEvidence: ___`).join('\n')}`).join('\n\n')}`,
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
