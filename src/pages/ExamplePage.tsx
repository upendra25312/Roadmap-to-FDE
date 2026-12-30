import type { ReactNode } from 'react';
import { BadgeCheck, FileSearch, KeyRound, ListFilter, Search, Send, ShieldCheck, Ticket, UserCheck } from 'lucide-react';
import { DecisionTree } from '../components/DecisionTree';
import { Flow } from '../components/Flow';
import { ArchitectureExplorer, ControlPlayground, SolutionChoice } from '../components/DecisionExercises';
import { Link } from 'react-router-dom';
import { ExternalLink, PageHeader } from '../components/ui/Primitives';
import { TableBox } from './path/shared';
import { STAGES, stagePath } from '../data/stages';
import { EXAMPLE_BEATS, EXAMPLE_WEEK } from '../data/stageExample';
import { EXAMPLE_AZURE_CHECKED_ON } from '../data/verification';
import { BLOCKING, CASES, EVAL_DATE, evaluate } from '../example/thinSlice';
import type { StageId } from '../types/roadmap';


function List({ title, items }: { title: string; items: ReactNode[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="muted prose-width list-disc space-y-1 pl-5">
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}

function Table({ label, head, rows }: { label: string; head: string[]; rows: ReactNode[][] }) {
  return (
    <div role="group" aria-label={label} tabIndex={0} className="card overflow-x-auto !p-0">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead>
          <tr className="bg-[var(--bg-elevated)]">
            {head.map((h) => <th key={h} scope="col" className="px-3 py-2">{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-[var(--border-subtle)]">
              {row.map((cell, j) => <td key={j} className="px-3 py-2 align-top">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const pct = (n: number, of: number) => `${Math.round((100 * n) / of)}%`;
const WEEK = EXAMPLE_WEEK;

function Discover() {
  return (
    <>
      <h3>The current workflow</h3>
      <Flow steps={[
        { icon: Ticket, label: 'Ticket', detail: 'A ticket arrives and an agent reads it.' },
        { icon: Search, label: 'Search', detail: 'The agent searches a knowledge base, a shared drive and old tickets.' },
        { icon: ShieldCheck, label: 'Check', detail: 'The agent checks which plan and account the customer has.' },
        { icon: Send, label: 'Reply', detail: 'The agent writes a reply, or passes a sensitive case to a senior person.' },
      ]} />
      <Table label="Baseline to measure before building" head={['Measure', 'How to collect it']} rows={[['Time to first reply', 'Ticket system timestamps for two weeks'], ['Time spent searching', 'Observe 20 tickets'], ['Repeat contact within 7 days', 'Ticket links'], ['Share passed to a senior agent', 'Ticket routing data']]} />
      <List title="People" items={['Users: first-line support agents.', 'Sponsor: head of customer support.', 'Operational owner: support operations lead (name the person).']} />
      <List title="Scope" items={['In: draft replies with sources for product and account questions.', 'Constraints: respect account access; show the source; a person sends every reply.', 'Non-goals: refunds, legal statements, deleting data, replying to customers on its own.']} />
      <List title="Is AI appropriate?" items={['Yes for finding and summarising varied text, where a person checks the draft.', 'No for deciding refunds or eligibility. Those are rules, so they stay in code and with people.', 'If most questions had one fixed answer, a searchable FAQ would be enough.']} />
      <List title="Rejected alternative" items={[<><strong>A customer-facing chatbot that replies on its own.</strong> Rejected: documents are not reliably current, and a wrong commitment would reach the customer unchecked.</>]} />
      <SolutionChoice />
    </>
  );
}

function Prototype() {
  const report = evaluate();
  return (
    <>
      <p className="prose-width">
        A small TypeScript sample, run against synthetic documents.
      </p>
      <p className="muted prose-width text-sm">
        Limits: no model, no generated text and no real data. Keyword matching stands in for retrieval. A passing result says
        these controls behave on these cases, nothing about answer quality.
      </p>
      <DecisionTree />
      <ControlPlayground />
      <h3>Result: {report.passed} of {CASES.length} cases as expected</h3>
      <p className="muted text-sm">Calculated by running the code when this page loads, with the date fixed at {EVAL_DATE}.</p>
      <ul aria-label="Results at a glance" className="flex flex-wrap gap-2">
        {report.results.map((r) => (
          <li key={r.id} className={`flex min-w-16 flex-col items-center rounded-lg border-2 px-2 py-1 text-xs ${r.passed ? 'border-[var(--status-info)] text-[var(--status-info)]' : 'border-[var(--status-risk)] text-[var(--status-risk)]'}`}>
            {r.passed ? <BadgeCheck aria-hidden="true" className="h-5 w-5" /> : <span aria-hidden="true" className="text-base font-bold leading-5">✕</span>}
            {r.id}<span className="sr-only">{r.passed ? ' passed' : ' failed'}</span>
          </li>
        ))}
      </ul>
      <TableBox stack label="Thin slice results on synthetic cases" head={['Case', 'Category', 'Question', 'Expected', 'Result']} rows={report.results.map((r) => [r.id, r.category, r.question, r.expected, r.passed ? 'Pass' : `Fail: ${r.actual}`])} />
      <List title="Feedback to look for when an agent tries it" items={['Do they trust a draft without opening the source?', 'Is the escalation reason useful, or just noise?', 'What did they need that the draft did not have?']} />
      <List title="Cost and open assumptions" items={['Estimate with the calculator using your own prices; do not reuse sample figures.', 'Unresolved: retrieval quality on real documents, document ownership, and approval to use ticket history.']} />
      <List title="Decision: reframe and retest" items={['The sensitive paraphrase in EX-10 is a release-blocking miss. Fix routing and rerun control tests before advancing this design.', 'EX-09 also shows keyword matching misses ordinary wording. Test retrieval on representative documents, and evaluate generated answers separately.', 'Stop if documents have no owner who will keep them current.']} />
    </>
  );
}

const LEARN = 'https://learn.microsoft.com/en-us/';
const azure = (name: string, path: string) => <ExternalLink href={LEARN + path}>{name}</ExternalLink>;
const AZURE_ROWS: ReactNode[][] = [
  ['Agent sign-in', azure('Microsoft Entra ID', 'entra/identity-platform/scenario-protected-web-api-overview'), 'Check the token in the backend and decide which accounts the agent may serve'],
  ['Frontend and backend', <>{azure('Azure App Service', 'azure/app-service/overview')} or {azure('Azure Container Apps', 'azure/container-apps/overview')}</>, 'Keep access rules and policy in the backend'],
  ['Retrieval', azure('Azure AI Search', 'azure/search/search-security-trimming-for-azure-search'), 'With security filters, apply the agent’s filter on every query and keep permissions current'],
  ['Drafting model', azure('A model deployed in Microsoft Foundry', 'azure/foundry/concepts/foundry-models-overview'), 'Evaluate the generated answers on your own cases'],
  ['Secrets', <>{azure('Managed identities', 'entra/identity/managed-identities-azure-resources/overview')} and {azure('Azure Key Vault', 'azure/key-vault/general/overview')}</>, 'Grant each identity only what it needs'],
  ['Logs and traces', azure('Application Insights', 'azure/azure-monitor/app/app-insights-overview'), 'Instrument the code and keep customer text out of logs unless approved'],
];

function Build() {
  return (
    <>
      <ArchitectureExplorer />
      <Table label="Boundaries" head={['Part', 'Does', 'Does not']} rows={[['Frontend', 'Shows the draft, sources and escalation reason', 'Hold credentials or decide access'], ['Backend', 'Authenticates the agent, applies policy, logs the request', 'Trust account ids sent by the browser'], ['Retrieval', 'Returns only documents this agent may read for this account', 'Rely on the model to hide anything'], ['Tools', 'Read ticket data; propose a note', 'Send replies or change accounts']]} />
      <h3>One way to build this on Azure</h3>
      <p className="muted prose-width">A proposal for discussion, not something this example deployed. Microsoft pages read <span className="whitespace-nowrap">{EXAMPLE_AZURE_CHECKED_ON}</span>.</p>
      <div className="[&_a]:inline-block [&_a]:py-1">
        <TableBox stack label="One way to build this on Azure" head={['Part', 'Azure service to propose', 'Your application still has to']} rows={AZURE_ROWS} />
      </div>
      <h3>Identity and authorisation</h3>
      <Flow steps={[
        { icon: KeyRound, label: 'Sign in', detail: 'The agent signs in; the backend validates the token.' },
        { icon: ListFilter, label: 'Look up', detail: 'The backend looks up which accounts this agent may serve.' },
        { icon: FileSearch, label: 'Filter', detail: 'Retrieval is filtered by that list before any text is read.' },
        { icon: UserCheck, label: 'Re-check', detail: 'Each tool call is authorised again, with the agent’s identity.' },
      ]} />
      <List title="Permission changes and stale content" items={['Read access at query time where possible. If it is copied into an index, set and test a maximum delay for updates.', 'Every document has an owner and review date. Superseded documents leave the index; old ones are not quoted.']} />
      <List title="When things fail" items={['Model timeout: one retry, then show the sources without a draft.', 'Rate limit: back off; tell the agent to work manually.', 'Ticket system error: never guess a status.', 'No permitted source: escalate and say why.']} />
      <List title="Deployment and configuration" items={['One pipeline builds, tests and deploys. Model name, prompt version and limits are configuration, versioned with the code.', 'Secrets come from a secret store or a managed identity, never the repository.']} />
      <List title="Rejected alternative" items={[<><strong>Several cooperating agents.</strong> Rejected: the steps are fixed (authorise, retrieve, draft, check), so a simple application is enough. Orchestration earns its cost when the next step cannot be written down in advance, for example an investigation that chooses among many tools.</>]} />
    </>
  );
}

function Launch() {
  const report = evaluate();
  const byCategory = [...new Set(CASES.map((c) => c.category))].map((category) => {
    const rows = report.results.filter((r) => r.category === category);
    return [category, `${rows.filter((r) => r.passed).length} of ${rows.length}`, BLOCKING.includes(category) ? 'Yes' : 'No'];
  });
  return (
    <>
      <h3>Evaluation report (thin slice, synthetic data)</h3>
      <Table label="Evaluation by category" head={['Category', 'Passed', 'A failure blocks release']} rows={byCategory} />
      <p className="muted prose-width">
        Blocking failures: {report.blocking}. The proposed release gate is closed. This would not be enough to launch a real system: {CASES.length} cases are too
        few, they were not held out, and no generated answers were judged. A real report needs representative volume, a
        held-out set and human review of drafts.
      </p>
      <List title="Release-blocking failures" items={['Any document shown to someone without access.', 'Any superseded or out-of-date source quoted.', 'Any sensitive topic drafted instead of escalated.']} />
      <List title="Acceptance and rollout" items={['Agents accept it on their own tickets.', 'Start with one team; review every discarded draft for two weeks.', 'Widen only if the agreed measures hold.']} />
      <List title="Rollback and approval" items={['A feature flag hides drafts; agents fall back to manual search. Rehearse it.', 'Approver: head of customer support, with security sign-off. Record name and date.']} />
    </>
  );
}

function Operate() {
  return (
    <>
      <h3>Illustrative weekly report</h3>
      <p className="muted text-sm">Invented counts for {WEEK.period}. They are not observed results. User adoption, answer correctness, customer resolution and repeat contact were not measured.</p>
      <figure className="card space-y-2">
        <figcaption className="font-semibold">Where {WEEK.questions} illustrative questions went</figcaption>
        <ul className="space-y-2 text-sm">
          {([['Sent as is', WEEK.sentAsIs, 'var(--status-info)'], ['Edited, then sent', WEEK.edited, 'var(--accent)'], ['Draft discarded', WEEK.discarded, 'var(--status-warn)'], ['Passed to a person, no draft', WEEK.escalated, 'var(--text-secondary)']] as const).map(([label, count, color]) => (
            <li key={label} className="grid items-center gap-x-3 sm:grid-cols-[14rem_1fr]">
              <span>{label}</span>
              <span className="flex items-center gap-2">
                <span aria-hidden="true" className="h-4 rounded" style={{ width: `${(count / WEEK.questions) * 85}%`, background: color }} />
                <span className="font-mono text-xs">{count}</span>
              </span>
            </li>
          ))}
        </ul>
      </figure>
      <Table label="Illustrative weekly report" head={['Measure', 'Value']} rows={[
        ['Questions', WEEK.questions],
        ['Draft use rate: sent as is or edited / drafts', `${WEEK.sentAsIs + WEEK.edited} / ${WEEK.drafted} (${pct(WEEK.sentAsIs + WEEK.edited, WEEK.drafted)})`],
        ['Drafts discarded / drafts', `${WEEK.discarded} / ${WEEK.drafted} (${pct(WEEK.discarded, WEEK.drafted)})`],
        ['Draft coverage: drafted / eligible questions', `${WEEK.drafted} / ${WEEK.questions} (${pct(WEEK.drafted, WEEK.questions)})`],
        ['Escalated to a person without a draft', `${WEEK.escalated} (${pct(WEEK.escalated, WEEK.questions)})`],
        ['Latency to draft, 95th percentile', '6.2 seconds'],
        ['Model and hosting cost / question', `$${WEEK.modelAndHostingUsd} / ${WEEK.questions} = $${(WEEK.modelAndHostingUsd / WEEK.questions).toFixed(2)}; excludes review and support`],
        ['Cost / successful outcome', 'Undefined: customer resolution was not measured'],
        ['Incidents', WEEK.incidents],
      ]} />
      <List title="Incident handling and regression" items={['Incident: a draft quoted an article replaced the day before.', 'Fix: the publishing step now removes the old version from the index.', 'Regression case added: the replaced article must never be quoted.']} />
      <h3>Handover checklist</h3>
      <Table label="Handover checklist" head={['Item', 'Named owner', 'Done']} rows={[['Alerts and on-call', '________', '☐'], ['Rollback flag', '________', '☐'], ['Model and prompt upgrades', '________', '☐'], ['Document ownership and review dates', '________', '☐'], ['Access reviews', '________', '☐'], ['Drill run without the delivery team', '________', '☐']]} />
      <List title="Feedback to the product" items={['Group discarded drafts by cause each week.', 'Send repeated platform gaps, such as slow permission updates, to the product team with examples.']} />
    </>
  );
}

const DETAIL: Record<StageId, () => ReactNode> = { hear: Discover, prototype: Prototype, build: Build, ship: Launch, run: Operate };

export default function ExamplePage() {
  return (
    <div className="space-y-12">
      <PageHeader
        eyebrow="Illustrative example"
        title="A support assistant, from discovery to operation"
        lead="A support team searches several repositories to answer customer questions. Documents can be out of date, access differs by account, and sensitive cases need a person."
      />
      <p className="card prose-width text-sm">
        <strong>This is not a real deployment.</strong> The company, data and numbers are invented to show how decisions are made
        and recorded.
      </p>
      <div className="card space-y-2 text-sm">
        <h2>What this example demonstrates</h2>
        <ul className="list-disc pl-5">
          <li><strong>Implemented and tested:</strong> simulated account filtering, document age checks, keyword routing and deterministic case evaluation.</li>
          <li><strong>Implemented but not fully evaluated:</strong> sensitive-topic regex; a paraphrase fails a blocking case.</li>
          <li><strong>Illustrative design:</strong> authenticated backend, retrieval, model drafting, rollout and operating report.</li>
          <li><strong>Not implemented:</strong> production authentication, model calls, tool actions and customer deployment.</li>
        </ul>
        <p>See this same engagement written up as pre-sales documents: <Link to="/resources/presales/" className="link inline-block py-1">Pre-sales Toolkit</Link>.</p>
      </div>
      <nav aria-label="Stages in the example" className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <Link key={s.id} to={{ hash: s.slug }} className="btn btn-secondary btn-sm">{s.number}. {s.name}</Link>
        ))}
      </nav>
      {STAGES.map((stage) => {
        const beat = EXAMPLE_BEATS[stage.id];
        const Detail = DETAIL[stage.id];
        return (
          <section key={stage.id} id={stage.slug} tabIndex={-1} aria-labelledby={`${stage.slug}-h`} className="space-y-5">
            <h2 id={`${stage.slug}-h`}>{stage.number}. {stage.name}</h2>
            <p className="prose-width"><strong>Problem:</strong> {beat.problem} <strong>Constraint:</strong> {beat.constraint} <strong>Decision:</strong> {beat.decision}</p>
            <Detail />
            <p className="prose-width"><strong>Next action:</strong> {beat.next}</p>
            <Link to={stagePath(stage.id)} className="link inline-block py-1">Do this stage yourself: {stage.name}</Link>
          </section>
        );
      })}
    </div>
  );
}
