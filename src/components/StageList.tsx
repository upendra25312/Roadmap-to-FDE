import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useApp } from '../context/app';
import { STAGES, stagePath } from '../data/stages';

export function StageList() {
  const { state } = useApp();
  return (
    <ol className="space-y-3">
      {STAGES.map((stage) => {
        const total = stage.proofOfWork.length + stage.starterLabs.length;
        const done =
          stage.proofOfWork.filter((p) => state.completedProofIds.includes(p.id)).length +
          stage.starterLabs.filter((l) => state.completedLabIds.includes(l.id)).length;
        return (
          <li key={stage.id}>
            <Link
              to={stagePath(stage.id)}
              data-stage-id={stage.id}
              data-stage-status={done === 0 ? 'planned' : done === total ? 'done' : 'in-progress'}
              className="card flex items-center gap-4 hover:border-[var(--accent)]"
            >
              <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-semibold text-[var(--accent)]">
                {stage.number}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold">{stage.name}</span>
                <span className="muted block">{stage.summary}</span>
                {done > 0 && (
                  <span className="muted block text-sm">
                    {done} of {total} checklist items done
                  </span>
                )}
              </span>
              <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--accent)]" />
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
