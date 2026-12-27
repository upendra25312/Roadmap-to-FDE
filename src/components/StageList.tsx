import { useRef, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, ChevronDown, ChevronRight, CircleAlert, CircleCheck, FileText, FlaskConical, Hammer, Rocket, RotateCcw, Search } from 'lucide-react';
import { useApp } from '../context/app';
import { STAGES, stagePath } from '../data/stages';
import { useRoadmapAnimation } from '../hooks/useRoadmapAnimation';
import type { StageId } from '../types/roadmap';

const ICONS: Record<StageId, typeof Search> = { hear: Search, prototype: FlaskConical, build: Hammer, ship: Rocket, run: Activity };

const step = (n: number) => ({ '--step': n }) as CSSProperties;

/** A downward piece of the path, with its arrowhead. */
const Down = ({ className = '', at }: { className?: string; at?: number }) => (
  <div
    aria-hidden="true"
    data-step={at === undefined ? undefined : true}
    style={at === undefined ? undefined : step(at)}
    className={`flex flex-col items-center ${className}`}
  >
    <span className="rail h-4 w-0.5" />
    <ChevronDown className="-mt-2 h-4 w-4 text-[var(--accent)]" />
  </div>
);

const End = ({ icon: Icon, title, text, tone }: { icon: typeof CircleAlert; title: string; text: string; tone: 'warn' | 'info' }) => (
  <div
    className={`lit flex w-fit items-center gap-3 rounded-xl border-2 bg-[var(--bg-surface)] px-4 py-3 ${
      tone === 'warn' ? 'border-[var(--status-warn)]' : 'border-[var(--status-info)]'
    }`}
  >
    <Icon aria-hidden="true" className={`h-6 w-6 shrink-0 ${tone === 'warn' ? 'text-[var(--status-warn)]' : 'text-[var(--status-info)]'}`} />
    <p>
      <span className="block font-semibold">{title}</span>
      <span className="muted text-sm">{text}</span>
    </p>
  </div>
);

/** One fifth of the row on wide screens, so a connector lands on the first or last marker. */
const COLUMN = 'lg:w-1/5';

/** The bridge from a customer problem to a system in use: down on phones, across on wide screens. */
export function StageList() {
  const { state } = useApp();
  const ref = useRef<HTMLElement>(null);
  useRoadmapAnimation(ref);
  return (
    <figure ref={ref} data-anim="idle" aria-label="From customer problem to a system in daily use, in five stages">
      <div className="flex justify-center lg:justify-start">
        <End icon={CircleAlert} title="Customer problem" text="Slow work and messy data" tone="warn" />
      </div>
      <Down at={0} className={`py-1 ${COLUMN}`} />
      <ol className="flex flex-col lg:flex-row lg:items-stretch">
        {STAGES.map((stage, i) => {
          const total = stage.proofOfWork.length + stage.starterLabs.length;
          const done =
            stage.proofOfWork.filter((p) => state.completedProofIds.includes(p.id)).length +
            stage.starterLabs.filter((l) => state.completedLabIds.includes(l.id)).length;
          const Icon = ICONS[stage.id];
          const first = i === 0;
          const last = i === STAGES.length - 1;
          return (
            <li key={stage.id} data-step style={step(i)} className="relative flex min-w-0 flex-col lg:flex-1">
              {!first && <Down className="lg:hidden" />}
              {/* The line runs from the first marker to the last, behind the markers and above the cards. */}
              <span aria-hidden="true" className={`rail rail-x absolute top-[0.9375rem] hidden h-0.5 lg:block ${first ? 'left-1/2' : 'left-0'} ${last ? 'right-1/2' : 'right-0'}`} />
              {!last && <ChevronRight aria-hidden="true" className="absolute right-0 top-2 z-10 hidden h-4 w-4 text-[var(--accent)] lg:block" />}
              <Link
                to={stagePath(stage.id)}
                data-stage-id={stage.id}
                data-stage-status={done === 0 ? 'planned' : done === total ? 'done' : 'in-progress'}
                className="group relative flex flex-1 flex-col items-center rounded-xl lg:gap-2 lg:px-1.5"
              >
                <span aria-hidden="true" className="lit relative z-10 -mb-4 flex h-8 w-8 shrink-0 lg:mb-0 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-surface)] text-sm font-semibold text-[var(--accent)]">
                  {stage.number}
                </span>
                <span className="lift lit card flex w-full flex-1 flex-col gap-1 !p-3 !pt-5 group-hover:border-[var(--accent)] lg:gap-2 lg:!pt-3">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-lg font-semibold">{stage.name}</span>
                    <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                  </span>
                  <span className="muted text-sm">{stage.tagline}</span>
                  <span className="mt-auto flex gap-1.5 rounded-md bg-[var(--bg-elevated)] p-2 text-sm">
                    <FileText aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span className="min-w-0">
                      <span className="muted text-xs lg:block">First deliverable<span className="lg:hidden">: </span></span>
                      {stage.proofOfWork[0].title}
                    </span>
                  </span>
                  {done > 0 && (
                    <span className="muted block text-xs">
                      {done} of {total} checklist items done
                    </span>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
      <Down at={4.5} className={`py-1 lg:ml-auto ${COLUMN}`} />
      <div className="flex flex-col items-center gap-2 lg:flex-row-reverse">
        <div data-step style={step(5)}>
          <End icon={CircleCheck} title="System in daily use" text="The customer’s team runs it" tone="info" />
        </div>
        <div aria-hidden="true" data-step style={step(6)} className="flex flex-col items-center gap-2 lg:flex-row-reverse">
          <span className="flex flex-col items-center text-[var(--accent)] lg:flex-row-reverse">
            <span className="h-4 border-l-2 border-dashed border-[var(--accent)] lg:h-0 lg:w-12 lg:border-l-0 lg:border-t-2" />
            <ChevronDown className="-mt-2 h-4 w-4 lg:hidden" />
            <ArrowLeft className="-mr-1 hidden h-4 w-4 lg:block" />
          </span>
          <span className="lit rounded-full border border-dashed border-[var(--border-strong)] px-3 py-1 text-sm font-semibold">Product team</span>
        </div>
      </div>
      <figcaption className="muted mt-2 flex items-center justify-center gap-2 text-sm lg:justify-end">
        <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--accent)]" />
        Lessons from operating it go back to the product team.
      </figcaption>
    </figure>
  );
}
