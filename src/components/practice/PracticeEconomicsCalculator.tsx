import { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import {
  DEFAULT_PRACTICE_ECONOMICS,
  computePracticeEconomics,
  computeUtilizationSensitivity,
  type PracticeEconomicsInput,
} from '../../lib/practice';
import { Badge, DownloadButton } from '../ui/Primitives';

const FIELDS: { key: keyof PracticeEconomicsInput; label: string; step?: string; max?: number }[] = [
  { key: 'pods', label: 'Delivery pods', step: '1' },
  { key: 'peoplePerPod', label: 'People per pod', step: '1' },
  { key: 'monthlyHoursPerPerson', label: 'Monthly available hours / person', step: '8' },
  { key: 'utilizationPct', label: 'Billable utilisation (%)', step: '1', max: 100 },
  { key: 'billingRateUsd', label: 'Blended billing rate ($/hr, illustrative)', step: '10' },
  { key: 'loadedCostPerHourUsd', label: 'Loaded personnel cost ($/hr, illustrative)', step: '5' },
  { key: 'directDeliveryExpensesUsd', label: 'Direct delivery expenses ($/mo)', step: '500' },
  { key: 'fundedCloudAndModelUsd', label: 'Practice-funded cloud & model usage ($/mo)', step: '500' },
  { key: 'otherAttributableCostsUsd', label: 'Other attributable costs ($/mo)', step: '500' },
  { key: 'passThroughExpensesUsd', label: 'Pass-through costs ($/mo, excl. margin)', step: '500' },
];

const usd = (n: number) =>
  n < 0 ? `-$${Math.round(Math.abs(n)).toLocaleString('en-US')}` : `$${Math.round(n).toLocaleString('en-US')}`;

export function PracticeEconomicsCalculator() {
  const [text, setText] = useState<Record<keyof PracticeEconomicsInput, string>>(() =>
    Object.fromEntries(Object.entries(DEFAULT_PRACTICE_ECONOMICS).map(([k, v]) => [k, String(v)])) as Record<
      keyof PracticeEconomicsInput,
      string
    >,
  );

  const parsed = useMemo(() => {
    const out = {} as PracticeEconomicsInput;
    for (const { key } of FIELDS) {
      const raw = text[key].trim();
      out[key] = raw === '' ? Number.NaN : Number(raw);
    }
    return out;
  }, [text]);

  const result = useMemo(() => computePracticeEconomics(parsed), [parsed]);
  const sensitivity = useMemo(
    () => (result.valid ? computeUtilizationSensitivity(parsed) : []),
    [parsed, result.valid],
  );

  const exportMarkdown = useMemo(() => {
    if (!result.valid) return '';
    return [
      '# Provider-Side FDE Practice Economics Snapshot',
      'Illustrative planning model — not industry pricing benchmarks, GAAP gross margin or operating profit.',
      '',
      `- Available capacity: ${result.availableCapacityHours} hrs/mo (${result.billableHours.toFixed(0)} billable hrs)`,
      `- Services revenue: ${usd(result.servicesRevenueUsd)} / mo`,
      `- Total included delivery cost: ${usd(result.totalIncludedCostUsd)} / mo (personnel ${usd(result.personnelCostUsd)} + direct ${usd(result.includedDirectCostsUsd)})`,
      `- Contribution: ${usd(result.contributionUsd)} / mo (${result.contributionMarginPct === null ? 'N/A' : `${result.contributionMarginPct.toFixed(1)}%`})`,
      `- Break-even utilisation: ${result.breakEvenUtilizationPct === null ? 'Undefined' : `${result.breakEvenUtilizationPct.toFixed(1)}%${result.breakEvenFeasible ? '' : ' (INFEASIBLE)'}`}`,
      `- Reimbursed / pass-through (excl. margin): ${usd(result.passThroughExpensesUsd)} / mo`,
      `- Total client invoice (incl. pass-through): ${usd(result.totalClientInvoiceUsd)} / mo`,
    ].join('\n');
  }, [result]);

  const reset = () =>
    setText(
      Object.fromEntries(Object.entries(DEFAULT_PRACTICE_ECONOMICS).map(([k, v]) => [k, String(v)])) as Record<
        keyof PracticeEconomicsInput,
        string
      >,
    );

  return (
    <div className="card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Calculator aria-hidden="true" className="h-5 w-5 text-[var(--accent)]" />
          <h3 className="!text-lg">Provider-side practice economics calculator</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {result.valid && (
            <DownloadButton filename="fde-practice-economics.md" content={exportMarkdown} label="Export snapshot" variant="secondary" />
          )}
          <button type="button" onClick={reset} className="btn btn-secondary btn-sm">
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Reset sample assumptions
          </button>
        </div>
      </div>

      <p className="muted text-sm">
        Starting values are illustrative planning assumptions, not industry rate benchmarks. Customer-side value
        realisation is tracked separately below and never combined with provider revenue.
      </p>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {FIELDS.map(({ key, label, step, max }) => (
          <label key={key} className="grid grid-cols-1 gap-1 text-xs">
            <span className="muted font-medium">{label}</span>
            <input
              type="number"
              min={0}
              max={max}
              step={step ?? '1'}
              value={text[key]}
              onChange={(e) => setText((prev) => ({ ...prev, [key]: e.target.value }))}
              className="field font-mono text-xs"
            />
          </label>
        ))}
      </div>

      {!result.valid ? (
        <div role="alert" className="rounded-lg border border-[var(--status-risk)] p-3 text-sm text-[var(--status-risk)]">
          <p className="font-semibold">Check inputs before interpreting totals:</p>
          <ul className="mt-1 list-disc pl-5 text-xs">
            {result.errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      ) : (
        <div aria-live="polite" className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Available capacity</p>
              <p className="font-mono text-base font-bold">{result.availableCapacityHours.toLocaleString('en-US')} hrs</p>
              <p className="muted text-xs">{result.billableHours.toFixed(0)} billable hrs</p>
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Services revenue</p>
              <p className="font-mono text-base font-bold">{usd(result.servicesRevenueUsd)} / mo</p>
              <p className="muted text-xs">
                Total invoice w/ pass-through: {usd(result.totalClientInvoiceUsd)}
              </p>
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Total included delivery cost</p>
              <p className="font-mono text-base font-bold">{usd(result.totalIncludedCostUsd)} / mo</p>
              <p className="muted text-xs">
                Personnel {usd(result.personnelCostUsd)} + direct {usd(result.includedDirectCostsUsd)}
              </p>
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Practice contribution</p>
              <p className="font-mono text-base font-bold">{usd(result.contributionUsd)} / mo</p>
              <div className="mt-1 flex flex-wrap items-center gap-1.5">
                <Badge tone={result.contributionUsd >= 0 ? 'info' : 'risk'}>
                  {result.contributionMarginPct === null
                    ? 'N/A margin'
                    : `${result.contributionMarginPct.toFixed(1)}% contribution`}
                </Badge>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
            <p>
              <strong>Break-even utilisation:</strong>{' '}
              {result.breakEvenUtilizationPct === null ? (
                <span>Undefined (zero available capacity or billing rate).</span>
              ) : (
                <>
                  <span className="font-mono font-semibold">{result.breakEvenUtilizationPct.toFixed(1)}%</span>{' '}
                  {!result.breakEvenFeasible && (
                    <Badge tone="risk">Infeasible (&gt;100% utilisation required under these assumptions)</Badge>
                  )}
                </>
              )}
            </p>
            <p className="muted mt-1 text-xs">
              Accounting note: Contribution = Services revenue − (Loaded personnel cost + included direct delivery
              expenses). Pass-through costs ({usd(result.passThroughExpensesUsd)}/mo) are excluded from both revenue
              and contribution margin. Not GAAP gross margin or operating profit (corporate G&amp;A excluded).
            </p>
          </div>

          <div role="region" aria-label="Utilisation sensitivity table" tabIndex={0} className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
            <table role="table" className="stack-table w-full border-collapse text-left text-xs">
              <thead className="bg-[var(--bg-elevated)]">
                <tr role="row">
                  <th role="columnheader" scope="col" className="px-3 py-2 font-semibold">Utilisation</th>
                  <th role="columnheader" scope="col" className="px-3 py-2 font-semibold">Services revenue</th>
                  <th role="columnheader" scope="col" className="px-3 py-2 font-semibold">Contribution</th>
                  <th role="columnheader" scope="col" className="px-3 py-2 font-semibold">Contribution margin</th>
                </tr>
              </thead>
              <tbody>
                {sensitivity.map((row) => (
                  <tr
                    role="row"
                    key={row.utilizationPct}
                    className={`border-t border-[var(--border-subtle)] ${
                      row.utilizationPct === parsed.utilizationPct ? 'bg-[var(--accent-soft)] font-semibold' : ''
                    }`}
                  >
                    <th role="rowheader" scope="row" className="px-3 py-2 font-mono"><span className="sm:hidden">Utilisation </span>{row.utilizationPct}%</th>
                    <td role="cell" data-label="Services revenue" className="px-3 py-2 font-mono">{usd(row.servicesRevenueUsd)}</td>
                    <td role="cell" data-label="Contribution" className="px-3 py-2 font-mono">{usd(row.contributionUsd)}</td>
                    <td role="cell" data-label="Contribution margin" className="px-3 py-2 font-mono">
                      {row.contributionMarginPct === null ? 'N/A' : `${row.contributionMarginPct.toFixed(1)}%`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
