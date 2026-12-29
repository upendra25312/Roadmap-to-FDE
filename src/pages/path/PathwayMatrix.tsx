import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { usePathState } from '../../hooks/usePathState';
import { COMPETENCIES, PATHWAYS, need, type Competency, type LearningStage, type Need } from '../../data/path/model';
import { emptyPath } from '../../lib/path';

const PATHS = PATHWAYS.filter((p) => !p.adjacent);
const NAMES: Record<string, [short: string, full: string]> = {
  application: ['App', 'Application'], ai: ['AI', 'AI'], data: ['Data', 'Data'], cloud: ['Cloud', 'Cloud'], domain: ['Domain', 'Industry domain'],
};

/** What every pathway treats the same way is listed once, so the table holds only the differences. */
const sameForAll = (c: Competency, wanted: Need) => PATHS.every((p) => need(p, c.id).label === wanted);
const SHARED: [label: string, items: Competency[]][] = [
  ['Every pathway needs', COMPETENCIES.filter((c) => sameForAll(c, 'Essential'))],
  ['Every pathway recommends', COMPETENCIES.filter((c) => sameForAll(c, 'Recommended'))],
];
const DIFFERENT = COMPETENCIES.filter((c) => !sameForAll(c, 'Essential') && !sameForAll(c, 'Recommended'));

const GROUPS: [label: string, stages: LearningStage[]][] = [
  ['Building the solution', ['Foundations', 'Application engineering', 'AI engineering', 'Agentic AI']],
  ['Making it production-ready', ['Enterprise integration', 'Production']],
  ['With the customer', ['Customer delivery']],
];

const KEY: [Need, string][] = [
  ['Essential', ' (work independently)'],
  ['Baseline', ' (essential, with guidance)'],
  ['Recommended', ''],
  ['Not listed', ''],
];

function Mark({ value }: { value: Need }) {
  return (
    <span className="inline-flex h-4 w-4 items-center justify-center align-middle">
      {value === 'Essential' ? <span aria-hidden="true" className="h-4 w-4 rounded-full [background:var(--grad)]" />
        : value === 'Baseline' ? <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
        : value === 'Recommended' ? <span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-2 border-[var(--text-secondary)] opacity-75" />
          : <span aria-hidden="true" className="muted">–</span>}
      <span className="sr-only">{value}</span>
    </span>
  );
}

/** The pathway picked on Assess and plan, or null when there are no answers yet (or they were reset). */
function useSavedPathway() {
  const { state } = usePathState();
  return JSON.stringify(state) === JSON.stringify(emptyPath()) ? null : state.pathway;
}

export function PathwayMatrix() {
  const chosen = useSavedPathway();
  const tint = (id: string) => (id === chosen ? 'bg-[var(--accent-soft)]' : '');
  return (
    <div className="space-y-3">
      {SHARED.filter(([, items]) => items.length).map(([label, items]) => (
        <div key={label} className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold">{label}:</span>
          <ul aria-label={label} className="contents">
            {items.map((c) => <li key={c.id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1">{c.name}</li>)}
          </ul>
        </div>
      ))}

      <p className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {KEY.map(([value, meaning]) => (
          <span key={value} className="inline-flex items-center gap-2"><span aria-hidden="true"><Mark value={value} /></span>{value}{meaning}</span>
        ))}
      </p>

      <div role="region" aria-label="Competencies by pathway" tabIndex={0} className="relative cursor-auto overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <thead className="sticky top-0 z-10 bg-[var(--bg-surface)]">
            <tr className="border-b border-[var(--border-subtle)]">
              <th scope="col" className="px-1.5 py-2 align-bottom font-semibold sm:px-3">Where they differ</th>
              {PATHS.map((p) => (
                <th key={p.id} scope="col" className={`px-0.5 py-1 text-center align-bottom font-semibold sm:px-2 ${tint(p.id)}`}>
                  <Link to={{ search: `?item=path-${p.id}` }} className="link inline-flex min-h-11 items-end justify-center px-1">
                    <span className="sm:hidden">{NAMES[p.id][0]}</span>
                    <span className="hidden sm:inline">{NAMES[p.id][1]}</span>
                    <span className="sr-only">, {p.name}: read more</span>
                  </Link>
                  {p.id === chosen && <span className="block text-xs font-normal">Yours</span>}
                </th>
              ))}
            </tr>
          </thead>
          {GROUPS.map(([label, stages]) => (
            <Fragment key={label}>
              <tbody className="[&>tr:nth-child(odd)]:bg-[var(--bg-canvas)]">
                <tr>
                  <th colSpan={PATHS.length + 1} scope="colgroup" className="border-y border-[var(--border-subtle)] bg-[var(--accent-soft)] px-1.5 py-1.5 font-semibold text-[var(--accent)] sm:px-3">{label}</th>
                </tr>
                {DIFFERENT.filter((c) => stages.includes(c.stage)).map((c) => (
                  <tr key={c.id} className="border-b border-[var(--border-subtle)] last:border-0 hover:bg-[var(--accent-soft)]">
                    <th scope="row" className="px-1.5 py-2 font-medium sm:px-3">{c.name}</th>
                    {PATHS.map((p) => <td key={p.id} className={`px-0.5 py-2 text-center sm:px-2 ${tint(p.id)}`}><Mark value={need(p, c.id).label} /></td>)}
                  </tr>
                ))}
              </tbody>
            </Fragment>
          ))}
        </table>
      </div>
      <p className="prose-width text-sm"><strong>Employers add their own requirements</strong>, such as a cloud, a framework, a sector or travel. <Link to="/path/jobs/" className="link">See six example postings</Link></p>
      <p><Link to="/path/assess/" className="btn btn-secondary btn-sm">Rate yourself on these</Link></p>
    </div>
  );
}
