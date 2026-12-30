import { ArrowDownUp } from 'lucide-react';

const TOP = { name: 'Executive and business leadership', does: 'Strategy, investment, priorities, outcomes' };
const MIDDLE = [
  { name: 'AI Center of Excellence', does: 'Standards, governance, enablement, reusable patterns, talent' },
  { name: 'FDE and delivery teams', does: 'Discovery, solutioning, engineering, evaluation, production hardening' },
  { name: 'AI platform teams', does: 'Shared platforms, identity, automation, observability, operations' },
];
const BOTTOM = { name: 'Business and product teams', does: 'Workflow ownership, adoption, value' };

const box = ({ name, does }: { name: string; does: string }) => (
  <li key={name} className="rounded-xl border-2 border-[var(--accent)] bg-[var(--bg-surface)] p-3 text-center text-sm">
    <strong className="block">{name}</strong>
    <span className="muted">{does}</span>
  </li>
);

const loop = (label: string) => (
  <p className="flex items-center justify-center gap-2 text-center text-sm text-[var(--accent)]">
    <ArrowDownUp aria-hidden="true" className="h-4 w-4 shrink-0" />
    {label}
  </p>
);

export function PracticeOperatingDiagram() {
  return (
    <figure className="card space-y-3 !p-4" aria-label="AI operating model">
      <ul className="grid">{box(TOP)}</ul>
      {loop('Priorities go down. Outcomes come back.')}
      <ul className="grid gap-3 md:grid-cols-3">{MIDDLE.map(box)}</ul>
      {loop('Working software goes down. Feedback comes back.')}
      <ul className="grid">{box(BOTTOM)}</ul>
      <p className="rounded-lg bg-[var(--accent-soft)] p-2 text-center text-sm">
        <strong>Across all of them:</strong> security, architecture, data governance, product feedback
      </p>
      <figcaption className="muted text-xs">
        An illustrative model informed by Microsoft’s Cloud Adoption Framework, not an official Microsoft FDE structure.
      </figcaption>
    </figure>
  );
}
