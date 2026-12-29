import type { ReactNode } from 'react';

/** One visual: heading, why it matters, then the interactive part. */
export function Visual({ id, title, why, children }: { id: string; title: string; why: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="space-y-3">
      <h2 id={`${id}-h`}>{title}</h2>
      <p className="muted prose-width text-sm"><strong>Why it matters:</strong> {why}</p>
      <div className="card space-y-4 text-sm">{children}</div>
    </section>
  );
}

export function Choice<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly (readonly [T, string])[]; onChange: (value: T) => void }) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="font-semibold">{label}:</span>
      {options.map(([id, name]) => (
        <button key={id} type="button" aria-pressed={value === id} className={`btn btn-sm ${value === id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onChange(id)}>{name}</button>
      ))}
    </div>
  );
}
