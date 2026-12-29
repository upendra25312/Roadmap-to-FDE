import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import { useSeenOnce } from '../hooks/useSeenOnce';

export interface FlowStep {
  icon: LucideIcon;
  label: string;
  detail?: ReactNode;
  /** Makes the whole tile a link. */
  to?: string;
  /** A step to look at twice. */
  warn?: boolean;
}

/** Steps joined by arrows: a row on wide screens, a column on phones. Each lights up once, in order, when reached. */
export function Flow({ steps, headings = false, label }: { steps: FlowStep[]; headings?: boolean; label?: string }) {
  const [ref, play] = useSeenOnce<HTMLOListElement>();
  const Label = headings ? 'h3' : 'span';
  return (
    <ol ref={ref} aria-label={label} className={`flex flex-col gap-5 md:flex-row md:gap-6 ${play ? 'seq' : ''}`}>
      {steps.map(({ icon: Glyph, label: name, detail, to, warn }, index) => (
        <li
          key={name}
          data-seq
          style={{ '--delay': `${index * 0.35}s` } as CSSProperties}
          className={`relative flex flex-1 items-center gap-3 rounded-xl border-2 bg-[var(--bg-surface)] p-2 sm:p-3 md:min-w-0 md:flex-col md:text-center ${warn ? 'border-[var(--status-warn)]' : 'border-[var(--border-subtle)]'} ${to ? 'hover:border-[var(--accent)]' : ''}`}
        >
          <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center tile-icon sm:h-12 sm:w-12">
            <Glyph className="h-6 w-6" />
          </span>
          <div className="min-w-0 text-sm [overflow-wrap:anywhere]">
            <Label className="block !text-base font-semibold">{to ? <Link to={to} className="after:absolute after:inset-0 after:rounded-xl hover:underline">{name}</Link> : name}</Label>
            {detail && <div className="muted">{detail}</div>}
          </div>
          {index < steps.length - 1 && <ArrowRight aria-hidden="true" className="muted absolute -bottom-5 left-1/2 h-4 w-4 rotate-90 md:-right-5 md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:rotate-0" />}
        </li>
      ))}
    </ol>
  );
}
