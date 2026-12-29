import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import type { StackLens, StageId } from '../../types/roadmap';
import { PRO_BADGE } from '../../data/azure';
import { PracticeCard } from '../azure/AzureLens';
import { STAGES, focusStages } from '../../data/stages';
import { STAGE_PRACTICE } from '../../data/stagePath';
import { useFocusTrap } from '../../hooks/useKeyboardShortcuts';

interface DiagnosticModalProps {
  result: Record<StageId, number> | null;
  answers: Record<string, boolean>;
  onAnswer: (id: string, yes: boolean) => void;
  onClose: () => void;
  onSave: (scores: Record<StageId, number>) => void;
  onOpenStage: (stageId: StageId) => void;
  stackLens: StackLens;
}

const QUESTIONS: Record<StageId, string[]> = {
  hear: [
    'Have you written a one-page outcome spec that a client sponsor signed off?',
    'Have you turned operator interviews into acceptance cases?',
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
    'Has a client team operated your system without you?',
  ],
};

const STAGE_IDS = Object.keys(QUESTIONS) as StageId[];
/** Answers are saved by position, so rewording a question keeps them. */
const answerId = (stage: StageId, index: number) => `${stage}-${index + 1}`;
const ANSWER_IDS = STAGE_IDS.flatMap((id) => QUESTIONS[id].map((_, i) => answerId(id, i)));
const TOTAL_QUESTIONS = ANSWER_IDS.length;

/** Scores stay on the 1-5 scale of fde_map_state_v1: 1 = no "yes", 5 = all "yes". */
function toScores(answers: Record<string, boolean>): Record<StageId, number> {
  return Object.fromEntries(
    STAGE_IDS.map((id) => {
      const yes = QUESTIONS[id].filter((_, i) => answers[answerId(id, i)]).length;
      return [id, 1 + Math.round((4 * yes) / QUESTIONS[id].length)];
    })
  ) as Record<StageId, number>;
}

export function DiagnosticModal({ result, answers, onAnswer, onClose, onSave, onOpenStage, stackLens }: DiagnosticModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useFocusTrap(true, containerRef, onClose);

  const answered = ANSWER_IDS.filter((id) => id in answers).length;
  const lowest = result ? Math.min(...STAGE_IDS.map((id) => result[id])) : 0;
  const focus = result ? focusStages(result) : [];
  const first = focus[0] ?? STAGES[0];
  const tied = focus.slice(1);

  const handleSubmit = () => {
    // The result must be on the page before it can be scrolled to.
    flushSync(() => onSave(toScores(answers)));
    resultRef.current?.scrollIntoView({ block: 'center' });
  };

  const open = (stageId: StageId) => {
    onClose();
    onOpenStage(stageId);
  };

  return (
    <div className="dialog-backdrop items-center">
      <div
        ref={containerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-title"
        className="dialog max-w-xl p-5"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">60-second self-check</p>
            <h2 id="diagnostic-title" className="mt-2 text-xl font-bold text-[var(--text-primary)]">
              Find your suggested focus
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Answer yes only for things you have actually done. This is a prompt for reflection, not an assessment.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close self-check modal"
            className="btn btn-secondary btn-sm icon-btn"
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
              <h3 className="text-[var(--accent)]">
                {stage.number}. {stage.name}
              </h3>
              {QUESTIONS[stage.id].map((question, i) => (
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
                        aria-pressed={answers[answerId(stage.id, i)] === value}
                        onClick={() => onAnswer(answerId(stage.id, i), value)}
                        className={`btn btn-sm ${answers[answerId(stage.id, i)] === value ? 'btn-primary' : 'btn-secondary'}`}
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
            ref={resultRef}
            role="status"
            className="mt-4 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-4"
          >
            <div className="text-sm font-semibold">
              Suggested focus
            </div>
            <p className="mt-1 text-sm text-[var(--text-primary)]">
              {focus.length === 0
                ? 'No clear bottleneck. Next: run the loop on a new workflow, starting with discovery.'
                : `Start with Stage ${first.number}: ${first.name}. ${tied.length ? `${focus.length} stages share your lowest score, ${lowest}/5, and this one comes first.` : `It has your lowest score, ${lowest}/5.`}`}
            </p>
            <button type="button" onClick={() => open(first.id)} className="btn btn-primary btn-sm mt-3">
              Open {first.name}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            {tied.length > 0 && (
              <p className="mt-2 flex flex-wrap items-center gap-x-4 text-sm">
                After that:
                {tied.map((stage) => (
                  <button key={stage.id} type="button" onClick={() => open(stage.id)} className="link min-h-11 cursor-pointer">{stage.name}</button>
                ))}
              </p>
            )}
            <p className="mt-3 text-sm">
              Then <Link to={`/path/assess/?item=comp-${STAGE_PRACTICE[first.id].competencies[0]}`} onClick={onClose} className="link">rate the skills behind {first.name}</Link>.
            </p>
          </div>
        )}

        <div className="mt-5 flex flex-wrap items-center justify-end gap-2">
          <span className="mr-auto text-xs text-[var(--text-secondary)]">
            {answered}/{TOTAL_QUESTIONS} answered
          </span>
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary btn-sm"
          >
            Close
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={answered < TOTAL_QUESTIONS}
            className="btn btn-primary btn-sm"
          >
            Show suggested focus
          </button>
        </div>
      </div>
    </div>
  );
}
