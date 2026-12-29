import { Link } from 'react-router-dom';
import { useApp } from '../../context/app';
import { STAGE_GATES, TOTAL_HOURS, buildId, explainId } from '../../data/readiness';
import { STAGES, stagePath } from '../../data/stages';
import { Visual } from './parts';

function Ring({ done, total }: { done: number; total: number }) {
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true" className="h-9 w-9 shrink-0 -rotate-90">
      <circle cx="18" cy="18" r="15" fill="none" stroke="var(--border-subtle)" strokeWidth="4" />
      <circle cx="18" cy="18" r="15" fill="none" stroke="var(--accent)" strokeWidth="4" pathLength="100" strokeDasharray={`${(done / total) * 100} 100`} />
    </svg>
  );
}

/** Reads and writes the same ticks as the stage pages and My progress. */
export function ProgressOverview() {
  const { state, toggleQualityCheck } = useApp();
  const ticked = new Set(state.qualityChecks ?? []);
  const rows = STAGES.map((stage) => {
    const ids = [buildId(stage.id), explainId(stage.id)];
    const done = stage.proofOfWork.filter((p) => state.completedProofIds.includes(p.id)).length + ids.filter((id) => ticked.has(id)).length;
    return { stage, done, total: stage.proofOfWork.length + ids.length };
  });
  const done = rows.reduce((sum, r) => sum + r.done, 0);
  const total = rows.reduce((sum, r) => sum + r.total, 0);

  return (
    <Visual id="progress" title="Roadmap at a glance" why="An outcome you can show beats pages you have read. Ticks stay in this browser.">
      <p aria-live="polite" data-testid="overview-count"><strong>{done} of {total} ticked</strong> (deliverables, build tasks and checkpoints; practice exercises are counted in My progress). About {TOTAL_HOURS} hours of reading and build tasks in all.</p>
      <ul className="space-y-2">
        {rows.map(({ stage, done: stageDone, total: stageTotal }) => {
          const gate = STAGE_GATES[stage.id];
          return (
            <li key={stage.id}>
              <details className="rounded-lg border border-[var(--border-subtle)] px-3">
                <summary className="flex min-h-12 cursor-pointer items-center gap-3 py-1">
                  <Ring done={stageDone} total={stageTotal} />
                  <span><strong>{stage.number}. {stage.name}</strong> <span className="muted">about {gate.hours} hours · {stageDone} of {stageTotal}</span></span>
                </summary>
                <div className="space-y-1 pb-3">
                  {([[buildId(stage.id), 'Build it', gate.build], [explainId(stage.id), '✓ Checkpoint', gate.explain]] as const).map(([id, label, text]) => (
                    <label key={id} className="flex min-h-11 cursor-pointer items-center gap-3">
                      <input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={ticked.has(id)} onChange={() => toggleQualityCheck(id)} />
                      <span><strong>{label}:</strong> {text}</span>
                    </label>
                  ))}
                  <p><Link to={{ pathname: stagePath(stage.id), hash: 'deliverables' }} className="link inline-block py-1">Tick the {stage.name} deliverables</Link></p>
                </div>
              </details>
            </li>
          );
        })}
      </ul>
    </Visual>
  );
}
