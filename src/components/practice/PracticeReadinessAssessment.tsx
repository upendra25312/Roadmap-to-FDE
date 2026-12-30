import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';
import { MATURITY_DIMENSIONS } from '../../data/practice';
import { computePracticeReadiness, effectiveRating, sanitizeReadiness, type PracticeRating, type PracticeReadinessAnswers } from '../../lib/practice';
import { Badge, DownloadButton } from '../ui/Primitives';

const STORAGE_KEY = 'fde_practice_readiness_v1';

const LEVEL_OPTIONS: { value: PracticeRating; label: string }[] = [
  { value: 'unassessed', label: 'Not assessed' },
  { value: 0, label: 'Level 0: Absent' },
  { value: 1, label: 'Level 1: Planned' },
  { value: 2, label: 'Level 2: Demonstrated' },
  { value: 3, label: 'Level 3: Repeatable' },
  { value: 4, label: 'Level 4: Measured & improving' },
  { value: 'na', label: 'Not applicable (rationale required)' },
];

function load(): PracticeReadinessAnswers {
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
  return { ratings: {}, naReasons: {} };
}

export function PracticeReadinessAssessment() {
  const [{ ratings, naReasons }, setAnswers] = useState(load);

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
  const save = (next: PracticeReadinessAnswers) => {
    setAnswers(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setSaveFailed(false);
    } catch {
      setSaveFailed(true); // storage is full or blocked
    }
  };

  const result = useMemo(
    () => computePracticeReadiness(MATURITY_DIMENSIONS, ratings, naReasons),
    [ratings, naReasons],
  );

  // An unrated gate is not a failed one: only a low rating is shown as a warning.
  const failedCritical = result.criticalGaps.filter((g) => g.reason.startsWith('Rated Level'));
  const unratedCritical = result.criticalGaps.length - failedCritical.length;
  const criticalCount = MATURITY_DIMENSIONS.filter((d) => d.criticalGate).length;

  const exportMarkdown = useMemo(() => {
    const lines = [
      '# Enterprise FDE Practice Readiness Summary',
      'Self-assessed snapshot. Not an accredited audit, vendor qualification or guaranteed readiness determination.',
      '',
      `- Coverage: ${result.assessedCount} of ${result.applicableCount} applicable dimensions (${result.coveragePct}%)`,
      `- Normalized score: ${result.normalizedScorePct !== null ? `${result.normalizedScorePct}% (${result.maturityBand})` : 'Not assessed'}`,
      `- Critical gate gaps: ${result.criticalGaps.length}`,
      '',
      '## Dimension ratings',
      ...MATURITY_DIMENSIONS.map((d) => {
        const r = effectiveRating(d, ratings);
        const detail =
          r === 'na' ? `N/A (${naReasons[d.id] || 'no rationale'})` : r === 'unassessed' ? 'Not assessed' : `Level ${r}`;
        return `- **${d.name}:** ${detail}`;
      }),
    ];
    if (result.criticalGaps.length > 0) {
      lines.push(
        '',
        '## Critical readiness gates open',
        ...result.criticalGaps.map((g) => `- **${g.name}:** ${g.gate} — ${g.reason}`),
      );
    }
    if (result.actionPlan.length > 0) {
      lines.push(
        '',
        '## Prioritised improvement plan',
        ...result.actionPlan.map((a) => `- [P${a.priority}] **${a.name}** (${a.currentLabel}): ${a.nextAction}`),
      );
    }
    return lines.join('\n');
  }, [result, ratings, naReasons]);

  const reset = () => {
    setAnswers({ ratings: {}, naReasons: {} });
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore.
    }
  };

  return (
    <div id="readiness" tabIndex={-1} className="space-y-4 scroll-mt-24">
      <div className="card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="!text-lg">Interactive practice maturity assessment</h3>
            <p className="muted text-sm">
              Rate each dimension using observable evidence. Critical readiness gates remain visible even if your
              aggregate score is high. Answers stay in this browser only.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <DownloadButton filename="fde-practice-readiness.md" content={exportMarkdown} label="Export summary" variant="secondary" />
            <button type="button" onClick={reset} className="btn btn-secondary btn-sm">
              <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {saveFailed && (
          <p role="alert" className="text-sm text-[var(--status-warn)]">
            Your answers could not be saved in this browser. Use Export summary to keep them.
          </p>
        )}

        <div aria-live="polite" className="grid gap-3 rounded-lg bg-[var(--bg-elevated)] p-4 sm:grid-cols-3">
          <div>
            <p className="muted text-xs">Assessment coverage</p>
            <p className="font-mono text-base font-bold">
              {result.assessedCount} / {result.applicableCount} ({result.coveragePct}%)
            </p>
          </div>
          <div>
            <p className="muted text-xs">Normalized maturity</p>
            <p className="font-mono text-base font-bold">
              {result.normalizedScorePct !== null ? `${result.normalizedScorePct}% · ${result.maturityBand}` : 'Not assessed'}
            </p>
          </div>
          <div>
            <p className="muted text-xs">Critical release gates</p>
            <p className="font-mono text-base font-bold">
              {failedCritical.length > 0 ? (
                <Badge tone="warn">{failedCritical.length} below L2</Badge>
              ) : unratedCritical > 0 ? (
                <Badge tone="neutral">{criticalCount - unratedCritical} of {criticalCount} rated</Badge>
              ) : (
                <Badge tone="info">All {criticalCount} passed (L2+)</Badge>
              )}
            </p>
          </div>
        </div>

        {failedCritical.length > 0 ? (
          <div role="status" className="rounded-lg border border-[var(--status-warn)] p-3 text-sm">
            <p className="flex items-center gap-2 font-semibold text-[var(--status-warn)]">
              <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0" />
              Critical readiness gates cannot be masked by aggregate maturity
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
              {failedCritical.map((gap) => (
                <li key={gap.id}>
                  <strong>{gap.name}</strong> ({gap.gate}): {gap.reason}
                </li>
              ))}
            </ul>
          </div>
        ) : unratedCritical > 0 && (
          <p className="muted rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
            Rate the {criticalCount} critical gates (Security, Eval &amp; Ops, and Delivery) to verify baseline readiness.
          </p>
        )}

        <div className="space-y-3">
          {MATURITY_DIMENSIONS.map((dim) => {
            const current = effectiveRating(dim, ratings);
            return (
              <div key={dim.id} className="rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor={`mat-${dim.id}`} className="font-semibold">
                    {dim.name}
                  </label>
                  {dim.criticalGate && <Badge tone="warn">Critical gate</Badge>}
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-[minmax(0,18rem)_1fr] sm:items-start">
                  <select
                    id={`mat-${dim.id}`}
                    className="field w-full"
                    value={String(current)}
                    onChange={(e) => {
                      const v = e.target.value;
                      const parsed: PracticeRating =
                        v === 'unassessed' || v === 'na' ? v : (Number(v) as 0 | 1 | 2 | 3 | 4);
                      save({ naReasons, ratings: { ...ratings, [dim.id]: parsed } });
                    }}
                  >
                    {LEVEL_OPTIONS.filter((opt) => opt.value !== 'na' || !dim.criticalGate).map((opt) => (
                      <option key={String(opt.value)} value={String(opt.value)}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <p className="muted text-xs">
                    {typeof current === 'number'
                      ? `Observable evidence: ${dim.levels[current]}`
                      : current === 'na'
                        ? 'Enter at least 5 characters of rationale below for Not Applicable to exclude this dimension.'
                        : 'Select a level based on verifiable artifacts or production drills.'}
                  </p>
                </div>
                {current === 'na' && (
                  <label className="mt-2 grid grid-cols-1 gap-1 text-xs">
                    <span className="muted">Not Applicable rationale</span>
                    <input
                      type="text"
                      value={naReasons[dim.id] ?? ''}
                      onChange={(e) => save({ ratings, naReasons: { ...naReasons, [dim.id]: e.target.value } })}
                      placeholder="e.g., Internal platform team owns landing zones separately"
                      className="field text-xs"
                    />
                  </label>
                )}
              </div>
            );
          })}
        </div>

        {result.assessedCount > 0 && result.actionPlan.length > 0 && (
          <div className="space-y-2 border-t border-[var(--border-subtle)] pt-4 text-sm">
            <h4 className="font-semibold">Prioritised improvement plan</h4>
            <ol className="space-y-2">
              {result.actionPlan.slice(0, 5).map((item) => (
                <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-[var(--bg-elevated)] p-2.5 text-xs">
                  <span>
                    <Badge tone={item.isCritical ? 'warn' : 'neutral'}>P{item.priority}</Badge>{' '}
                    <strong>{item.name}</strong> ({item.currentLabel}): {item.nextAction}
                  </span>
                  <Link to={item.actionLink} className="link shrink-0">
                    {item.actionLabel}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        )}

        <p className="muted text-xs">
          Need to build individual capability alongside practice maturity? Open{' '}
          <Link to="/path/assess/" className="link">Assess and plan</Link> or{' '}
          <Link to="/path/projects/" className="link">FDE projects and evidence</Link>.
        </p>
      </div>
    </div>
  );
}
