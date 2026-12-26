import type { StackLens } from '../types/roadmap';
import { FURTHER_WATCHING } from '../data/azure';
import { PracticeCard } from '../components/azure/AzureLens';
import { useState } from 'react';
import { useItemFocus } from '../hooks/useItemFocus';
import { AlertTriangle, CheckCircle2, HelpCircle } from 'lucide-react';
import {
  AIR_CANADA_DISCOVERY_QUESTIONS,
  FAILURE_CASE_STUDIES,
  FAILURE_QUIZ,
  KLARNA_MONDAY_METRICS,
} from '../data/failures';
import { Badge, Card, SourceLinks } from '../components/ui/Primitives';

export function FailuresPage({ stackLens }: { stackLens: StackLens }) {
  useItemFocus();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Badge tone="risk">CASE STUDIES</Badge>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          Why AI Projects Die in the Last Mile
        </h1>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)] sm:text-base">
          Neither Air Canada nor Klarna failed because the underlying language model was too weak. Both failed on policy boundaries, escalation design, and operational metrics.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-2">
        {FAILURE_CASE_STUDIES.map((cs) => (
          <div key={cs.id} data-item-id={`cs-${cs.id}`} tabIndex={-1} className="flex flex-col rounded-xl">
          <Card className="flex flex-1 flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge tone="warn">{cs.dateLabel}</Badge>
              </div>
              <h2 className="text-xl font-bold text-[var(--text-primary)]">{cs.title}</h2>
              <p className="font-mono text-xs text-[var(--accent)]">{cs.subtitle}</p>

              <div className="space-y-2 text-sm text-[var(--text-secondary)]">
                <p>
                  <strong className="text-[var(--text-primary)]">What Happened:</strong> {cs.whatHappened}
                </p>
                <p>
                  <strong className="text-[var(--text-primary)]">Root Cause:</strong> {cs.rootCause}
                </p>
                <p>
                  <strong className="text-[var(--text-primary)]">Outcome:</strong> {cs.outcome}
                </p>
              </div>

              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3.5">
                <div className="font-mono text-xs uppercase text-[var(--accent)]">FDE Takeaways</div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm text-[var(--text-primary)]">
                  {cs.keyTakeaways.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
              <p className="mb-1">Source: {cs.citation}</p>
              <SourceLinks links={cs.links} />
            </div>
          </Card>
          </div>
        ))}
      </div>

      {stackLens === 'azure' && (
        <Card className="space-y-2">
          <h2 className="text-base font-bold text-[var(--text-primary)]">Further Watching</h2>
          <PracticeCard link={FURTHER_WATCHING} />
        </Card>
      )}

      {/* Discovery & Monday Metrics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-[var(--status-warn)]" />
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              The 3 Air Canada Discovery Questions (Ask in Week 1)
            </h2>
          </div>
          <ol className="space-y-3">
            {AIR_CANADA_DISCOVERY_QUESTIONS.map((q, i) => (
              <li
                key={q}
                className="flex gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3 text-sm text-[var(--text-primary)]"
              >
                <span className="font-mono text-xs font-bold text-[var(--accent)]">0{i + 1}</span>
                <span>{q}</span>
              </li>
            ))}
          </ol>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--status-info)]" />
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Klarna Monday Operational Metrics (Track in RUN)
            </h2>
          </div>
          <div className="space-y-2.5">
            {KLARNA_MONDAY_METRICS.map((m) => (
              <div
                key={m.metric}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">{m.metric}</span>
                  <Badge tone="info">{m.target}</Badge>
                </div>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">{m.whyItMatters}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Interactive Scenario Quiz */}
      <Card className="space-y-5">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-4 w-4 text-[var(--accent)]" />
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            What Would You Change? (Interactive Scenario Check)
          </h2>
        </div>

        <div className="space-y-4">
          {FAILURE_QUIZ.map((q, idx) => {
            const chosen = answers[q.id];
            const answered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-4 space-y-3"
              >
                <div className="font-mono text-xs text-[var(--accent)]">
                  SCENARIO 0{idx + 1} · STAGE: {q.stageId.toUpperCase()}
                </div>
                <p className="text-sm font-medium text-[var(--text-primary)]">{q.scenario}</p>
                <div className="grid gap-2">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]';
                    if (answered && isSelected && isCorrect) {
                      cls = 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]';
                    } else if (answered && isSelected && !isCorrect) {
                      cls = 'border-[var(--status-risk)] bg-[var(--status-risk)]/15 text-[var(--text-primary)]';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`rounded-lg border px-3.5 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <p className="text-sm text-[var(--status-info)]">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
export default FailuresPage;
