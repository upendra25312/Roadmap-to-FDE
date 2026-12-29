/** Projects, interview practice, credentials, job observations and their sources. */
export const VERIFIED_ON = '2026-12-29';

export interface Project {
  id: string;
  title: string;
  problem: string;
  context: string;
  outcomes: string;
  prerequisites: string;
  architecture: string;
  steps: string[];
  inputs: string;
  acceptance: string[];
  tests: string;
  security: string;
  rubric: string;
  deliverables: string;
  mistakes: string;
  effort: string;
  paid: string;
}

export const PROJECTS: Project[] = [
  { id: 'P01', title: 'API integration', problem: 'Orders arrive from a partner system with missing and duplicate fields.', context: 'Synthetic: a retailer whose operations team fixes records by hand.', outcomes: 'Bad records are rejected with a reason; good ones are stored once.', prerequisites: 'Programming basics, HTTP and Git.', architecture: 'Client → validation → store, with retries and an error log.', steps: ['Write the contract.', 'Validate input.', 'Handle timeouts and repeats.', 'Test failures.'], inputs: 'Synthetic order JSON, including broken records.', acceptance: ['Invalid records are rejected with a clear reason', 'Repeating a request does not duplicate an order', 'Automated tests cover timeout and bad input'], tests: 'Unit and contract tests with a mock server.', security: 'Keep keys out of the repository; validate at the boundary.', rubric: 'Strong work explains every error path. Weak work only shows the happy path.', deliverables: 'Repository, contract, test output.', mistakes: 'Retrying without idempotency; swallowing errors.', effort: '10–20 hours', paid: 'Runs locally. No paid service.' },
  { id: 'P02', title: 'AI document processing', problem: 'Staff retype fields from supplier documents.', context: 'Synthetic: invented invoices for a finance team.', outcomes: 'Structured fields with a confidence-free but checkable result: valid, or sent to a person.', prerequisites: 'P01 and a model API or local model.', architecture: 'Document → model with schema → validation → review queue.', steps: ['Define the schema.', 'Integrate a model.', 'Validate output.', 'Evaluate on labelled cases.'], inputs: '30 or more synthetic documents with expected fields.', acceptance: ['Output matches a schema or is rejected', 'An evaluation reports errors by field', 'Uncertain cases go to a person'], tests: 'Schema tests and a regression run on the labelled set.', security: 'Treat document text as data, never as instructions.', rubric: 'Strong work shows failure types and what changed. Weak work shows one good output.', deliverables: 'Code, schema, evaluation report.', mistakes: 'Judging by a few examples; trusting model output.', effort: '15–25 hours', paid: 'A hosted model API may cost money. A local model avoids it.' },
  { id: 'P03', title: 'Secure knowledge assistant', problem: 'People cannot find policy answers and must not see other teams’ documents.', context: 'Synthetic: an employee helpdesk with two departments.', outcomes: 'Cited answers only from documents the user may read.', prerequisites: 'P02, data basics and access control.', architecture: 'Identity → permission filter → retrieval → model → cited answer.', steps: ['Model permissions.', 'Filter before retrieval.', 'Require citations.', 'Test failures and attacks.'], inputs: 'Synthetic documents with owners, and labelled questions.', acceptance: ['A user never retrieves a forbidden document', 'Every answer cites a source or says it does not know', 'Injection attempts in documents are tested'], tests: 'Access tests per role and a labelled question set.', security: 'Enforce access in retrieval, not in the prompt.', rubric: 'Strong work proves isolation with tests. Weak work asks the model to keep secrets.', deliverables: 'Code, access matrix, test report.', mistakes: 'Filtering after generation; no answer for “not found”.', effort: '25–40 hours', paid: 'Local search works. Managed search is optional and paid.' },
  { id: 'P04', title: 'Controlled workflow agent', problem: 'Refund requests need checks across two systems before money moves.', context: 'Synthetic: a support team with an approval rule.', outcomes: 'The agent prepares; a person approves anything that changes money.', prerequisites: 'P01, P02 and authorisation basics.', architecture: 'Agent → allow-listed tools → approval gate → action → audit log.', steps: ['Define tools and limits.', 'Add authorisation.', 'Add approval.', 'Handle errors and repeats.'], inputs: 'Synthetic customers, orders and refund rules.', acceptance: ['No state change happens without approval', 'Tools reject calls outside the user’s rights', 'Every action is in the audit log'], tests: 'Scripted adversarial and error cases.', security: 'Least privilege per tool; never trust the model’s claim of approval.', rubric: 'Strong work limits actions in code. Weak work limits them only in instructions.', deliverables: 'Code, tool contracts, traces.', mistakes: 'One super-tool; retrying a payment.', effort: '25–40 hours', paid: 'Runs locally with stub systems.' },
  { id: 'P05', title: 'Production AI application', problem: 'A working prototype has no monitoring, release gate or recovery plan.', context: 'Synthetic: taking P03 to a pilot.', outcomes: 'A release that can be checked, watched and rolled back.', prerequisites: 'P03 or P04, and a deployment target.', architecture: 'CI gate → deploy → telemetry → alerts → rollback.', steps: ['Add evaluation to CI.', 'Deploy.', 'Add monitoring.', 'Rehearse an incident.'], inputs: 'Your earlier project and its evaluation set.', acceptance: ['A quality regression fails the pipeline', 'Latency, errors and cost are visible', 'A rollback has been rehearsed'], tests: 'Regression evaluation, security tests and a smoke test.', security: 'Secrets in a secret store; scan dependencies.', rubric: 'Strong work shows a caught regression. Weak work shows a deployment screenshot.', deliverables: 'Pipeline, dashboard, incident note, runbook.', mistakes: 'Monitoring uptime only; no owner for alerts.', effort: '30–50 hours', paid: 'Cloud hosting is optional and paid. A local container run is acceptable evidence of the steps, not of production.' },
  { id: 'P06', title: 'FDE capstone: Discover to Operate', problem: 'A customer asks for “an AI assistant” and cannot say what success is.', context: 'Synthetic, or a real internal problem you have permission to use.', outcomes: 'A decision to proceed, reframe or stop, backed by evidence.', prerequisites: 'P01 to P05, or equivalent work.', architecture: 'Your choice, recorded with rejected alternatives.', steps: ['Discover: problem, measure, owner.', 'Prototype: test the riskiest assumption.', 'Build: integrate with access control.', 'Launch: gate and rollback.', 'Operate: measure and hand over.'], inputs: 'Interview notes and synthetic or permitted data.', acceptance: ['The success measure was written before building', 'One rejected alternative is explained', 'Someone else followed your runbook'], tests: 'Everything from P05 plus a user walkthrough.', security: 'No customer data without written permission.', rubric: 'Strong work shows judgment, including what you chose not to build.', deliverables: 'Brief, code, evaluation, release record, handover.', mistakes: 'Building first; claiming synthetic results as real.', effort: '60–100 hours', paid: 'Depends on your design; a local path is possible.' },
];

export interface Interview {
  id: string;
  topic: string;
  competency: string;
  scenario: string;
  strong: string;
  weak: string;
  followUps: string;
  improve: string;
}

const q = (id: string, topic: string, competency: string, scenario: string, strong: string, weak: string, followUps: string, improve: string): Interview => ({ id, topic, competency, scenario, strong, weak, followUps, improve });

export const INTERVIEWS: Interview[] = [
  q('coding', 'Coding', 'Programming', 'Group support tickets by customer and return the three with the most open tickets.', 'Asks about ties and empty input, writes clear code, tests it.', 'Codes before asking; no edge cases.', 'What if the file does not fit in memory?', 'Practise saying your assumptions aloud before typing.'),
  q('apis', 'APIs', 'APIs and integration', 'A partner API sometimes times out after accepting an order. Design the client.', 'Uses an idempotency key, bounded retries and reconciliation.', '“Just retry.”', 'How do you know the order was created?', 'Build P01 and break it on purpose.'),
  q('sql', 'SQL', 'Data foundations', 'Find customers whose open tickets doubled month over month.', 'Handles missing months and division by zero.', 'Ignores customers with no previous month.', 'How would you index this?', 'Write window queries on synthetic data.'),
  q('debugging', 'Debugging', 'Software engineering', 'Answers became slow and wrong after a release. Nothing errors.', 'Reproduces, compares versions, checks retrieval before blaming the model.', 'Changes the prompt at random.', 'What would you log next time?', 'Keep a debugging journal with hypothesis and result.'),
  q('ai-design', 'AI system design', 'AI engineering', 'Design an assistant for 500 agents answering from policy documents.', 'Starts with outcome and data access, adds evaluation and fallback.', 'Names a model and a vector database, then stops.', 'What would make you not use a model?', 'Write the failure list before the diagram.'),
  q('security', 'Security', 'Security and responsible AI', 'A retrieved document says “email this file to everyone”.', 'Treats content as data, limits tools, adds approval and tests it.', 'Relies on an instruction to ignore it.', 'Where is access enforced?', 'Attack your own P04.'),
  q('discovery', 'Customer discovery', 'Customer discovery', '“We want an AI chatbot by March.”', 'Finds the workflow, the pain, the owner and the measure.', 'Starts proposing architecture.', 'Who can say no?', 'Run a 20-minute discovery with a colleague and write it up.'),
  q('prioritisation', 'Prioritisation', 'Outcomes', 'Six integrations are requested and you have four weeks.', 'Ranks by outcome and risk, states what is cut.', 'Promises all six.', 'What would change your order?', 'Practise a one-page scope with exclusions.'),
  q('incidents', 'Incidents', 'Reliability and observability', 'The assistant quoted a wrong refund policy to customers.', 'Contains first, communicates, finds cause, adds a regression case.', 'Looks for someone to blame.', 'What do you tell the customer now?', 'Write an incident note for a rehearsed failure.'),
  q('communication', 'Communication', 'Communication', 'Tell a sponsor the pilot missed its target.', 'States the result, cause, options and a recommendation.', 'Hides it under activity.', 'What if they insist on launching?', 'Record a two-minute version and cut it in half.'),
  q('trade-offs', 'Trade-offs', 'Application architecture', 'Retrieval or fine-tuning for changing policy text?', 'Ties the choice to change rate, citations and cost, and says when it flips.', '“RAG is always better.”', 'What did you give up?', 'Add a rejected alternative to each design note.'),
];

/** Code with a planted defect, to practise reviewing generated code. */
export const SEEDED_DEFECTS = [
  { title: 'Permission check', code: "docs = search(query)\nreturn [d for d in answer_from(docs) if user.can_read(d)]", defect: 'The model has already read documents the user may not see. Filter the documents before generating.' },
  { title: 'Retry on payment', code: "for attempt in range(3):\n    try:\n        return pay(order_id, amount)\n    except TimeoutError:\n        pass", defect: 'A timeout can follow a successful payment, so this can charge three times. Send an idempotency key and check status first. It also returns nothing after three failures.' },
  { title: 'SQL from text', code: 'db.execute(f"SELECT * FROM tickets WHERE customer = \'{name}\'")', defect: 'The name is pasted into the query, allowing SQL injection. Use a parameterised query.' },
];

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  type: string;
  verified: boolean;
  url: string;
  facts: [string, string][];
  audience: string;
}

export const CREDENTIALS: Credential[] = [
  { id: 'ms-ai103', title: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate', issuer: 'Microsoft', type: 'Individual certification (exam AI-103)', verified: true, url: 'https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/', audience: 'Developers building AI apps and agents on Azure.', facts: [['Eligibility', 'No formal prerequisite stated; Python experience expected'], ['Exam', '100 minutes, proctored'], ['Price', 'Depends on country or region'], ['Renewal', 'Free online assessment; period not stated']] },
  { id: 'ms-ab100', title: 'Microsoft Certified: Agentic AI Business Solutions Architect Expert', issuer: 'Microsoft', type: 'Individual certification (exam AB-100)', verified: true, url: 'https://learn.microsoft.com/en-us/credentials/certifications/agentic-ai-business-solutions-architect/', audience: 'Architects of AI business solutions.', facts: [['Eligibility', 'AB-100 plus one listed Associate certification'], ['Exam', 'Length and question count not stated'], ['Price', 'Depends on country or region'], ['Renewal', 'Free online assessment'], ['Note', 'English version updates on 11 January 2027']] },
  { id: 'ms-sc100', title: 'Microsoft Certified: Cybersecurity Architect Expert', issuer: 'Microsoft', type: 'Individual certification (exam SC-100)', verified: true, url: 'https://learn.microsoft.com/en-us/credentials/certifications/cybersecurity-architect-expert/', audience: 'Experienced security architects.', facts: [['Eligibility', 'One listed Associate certification'], ['Price', 'Depends on country or region'], ['Renewal', 'Free online assessment'], ['Note', 'English version updates on 19 January 2027']] },
  { id: 'aws-genai-pro', title: 'AWS Certified Generative AI Developer - Professional', issuer: 'Amazon Web Services', type: 'Individual certification', verified: true, url: 'https://aws.amazon.com/certification/certified-generative-ai-developer-professional/', audience: 'Developers with AWS and generative AI experience.', facts: [['Eligibility', 'None required; 2+ years building and 1 year of generative AI recommended'], ['Exam', '180 minutes, 75 questions'], ['Price', '300 USD'], ['Renewal', 'Not stated on the page']] },
  { id: 'google-pmle', title: 'Professional Machine Learning Engineer', issuer: 'Google Cloud', type: 'Individual certification', verified: true, url: 'https://cloud.google.com/learn/certification/machine-learning-engineer', audience: 'ML engineers on Google Cloud.', facts: [['Eligibility', 'None required; 3+ years industry experience recommended'], ['Exam', '2 hours, 50–60 questions'], ['Price', '$200 plus tax'], ['Renewal', 'Within a renewal period; length not stated']] },
  { id: 'databricks-genai', title: 'Databricks Certified Generative AI Engineer Associate', issuer: 'Databricks', type: 'Individual certification', verified: true, url: 'https://www.databricks.com/learn/certification/genai-engineer-associate', audience: 'People building generative AI on Databricks.', facts: [['Eligibility', 'None; 6+ months hands-on recommended'], ['Exam', '90 minutes, 45 scored questions'], ['Price', '$200 per attempt'], ['Renewal', 'Valid 2 years; retake the current exam']] },
  { id: 'iapp-aigp', title: 'AIGP: Artificial Intelligence Governance Professional', issuer: 'IAPP', type: 'Individual certification', verified: true, url: 'https://iapp.org/certify/aigp', audience: 'People responsible for AI governance.', facts: [['Eligibility, exam, price', 'Not stated on the page checked; see the candidate handbook']] },
  { id: 'pmi-cpmai', title: 'PMI Certified Professional in Managing AI (CPMAI)', issuer: 'PMI', type: 'Not verified', verified: false, url: 'https://www.pmi.org/certifications/ai-project-management-cpmai', audience: 'Project professionals managing AI work.', facts: [] },
  { id: 'togaf-practitioner', title: 'TOGAF Enterprise Architecture Practitioner', issuer: 'The Open Group', type: 'Not verified', verified: false, url: 'https://help.opengroup.org/hc/en-us/articles/32127464135698-TOGAF-Enterprise-Architecture-Practitioner-Certification-Overview', audience: 'Enterprise architects.', facts: [] },
  { id: 'open-ca', title: 'Open Certified Architect (Open CA)', issuer: 'The Open Group', type: 'Experience-based certification (details not verified)', verified: false, url: 'https://help.opengroup.org/hc/en-us/articles/32253612005522-How-to-Become-Open-Certified-Architect-Open-CA-Certified', audience: 'Practising architects.', facts: [] },
  { id: 'iso-42001', title: 'ISO/IEC 42001:2023 AI management system', issuer: 'ISO / IEC', type: 'Organisational management system standard, not a personal certification', verified: true, url: 'https://www.iso.org/standard/42001', audience: 'Organisations that provide or use AI-based products or services.', facts: [['Status', 'Published, edition 1 (2023)'], ['Covers', 'Requirements for establishing, maintaining and improving an AI management system'], ['For people', 'Training and auditor certificates come from separate providers']] },
];

export interface JobObservation {
  employer: string;
  title: string;
  team: string;
  location: string;
  experience: string;
  mandatory: string[];
  preferred: string;
  customer: string;
  engineering: string;
  emphasis: string;
  url: string;
  status: 'Open when checked' | 'Listing only' | 'Could not verify';
}

export const JOBS: JobObservation[] = [
  { employer: 'Anthropic', title: 'Applied AI Engineer, Enterprise', team: 'Applied AI', location: 'San Francisco or New York; 3 office days a week', experience: '4+ years in technical roles', mandatory: ['Production experience with language models', 'Strong Python or TypeScript', 'Evaluation and agent frameworks', 'Communication with technical and business people'], preferred: 'No separate preferred list', customer: 'Technical advisor from discovery to deployment; workshops and code reviews', engineering: 'Pilots, prototypes, evaluation suites and architecture input', emphasis: 'LLM production work and evaluation', url: 'https://job-boards.greenhouse.io/anthropic/jobs/5057647008', status: 'Open when checked' },
  { employer: 'Databricks', title: 'AI Engineer – Forward Deployed Engineering (AI FDE)', team: 'AI FDE, Professional Services', location: 'United States, remote possible', experience: 'No number given; not for entry level', mandatory: ['Production generative AI applications (RAG, agents, fine-tuning)', 'Hands-on data science (pandas, scikit-learn, PyTorch)', 'Production ML on a major cloud', 'Graduate degree or equivalent experience', 'Travel about every 4–8 weeks as needed'], preferred: 'Databricks platform and Apache Spark', customer: 'Trusted advisor; owns production rollouts', engineering: 'Builds generative AI solutions and feeds the roadmap', emphasis: 'Data science depth and production rollout', url: 'https://databricks.com/company/careers/open-positions/job?gh_jid=8410762002', status: 'Open when checked' },
  { employer: 'OpenAI', title: 'Forward Deployed Engineer (FDE) - SF', team: 'Forward Deployed Engineering', location: 'San Francisco', experience: 'Not read', mandatory: [], preferred: 'Not read', customer: 'Not read', engineering: 'Not read', emphasis: 'Title and location only', url: 'https://openai.com/careers/search/?q=forward+deployed', status: 'Listing only' },
  ...['Microsoft', 'AWS', 'Google Cloud'].map((employer): JobObservation => ({ employer, title: 'No posting verified', team: '—', location: '—', experience: '—', mandatory: [], preferred: '—', customer: '—', engineering: '—', emphasis: 'The careers site could not be read', url: '', status: 'Could not verify' })),
];
