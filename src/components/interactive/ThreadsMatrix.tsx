import type { StageId } from '../../types/roadmap';
import { Badge, Card } from '../ui/Primitives';

interface ThreadDef {
  id: string;
  name: string;
  startStage: StageId;
  stages: StageId[];
  summary: string;
}

const THREADS: ThreadDef[] = [
  {
    id: 'evals',
    name: 'Evals & Quality Gates',
    startStage: 'hear',
    stages: ['hear', 'prototype', 'build', 'ship', 'run'],
    summary: '20 acceptance cases in HEAR -> CI release gate in SHIP -> regression suite in RUN.',
  },
  {
    id: 'security',
    name: 'Access & Security (Week 1 Upgrade)',
    startStage: 'hear',
    stages: ['hear', 'prototype', 'build', 'ship', 'run'],
    summary: 'Week-1 intake & forbidden promises in HEAR -> index-time ACLs in BUILD -> OWASP 2026 red-team in SHIP.',
  },
  {
    id: 'cost',
    name: 'Cost & Unit Economics',
    startStage: 'prototype',
    stages: ['prototype', 'build', 'ship', 'run'],
    summary: 'First cost-per-task before model commitment in PROTOTYPE -> gateway quotas & volume alerts in RUN.',
  },
  {
    id: 'visibility',
    name: 'Client Visibility',
    startStage: 'hear',
    stages: ['hear', 'prototype', 'build', 'ship', 'run'],
    summary: 'Every stage ends with an inspectable artifact: spec, messy-data demo, design doc, scorecard, dashboard.',
  },
];

const STAGE_ORDER: StageId[] = ['hear', 'prototype', 'build', 'ship', 'run'];

export function ThreadsMatrix({
  selectedThreadId,
  onSelectThread,
}: {
  selectedThreadId: string | null;
  onSelectThread: (threadId: string | null, stages: StageId[]) => void;
}) {
  return (
    <Card className="space-y-4">
      <div>
        <Badge tone="warn">CROSS-CUTTING THREADS</Badge>
        <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
          Four Threads That Never Wait Until Launch Week
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Click a thread to highlight its active stages on the Execution Spine above.
        </p>
      </div>

      <div className="space-y-2.5">
        {THREADS.map((thread) => {
          const active = selectedThreadId === thread.id;
          return (
            <button
              key={thread.id}
              type="button"
              aria-pressed={active}
              onClick={() => onSelectThread(active ? null : thread.id, active ? [] : thread.stages)}
              className={`w-full rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 hover:border-[var(--border-strong)]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[var(--text-primary)]">
                  {thread.name}
                </span>
                <div className="flex items-center gap-1">
                  {STAGE_ORDER.map((st) => {
                    const included = thread.stages.includes(st);
                    return (
                      <span
                        key={st}
                        className={`rounded px-1.5 py-0.5 font-mono text-[10px] uppercase ${
                          included
                            ? 'bg-[var(--accent)] text-[var(--text-on-accent)] font-bold'
                            : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] opacity-45'
                        }`}
                      >
                        {st.slice(0, 3)}
                      </span>
                    );
                  })}
                </div>
              </div>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{thread.summary}</p>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
