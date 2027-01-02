import { Link } from 'react-router-dom';
import { DownloadButton, Disclosure } from './ui/Primitives';
import { LOADING_ROLES, PHASES, PM_NOTE, PROVIDERS, SCOPE, UNKNOWNS, hoursFor, loadingCsv, phaseHours, totals } from '../data/resourceLoading';
import { TableBox } from '../pages/path/shared';

/** The part of the resource-loading artifact that the other toolkit starters do not have. */
export function ResourceLoading({ weekly, input, onInput, announce }: {
  weekly: number;
  input: string;
  onInput: (value: string) => void;
  announce: (message: string) => void;
}) {
  const t = totals(weekly);
  return (
    <div className="space-y-4">
      <div className="prose-width space-y-2 text-sm">
        <p>
          An effort-planning example for the invented support assistant. It is not a Microsoft standard, a customer result,
          a price quote or a staffing benchmark.
        </p>
        <p><strong>Limited scope:</strong> {SCOPE}</p>
        <p><strong>Key unknowns:</strong></p>
        <ul className="list-disc space-y-1 pl-5">{UNKNOWNS.map((u) => <li key={u}>{u}</li>)}</ul>
        <p>
          <strong>How to use it:</strong> download the blank template, set phase weeks and weekly hours, then give each role an
          FTE share for each phase (0.5 is half of one person’s week). Multiply phase weeks × weekly hours × FTE to get phase
          hours. Keep customer time in its own total. The CSV files hold values only and do not recalculate.
        </p>
        <p>{PM_NOTE}</p>
      </div>

      <div className="grid gap-2 sm:max-w-md sm:grid-cols-2">
        <DownloadButton filename="presales-resource-loading-template.csv" content={loadingCsv('starter')} mimeType="text/csv;charset=utf-8" label="Download template (CSV)" onDownloaded={() => announce('Downloaded resource loading template')} />
        <DownloadButton filename="presales-resource-loading-synthetic-example.csv" content={loadingCsv('example', weekly)} mimeType="text/csv;charset=utf-8" label="Download example (CSV)" onDownloaded={() => announce('Downloaded resource loading example')} />
      </div>

      <h3 className="!text-lg">Completed synthetic example: base-case loading plan</h3>
      <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">
        Weekly hours per FTE (assumption)
        <input type="number" min={1} max={80} value={input} onChange={(e) => onInput(e.target.value)} className="w-20 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2 py-1 font-normal" />
      </label>
      {Number(input) !== weekly && <p role="alert" className="text-sm">Enter 1 to 80 hours. The figures below use {weekly}.</p>}
      <p className="text-sm">Phase hours = phase weeks × weekly hours ({weekly}) × FTE allocation. Phase durations and allocations are synthetic.</p>

      <dl className="space-y-1 text-sm">
        {[
          ['Delivery team', 'your company’s core project team, who do most of the hands-on work.'],
          ['Shared specialist', 'an expert from your company who works across several projects and gives this one part of their time.'],
          ['Customer', 'the client’s own people, who make decisions, give approvals and give feedback.'],
        ].map(([term, meaning]) => (
          <div key={term}>
            <dt className="inline font-semibold">{term}:</dt> <dd className="inline">{meaning}</dd>
          </div>
        ))}
      </dl>

      <p className="prose-width text-sm">
        This example assumes your company provides the Customer Success / Adoption Lead. The Practice roles table allows either
        side, so if the customer provides this role, move its hours to customer time.
      </p>

      <TableBox
        stack
        label="Effort totals by phase"
        head={['Phase', 'Weeks', 'Delivery team hours', 'Shared specialist hours', 'Vendor total hours', 'Customer-provided hours']}
        rows={[
          ...PHASES.map((phase, i) => {
            const [delivery, shared, customer] = PROVIDERS.map((by) => phaseHours(i, weekly, by));
            return [phase.name, phase.weeks, delivery, shared, delivery + shared, customer];
          }),
          [<strong>All phases</strong>, PHASES.reduce((sum, p) => sum + p.weeks, 0), t.delivery, t.shared, <strong>{t.vendor}</strong>, t.customer],
        ]}
      />
      <p className="text-sm">
        Customer-provided hours are shown as dependencies. They are not part of the vendor total, and a missing customer owner or
        approval can stop a phase.
      </p>

      {PHASES.map((phase, i) => (
        <Disclosure key={phase.name} title={`${phase.name}: ${phase.weeks} weeks (synthetic), by role`}>
          <TableBox
            stack
            label={`${phase.name} loading by role`}
            head={['Role', 'Provided by', 'FTE', 'Hours', 'Main task or decision', 'Could change if']}
            rows={LOADING_ROLES.map((r) => {
              const [fte, task, dependency] = r.cells[i];
              return [r.role, r.by, fte, hoursFor(phase.weeks, weekly, fte), task, dependency];
            })}
          />
        </Disclosure>
      ))}

      <p className="prose-width text-sm">
        These hours are not a price or a build range. Use the{' '}
        <Link to={{ hash: 'business-case-estimate' }} className="link">Business-case and estimation worksheet</Link> for
        commercial scenarios. Keep Azure consumption separate from services effort, and estimate usage with the{' '}
        <Link to="/resources/calculator/" className="link">cost-per-task calculator</Link>. Role names follow the{' '}
        <Link to="/practice/#operating-model" className="link">Practice roles table</Link>; the business or domain consultant,
        FinOps analyst and pilot users are added for this example.
      </p>

      <h3 className="!text-lg">We are paying for an FDE. Why pay for other roles?</h3>
      <p className="prose-width text-sm">
        An FDE’s work overlaps with other roles but does not replace them all. The FDE leads and covers what one person safely can.
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li><strong>Time:</strong> one person cannot supply all the hours a build needs.</li>
        <li><strong>Independent checks:</strong> the builder should not be the only one approving security or release.</li>
        <li><strong>Depth:</strong> hard security, data or cloud problems can still need a specialist.</li>
        <li><strong>Customer decisions:</strong> only your own people can grant data access, accept business risk and approve the release.</li>
      </ul>
      <p className="prose-width text-sm">
        Do not pay twice for the same task: each added role should show what it does and for how many hours. A small prototype with
        sample data may need only one or two people.
      </p>

      <h3 className="!text-lg">Review after discovery</h3>
      <p className="text-sm">Revise the staffing plan when any of these facts change:</p>
      <ul className="list-disc space-y-1 pl-5 text-sm">
        <li><strong>Real data access:</strong> refused, delayed or wider than assumed.</li>
        <li><strong>Integration complexity:</strong> more systems, or identity that cannot be reused.</li>
        <li><strong>Security approval:</strong> new controls, findings or a later date.</li>
        <li><strong>Customer availability:</strong> owners or agents cannot give the planned time.</li>
        <li><strong>Expected usage:</strong> volume or pilot size differs from the assumption.</li>
        <li><strong>Support ownership:</strong> who runs the service after launch changes or is still open.</li>
      </ul>
      <p className="prose-width text-sm">
        The Delivery Manager and FDE Lead revise the plan. The Solution Architect, Security Architect and the customer’s
        Business Product Owner review it before any delivery commitment.
      </p>
    </div>
  );
}
