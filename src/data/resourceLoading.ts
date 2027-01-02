/** Role effort by phase for the invented support assistant. Every number here is synthetic. */

export const PHASES = [
  { name: 'Discover', weeks: 3 },
  { name: 'Prototype', weeks: 4 },
  { name: 'Build', weeks: 6 },
  { name: 'Launch', weeks: 2 },
  { name: 'Operate', weeks: 4 },
];

export const DEFAULT_WEEKLY_HOURS = 40;

export type Provider = 'Delivery team' | 'Shared specialist' | 'Customer';

/** One entry per phase, in PHASES order: planned FTE, main task or decision, what could change it. */
type Cell = [fte: number, task: string, dependency: string];

export const LOADING_ROLES: { role: string; by: Provider; cells: Cell[] }[] = [
  { role: 'FDE Lead', by: 'Delivery team', cells: [
    [0.8, 'Observe the workflow and frame the problem', 'Operators are available to observe'],
    [1, 'Run the thin slice and make the proceed or stop call', 'Evaluation cases are agreed'],
    [1, 'Own technical trade-offs and scope', 'Integration complexity'],
    [1, 'Run the release gate and handover', 'Approvals arrive on time'],
    [0.5, 'Triage failures and close the handover', 'Support owner is named'],
  ] },
  { role: 'AI / Software Engineer', by: 'Delivery team', cells: [
    [0.25, 'Check feasibility of source retrieval', 'Synthetic documents are representative'],
    [1, 'Build permitted-source retrieval and tests', 'Identity can be simulated at this stage'],
    [1.5, 'Build the application, draft display and evaluation', 'Number and quality of integrations'],
    [0.75, 'Fix release blockers and rehearse rollback', 'Open evaluation failures'],
    [0.25, 'Fix defects and extend regression cases', 'Expected usage and failure rate'],
  ] },
  { role: 'Data Engineer', by: 'Delivery team', cells: [
    [0.25, 'Map sources, permissions and freshness', 'Real data access is granted'],
    [0.25, 'Prepare the sample index', 'Document formats'],
    [0.5, 'Build ingestion and permission metadata', 'Number of repositories and access rules'],
    [0.2, 'Confirm refresh and delete behaviour', 'Permission-update delay'],
    [0.1, 'Monitor freshness', 'How often content changes'],
  ] },
  { role: 'Solution Architect', by: 'Shared specialist', cells: [
    [0.3, 'Assess options and draw boundaries', 'Existing products already meet the need'],
    [0.2, 'Record design decisions', 'Architecture stays search-first'],
    [0.2, 'Review integration and non-functional design', 'Integration complexity'],
    [0.1, 'Review readiness', 'Late design changes'],
    [0.05, 'Advise on changes', 'Scope stays unchanged'],
  ] },
  { role: 'Cloud Platform Engineer', by: 'Shared specialist', cells: [
    [0.05, 'Check environment and landing-zone readiness', 'A landing zone already exists'],
    [0.2, 'Set up a development environment', 'Subscription and quota access'],
    [0.4, 'Build infrastructure as code, identity and pipeline', 'Private networking requirements'],
    [0.3, 'Deploy and rehearse rollback', 'Change-approval process'],
    [0.1, 'Patch and tune the platform', 'Customer platform team takes over'],
  ] },
  { role: 'Security Architect', by: 'Shared specialist', cells: [
    [0.2, 'Start the threat model and data-use approval', 'Data classification'],
    [0.1, 'Review access-filter tests', 'Restricted-source results'],
    [0.2, 'Review identity and misuse controls', 'Security approval timeline'],
    [0.3, 'Security sign-off evidence', 'Number of open findings'],
    [0.05, 'Review incidents and changes', 'No new data sources'],
  ] },
  { role: 'Delivery Manager', by: 'Shared specialist', cells: [
    [0.2, 'Agree scope, RAID log and customer time', 'Can be combined with a PM'],
    [0.2, 'Track dependencies and the decision date', 'Approval delays'],
    [0.25, 'Control scope and change requests', 'Number of open dependencies'],
    [0.3, 'Coordinate the release and handover', 'Release date moves'],
    [0.1, 'Run the benefits and support review', 'Support ownership is agreed'],
  ] },
  { role: 'Business / domain consultant', by: 'Shared specialist', cells: [
    [0.4, 'Map the support workflow and baseline', 'Baseline data exists'],
    [0.2, 'Write expected outcomes for test cases', 'Operators can confirm answers'],
    [0.1, 'Check policy and escalation rules', 'Policy changes'],
    [0.1, 'Support operator acceptance', 'Workflow change is larger than expected'],
    [0.05, 'Compare results with the baseline', 'A baseline was measured'],
  ] },
  { role: 'Customer Success / Adoption Lead', by: 'Shared specialist', cells: [
    [0.1, 'Identify users and adoption risks', 'Number of agents and locations'],
    [0.1, 'Collect prototype feedback', 'Agents can attend'],
    [0.2, 'Plan training and feedback route', 'Languages and shift patterns'],
    [0.5, 'Train agents and triage feedback', 'Pilot group size'],
    [0.2, 'Track usage against outcome', 'Expected usage'],
  ] },
  { role: 'SRE / Managed Services Lead (operations)', by: 'Shared specialist', cells: [
    [0, 'No work planned', 'Customer has special operating standards'],
    [0.05, 'Note operability needs', 'Availability target'],
    [0.2, 'Define alerts, logs and runbook', 'Service levels requested'],
    [0.4, 'Run the incident drill and accept operations', 'Who owns support'],
    [0.5, 'Early-life support for four weeks', 'Support hours and who owns support after'],
  ] },
  { role: 'FinOps analyst', by: 'Shared specialist', cells: [
    [0.05, 'Note cost drivers and budget owner', 'Budget owner is unverified'],
    [0.05, 'Measure calls per task in the prototype', 'Retries and context size'],
    [0.1, 'Estimate Azure consumption and set budgets', 'Expected usage'],
    [0.05, 'Set cost alerts', 'Pilot volume'],
    [0.1, 'Compare actual and estimated consumption', 'Adoption differs from the plan'],
  ] },
  { role: 'Business Product Owner', by: 'Customer', cells: [
    [0.2, 'Own the outcome measure', 'A named person with time'],
    [0.2, 'Agree the success threshold', 'Sponsor availability'],
    [0.2, 'Make priority calls', 'Scope changes'],
    [0.3, 'Sign off acceptance', 'Acceptance cases are agreed'],
    [0.1, 'Decide to continue, expand or stop', 'Measured results'],
  ] },
  { role: 'Data Owner', by: 'Customer', cells: [
    [0.1, 'Decide data access and classification', 'Approval process length'],
    [0.1, 'Approve test data', 'Real ticket access'],
    [0.1, 'Confirm permission rules', 'Account-specific documents'],
    [0.05, 'Approve production data use', 'Open access findings'],
    [0.05, 'Review access changes', 'New sources'],
  ] },
  { role: 'Risk Owner', by: 'Customer', cells: [
    [0.05, 'State forbidden actions', 'Regulatory context'],
    [0.05, 'Review risks found', 'Sensitive cases'],
    [0.05, 'Review residual risks', 'New failure types'],
    [0.1, 'Accept residual risk', 'Evidence is complete'],
    [0.05, 'Review incidents', 'Incident count'],
  ] },
  { role: 'Release Approver', by: 'Customer', cells: [
    [0, 'No approval due', 'Early approval gate'],
    [0, 'No approval due', 'Early approval gate'],
    [0.05, 'Agree release gate criteria', 'Change-board calendar'],
    [0.1, 'Approve or reject the release', 'Gate evidence passes'],
    [0, 'No approval due', 'A further release is needed'],
  ] },
  { role: 'Operational Owner', by: 'Customer', cells: [
    [0.2, 'Explain current work and escalation', 'Operations can spare time'],
    [0.1, 'Review drafts and cases', 'Article ownership'],
    [0.15, 'Own document upkeep process', 'Content is out of date'],
    [0.3, 'Accept handover', 'Runbook and training are complete'],
    [0.3, 'Run the service with early-life support', 'Who owns support'],
  ] },
  { role: 'Support agents (pilot users)', by: 'Customer', cells: [
    [0.2, 'Take part in observation', 'Two agents are released'],
    [0.2, 'Try the thin slice', 'Shift cover'],
    [0.1, 'Review drafts', 'Case variety'],
    [0.4, 'Training and pilot use', 'Pilot group size'],
    [0.1, 'Report failures', 'Feedback route is used'],
  ] },
];

export const PROVIDERS: Provider[] = ['Delivery team', 'Shared specialist', 'Customer'];

export const SCOPE =
  'Agent-reviewed, sourced draft answers for common product questions. No autonomous replies, refunds or account changes. One support team, one pilot group.';

export const UNKNOWNS = [
  'Real ticket and document access is not approved.',
  'Number and complexity of integrations are unverified.',
  'Security approval date is unknown.',
  'Customer staff availability is not confirmed.',
  'Ticket volume and expected usage are not measured.',
  'Who supports the service after the first four weeks of operation is not agreed.',
];

export const PM_NOTE =
  'A role is not a person. One person can hold several, and a project manager and delivery manager are often combined on an engagement this size. If so, keep one row and add up the FTE; do not assume the total falls.';

export const hoursFor = (weeks: number, weekly: number, fte: number) => Math.round(weeks * weekly * fte * 10) / 10;

export function phaseHours(phase: number, weekly: number, by: Provider) {
  return LOADING_ROLES.filter((r) => r.by === by).reduce((sum, r) => sum + hoursFor(PHASES[phase].weeks, weekly, r.cells[phase][0]), 0);
}

export function totals(weekly: number) {
  const [delivery, shared, customer] = PROVIDERS.map((by) => PHASES.reduce((sum, _, i) => sum + phaseHours(i, weekly, by), 0));
  return { delivery, shared, vendor: delivery + shared, customer };
}

const TABLE_HEAD = ['| Role | Provided by | FTE | Hours | Main task or decision | Could change if |', '| --- | --- | --- | --- | --- | --- |'];

/** The text behind Copy and PDF. */
export function loadingText(kind: 'starter' | 'example', weekly = DEFAULT_WEEKLY_HOURS) {
  const starter = kind === 'starter';
  const t = totals(weekly);
  const phases = PHASES.flatMap((phase, i) => [
    '',
    starter ? `## ${phase.name}` : `## ${phase.name}: ${phase.weeks} weeks`,
    ...(starter ? ['Phase duration in weeks: [ ]'] : []),
    ...TABLE_HEAD,
    ...LOADING_ROLES.map((r) => {
      const [fte, task, dependency] = r.cells[i];
      return starter ? `| ${r.role} | ${r.by} |  |  |  |  |` : `| ${r.role} | ${r.by} | ${fte} | ${hoursFor(phase.weeks, weekly, fte)} | ${task} | ${dependency} |`;
    }),
  ]);
  return [
    '# Resource loading by phase',
    ...(starter
      ? ['Scope and exclusions: [ ]', 'Key unknowns: [ ]', 'Weekly hours per FTE (assumption): [ ]']
      : [`Scope: ${SCOPE}`, `Key unknowns: ${UNKNOWNS.join(' ')}`, `Weekly hours per FTE (assumption): ${weekly}`]),
    'Calculation: phase hours = phase weeks × weekly hours × FTE allocation',
    ...phases,
    '',
    ...(starter
      ? ['Vendor hours (delivery team and shared specialists): [ ]', 'Customer-provided hours (not in vendor total): [ ]', 'Plan reviewers and review date: [ ]']
      : [
          `Vendor hours (delivery team and shared specialists): ${t.vendor}`,
          `Customer-provided hours (not in vendor total): ${t.customer}`,
          'Plan review: Delivery Manager and FDE Lead revise after discovery; Solution Architect, Security Architect and the customer Business Product Owner review before any delivery commitment.',
        ]),
  ].join('\n');
}

/** One row per role and phase. Values only: a CSV does not recalculate. */
export function loadingCsv(kind: 'starter' | 'example', weekly = DEFAULT_WEEKLY_HOURS) {
  const starter = kind === 'starter';
  const rows: (string | number)[][] = [
    ['Data', 'Phase', 'Role', 'Provided by', 'Phase weeks', 'Weekly hours (assumption)', 'Planned FTE', 'Calculated hours (weeks x weekly hours x FTE)', 'Main task or decision', 'Assumption or dependency'],
    ...PHASES.flatMap((phase, i) =>
      LOADING_ROLES.map((r) => {
        const [fte, task, dependency] = r.cells[i];
        return starter
          ? ['Blank template', phase.name, r.role, r.by, '', '', '', '', '', '']
          : ['Synthetic example', phase.name, r.role, r.by, phase.weeks, weekly, fte, hoursFor(phase.weeks, weekly, fte), task, dependency];
      }),
    ),
  ];
  // The byte-order mark makes Excel read the file as UTF-8.
  return '\uFEFF' + rows.map((row) => row.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\r\n');
}
