import { useState } from 'react';
import { Camera, Megaphone, ShieldCheck, TrendingDown, TriangleAlert, Users, Bot } from 'lucide-react';
import { Flow, type FlowStep } from '../components/Flow';
import { PracticeCard } from '../components/azure/AzureLens';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { PageHeader, SourceLinks } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { FURTHER_WATCHING } from '../data/azure';
import { AIR_CANADA_DISCOVERY_QUESTIONS, FAILURE_CASE_STUDIES, FAILURE_QUIZ, KLARNA_MONDAY_METRICS } from '../data/failures';
import { stageById } from '../data/stages';
import { useItemFocus } from '../hooks/useItemFocus';

/** Each case in three steps: what happened, what went wrong, what we would do. */
const STRIPS: Record<string, FlowStep[]> = {
  'air-canada': [
    { icon: Megaphone, label: 'Promised', detail: 'The chatbot described a discount that could be claimed later.' },
    { icon: TriangleAlert, label: 'Contradicted', detail: 'The written policy said otherwise, and nothing caught it.', warn: true },
    { icon: ShieldCheck, label: 'Control', detail: 'Check commitments and route exceptions to a person.' },
  ],
  'rite-aid': [
    { icon: Camera, label: 'Flagged', detail: 'Facial recognition alerted staff to suspected shoplifters.' },
    { icon: TriangleAlert, label: 'False matches', detail: 'The FTC alleged thousands of false positives.', warn: true },
    { icon: ShieldCheck, label: 'Control', detail: 'Test accuracy, check inputs and let people reject alerts.' },
  ],
  klarna: [
    { icon: Bot, label: 'Expanded', detail: 'AI customer service grew in 2024.' },
    { icon: TrendingDown, label: 'Quality', detail: 'The AI-focused approach was reported to give lower quality.', warn: true },
    { icon: Users, label: 'Rebalanced', detail: 'Human support was added back alongside AI.' },
  ],
};

export default function LessonsPage() {
  const azure = useApp().state.stackLens === 'azure';
  useItemFocus();
  const [answers, setAnswers] = useState<Record<string, number>>({});

  return (
    <div className="space-y-12">
      <PageHeader title="Lessons from deployments" lead="Three public cases. What was reported, what we make of it, and what we would do are kept separate." />

      <div className="space-y-6">
        {FAILURE_CASE_STUDIES.map((cs) => (
          <article key={cs.id} data-item-id={`cs-${cs.id}`} tabIndex={-1} className="card space-y-4">
            <div>
              <h2>{cs.title}</h2>
              <p className="muted text-sm">{cs.dateLabel}</p>
            </div>
            {STRIPS[cs.id] && <Flow label={`${cs.title} in three steps`} steps={STRIPS[cs.id]} />}
            <div>
              <h3>Reported facts</h3>
              <p className="prose-width">{cs.whatHappened} {cs.outcome}</p>
            </div>
            <div>
              <h3>Our interpretation</h3>
              <p className="prose-width">{cs.rootCause}</p>
            </div>
            <div>
              <h3>Recommended controls</h3>
              <ul className="list-disc space-y-1 pl-5">{cs.keyTakeaways.map((k) => <li key={k}>{k}</li>)}</ul>
            </div>
            <div className="border-t border-[var(--border-subtle)] pt-3">
              <p className="muted text-sm">Source: {cs.citation}</p>
              <SourceLinks links={cs.links} />
            </div>
          </article>
        ))}
      </div>

      <section aria-labelledby="ask-h" className="space-y-3">
        <h2 id="ask-h">Three questions to ask in the first week</h2>
        <ol className="list-decimal space-y-2 pl-5">{AIR_CANADA_DISCOVERY_QUESTIONS.map((q) => <li key={q} className="prose-width">{q}</li>)}</ol>
      </section>

      <section aria-labelledby="metrics-h" className="space-y-3">
        <h2 id="metrics-h">Measures to review weekly</h2>
        <p className="muted text-sm">Targets are examples. Set yours from your own baseline and risk.</p>
        <dl className="space-y-3">
          {KLARNA_MONDAY_METRICS.map((m) => (
            <div key={m.metric}>
              <dt className="font-semibold">{m.metric} <span className="muted font-normal">· {m.target}</span></dt>
              <dd className="muted">{m.whyItMatters}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="quiz-h" className="space-y-4">
        <h2 id="quiz-h">What would you change?</h2>
        {FAILURE_QUIZ.map((q, idx) => {
          const chosen = answers[q.id];
          return (
            <fieldset key={q.id} className="card space-y-2">
              <legend className="sr-only">Scenario {idx + 1}</legend>
              <p className="muted text-sm">Scenario {idx + 1} · {stageById(q.stageId).name}</p>
              <p className="font-medium">{q.scenario}</p>
              <div className="grid gap-2">
                {q.options.map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={chosen === i}
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: i }))}
                    className={`btn btn-secondary !justify-start text-left !font-medium ${chosen === i ? '!border-[var(--accent)] !bg-[var(--accent-soft)]' : ''}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {chosen !== undefined && (
                <p role="status" className="text-sm"><strong>{chosen === q.correctIndex ? 'Yes.' : 'Not quite.'}</strong> {q.explanation}</p>
              )}
            </fieldset>
          );
        })}
      </section>

      <ExamplesToggle />
      {azure && (
        <section aria-labelledby="watch-h" className="card space-y-2">
          <h2 id="watch-h">Further watching</h2>
          <PracticeCard link={FURTHER_WATCHING} />
        </section>
      )}
    </div>
  );
}
