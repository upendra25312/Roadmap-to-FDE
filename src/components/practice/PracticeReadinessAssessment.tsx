import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { MATURITY_DIMENSIONS } from '../../data/practice';
import { ANSWER_LABELS, MINIMUM_ANSWERED, computeReadiness, sanitizeReadiness, type ReadinessAnswer } from '../../lib/practice';
import { Badge, DownloadButton } from '../ui/Primitives';

// The earlier self-check's answers stay under its own key; nothing here reads or removes them.
const STORAGE_KEY = 'fde_enterprise_readiness_v1';

type Answers = Record<string, ReadinessAnswer>;

function load(): Answers {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
    const saved = raw ? sanitizeReadiness(JSON.parse(raw)) : null;
    if (saved) return saved;
  } catch {
    // Blocked storage or bad JSON: start empty.
  }
  // Keep what could not be read, because the next save replaces it.
  try {
    if (raw) window.localStorage.setItem(`${STORAGE_KEY}_unreadable`, raw);
  } catch {
    // Storage is blocked.
  }
  return {};
}

export function PracticeReadinessAssessment() {
  const [answers, setAnswers] = useState(load);
  const [saveFailed, setSaveFailed] = useState(false);

  // Another tab saved or reset: show its answers, so the next save here keeps them.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY || event.key === null) setAnswers(load());
    };
    window.addEventListener('storage', onStorage);
    setAnswers(load()); // a save may have landed between the first read and this listener
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Saved on change only, so opening the page never writes anything.
  const save = (next: Answers) => {
    setAnswers(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers: next }));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true); // storage is full or blocked
    }
  };

  const reset = () => {
    setAnswers({});
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore.
    }
  };

  const result = computeReadiness(MATURITY_DIMENSIONS, answers);
  const started = result.answered + result.unsure > 0;
  const status = result.classified
    ? `${result.band} · ${result.scorePct}%`
    : `Incomplete — answer at least ${MINIMUM_ANSWERED} questions across all ${MATURITY_DIMENSIONS.length} areas to classify readiness`;

  const summary = [
    '# Enterprise AI Readiness Summary',
    'An educational self-check. Not an official Microsoft assessment, compliance audit or production certification.',
    '',
    `- Result: ${status}`,
    ...(result.capReason ? [`- Band capped: ${result.capReason}`] : []),
    `- Answered ${result.answered} of ${result.total}; not sure ${result.unsure}`,
    '',
    '## Areas',
    ...result.dimensions.map((d) => `- ${d.name}: ${d.scorePct === null ? 'Insufficient data' : `${d.scorePct}%`}`),
    ...(result.criticalRisks.length ? ['', '## Critical risks', ...result.criticalRisks.map((r) => `- ${r.text} (${r.answer})`)] : []),
    ...(result.nextActions.length ? ['', '## Next actions', ...result.nextActions.map((a, i) => `${i + 1}. ${a.text}`)] : []),
  ].join('\n');

  return (
    <div id="readiness" tabIndex={-1} className="card space-y-4 scroll-mt-24">
      <p className="muted text-sm">
        16 statements, two in each of 8 areas. An educational self-check, not an official Microsoft assessment, compliance
        audit or production certification. Answers stay in this browser.
      </p>

      {saveFailed && (
        <p role="alert" className="text-sm text-[var(--status-warn)]">
          Your answers could not be saved in this browser. Use Export summary to keep them.
        </p>
      )}

      <div className="space-y-3" data-questions>
        {MATURITY_DIMENSIONS.map((dim, i) => (
          <fieldset key={dim.id} className="min-w-0 space-y-2 rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
            <legend className="px-1 font-semibold">{dim.name}</legend>
            <p className="muted text-xs">
              {result.dimensions[i].scorePct === null ? 'Insufficient data' : `${result.dimensions[i].scorePct}%`}
            </p>
            {dim.questions.map((q) => (
              <div key={q.id} className="grid gap-1 sm:grid-cols-[1fr_minmax(0,16rem)] sm:items-center sm:gap-3">
                <label htmlFor={`q-${q.id}`}>
                  {q.text} {q.critical && <Badge tone="warn">Critical</Badge>}
                </label>
                <select
                  id={`q-${q.id}`}
                  className="field w-full"
                  value={String(answers[q.id] ?? '')}
                  onChange={(e) => {
                    const rest = { ...answers };
                    delete rest[q.id];
                    const v = e.target.value;
                    save(v === '' ? rest : { ...rest, [q.id]: v === 'unsure' ? v : (Number(v) as 0 | 1 | 2 | 3) });
                  }}
                >
                  <option value="">Choose an answer</option>
                  {ANSWER_LABELS.map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </fieldset>
        ))}
      </div>

      <div role="status" className="space-y-2 rounded-lg bg-[var(--bg-elevated)] p-4 text-sm">
        <p className="text-base font-bold">{status}</p>
        <p className="muted text-xs">
          Answered {result.answered} of {result.total}. Not sure: {result.unsure}.
        </p>
        {result.capReason && (
          <p className="flex items-start gap-2 font-semibold text-[var(--status-warn)]">
            <AlertTriangle aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            Band capped: {result.capReason}
          </p>
        )}
      </div>

      {result.criticalRisks.length > 0 && (
        <div className="rounded-lg border border-[var(--status-warn)] p-3 text-sm">
          <h3 className="flex items-center gap-2 !text-base text-[var(--status-warn)]">
            <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0" /> Critical risks
          </h3>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {result.criticalRisks.map((r) => (
              <li key={r.id}>
                {r.text} <strong>({r.answer})</strong>
              </li>
            ))}
          </ul>
        </div>
      )}

      {started && result.weakest.length > 0 && (
        <p className="text-sm">
          <strong>Weakest areas:</strong> {result.weakest.map((w) => `${w.name} (${w.scorePct}%)`).join(', ')}
        </p>
      )}

      {result.nextActions.length > 0 && (
        <div className="space-y-2 text-sm">
          <h3 className="!text-base">Next actions</h3>
          <ol className="space-y-2">
            {result.nextActions.map((a, i) => (
              <li key={a.id} className="rounded-lg bg-[var(--bg-elevated)] p-2.5">
                {i + 1}. {a.text}{' '}
                <Link to={a.link} className="link inline-block py-0.5">
                  {a.label}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <DownloadButton filename="enterprise-ai-readiness.md" content={summary} label="Export summary" variant="secondary" />
        <button type="button" onClick={reset} className="btn btn-secondary btn-sm">
          <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}
