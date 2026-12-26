import { ArrowRight, RotateCcw } from 'lucide-react';
import type { StackLens, StageId } from '../../types/roadmap';
import { STAGES } from '../../data/stages';
import { TOOLS } from '../../data/tools';
import { Badge } from '../ui/Primitives';

interface SpineMapProps {
  stackLens: StackLens;
  completedProofIds: string[];
  completedLabIds: string[];
  highlightedStageIds?: StageId[];
  onOpenStage: (stageId: StageId) => void;
}

export function SpineMap({
  stackLens,
  completedProofIds,
  completedLabIds,
  highlightedStageIds,
  onOpenStage,
}: SpineMapProps) {
  return (
    <section aria-labelledby="spine-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <Badge tone="accent">5-STAGE LIFECYCLE</Badge>
          <h2 id="spine-heading" className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
            The FDE Execution Spine
          </h2>
        </div>
        <p className="text-xs text-[var(--text-secondary)]">
          Click any stage to open its Playbook, Proof of Work, Traps, Tools &amp; Templates.
        </p>
      </div>

      <div className="grid gap-3 lg:grid-cols-5">
        {STAGES.map((stage, idx) => {
          const powDone = stage.proofOfWork.filter((p) => completedProofIds.includes(p.id)).length;
          const labDone = stage.starterLabs.filter((l) => completedLabIds.includes(l.id)).length;
          const totalDone = powDone + labDone;
          const primaryTool = TOOLS.find((t) => t.stageIds.includes(stage.id) && t.priority === 'learn-first');
          const highlighted = highlightedStageIds?.includes(stage.id);

          return (
            <div key={stage.id} className="relative flex flex-col">
              <button
                type="button"
                onClick={() => onOpenStage(stage.id)}
                className={`group flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                  highlighted
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent)]">
                      {stage.number}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-secondary)]">
                      {totalDone}/6
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {stage.name}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">{stage.tagline}</p>
                </div>

                <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full bg-[var(--accent)] transition-all"
                      style={{ width: `${(totalDone / 6) * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                    <span>{powDone}/3 Proof</span>
                    <span className="truncate font-mono text-[var(--text-primary)]">
                      {primaryTool
                        ? stackLens === 'azure'
                          ? primaryTool.azureEquivalent.split('/')[0].trim()
                          : primaryTool.name
                        : ''}
                    </span>
                  </div>
                </div>
              </button>

              {idx < STAGES.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="mx-auto my-1 h-4 w-4 rotate-90 text-[var(--text-secondary)] lg:hidden"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/50 px-4 py-2 text-xs text-[var(--text-secondary)]">
        <RotateCcw className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>
          <strong className="text-[var(--text-primary)]">RUN -&gt; HEAR Loop:</strong> Once it runs autonomously, the next operational problem arrives and Stage 01 restarts.
        </span>
      </div>
    </section>
  );
}
