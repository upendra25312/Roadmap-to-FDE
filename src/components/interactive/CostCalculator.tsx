import { LINKS } from '../../data/azure';
import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { Badge, Card } from '../ui/Primitives';

interface CostInputs {
  avgInputTokens: number;
  avgOutputTokens: number;
  callsPerTask: number;
  loopMultiplier: number;
  pricePer1MInput: number;
  pricePer1MOutput: number;
  monthlyVolume: number;
  escalationPct: number;
  humanEscalationCost: number;
  manualBaselineCost: number;
  buildCost: number;
  monthlyHosting: number;
  monthlyMaintenance: number;
}

const DEFAULT_INPUTS: CostInputs = {
  avgInputTokens: 3200,
  avgOutputTokens: 450,
  callsPerTask: 2,
  loopMultiplier: 1.25,
  pricePer1MInput: 0.4,
  pricePer1MOutput: 1.6,
  monthlyVolume: 15000,
  escalationPct: 18,
  humanEscalationCost: 4.5,
  manualBaselineCost: 6.0,
  buildCost: 60000,
  monthlyHosting: 1500,
  monthlyMaintenance: 6000,
};

const INPUT_CLASS =
  'mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]';

const usd = (value: number) => Math.round(value).toLocaleString('en-US');

function clampNonNeg(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function CostCalculator({
  compact = false,
  showFinopsLink = false,
}: {
  compact?: boolean;
  showFinopsLink?: boolean;
}) {
  // The boxes hold what was typed; the maths reads numbers from it. An empty box counts as 0.
  const [text, setText] = useState(
    () => Object.fromEntries(Object.entries(DEFAULT_INPUTS).map(([k, v]) => [k, String(v)])) as Record<keyof CostInputs, string>
  );
  const inputs = useMemo(
    () => Object.fromEntries(Object.entries(text).map(([k, v]) => [k, clampNonNeg(parseFloat(v))])) as unknown as CostInputs,
    [text]
  );

  const updateField = (key: keyof CostInputs, raw: string, max?: number) => {
    const parsed = parseFloat(raw);
    // Rewrite the box only when the value is out of range.
    const next = parsed < 0 ? '0' : max !== undefined && parsed > max ? String(max) : raw;
    setText((prev) => ({ ...prev, [key]: next }));
  };

  const metrics = useMemo(() => {
    const effectiveCalls = inputs.callsPerTask * inputs.loopMultiplier;
    const inputCost =
      ((inputs.avgInputTokens * effectiveCalls) / 1_000_000) * inputs.pricePer1MInput;
    const outputCost =
      ((inputs.avgOutputTokens * effectiveCalls) / 1_000_000) * inputs.pricePer1MOutput;
    const tokenCostPerTask = inputCost + outputCost;
    const escalationRate = inputs.escalationPct / 100;
    const blendedCostPerTask =
      tokenCostPerTask + escalationRate * inputs.humanEscalationCost;
    const monthlyRunRate = blendedCostPerTask * inputs.monthlyVolume;
    const monthlyManualBaseline = inputs.manualBaselineCost * inputs.monthlyVolume;
    const fixedMonthly = inputs.monthlyHosting + inputs.monthlyMaintenance;
    const monthlySavings = monthlyManualBaseline - monthlyRunRate - fixedMonthly;
    const fullyLoadedPerTask =
      inputs.monthlyVolume > 0 ? blendedCostPerTask + fixedMonthly / inputs.monthlyVolume : null;
    const marginPerTask = inputs.manualBaselineCost - blendedCostPerTask;
    const breakEvenVolume = marginPerTask > 0 ? Math.ceil(fixedMonthly / marginPerTask) : null;
    const paybackMonths = monthlySavings > 0 ? inputs.buildCost / monthlySavings : null;

    const optimisticBlended =
      tokenCostPerTask * 0.8 + Math.max(0, escalationRate - 0.08) * inputs.humanEscalationCost;
    const stressBlended =
      tokenCostPerTask * 1.6 + Math.min(1, escalationRate + 0.15) * inputs.humanEscalationCost;

    return {
      tokenCostPerTask,
      blendedCostPerTask,
      monthlyRunRate,
      monthlyManualBaseline,
      monthlySavings,
      fullyLoadedPerTask,
      breakEvenVolume,
      paybackMonths,
      optimisticBlended,
      stressBlended,
    };
  }, [inputs]);

  const maxBar = Math.max(
    inputs.manualBaselineCost,
    metrics.stressBlended,
    metrics.blendedCostPerTask,
    0.01
  );

  const payback =
    metrics.paybackMonths === null
      ? 'Never'
      : metrics.paybackMonths < 1
        ? 'Under 1 month'
        : `${metrics.paybackMonths.toFixed(1)} months`;

  const fixedFields = [
    { key: 'buildCost', label: 'One-Time Build Cost ($, sample)' },
    { key: 'monthlyHosting', label: 'Monthly Hosting ($, sample)' },
    { key: 'monthlyMaintenance', label: 'Monthly Maintenance ($, sample)' },
  ] as const;

  const bars = [
    { label: 'Manual Baseline', value: inputs.manualBaselineCost, color: 'var(--text-secondary)' },
    { label: 'Optimistic AI', value: metrics.optimisticBlended, color: 'var(--status-info)' },
    { label: 'Current Blended', value: metrics.blendedCostPerTask, color: 'var(--accent)' },
    { label: 'Stress (+15% esc)', value: metrics.stressBlended, color: 'var(--status-warn)' },
  ];

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-[var(--accent)]" />
            <h3 className="text-base font-semibold text-[var(--text-primary)]">
              Unit Economics &amp; Cost-per-Task Calculator
            </h3>
          </div>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Token prices and build, hosting and maintenance costs are <strong>editable sample values</strong>, not quotes. Replace them with your own.
          </p>
          {showFinopsLink && (
            <a
              data-item-id="azure-finops"
              href={LINKS.finops}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-sm text-[var(--accent)] underline underline-offset-2"
            >
              Learn the FinOps Concepts
            </a>
          )}
        </div>
        <Badge tone={metrics.monthlySavings >= 0 ? 'accent' : 'risk'}>
          {metrics.monthlySavings >= 0 ? 'Below Manual Baseline' : 'Above Manual Baseline'}
        </Badge>
      </div>

      <div className={`grid gap-3 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-5'}`}>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Avg Input Tokens</span>
          <input
            type="number"
            min={0}
            value={text.avgInputTokens}
            onChange={(e) => updateField('avgInputTokens', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Avg Output Tokens</span>
          <input
            type="number"
            min={0}
            value={text.avgOutputTokens}
            onChange={(e) => updateField('avgOutputTokens', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Model Calls / Task</span>
          <input
            type="number"
            min={0}
            step="0.5"
            value={text.callsPerTask}
            onChange={(e) => updateField('callsPerTask', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Retry / Loop Multiplier</span>
          <input
            type="number"
            min={1}
            step="0.1"
            value={text.loopMultiplier}
            onChange={(e) => updateField('loopMultiplier', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Monthly Tasks</span>
          <input
            type="number"
            min={0}
            value={text.monthlyVolume}
            onChange={(e) => updateField('monthlyVolume', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">$/1M Input (Sample)</span>
          <input
            type="number"
            min={0}
            step="0.05"
            value={text.pricePer1MInput}
            onChange={(e) => updateField('pricePer1MInput', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">$/1M Output (Sample)</span>
          <input
            type="number"
            min={0}
            step="0.05"
            value={text.pricePer1MOutput}
            onChange={(e) => updateField('pricePer1MOutput', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">% Escalated to Human</span>
          <input
            type="number"
            min={0}
            max={100}
            value={text.escalationPct}
            onChange={(e) => updateField('escalationPct', e.target.value, 100)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Human Escalation ($)</span>
          <input
            type="number"
            min={0}
            step="0.25"
            value={text.humanEscalationCost}
            onChange={(e) => updateField('humanEscalationCost', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Manual Baseline ($/task)</span>
          <input
            type="number"
            min={0}
            step="0.25"
            value={text.manualBaselineCost}
            onChange={(e) => updateField('manualBaselineCost', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {fixedFields.map((field) => (
          <label key={field.key} className="block text-xs">
            <span className="text-[var(--text-secondary)]">{field.label}</span>
            <input
              type="number"
              min={0}
              step="500"
              value={text[field.key]}
              onChange={(e) => updateField(field.key, e.target.value)}
              className={INPUT_CLASS}
            />
          </label>
        ))}
      </div>

      {/* Output Summary */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Token Cost / Task</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            ${metrics.tokenCostPerTask.toFixed(4)}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Blended Cost / Task</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--accent)]">
            ${metrics.blendedCostPerTask.toFixed(2)}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Monthly Run-Rate</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            ${metrics.monthlyRunRate.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Monthly Net Savings</div>
          <div
            className={`mt-1 font-mono text-lg font-bold tabular-nums ${
              metrics.monthlySavings >= 0 ? 'text-[var(--status-info)]' : 'text-[var(--status-risk)]'
            }`}
          >
            {metrics.monthlySavings >= 0 ? '+' : '-'}${usd(Math.abs(metrics.monthlySavings))}
          </div>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Fully Loaded Cost / Task</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            {metrics.fullyLoadedPerTask === null ? 'n/a' : `$${metrics.fullyLoadedPerTask.toFixed(2)}`}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Build Cost Payback</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            {payback}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Break-Even Tasks / Month</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            {metrics.breakEvenVolume === null ? 'Not reachable' : usd(metrics.breakEvenVolume)}
          </div>
        </div>
      </div>

      <div>
        <div className="mb-2 text-xs font-medium text-[var(--text-secondary)]">
          Cost per task comparison (before fixed costs)
        </div>
        <ul className="space-y-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
          {bars.map((bar) => (
            <li key={bar.label} className="flex items-center gap-2 text-xs">
              <span className="w-28 shrink-0 text-[var(--text-secondary)]">{bar.label}</span>
              <span className="flex min-w-0 flex-1 items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-4 rounded"
                  style={{ width: `${Math.max(1, (bar.value / maxBar) * 75)}%`, background: bar.color }}
                />
                <span className="font-mono text-[var(--text-primary)]">${bar.value.toFixed(2)}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
