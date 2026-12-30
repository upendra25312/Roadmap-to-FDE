import { useEffect, useRef, type ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { PageHeader } from '../../components/ui/Primitives';

const PATH_PAGES = [
  { to: '/path/', label: 'Overview' },
  { to: '/path/assess/', label: 'Assess and plan' },
  { to: '/path/roles/', label: 'Your current role' },
  { to: '/path/projects/', label: 'Projects and evidence' },
  { to: '/path/credentials/', label: 'Certifications' },
  { to: '/path/jobs/', label: 'Job postings' },
  { to: '/path/interviews/', label: 'Interview practice' },
  { to: '/path/break-in/', label: 'Break into FDE' },
];

export function PathLayout({ title, lead, children }: { title: string; lead: ReactNode; children: ReactNode }) {
  return (
    <div className="space-y-8">
      <PageHeader title={title} lead={lead} />
      <nav aria-label="Your path pages" className="flex flex-wrap gap-2">
        {PATH_PAGES.map((p) => (
          <NavLink key={p.to} to={p.to} end className={({ isActive }) => `btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}>
            {p.label}
          </NavLink>
        ))}
      </nav>
      {children}
    </div>
  );
}

/** A wide table that scrolls inside its own box, reachable by keyboard. */
/* `stack` turns each row into a labelled card on phones. The roles keep it a table once CSS changes its display. */
export function TableBox({ label, head, rows, stack }: { label: string; head: string[]; rows: ReactNode[][]; stack?: boolean }) {
  return (
    <div role="region" aria-label={label} tabIndex={0} className="relative cursor-auto overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]">
      <table role="table" className={`w-full border-collapse text-left text-xs sm:text-sm${stack ? ' stack-table' : ''}`}>
        <thead>
          <tr role="row">{head.map((h) => <th key={h} role="columnheader" scope="col" className="border-b border-[var(--border-subtle)] px-1.5 py-2 sm:px-3 align-bottom font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} role="row" className="border-b border-[var(--border-subtle)] last:border-0">
              {row.map((cell, k) => (k === 0
                ? <th key={k} role="rowheader" scope="row" className="px-1.5 py-2 sm:px-3 align-top font-medium">{cell}</th>
                : <td key={k} role="cell" data-label={head[k]} className="px-1.5 py-2 sm:px-3 align-top">{cell}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A collapsed entry that search can open: its id matches ?item=. */
export function Entry({
  id,
  title,
  note,
  defaultOpen = false,
  openCommand,
  children,
}: {
  id: string;
  title: string;
  note?: ReactNode;
  defaultOpen?: boolean;
  openCommand?: { open: boolean; seq: number } | null;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (defaultOpen && ref.current) ref.current.open = true;
  }, [defaultOpen]);
  useEffect(() => {
    if (openCommand && ref.current) ref.current.open = openCommand.open;
  }, [openCommand]);

  return (
    <details ref={ref} data-item-id={id} tabIndex={-1} className="card scroll-mt-20 !p-0">
      <summary className="px-4 py-3">
        <span className="font-semibold">{title}</span>
        {/* The space keeps a screen reader from running the two together. */}
        {note && ' '}
        {note && <span className="muted ml-1 text-sm">{note}</span>}
      </summary>
      <div className="space-y-3 border-t border-[var(--border-subtle)] px-4 py-3 text-sm">{children}</div>
    </details>
  );
}

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid gap-x-4 gap-y-2 sm:grid-cols-[11rem_1fr]">
      {items.map(([term, value]) => (
        <div key={term} className="contents">
          <dt className="font-semibold">{term}</dt>
          <dd className="muted">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
