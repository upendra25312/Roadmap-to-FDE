import { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import {
  DEFAULT_PRACTICE_ECONOMICS,
  computePracticeEconomics,
  computeUtilizationSensitivity,
  type PracticeEconomicsInput,
} from '../../lib/practice';
import { DownloadButton } from '../ui/Primitives';

type Field = { key: keyof PracticeEconomicsInput; label: string; step?: string; max?: number };

const GROUPS: { title: string; fields: Field[] }[] = [
  {
    title: 'Team',
    fields: [
      { key: 'pods', label: 'Delivery pods', step: '1' },
      { key: 'peoplePerPod', label: 'People per pod', step: '1' },
      { key: 'monthlyHoursPerPerson', label: 'Hours per person a month', step: '8' },
      { key: 'utilizationPct', label: 'Billable time (%)', step: '1', max: 100 },
    ],
  },
  {
    title: 'Price and pay, per hour',
    fields: [
      { key: 'billingRateUsd', label: 'Rate you bill ($, sample)', step: '10' },
      { key: 'loadedCostPerHourUsd', label: 'Full cost of a person ($, sample)', step: '5' },
    ],
  },
  {
    title: 'Other costs, per month',
    fields: [
      { key: 'directDeliveryExpensesUsd', label: 'Delivery expenses ($)', step: '500' },
      { key: 'fundedCloudAndModelUsd', label: 'Cloud and model use you pay for ($)', step: '500' },
      { key: 'otherAttributableCostsUsd', label: 'Other costs of the practice ($)', step: '500' },
      { key: 'passThroughExpensesUsd', label: 'Costs billed on to the customer ($)', step: '500' },
    ],
  },
];
const FIELDS = GROUPS.flatMap((g) => g.fields);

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
    // The reader's own figure gets a row too, so there is always one marked "yours".
    () => (result.valid ? computeUtilizationSensitivity(parsed, [...new Set([55, 65, 72, 80, 85, parsed.utilizationPct])].sort((a, b) => a - b)) : []),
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

      <p className="muted text-sm">These are sample figures, not market rates. Change them to yours.</p>

      {result.valid && (
        <p aria-live="polite" className={`rounded-lg border-2 p-4 text-lg ${result.contributionUsd >= 0 ? 'border-[var(--accent)]' : 'border-[var(--status-risk)]'}`}>
          <strong>
            You {result.contributionUsd >= 0 ? 'keep' : 'lose'} {usd(Math.abs(result.contributionUsd))} a month
            {result.contributionMarginPct !== null && ` (${result.contributionMarginPct.toFixed(1)}% margin)`}.
          </strong>{' '}
          {result.breakEvenUtilizationPct === null
            ? 'Break-even cannot be worked out without hours and a billing rate.'
            : result.breakEvenFeasible
              ? `You break even when ${result.breakEvenUtilizationPct.toFixed(1)}% of available hours are billed.`
              : `You cannot break even: it would take ${result.breakEvenUtilizationPct.toFixed(1)}% of available hours.`}
        </p>
      )}

      <div className="grid items-start gap-4 lg:grid-cols-3">
        {GROUPS.map((group) => (
          <fieldset key={group.title} className="space-y-3 rounded-lg border border-[var(--border-subtle)] p-3">
            <legend className="px-1 text-sm font-semibold">{group.title}</legend>
            {group.fields.map(({ key, label, step, max }) => (
              <div key={key} className="space-y-1">
                <label className="grid grid-cols-1 gap-1 text-xs">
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
                {key === 'utilizationPct' && (
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={Number(text[key]) || 0}
                    aria-label="Billable time slider"
                    onChange={(e) => setText((prev) => ({ ...prev, [key]: e.target.value }))}
                    className="h-6 w-full accent-[var(--accent)]"
                  />
                )}
              </div>
            ))}
          </fieldset>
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
        <div className="space-y-4 border-t border-[var(--border-subtle)] pt-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Available capacity</p>
              <p className="font-mono text-base font-bold">{result.availableCapacityHours.toLocaleString('en-US')} hrs</p>
              <p className="muted text-xs">{result.billableHours.toFixed(0)} billable hrs</p>
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Services revenue</p>
              <p className="font-mono text-base font-bold">{usd(result.servicesRevenueUsd)} / mo</p>
              {result.passThroughExpensesUsd > 0 && (
                <p className="muted text-xs">Invoice with costs billed on: {usd(result.totalClientInvoiceUsd)}</p>
              )}
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-3">
              <p className="muted text-xs">Delivery cost</p>
              <p className="font-mono text-base font-bold">{usd(result.totalIncludedCostUsd)} / mo</p>
              <p className="muted text-xs">
                People {usd(result.personnelCostUsd)} + other {usd(result.includedDirectCostsUsd)}
              </p>
            </div>
          </div>

          <details className="rounded-lg border border-[var(--border-subtle)]">
            <summary className="px-3 py-2 text-sm font-semibold">How this is calculated</summary>
            <p className="muted border-t border-[var(--border-subtle)] px-3 py-2 text-xs">
              What you keep (contribution) = services revenue − people cost − other costs of the practice. Costs billed on
              to the customer ({usd(result.passThroughExpensesUsd)} a month) count in neither. This is not accounting
              gross margin or operating profit: company overheads are left out.
            </p>
          </details>

          <div role="region" aria-label="Utilisation sensitivity table" tabIndex={0} className="overflow-x-auto rounded-lg border border-[var(--border-subtle)]">
            <table className="w-full border-collapse text-left text-xs">
              <thead className="bg-[var(--bg-elevated)]">
                <tr>
                  <th scope="col" className="px-1 py-2 sm:px-3 font-semibold"><span className="max-sm:hidden">Billable time</span><span className="sm:hidden">Billed</span></th>
                  <th scope="col" className="px-1 py-2 sm:px-3 font-semibold"><span className="max-sm:hidden">Services revenue</span><span className="sm:hidden">Revenue</span></th>
                  <th scope="col" className="px-1 py-2 sm:px-3 font-semibold">You keep</th>
                  <th scope="col" className="px-1 py-2 sm:px-3 font-semibold"><span className="max-sm:hidden">Margin</span><span className="sm:hidden">Margin</span></th>
                </tr>
              </thead>
              <tbody>
                {sensitivity.map((row) => (
                  <tr
                    key={row.utilizationPct}
                    className={`border-t border-[var(--border-subtle)] ${
                      row.utilizationPct === parsed.utilizationPct ? 'bg-[var(--accent-soft)] font-semibold' : ''
                    }`}
                  >
                    <th scope="row" className="px-1 py-2 sm:px-3 font-mono">
                      {row.utilizationPct}%{row.utilizationPct === parsed.utilizationPct && <span className="block font-sans font-normal">yours</span>}
                    </th>
                    <td className="px-1 py-2 sm:px-3 font-mono">{usd(row.servicesRevenueUsd)}</td>
                    <td className={`px-1 py-2 sm:px-3 font-mono ${row.contributionUsd < 0 ? 'text-[var(--status-risk)]' : ''}`}>
                      {usd(row.contributionUsd)}{row.contributionUsd < 0 && <span className="block font-sans">loss</span>}
                    </td>
                    <td className="px-1 py-2 sm:px-3 font-mono">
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
