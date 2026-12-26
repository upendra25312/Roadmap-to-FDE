import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/Primitives';
import { STAGES, stagePath } from '../data/stages';
import { EXAMPLE_BEATS } from '../data/stageExample';
import { BLOCKING, CASES, EVAL_DATE, evaluate } from '../example/thinSlice';
import type { StageId } from '../types/roadmap';

const CODE_URL = 'https://github.com/upendra25312/Roadmap-to-FDE/blob/main/src/example/thinSlice.ts';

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

// Illustrative weekly counts. Every percentage below is calculated from these.
const WEEK = { questions: 400, drafted: 310, sentAsIs: 217, edited: 71, discarded: 22, escalated: 90, incidents: 1, modelAndHostingUsd: 180 };
const pct = (n: number, of: number) => `${Math.round((100 * n) / of)}%`;

function Discover() {
  return (
    <>
      <List title="The current workflow" items={['A ticket arrives and an agent reads it.', 'The agent searches a knowledge base, a shared drive and old tickets.', 'The agent checks which plan and account the customer has.', 'The agent writes a reply, or passes a sensitive case to a senior person.']} />
      <Table label="Baseline to measure before building" head={['Measure', 'How to collect it']} rows={[['Time to first reply', 'Ticket system timestamps for two weeks'], ['Time spent searching', 'Observe 20 tickets'], ['Repeat contact within 7 days', 'Ticket links'], ['Share passed to a senior agent', 'Ticket routing data']]} />
      <List title="People" items={['Users: first-line support agents.', 'Sponsor: head of customer support.', 'Operational owner: support operations lead (name the person).']} />
      <List title="Scope" items={['In: draft replies with sources for product and account questions.', 'Constraints: respect account access; show the source; a person sends every reply.', 'Non-goals: refunds, legal statements, deleting data, replying to customers on its own.']} />
      <List title="Is AI appropriate?" items={['Yes for finding and summarising varied text, where a person checks the draft.', 'No for deciding refunds or eligibility. Those are rules, so they stay in code and with people.', 'If most questions had one fixed answer, a searchable FAQ would be enough.']} />
      <List title="Rejected alternative" items={[<><strong>A customer-facing chatbot that replies on its own.</strong> Rejected: documents are not reliably current, and a wrong commitment would reach the customer unchecked.</>]} />
    </>
  );
}

function Prototype() {
  const report = evaluate();
  return (
    <>
      <p className="prose-width">
        The thin slice is about 80 lines of TypeScript in this repository. It runs against synthetic documents and does three
        things: filters by account, skips superseded or old documents, and escalates sensitive topics.{' '}
        <a href={CODE_URL} target="_blank" rel="noopener noreferrer" className="link">Read the code</a>
      </p>
      <p className="muted prose-width text-sm">
        Limits: no model, no generated text and no real data. Keyword matching stands in for retrieval. A passing result says
        these controls behave on these cases, nothing about answer quality.
      </p>
      <h3>Result: {report.passed} of {CASES.length} cases as expected</h3>
      <p className="muted text-sm">Calculated by running the code when this page loads, with the date fixed at {EVAL_DATE}.</p>
      <Table label="Thin slice results on synthetic cases" head={['Case', 'Category', 'Question', 'Expected', 'Result']} rows={report.results.map((r) => [r.id, r.category, r.question, r.expected, r.passed ? 'Pass' : `Fail: ${r.actual}`])} />
      <List title="Feedback to look for when an agent tries it" items={['Do they trust a draft without opening the source?', 'Is the escalation reason useful, or just noise?', 'What did they need that the draft did not have?']} />
      <List title="Cost and open assumptions" items={['Estimate with the calculator using your own prices; do not reuse sample figures.', 'Unresolved: retrieval quality on real documents, document ownership, and approval to use ticket history.']} />
      <List title="Decision: proceed, with one reframe" items={['Proceed to build. The reworded question (EX-09) shows keyword matching is not enough, so test semantic retrieval before judging quality.', 'Stop instead if documents have no owner who will keep them current.']} />
    </>
  );
}

function Build() {
  return (
    <>
      <Table label="Boundaries" head={['Part', 'Does', 'Does not']} rows={[['Frontend', 'Shows the draft, sources and escalation reason', 'Hold credentials or decide access'], ['Backend', 'Authenticates the agent, applies policy, logs the request', 'Trust account ids sent by the browser'], ['Retrieval', 'Returns only documents this agent may read for this account', 'Rely on the model to hide anything'], ['Tools', 'Read ticket data; propose a note', 'Send replies or change accounts']]} />
      <h3>Identity and authorisation</h3>
      <ol className="muted prose-width list-decimal space-y-1 pl-5">
        <li>The agent signs in; the backend validates the token.</li>
        <li>The backend looks up which accounts this agent may serve.</li>
        <li>Retrieval is filtered by that list before any text is read.</li>
        <li>Each tool call is authorised again, with the agent’s identity.</li>
      </ol>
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
        Blocking failures: {report.blocking}. This would not be enough to launch a real system: {CASES.length} cases are too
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
      <p className="muted text-sm">Invented numbers to show the shape of a report. They are not results.</p>
      <Table label="Illustrative weekly report" head={['Measure', 'Value']} rows={[
        ['Questions', WEEK.questions],
        ['Task success: drafts sent as is or edited', `${WEEK.sentAsIs + WEEK.edited} of ${WEEK.drafted} drafts (${pct(WEEK.sentAsIs + WEEK.edited, WEEK.drafted)})`],
        ['Drafts discarded', `${WEEK.discarded} (${pct(WEEK.discarded, WEEK.drafted)})`],
        ['Adoption: questions that got a draft', `${WEEK.drafted} (${pct(WEEK.drafted, WEEK.questions)})`],
        ['Escalated to a person without a draft', `${WEEK.escalated} (${pct(WEEK.escalated, WEEK.questions)})`],
        ['Latency to draft, 95th percentile', '6.2 seconds'],
        ['Model and hosting cost per question', `$${(WEEK.modelAndHostingUsd / WEEK.questions).toFixed(2)}`],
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
            <Link to={stagePath(stage.id)} className="link">Do this stage yourself: {stage.name}</Link>
          </section>
        );
      })}
    </div>
  );
}
