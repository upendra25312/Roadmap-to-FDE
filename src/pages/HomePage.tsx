import { useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { StackLens, StageId } from '../types/roadmap';
import { Badge } from '../components/ui/Primitives';
import { IcebergExplorer } from '../components/interactive/IcebergExplorer';
import { SpineMap } from '../components/interactive/SpineMap';
import { StakeholderDiagram } from '../components/interactive/StakeholderDiagram';
import { ThreadsMatrix } from '../components/interactive/ThreadsMatrix';
import { AzureGotchasCard } from '../components/azure/AzureLens';
import { useItemFocus } from '../hooks/useItemFocus';

interface HomePageProps {
  stackLens: StackLens;
  completedProofIds: string[];
  completedLabIds: string[];
  onOpenStage: (stageId: StageId) => void;
  onOpenDiagnostic: () => void;
}

export function HomePage({
  stackLens,
  completedProofIds,
  completedLabIds,
  onOpenStage,
  onOpenDiagnostic,
}: HomePageProps) {
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [highlightedStages, setHighlightedStages] = useState<StageId[]>([]);
  useItemFocus();

  return (
    <div className="space-y-12">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-10 sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="dot-grid-bg pointer-events-none absolute inset-0 opacity-45"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[var(--accent)] opacity-10 blur-3xl"
        />

        <div className="relative max-w-3xl space-y-5">
          <Badge tone="accent">FORWARD DEPLOYED ENGINEER FIELD GUIDE</Badge>

          <h1 className="text-3xl font-bold leading-tight text-[var(--text-primary)] sm:text-5xl">
            Same models. Same APIs.{' '}
            <span className="text-[var(--accent)]">Projects die in the last mile.</span>
          </h1>

          <p className="max-w-[68ch] text-base text-[var(--text-secondary)] sm:text-lg">
            An FDE sits with the client, finds the real problem, ships a working AI system into
            their environment, and stays accountable until it runs without them.
          </p>

          <div className="flex flex-wrap gap-2">
            <Badge tone="neutral">Close to the problem</Badge>
            <Badge tone="neutral">Inside their systems</Badge>
            <Badge tone="neutral">Owns the outcome</Badge>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenDiagnostic}
              className="light-beam-btn inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--text-on-accent)] hover:opacity-90"
            >
              <Sparkles className="h-4 w-4" />
              Take 60-Second Self-Check
            </button>
            <button
              type="button"
              onClick={() => onOpenStage('hear')}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              Explore Stage 1: Hear
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <IcebergExplorer />

      <SpineMap
        stackLens={stackLens}
        completedProofIds={completedProofIds}
        completedLabIds={completedLabIds}
        highlightedStageIds={highlightedStages}
        onOpenStage={onOpenStage}
      />

      {stackLens === 'azure' && <AzureGotchasCard />}

      <StakeholderDiagram />

      <ThreadsMatrix
        selectedThreadId={selectedThreadId}
        onSelectThread={(threadId, stages) => {
          setSelectedThreadId(threadId);
          setHighlightedStages(stages);
        }}
      />
    </div>
  );
}
export default HomePage;
