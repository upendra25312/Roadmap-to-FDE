import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, CircleAlert, CircleCheck, RotateCcw } from 'lucide-react';
import { useApp } from '../context/app';
import { STAGES, stagePath } from '../data/stages';

const End = ({ icon: Icon, title, text }: { icon: typeof CircleAlert; title: string; text: string }) => (
  <div className="flex items-center gap-3 rounded-xl border-2 border-dashed border-[var(--border-strong)] px-4 py-3">
    <Icon aria-hidden="true" className="h-6 w-6 shrink-0 text-[var(--accent)]" />
    <p>
      <span className="block font-semibold">{title}</span>
      <span className="muted text-sm">{text}</span>
    </p>
  </div>
);

const Down = () => <ArrowDown aria-hidden="true" className="mx-auto h-5 w-5 text-[var(--accent)]" />;

/** The bridge from a customer problem to a system in use: down on phones, across on wide screens. */
export function StageList() {
  const { state } = useApp();
  return (
    <figure aria-label="From customer problem to a system in daily use, in five stages" className="space-y-2">
      <End icon={CircleAlert} title="Customer problem" text="Slow work and messy data" />
      <Down />
      <ol className="flex flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-1">
        {STAGES.map((stage, i) => {
          const total = stage.proofOfWork.length + stage.starterLabs.length;
          const done =
            stage.proofOfWork.filter((p) => state.completedProofIds.includes(p.id)).length +
            stage.starterLabs.filter((l) => state.completedLabIds.includes(l.id)).length;
          return (
            <Fragment key={stage.id}>
              {i > 0 && (
                <li aria-hidden="true" className="flex items-center justify-center text-[var(--accent)]">
                  <ArrowDown className="h-5 w-5 lg:hidden" />
                  <ArrowRight className="hidden h-4 w-4 lg:block" />
                </li>
              )}
              <li className="min-w-0 lg:flex-1">
                <Link
                  to={stagePath(stage.id)}
                  data-stage-id={stage.id}
                  data-stage-status={done === 0 ? 'planned' : done === total ? 'done' : 'in-progress'}
                  className="card flex h-full flex-col gap-2 !p-3 hover:border-[var(--accent)]"
                >
                  <span className="flex items-center gap-2">
                    <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-sm font-semibold text-[var(--accent)]">
                      {stage.number}
                    </span>
                    <span className="text-lg font-semibold">{stage.name}</span>
                  </span>
                  <span className="muted text-sm">{stage.summary}</span>
                  <span className="mt-auto block text-sm">
                    <span className="muted block text-xs">First deliverable</span>
                    {stage.proofOfWork[0].title}
                  </span>
                  {done > 0 && (
                    <span className="muted block text-xs">
                      {done} of {total} checklist items done
                    </span>
                  )}
                </Link>
              </li>
            </Fragment>
          );
        })}
      </ol>
      <Down />
      <End icon={CircleCheck} title="System in daily use" text="The customer’s team runs it" />
      <figcaption className="muted flex items-center gap-2 text-sm">
        <RotateCcw aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--accent)]" />
        Lessons from operating it go back to the product team.
      </figcaption>
    </figure>
  );
}
