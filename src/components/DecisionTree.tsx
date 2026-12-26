import { ArrowDown, ArrowRight, FileCheck2, UserRound } from 'lucide-react';
import { DECISION_STEPS } from '../example/thinSlice';

export function DecisionTree() {
  return (
    <figure aria-labelledby="tree-title" className="card space-y-3">
      <figcaption>
        <h3 id="tree-title">How a question is handled</h3>
        <p className="muted text-sm">Illustrative keyword-based sample; no AI model. If a check stops it, a person takes over.</p>
      </figcaption>
      <ol className="space-y-1">
        {DECISION_STEPS.map((step) => (
          <li key={step.question}>
            <div className="grid items-center gap-1 sm:grid-cols-[1fr_3.5rem_1fr] sm:gap-2">
              <p className="rounded-lg border border-[var(--border-strong)] px-3 py-2 text-sm font-medium">{step.question}</p>
              {step.exit && (
                <>
                  <span className="flex items-center gap-1 pl-3 text-sm sm:pl-0">
                    <strong>{step.exit.when}</strong>
                    <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-90 text-[var(--accent)] sm:rotate-0" />
                  </span>
                  <p className="flex items-center gap-2 rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-sm">
                    <UserRound aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--accent)]" />
                    <span>To a person: {step.exit.reason}</span>
                  </p>
                </>
              )}
            </div>
            <p className="flex items-center gap-1 py-1 pl-3 text-sm">
              <ArrowDown aria-hidden="true" className="h-4 w-4 text-[var(--accent)]" />
              {step.exit && <strong>{step.exit.when === 'Yes' ? 'No' : 'Yes'}</strong>}
            </p>
          </li>
        ))}
      </ol>
      <p className="flex items-center gap-2 rounded-lg border-2 border-[var(--accent)] px-3 py-2 text-sm font-semibold">
        <FileCheck2 aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--accent)]" />
        Draft with its source. A person still sends it.
      </p>
    </figure>
  );
}
