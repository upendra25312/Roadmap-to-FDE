import { useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { StackLens, StageId } from '../../types/roadmap';
import { PRO_BADGE } from '../../data/azure';
import { PracticeCard } from '../azure/AzureLens';
import { STAGES } from '../../data/stages';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';
import { Badge } from '../ui/Primitives';

interface DiagnosticModalProps {
  savedScores: Record<StageId, number> | null;
  onClose: () => void;
  onSave: (scores: Record<StageId, number>) => void;
  onOpenStage: (stageId: StageId) => void;
  stackLens: StackLens;
}

const QUESTIONS: Record<StageId, string[]> = {
  hear: [
    'Have you written a one-page outcome spec that a client sponsor signed off?',
    'Have you turned operator interviews into 20 acceptance cases?',
  ],
  prototype: [
    'Have you built a working slice on real, messy client data within a week?',
    'Have you calculated a cost-per-task that includes human escalation?',
  ],
  build: [
    'Have you enforced document-level permissions before retrieval?',
    'Have you put a human approval gate in front of a tool that writes data?',
    'Have your tests covered timeouts, rate limits and malformed output?',
  ],
  ship: [
    'Have you shipped a CI eval gate that blocked a release?',
    'Have you red-teamed a system against the OWASP LLM Top 10?',
  ],
  run: [
    'Have you reviewed a live quality dashboard with a business owner?',
    'Have you turned a production incident into a new regression case?',
    'Has a client team run your system without you?',
  ],
};

const STAGE_IDS = Object.keys(QUESTIONS) as StageId[];
const TOTAL_QUESTIONS = STAGE_IDS.reduce((n, id) => n + QUESTIONS[id].length, 0);

/** Scores stay on the 1-5 scale of fde_map_state_v1: 1 = no "yes", 5 = all "yes". */
function toScores(answers: Record<string, boolean>): Record<StageId, number> {
  return Object.fromEntries(
    STAGE_IDS.map((id) => {
      const yes = QUESTIONS[id].filter((q) => answers[q]).length;
      return [id, 1 + Math.round((4 * yes) / QUESTIONS[id].length)];
    })
  ) as Record<StageId, number>;
}

export function DiagnosticModal({ savedScores, onClose, onSave, onOpenStage, stackLens }: DiagnosticModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [result, setResult] = useState(savedScores);

  useFocusTrap(true, containerRef, onClose);

  const answered = Object.keys(answers).length;
  const lowest = result ? Math.min(...STAGE_IDS.map((id) => result[id])) : 0;
  const clear = lowest >= 5;
  const focusStages = result ? STAGES.filter((s) => result[s.id] === lowest) : [];

  const handleSubmit = () => {
    const scores = toScores(answers);
    onSave(scores);
    setResult(scores);
  };

  const open = (stageId: StageId) => {
    onClose();
    onOpenStage(stageId);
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
              Find Your Suggested Focus
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Answer yes only for things you have actually done. This is a prompt for reflection, not an assessment.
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

        {stackLens === 'azure' && (
          <div data-testid="pro-badge-note" className="mt-4 rounded-xl border border-[var(--border-subtle)] p-3">
            <PracticeCard link={PRO_BADGE} />
          </div>
        )}

        <div className="mt-5 space-y-3">
          {STAGES.map((stage) => (
            <div
              key={stage.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3"
            >
              <div className="font-mono text-xs text-[var(--accent)]">
                {stage.number} · {stage.name.toUpperCase()}
              </div>
              {QUESTIONS[stage.id].map((question) => (
                <div
                  key={question}
                  role="group"
                  aria-label={question}
                  className="mt-2 flex items-center justify-between gap-3"
                >
                  <p className="text-sm text-[var(--text-primary)]">{question}</p>
                  <div className="flex shrink-0 gap-1">
                    {[true, false].map((value) => (
                      <button
                        key={String(value)}
                        type="button"
                        aria-pressed={answers[question] === value}
                        onClick={() => setAnswers((prev) => ({ ...prev, [question]: value }))}
                        className={`rounded-md border px-2.5 py-1 text-xs font-medium ${
                          answers[question] === value
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--text-on-accent)]'
                            : 'border-[var(--border-strong)] text-[var(--text-secondary)]'
                        }`}
                      >
                        {value ? 'Yes' : 'No'}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {result && (
          <div
            role="status"
            className="mt-4 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4"
          >
            <div className="font-mono text-xs font-semibold uppercase text-[var(--accent)]">
              Suggested Focus
            </div>
            <p className="mt-1 text-sm text-[var(--text-primary)]">
              {clear
                ? 'No clear bottleneck. Next: run the loop on a new workflow, starting with discovery.'
                : `Lowest score ${lowest}/5: ${focusStages
                    .map((s) => `Stage ${s.number}: ${s.name}`)
                    .join(', ')}.`}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {(clear ? STAGES.slice(0, 1) : focusStages).map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => open(stage.id)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--text-on-accent)]"
                >
                  Open {stage.name} Playbook
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <span className="mr-auto text-xs text-[var(--text-secondary)]">
            {answered}/{TOTAL_QUESTIONS} answered
          </span>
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
            disabled={answered < TOTAL_QUESTIONS}
            className="rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-[var(--text-on-accent)] disabled:opacity-50"
          >
            Show Suggested Focus
          </button>
        </div>
      </div>
    </div>
  );
}
