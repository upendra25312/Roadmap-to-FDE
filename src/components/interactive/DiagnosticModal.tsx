import { useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { StageId } from '../../types/roadmap';
import { STAGES } from '../../data/stages';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { Badge } from '../ui/Primitives';

interface DiagnosticModalProps {
  isOpen: boolean;
  savedScores: Record<StageId, number> | null;
  onClose: () => void;
  onSave: (scores: Record<StageId, number>) => void;
  onOpenStage: (stageId: StageId) => void;
}

const QUESTIONS: { stageId: StageId; prompt: string }[] = [
  { stageId: 'hear', prompt: 'I can run sponsor + operator discovery and lock a 1-page outcome spec with 20 acceptance cases.' },
  { stageId: 'prototype', prompt: 'I can build a working slice on messy client data in days and compute cost-per-task.' },
  { stageId: 'build', prompt: 'I can wire index-time ACLs, typed MCP tools with HITL gates, and CI-blocking unhappy-path tests.' },
  { stageId: 'ship', prompt: 'I can prove quality with golden-set evals, OWASP 2026 red-teaming, and CI release gates.' },
  { stageId: 'run', prompt: 'I can run live business dashboards, write post-incident eval notes, and hand over to client ops.' },
];

export function DiagnosticModal({
  isOpen,
  savedScores,
  onClose,
  onSave,
  onOpenStage,
}: DiagnosticModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scores, setScores] = useState<Record<StageId, number>>(
    savedScores ?? { hear: 3, prototype: 3, build: 2, ship: 2, run: 2 }
  );
  const [submitted, setSubmitted] = useState(Boolean(savedScores));

  useFocusTrap(isOpen, containerRef, onClose);

  if (!isOpen) return null;

  const lowestEntry = (Object.entries(scores) as [StageId, number][]).sort(
    (a, b) => a[1] - b[1]
  )[0];
  const bottleneckStage = STAGES.find((s) => s.id === lowestEntry[0]) ?? STAGES[0];

  const handleSubmit = () => {
    onSave(scores);
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 px-4 backdrop-blur-xs">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-title"
        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <Badge tone="accent">60-SECOND SELF-CHECK</Badge>
            <h2 id="diagnostic-title" className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              Find Your Last-Mile Bottleneck
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Rate your current confidence from 1 (Needs work) to 5 (Production-ready).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close self-check modal"
            className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-3">
          {QUESTIONS.map((q, idx) => (
            <div
              key={q.stageId}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[var(--accent)]">
                  0{idx + 1} · {q.stageId.toUpperCase()}
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--text-primary)]">
                  {scores[q.stageId]} / 5
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">{q.prompt}</p>
              <input
                type="range"
                min={1}
                max={5}
                value={scores[q.stageId]}
                aria-label={`Confidence for ${q.stageId}`}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setScores((prev) => ({ ...prev, [q.stageId]: val }));
                }}
                className="mt-2 w-full accent-[var(--accent)]"
              />
            </div>
          ))}
        </div>

        {submitted && (
          <div className="mt-4 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4">
            <div className="font-mono text-xs font-semibold uppercase text-[var(--accent)]">
              Recommended Next Focus
            </div>
            <p className="mt-1 text-sm text-[var(--text-primary)]">
              Your primary bottleneck is{' '}
              <strong>
                Stage {bottleneckStage.number}: {bottleneckStage.name}
              </strong>{' '}
              ({lowestEntry[1]}/5). {bottleneckStage.tagline}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenStage(bottleneckStage.id);
              }}
              className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--text-on-accent)]"
            >
              Open {bottleneckStage.name} Playbook
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--text-on-accent)]"
          >
            {submitted ? 'Update Result' : 'Save & Reveal Bottleneck'}
          </button>
        </div>
      </div>
    </div>
  );
}
