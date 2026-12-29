/**
 * The single source of truth for competencies, pathways and role profiles.
 * Everything here is this guide's recommendation, not an industry or employer standard.
 */
export const CONTENT_VERSION = '2026-12-29';

export const STAGE_ORDER = ['Foundations', 'Application engineering', 'AI engineering', 'Agentic AI', 'Enterprise integration', 'Production', 'Customer delivery'] as const;
export type LearningStage = (typeof STAGE_ORDER)[number];

export type CompetencyId =
  | 'discovery' | 'outcomes' | 'programming' | 'software' | 'apis' | 'data' | 'architecture' | 'ai'
  | 'agents' | 'evaluation' | 'security' | 'deployment' | 'reliability' | 'cost' | 'communication' | 'adoption';

export interface Competency {
  id: CompetencyId;
  name: string;
  stage: LearningStage;
  description: string;
  objective: string;
  prerequisites: CompetencyId[];
  /** Practice budget, not a prediction: hours from no exposure to independent (level 3). Adjust to your pace. */
  hours: number;
  exercise: string;
  evidence: string;
  /** The project that practises it. */
  project: string;
}

const c = (id: CompetencyId, name: string, stage: LearningStage, hours: number, prerequisites: CompetencyId[], description: string, objective: string, exercise: string, evidence: string, project: string): Competency =>
  ({ id, name, stage, hours, prerequisites, description, objective, exercise, evidence, project });

/** Ordered so that prerequisites always come first. */
export const COMPETENCIES: Competency[] = [
  c('programming', 'Programming', 'Foundations', 80, [], 'Writing and reading code in Python or a comparable language, with Git and the command line.', 'Build and explain a small program without copying it.', 'Read a JSON file, validate each record and report the bad ones.', 'A repository with your commits and unit tests.', 'P01'),
  c('data', 'Data foundations', 'Foundations', 40, ['programming'], 'SQL, JSON and the shape, quality and permissions of data.', 'Query, clean and explain a dataset.', 'Load synthetic tickets into a database and answer five questions in SQL.', 'Queries, the data model and notes on data quality.', 'P03'),
  c('software', 'Software engineering', 'Application engineering', 60, ['programming'], 'Backends, databases, authentication, error handling, testing and debugging.', 'Ship a service that fails safely and can be debugged.', 'Add error handling and tests to a service that hides its failures.', 'A failing test, the fix and a short debugging note.', 'P01'),
  c('apis', 'APIs and integration', 'Application engineering', 40, ['programming'], 'HTTP, REST, contracts, retries, timeouts and idempotency.', 'Integrate with a system you do not control.', 'Call a rate-limited API and survive timeouts and bad input.', 'Contract tests and a list of failure cases handled.', 'P01'),
  c('ai', 'AI engineering', 'AI engineering', 60, ['programming', 'apis'], 'Model APIs, context, structured outputs, retrieval and RAG.', 'Build a model feature whose output can be checked.', 'Extract structured fields from documents and reject invalid output.', 'The prompt, schema, retrieval choices and failures seen.', 'P02'),
  c('evaluation', 'AI evaluation', 'AI engineering', 30, ['ai'], 'Checks chosen for the use case, such as field accuracy, retrieval quality or task success, with regression runs and error analysis.', 'Say how good a system is and where it fails.', 'Write 30 labelled cases and report failures by type.', 'An evaluation set, results and the decision they led to.', 'P02'),
  c('agents', 'Agents and tools', 'Agentic AI', 30, ['ai', 'apis'], 'Tool calls, workflows, authorisation and human approval. MCP where it applies.', 'Limit what a model can do, not only what it says.', 'Add an approval step before an action that changes data.', 'A trace showing a blocked and an approved action.', 'P04'),
  c('architecture', 'Application architecture', 'Enterprise integration', 40, ['software'], 'Components, boundaries, trade-offs and rejected alternatives.', 'Defend a design and name what you gave up.', 'Draw the design for a support assistant and record two decisions.', 'A diagram and decision records.', 'P03'),
  c('security', 'Security and responsible AI', 'Enterprise integration', 40, ['apis'], 'Identity, access control, secrets, networking, prompt injection and governance.', 'Keep data and actions within what the user may do.', 'Try to make your assistant reveal another team’s document.', 'A threat list, tests and the fixes.', 'P03'),
  c('deployment', 'Deployment', 'Production', 40, ['software'], 'CI/CD, containers, configuration and infrastructure as code where relevant.', 'Release and roll back repeatably.', 'Deploy from a pipeline, then roll back.', 'The pipeline, release notes and rollback record.', 'P05'),
  c('reliability', 'Reliability and observability', 'Production', 30, ['deployment'], 'Logs, traces, alerts, service targets and incident handling.', 'Find out why production is wrong before the customer tells you.', 'Break a dependency and diagnose it from your telemetry.', 'A dashboard and a short incident note.', 'P05'),
  c('cost', 'Cost and commercial awareness', 'Customer delivery', 15, [], 'Cost per task, estimation, scope and business case.', 'Say what a solution costs and whether it pays back.', 'Estimate cost per resolved ticket at three volumes.', 'The estimate with its assumptions.', 'P05'),
  c('discovery', 'Customer discovery', 'Customer delivery', 25, [], 'Finding the real workflow, the users, the constraints and the owner.', 'Turn a vague request into a testable problem.', 'Interview a colleague about a workflow and write the problem statement.', 'Interview notes and a one-page problem statement.', 'P06'),
  c('outcomes', 'Outcomes', 'Customer delivery', 15, ['discovery'], 'Success measures, baselines, priorities and stop rules.', 'Agree what success means before building.', 'Write a success measure, baseline and stop rule.', 'A signed-off or reviewed outcome brief.', 'P06'),
  c('communication', 'Communication', 'Customer delivery', 20, [], 'Explaining trade-offs, status and bad news to technical and business people.', 'Get a decision from people who disagree.', 'Present a proceed, reframe or stop recommendation in five minutes.', 'The written decision and feedback received.', 'P06'),
  c('adoption', 'Adoption and handover', 'Customer delivery', 20, ['communication'], 'Training, feedback loops, runbooks and ownership after launch.', 'Leave a system the customer’s team can run.', 'Write a runbook and have someone else follow it.', 'The runbook and notes from the dry run.', 'P06'),
];

export const competency = (id: CompetencyId) => COMPETENCIES.find((x) => x.id === id)!;

export const LEVELS = ['No exposure', 'Understands the concepts', 'Performs with guidance', 'Works independently', 'Designs, troubleshoots and defends trade-offs'] as const;

export const EVIDENCE_LEVELS = ['No evidence recorded', 'Self-reported', 'Artifact recorded by user', 'External review reported by user'] as const;

/** A competency and the level it needs. Essentials at level 3 are done independently; at level 2 they are a working baseline. */
export type Target = [CompetencyId, 1 | 2 | 3];

export interface Pathway {
  id: string;
  name: string;
  /** Adjacent titles are related roles, not FDE specialisations. */
  adjacent?: boolean;
  focus: string;
  essential: Target[];
  recommended: Target[];
  employerSpecific: string[];
  seniority: string;
  evidence: string;
  credentials: string[];
}

const at = (level: 1 | 2 | 3, ...ids: CompetencyId[]): Target[] => ids.map((id) => [id, level]);
const core: CompetencyId[] = ['discovery', 'outcomes', 'communication'];
/** With the level 2 baseline below, every engineering pathway needs these, whatever its specialism. */
const fundamentals: CompetencyId[] = [...core, 'programming', 'apis', 'security'];

export const PATHWAYS: Pathway[] = [
  { id: 'application', name: 'Application-focused FDE', focus: 'Builds the product around the model and integrates it.', essential: [...at(3, ...fundamentals, 'software', 'ai', 'evaluation', 'deployment'), ...at(2, 'reliability')], recommended: at(2, 'data', 'architecture', 'agents', 'cost', 'adoption'), employerSpecific: ['Preferred language and web framework', 'The employer’s own platform'], seniority: 'The six postings read for this guide all expect professional experience.', evidence: 'A deployed application with tests, evaluation and a rollback.', credentials: ['ms-ai103', 'aws-genai-pro', 'claude-certs'] },
  { id: 'ai', name: 'AI-focused FDE', focus: 'Owns model behaviour, retrieval and evaluation, and agents where the role uses them.', essential: [...at(3, ...fundamentals, 'software', 'ai', 'evaluation'), ...at(2, 'deployment', 'reliability')], recommended: at(2, 'data', 'architecture', 'agents', 'cost', 'adoption'), employerSpecific: ['Model provider', 'Agent depth, MCP or a named framework', 'Fine-tuning'], seniority: 'Expect to show production work with language models.', evidence: 'An evaluation set, error analysis and a system improved because of them.', credentials: ['ms-ai103', 'databricks-genai', 'aws-genai-pro', 'claude-certs', 'nvidia-genl', 'nvidia-aai'] },
  { id: 'data', name: 'Data-focused FDE', focus: 'Makes customer data usable, governed and measurable.', essential: [...at(3, ...fundamentals, 'data', 'ai', 'evaluation'), ...at(2, 'software', 'deployment', 'reliability')], recommended: at(2, 'architecture', 'agents', 'cost', 'adoption'), employerSpecific: ['Data platform, for example Spark or a warehouse', 'Data engineering depth beyond SQL'], seniority: 'The data platform posting read here asks for extensive hands-on data work.', evidence: 'A pipeline with quality checks and permission-aware retrieval.', credentials: ['databricks-genai', 'google-pmle'] },
  { id: 'cloud', name: 'Cloud and infrastructure FDE', focus: 'Gets solutions running safely inside the customer’s estate.', essential: [...at(3, ...fundamentals, 'architecture', 'deployment', 'reliability'), ...at(2, 'software', 'ai', 'evaluation')], recommended: at(2, 'data', 'agents', 'cost', 'adoption'), employerSpecific: ['A specific cloud provider', 'Kubernetes or a specific IaC tool'], seniority: 'Usually builds on cloud or platform engineering experience.', evidence: 'Infrastructure as code, identity design and an incident exercise.', credentials: ['ms-sc100', 'ms-ab100', 'aws-genai-pro', 'cncf-ckad'] },
  { id: 'domain', name: 'Industry-domain FDE', focus: 'Combines sector knowledge with enough engineering to deliver.', essential: [...at(3, ...fundamentals, 'ai', 'evaluation', 'adoption'), ...at(2, 'software', 'deployment', 'reliability')], recommended: at(2, 'data', 'architecture', 'cost'), employerSpecific: ['Sector regulation', 'Sector systems and data standards'], seniority: 'Domain experience helps. It does not replace engineering or secure delivery.', evidence: 'A solution to a sector workflow with its constraints written down.', credentials: ['iapp-aigp'] },
  { id: 'strategist', name: 'Deployment Strategist', adjacent: true, focus: 'Chooses problems, shapes outcomes and drives adoption.', essential: [...at(3, ...core, 'cost', 'adoption'), ...at(2, 'ai', 'evaluation')], recommended: at(1, 'programming', 'apis', 'data', 'security'), employerSpecific: ['Sector or account knowledge'], seniority: 'In our view, consulting or product experience is a natural base.', evidence: 'Outcome briefs, a business case and adoption results you can describe honestly.', credentials: ['pmi-cpmai', 'iapp-aigp'] },
  { id: 'tpm', name: 'Technical Program Manager', adjacent: true, focus: 'Runs delivery across teams, risks and dependencies.', essential: [...at(3, ...core, 'adoption'), ...at(2, 'architecture', 'security', 'deployment')], recommended: at(1, 'programming', 'apis', 'ai', 'cost'), employerSpecific: ['The employer’s delivery method'], seniority: 'Rests on programme delivery experience.', evidence: 'A plan, risk log and a release decision you led.', credentials: ['pmi-cpmai'] },
  { id: 'adoption-lead', name: 'AI Adoption Lead', adjacent: true, focus: 'Gets people using AI safely and measures whether it helps.', essential: [...at(3, ...core, 'adoption'), ...at(2, 'ai', 'security', 'cost')], recommended: at(1, 'evaluation', 'data', 'agents'), employerSpecific: ['Productivity suite or assistant product'], seniority: 'Suits change, training or customer success backgrounds.', evidence: 'An adoption plan with usage and outcome measures.', credentials: ['iapp-aigp'] },
  { id: 'fd-architect', name: 'Forward Deployed Architect', adjacent: true, focus: 'Designs with the customer and guides the build.', essential: at(3, ...core, 'architecture', 'security', 'apis', 'cost'), recommended: at(2, 'programming', 'software', 'ai', 'evaluation', 'agents', 'data', 'deployment', 'reliability'), employerSpecific: ['Reference architectures of one platform'], seniority: 'Usually a senior role built on architecture experience.', evidence: 'Designs, decision records and a review you defended.', credentials: ['ms-ab100', 'ms-sc100', 'togaf-practitioner', 'open-ca'] },
];

export const pathway = (id: string) => PATHWAYS.find((p) => p.id === id) ?? PATHWAYS[0];

export type Need = 'Essential' | 'Baseline' | 'Recommended' | 'Not listed';

/** How a pathway treats a competency, and the level it asks for. The one place this is decided. */
export function need(p: Pathway, id: CompetencyId): { label: Need; level: number } {
  const essential = p.essential.find(([c]) => c === id);
  if (essential) return { label: essential[1] === 3 ? 'Essential' : 'Baseline', level: essential[1] };
  const recommended = p.recommended.find(([c]) => c === id);
  return recommended ? { label: 'Recommended', level: recommended[1] } : { label: 'Not listed', level: 0 };
}

export interface RoleProfile {
  id: string;
  name: string;
  strengths: CompetencyId[];
  gaps: CompetencyId[];
  coding: string;
  exercise: string;
  projects: string[];
  pathways: string[];
  interviews: string[];
  evidence: string;
}

const r = (id: string, name: string, strengths: CompetencyId[], gaps: CompetencyId[], coding: string, exercise: string, projects: string[], pathways: string[], interviews: string[], evidence: string): RoleProfile =>
  ({ id, name, strengths, gaps, coding, exercise, projects, pathways, interviews, evidence });

/** Starting assumptions only. Your own ratings decide the plan. */
export const ROLES: RoleProfile[] = [
  r('pm', 'Project Manager', ['communication', 'outcomes', 'cost'], ['programming', 'apis', 'software', 'ai', 'evaluation'], 'Engineering FDE roles need code. Start with Python and Git. Advanced data engineering is not required for every role.', 'Turn one status report you write today into a small script with a test.', ['P01', 'P02'], ['tpm', 'strategist', 'application'], ['coding', 'apis', 'prioritisation'], 'Code you can explain line by line, plus a release decision you led.'),
  r('pgm', 'Program Manager', ['communication', 'outcomes', 'adoption'], ['programming', 'apis', 'software', 'ai', 'evaluation'], 'Engineering FDE roles need code. Adjacent deployment roles need less depth.', 'Map the dependencies of an AI rollout, then script one check of them.', ['P01', 'P02'], ['tpm', 'strategist'], ['prioritisation', 'communication', 'coding'], 'A programme risk log and a working integration you built.'),
  r('csm', 'Customer Success Manager', ['adoption', 'communication', 'outcomes'], ['discovery', 'programming', 'apis', 'ai', 'software'], 'Engineering roles need code and troubleshooting. Start with APIs: you already see where integrations hurt.', 'Reproduce one integration complaint with an API client and write up the cause.', ['P01', 'P02', 'P03'], ['adoption-lead', 'strategist', 'application'], ['apis', 'debugging', 'discovery'], 'A diagnosed integration fault and a tool you built for it.'),
  r('ea', 'Enterprise Architect', ['architecture', 'security', 'communication'], ['programming', 'apis', 'software', 'ai', 'evaluation', 'deployment'], 'Architecture does not substitute for code. Plan to write, test and debug.', 'Implement one decision from a design you wrote, with tests.', ['P03', 'P05'], ['fd-architect', 'ai', 'cloud'], ['coding', 'debugging', 'ai-design'], 'Production-quality code alongside your decision records.'),
  r('sa', 'Solution Architect', ['architecture', 'apis', 'discovery'], ['programming', 'software', 'ai', 'evaluation'], 'Show hands-on coding, testing and debugging, not only design.', 'Build the thinnest working slice of a design you would normally only draw.', ['P03', 'P04', 'P05'], ['application', 'ai', 'fd-architect'], ['coding', 'debugging', 'ai-design'], 'A working slice, its tests and an evaluation.'),
  r('presales', 'Pre-Sales Architect', ['discovery', 'communication', 'architecture'], ['programming', 'apis', 'software', 'ai', 'evaluation', 'deployment', 'reliability'], 'Demos are not production. Show what happens after the demo.', 'Take a demo and add authentication, errors and an evaluation set.', ['P03', 'P05'], ['application', 'fd-architect'], ['debugging', 'incidents', 'trade-offs'], 'A demo hardened into a releasable service.'),
  r('cloud-architect', 'Cloud Architect', ['architecture', 'security', 'deployment'], ['programming', 'apis', 'software', 'ai', 'evaluation', 'data'], 'Add application code, model integration and data handling.', 'Add a model-backed endpoint with evaluation to infrastructure you already run.', ['P02', 'P03', 'P05'], ['cloud', 'ai'], ['coding', 'ai-design', 'sql'], 'An application, not only the platform under it.'),
  r('security-architect', 'Security Architect', ['security', 'architecture', 'communication'], ['programming', 'apis', 'software', 'ai', 'evaluation', 'agents'], 'Code matters for engineering roles. Your threat thinking is a real advantage.', 'Build a small agent, then attack it and fix what breaks.', ['P03', 'P04'], ['ai', 'cloud', 'fd-architect'], ['security', 'coding', 'ai-design'], 'An exploit you found in your own system and its test.'),
  r('ba', 'Business Analyst', ['discovery', 'outcomes', 'data'], ['programming', 'apis', 'software', 'ai'], 'Start with SQL you may already use, then Python and HTTP.', 'Automate one analysis through an API with validation.', ['P01', 'P02'], ['strategist', 'domain'], ['sql', 'discovery', 'coding'], 'Requirements you turned into working, tested code.'),
  r('consultant', 'Technology Consultant', ['discovery', 'communication', 'outcomes', 'cost'], ['programming', 'apis', 'software', 'ai', 'evaluation', 'deployment'], 'Decide your depth: advisory and engineering roles differ sharply.', 'Build the recommendation you would normally put on a slide.', ['P02', 'P03'], ['strategist', 'domain', 'application'], ['coding', 'trade-offs', 'discovery'], 'A working build behind a recommendation.'),
  r('swe', 'Software Engineer', ['programming', 'software', 'apis'], ['discovery', 'outcomes', 'ai', 'evaluation', 'communication'], 'Your coding transfers. Add customer discovery and AI evaluation.', 'Interview a user before building, and write the success measure first.', ['P02', 'P04', 'P06'], ['application', 'ai'], ['discovery', 'ai-design', 'communication'], 'A feature shaped by a user interview and measured after release.'),
  r('data-engineer', 'Data Engineer', ['data', 'programming', 'software'], ['discovery', 'apis', 'ai', 'evaluation', 'communication'], 'Your data depth is an advantage. Add model behaviour and customer work.', 'Build permission-aware retrieval over data you modelled.', ['P03', 'P06'], ['data', 'ai'], ['ai-design', 'discovery', 'communication'], 'Retrieval quality measured against labelled questions.'),
  r('cloud-engineer', 'Cloud Engineer', ['deployment', 'security', 'reliability'], ['programming', 'apis', 'software', 'ai', 'evaluation', 'discovery'], 'Add application engineering on top of infrastructure.', 'Write the service your pipeline usually deploys.', ['P02', 'P05'], ['cloud', 'application'], ['coding', 'ai-design', 'discovery'], 'A service you wrote, deployed and can debug.'),
  r('sre', 'DevOps / SRE Engineer', ['deployment', 'reliability', 'software', 'programming'], ['apis', 'ai', 'evaluation', 'discovery', 'communication'], 'Operations strength transfers. Add model evaluation and customer framing.', 'Add quality regression checks to a release gate.', ['P04', 'P05'], ['cloud', 'ai'], ['ai-design', 'discovery', 'prioritisation'], 'An AI service with quality, cost and latency alerts.'),
  r('ml', 'AI / ML Engineer', ['ai', 'evaluation', 'programming', 'data'], ['discovery', 'apis', 'software', 'security', 'deployment', 'communication', 'adoption'], 'Models transfer. Add integration, security and delivery with customers.', 'Put a model behind an authenticated API and hand it over.', ['P04', 'P06'], ['ai', 'data'], ['security', 'discovery', 'communication'], 'A model in a customer-shaped workflow with a runbook.'),
];
