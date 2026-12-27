/** The short, visual layout for a stage page: one line and a picture first, detail under "Go deeper". */
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, Ban, Bug, Check, CircleHelp, ClipboardCheck, ClipboardList, Eye, FileSearch, FileText, FlaskConical, Gauge, Handshake, KeyRound, Layers, LifeBuoy, ListChecks, MousePointerClick, Network, RefreshCw, Rocket, Search, Send, Server, Share2, ShieldCheck, Signpost, Sparkles, Stamp, Ticket, TriangleAlert, Undo2, UserCheck, UserRound, Users, Wrench, X, type LucideIcon } from 'lucide-react';
import { Flow } from './Flow';
import { STAGE_LEARNING } from '../data/stageLearning';
import { EXAMPLE_BEATS } from '../data/stageExample';
import { useSeenOnce } from '../hooks/useSeenOnce';
import type { StageData, StageId } from '../types/roadmap';

export function More({ label = 'Go deeper', children }: { label?: string; children: ReactNode }) {
  return (
    <details className="text-sm">
      <summary className="link inline-block min-h-11 py-3 sm:min-h-0 sm:py-1">{label}</summary>
      <div className="muted space-y-2 pt-1">{children}</div>
    </details>
  );
}

/** When the nth part lights up, once its picture is on screen. */
const delay = (n: number) => ({ '--delay': `${n * 0.35}s` }) as CSSProperties;

/** Icons by position in each stage's data. */
const FLOW_ICONS: Record<StageId, LucideIcon[]> = {
  hear: [Ticket, Search, ShieldCheck, Send],
  prototype: [CircleHelp, FlaskConical, ClipboardList, Signpost],
  build: [UserRound, Server, FileSearch, Sparkles, UserCheck],
  ship: [ListChecks, Eye, Stamp, Rocket, Undo2],
  run: [Gauge, Search, Wrench, Share2],
};
const ACTION_ICONS: Record<StageId, LucideIcon[]> = {
  hear: [Users, Eye, FileText, ShieldCheck],
  prototype: [TriangleAlert, Layers, MousePointerClick, FileText],
  build: [Network, KeyRound, LifeBuoy, Rocket],
  ship: [ClipboardList, Ban, Bug, Undo2],
  run: [Gauge, ListChecks, RefreshCw, Handshake],
};
const PRODUCT_ICONS = [FileText, ListChecks, ClipboardCheck];

export function ProductIcon({ index, className }: { index: number; className: string }) {
  const Glyph = PRODUCT_ICONS[index];
  return <Glyph aria-hidden="true" className={`shrink-0 text-[var(--accent)] ${className}`} />;
}

function Icon({ icon: Glyph }: { icon: LucideIcon }) {
  return (
    <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)] sm:h-12 sm:w-12">
      <Glyph className="h-6 w-6" />
    </span>
  );
}

export function BriefFlow({ id }: { id: StageId }) {
  const model = STAGE_LEARNING[id];
  return (
    <figure className="card space-y-3 !p-3 sm:!p-5" aria-labelledby="stage-visual-title">
      <h3 id="stage-visual-title">{model.visualTitle}</h3>
      <Flow
        steps={model.steps.map((step, index) => {
          // Discover's example names search as the step to measure first.
          const suspect = id === 'hear' && index === 1;
          return {
            icon: FLOW_ICONS[id][index],
            label: step.label,
            warn: suspect,
            detail: <>{step.detail}{suspect && <span className="mt-1 block font-semibold text-[var(--status-warn)]">Suspected bottleneck: measure it</span>}</>,
          };
        })}
      />
      <figcaption className="muted text-sm">{model.visualNote}</figcaption>
    </figure>
  );
}

export function BriefActions({ id, actions }: { id: StageId; actions: StageData['actions'] }) {
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {actions.map((action, index) => (
        <li key={action.title} className="card flex gap-3 !p-3 sm:flex-col sm:!p-4">
          <Icon icon={ACTION_ICONS[id][index]} />
          <div>
            <p className="font-semibold">{index + 1}. {action.title}</p>
            <More label="How">
              <p>{action.detail}</p>
            </More>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function BriefExample({ id }: { id: StageId }) {
  const beat = EXAMPLE_BEATS[id];
  const [ref, play] = useSeenOnce<HTMLDListElement>();
  return (
    <>
      <dl ref={ref} className={`grid gap-6 md:grid-cols-3 ${play ? 'seq' : ''}`}>
        {([['Problem', beat.problem], ['Decision', beat.decision], ['Next', beat.next]] as const).map(([term, text], index) => (
          <div key={term} data-seq style={delay(index)} className="card relative !p-4">
            <dt className="text-sm font-semibold text-[var(--accent)]">{term}</dt>
            <dd>{text}</dd>
            {index < 2 && <ArrowRight aria-hidden="true" className="muted absolute -bottom-5 left-1/2 h-4 w-4 rotate-90 md:-right-5 md:bottom-auto md:left-auto md:top-1/2 md:rotate-0" />}
          </div>
        ))}
      </dl>
      <More>
        <p><strong>Constraint:</strong> {beat.constraint}</p>
        <p><strong>Evidence:</strong> {beat.evidence}</p>
      </More>
    </>
  );
}

export function BriefDone({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-3">
      {items.map((item) => (
        <li key={item} className="card flex gap-3 !p-4">
          <Check aria-hidden="true" className="h-6 w-6 shrink-0 text-[var(--status-info)]" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function BriefMistakes({ traps }: { traps: StageData['traps'] }) {
  return (
    <ul className="space-y-3">
      {traps.map((trap) => (
        <li key={trap.id} className="card space-y-2 !p-4">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="flex gap-3">
              <X aria-hidden="true" className="h-6 w-6 shrink-0 text-[var(--status-risk)]" />
              <h3 className="!text-base"><span className="sr-only">Mistake: </span>{trap.trap}</h3>
            </div>
            <p className="flex gap-3">
              <Check aria-hidden="true" className="h-6 w-6 shrink-0 text-[var(--status-info)]" />
              <span><span className="sr-only">Instead: </span>{trap.doInstead}</span>
            </p>
          </div>
          <p className="muted text-sm"><strong>Otherwise:</strong> {trap.consequence}</p>
        </li>
      ))}
    </ul>
  );
}
