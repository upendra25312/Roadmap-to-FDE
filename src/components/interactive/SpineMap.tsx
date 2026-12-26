import { CheckCircle2, RotateCcw } from 'lucide-react';
import type { StackLens, StageId } from '../../types/roadmap';
import { STAGES, TOTAL_CHECKPOINTS } from '../../data/stages';
import { TOOLS } from '../../data/tools';
import { Badge } from '../ui/Primitives';

interface SpineMapProps {
  stackLens: StackLens;
  completedProofIds: string[];
  completedLabIds: string[];
  highlightedStageIds?: StageId[];
  onOpenStage: (stageId: StageId) => void;
}

const STATUS_LABELS = { planned: 'Not started', 'in-progress': 'In progress', done: 'Done' } as const;

export function SpineMap({
  stackLens,
  completedProofIds,
  completedLabIds,
  highlightedStageIds,
  onOpenStage,
}: SpineMapProps) {
  const totalCompleted = completedProofIds.length + completedLabIds.length;
  const overallPct = Math.round((totalCompleted / TOTAL_CHECKPOINTS) * 100);

  return (
    <section aria-labelledby="spine-heading" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <Badge tone="accent">5-STAGE LIFECYCLE</Badge>
          <h2 id="spine-heading" className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
            The FDE Execution Spine
          </h2>
        </div>
        <div className="flex items-center gap-3 text-xs text-[var(--text-secondary)]">
          <span className="font-mono tabular-nums text-[var(--accent)]">
            {overallPct}% Complete ({totalCompleted}/{TOTAL_CHECKPOINTS})
          </span>
          <span className="hidden sm:inline">· Click any stage to open Playbook &amp; Labs</span>
        </div>
      </div>

      {/* Desktop Horizontal Roadmap Rail */}
      <div className="relative hidden pt-2 md:block">
        <div
          aria-hidden="true"
          className="absolute left-8 right-8 top-6 h-1 overflow-hidden rounded-full bg-[var(--bg-elevated)]"
        >
          <div
            data-testid="roadmap-rail-fill"
            data-progress-pct={overallPct}
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${overallPct}%` }}
          />
        </div>
        <div className="relative grid grid-cols-5 gap-3">
          {STAGES.map((stage) => {
            const powDone = stage.proofOfWork.filter((p) => completedProofIds.includes(p.id)).length;
            const labDone = stage.starterLabs.filter((l) => completedLabIds.includes(l.id)).length;
            const doneCount = powDone + labDone;
            const status = doneCount === 6 ? 'done' : doneCount > 0 ? 'in-progress' : 'planned';
            return (
              <div key={stage.id} className="flex flex-col items-center">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-xs font-bold transition-colors ${
                    status === 'done'
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--text-on-accent)]'
                      : status === 'in-progress'
                      ? 'border-[var(--accent)] bg-[var(--bg-canvas)] text-[var(--accent)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {stage.number}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Stage Cards: Vertical left-rail on mobile, 5-column grid on desktop */}
      <div className="relative grid gap-3 pl-5 md:grid-cols-5 md:pl-0">
        {/* Mobile vertical rail */}
        <div
          aria-hidden="true"
          className="absolute bottom-4 left-1.5 top-4 w-0.5 bg-[var(--border-strong)] md:hidden"
        />

        {STAGES.map((stage) => {
          const powDone = stage.proofOfWork.filter((p) => completedProofIds.includes(p.id)).length;
          const labDone = stage.starterLabs.filter((l) => completedLabIds.includes(l.id)).length;
          const totalDone = powDone + labDone;
          const status = totalDone === 6 ? 'done' : totalDone > 0 ? 'in-progress' : 'planned';
          const primaryTool = TOOLS.find(
            (t) => t.stageIds.includes(stage.id) && t.priority === 'learn-first'
          );
          const highlighted = highlightedStageIds?.includes(stage.id);

          return (
            <div key={stage.id} className="relative flex min-w-0 flex-col">
              <span
                aria-hidden="true"
                className={`absolute -left-5 top-5 h-3 w-3 rounded-full border-2 md:hidden ${
                  status === 'done'
                    ? 'border-[var(--accent)] bg-[var(--accent)]'
                    : status === 'in-progress'
                    ? 'border-[var(--accent)] bg-[var(--bg-canvas)]'
                    : 'border-[var(--border-strong)] bg-[var(--bg-canvas)]'
                }`}
              />

              <button
                type="button"
                data-stage-id={stage.id}
                data-stage-status={status}
                onClick={() => onOpenStage(stage.id)}
                className={`bento-card group flex h-full flex-col justify-between rounded-xl border p-4 text-left transition-colors ${
                  highlighted
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : status === 'done'
                    ? 'border-[var(--accent)]/60 bg-[var(--bg-surface)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--accent)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent)]">
                      {stage.number}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-[var(--text-secondary)]">
                      {status === 'done' && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                      )}
                      {totalDone}/6
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                      {stage.name}
                    </h3>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-xs ${
                        status === 'done'
                          ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                          : status === 'in-progress'
                          ? 'bg-[var(--status-info)]/15 text-[var(--status-info)]'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {STATUS_LABELS[status]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">{stage.tagline}</p>
                </div>

                <div className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full bg-[var(--accent)] transition-all"
                      style={{ width: `${(totalDone / 6) * 100}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="shrink-0 tabular-nums">{powDone}/3 Proof</span>
                    <span className="min-w-0 truncate font-mono text-[var(--text-primary)]">
                      {primaryTool
                        ? stackLens === 'azure'
                          ? primaryTool.azureEquivalent.split('/')[0].trim()
                          : primaryTool.name
                        : ''}
                    </span>
                  </div>
                </div>
              </button>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)]/50 px-4 py-2 text-xs text-[var(--text-secondary)]">
        <RotateCcw className="h-3.5 w-3.5 text-[var(--accent)]" />
        <span>
          <strong className="text-[var(--text-primary)]">RUN → HEAR Loop:</strong> Once it runs autonomously, the next operational problem arrives and Stage 01 restarts.
        </span>
      </div>
    </section>
  );
}
