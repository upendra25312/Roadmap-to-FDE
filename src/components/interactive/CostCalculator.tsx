import { LINKS } from '../../data/azure';
import { useMemo, useState } from 'react';
import { Calculator } from 'lucide-react';
import { Badge, Card } from '../ui/Primitives';
import { BreakEvenChart } from './BreakEvenChart';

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

/** Invented starting points for exploring the sensitivity; none is a benchmark. */
const PRESETS: { label: string; inputs: Partial<CostInputs> }[] = [
  { label: 'High-escalation support', inputs: { escalationPct: 45, humanEscalationCost: 6 } },
  { label: 'Low-cost triage', inputs: { avgInputTokens: 1200, avgOutputTokens: 150, callsPerTask: 1, escalationPct: 8, humanEscalationCost: 3, manualBaselineCost: 1.5, monthlyVolume: 40000, buildCost: 30000 } },
  { label: 'Reset to sample', inputs: {} },
];

const asText = (inputs: CostInputs) => Object.fromEntries(Object.entries(inputs).map(([k, v]) => [k, String(v)])) as Record<keyof CostInputs, string>;

const INPUT_CLASS =
  'mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]';

type Field = { key: keyof CostInputs; label: string; step?: string; min?: number; max?: number };

const RUN_FIELDS: Field[] = [
  { key: 'avgInputTokens', label: 'Avg Input Tokens' },
  { key: 'avgOutputTokens', label: 'Avg Output Tokens' },
  { key: 'callsPerTask', label: 'Model Calls / Task', step: '0.5' },
  { key: 'loopMultiplier', label: 'Retry / Loop Multiplier', step: '0.1', min: 1 },
  { key: 'monthlyVolume', label: 'Monthly Tasks' },
  { key: 'pricePer1MInput', label: '$/1M Input (Sample)', step: '0.05' },
  { key: 'pricePer1MOutput', label: '$/1M Output (Sample)', step: '0.05' },
  { key: 'escalationPct', label: '% Escalated to Human', max: 100 },
  { key: 'humanEscalationCost', label: 'Human Escalation ($)', step: '0.25' },
  { key: 'manualBaselineCost', label: 'Manual Baseline ($/task)', step: '0.25' },
];

const FIXED_FIELDS: Field[] = [
  { key: 'buildCost', label: 'One-Time Build Cost ($, sample)', step: '500' },
  { key: 'monthlyHosting', label: 'Monthly Hosting ($, sample)', step: '500' },
  { key: 'monthlyMaintenance', label: 'Monthly Maintenance ($, sample)', step: '500' },
];

const usd = (value: number) => Math.round(value).toLocaleString('en-US');

function clampNonNeg(value: number): number {
  return Number.isFinite(value) && value > 0 ? value : 0;
}

export function CostCalculator({ showFinopsLink = false }: { showFinopsLink?: boolean }) {
  // Keep text while editing. Invalid inputs suppress conclusions rather than silently becoming zero.
  const [text, setText] = useState(() => asText(DEFAULT_INPUTS));
  const inputs = useMemo(
    () => Object.fromEntries(Object.entries(text).map(([k, v]) => [k, clampNonNeg(Number(v))])) as unknown as CostInputs,
    [text]
  );
  const invalidFields = [...RUN_FIELDS, ...FIXED_FIELDS].filter(({ key, min = 0, max }) => {
    const raw = text[key].trim();
    const value = Number(raw);
    return raw === '' || !Number.isFinite(value) || value < min || (max !== undefined && value > max);
  });

  const updateField = (key: keyof CostInputs, raw: string, max?: number) => {
    const parsed = Number(raw);
    // Rewrite the box only when the value is out of range.
    const next = raw.trim() !== '' && parsed < 0 ? '0' : max !== undefined && parsed > max ? String(max) : raw;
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
    const monthlyVariableCost = blendedCostPerTask * inputs.monthlyVolume;
    const monthlyManualBaseline = inputs.manualBaselineCost * inputs.monthlyVolume;
    const fixedMonthly = inputs.monthlyHosting + inputs.monthlyMaintenance;
    const monthlyCapacityDelta = monthlyManualBaseline - monthlyVariableCost - fixedMonthly;
    const fullyLoadedPerTask =
      inputs.monthlyVolume > 0 ? blendedCostPerTask + fixedMonthly / inputs.monthlyVolume : null;
    const marginPerTask = inputs.manualBaselineCost - blendedCostPerTask;
    const breakEvenVolume = marginPerTask > 0 ? Math.ceil(fixedMonthly / marginPerTask) : null;
    const paybackMonths = monthlyCapacityDelta > 0 ? inputs.buildCost / monthlyCapacityDelta : null;

    const optimisticBlended =
      tokenCostPerTask * 0.8 + Math.max(0, escalationRate - 0.08) * inputs.humanEscalationCost;
    const stressBlended =
      tokenCostPerTask * 1.6 + Math.min(1, escalationRate + 0.15) * inputs.humanEscalationCost;

    return {
      tokenCostPerTask,
      blendedCostPerTask,
      monthlyVariableCost,
      monthlyCapacityDelta,
      fullyLoadedPerTask,
      marginPerTask,
      fixedMonthly,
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
      ? 'Unreached'
      : metrics.paybackMonths < 1
        ? 'Under 1 month'
        : `${metrics.paybackMonths.toFixed(1)} months`;

  const field = ({ key, label, step, min = 0, max }: Field) => (
    <label key={key} className="block text-xs">
      <span className="text-[var(--text-secondary)]">{label}</span>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={text[key]}
        aria-invalid={invalidFields.some((item) => item.key === key)}
        onChange={(e) => updateField(key, e.target.value, max)}
        className={INPUT_CLASS}
      />
    </label>
  );

  const scenarios = [
    { label: 'Optimistic', value: metrics.optimisticBlended, color: 'var(--status-info)', assumption: 'Token cost 20% lower; escalation share 8 percentage points lower' },
    { label: 'Expected', value: metrics.blendedCostPerTask, color: 'var(--accent)', assumption: 'Editable inputs above' },
    { label: 'Adverse', value: metrics.stressBlended, color: 'var(--status-warn)', assumption: 'Token cost 60% higher; escalation share 15 percentage points higher' },
  ];
  const bars = [{ label: 'Manual baseline', value: inputs.manualBaselineCost, color: 'var(--text-secondary)' }, ...scenarios];

  return (
    <Card className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <Calculator aria-hidden="true" className="tile-icon h-7 w-7" />
            <h2 className="!bg-none !pb-0 !text-base font-semibold text-[var(--text-primary)]">
              Unit Economics &amp; Cost-per-Task Calculator
            </h2>
          </div>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            All values are editable samples, not quotes. The baseline comparison assumes every manual task can be displaced. Validate actual cash effects before using payback in a business case.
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
        {invalidFields.length === 0 && <Badge tone={metrics.monthlyCapacityDelta >= 0 ? 'accent' : 'risk'}>{metrics.monthlyCapacityDelta >= 0 ? 'Below Manual Baseline' : 'Above Manual Baseline'}</Badge>}
      </div>

      <div role="group" aria-label="Example scenarios" className="flex flex-wrap items-center gap-2">
        <span className="text-sm">Invented scenarios:</span>
        {PRESETS.map((preset) => <button key={preset.label} type="button" className="btn btn-secondary btn-sm" onClick={() => setText(asText({ ...DEFAULT_INPUTS, ...preset.inputs }))}>{preset.label}</button>)}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{RUN_FIELDS.map(field)}</div>

      <div className="grid gap-3 sm:grid-cols-3">{FIXED_FIELDS.map(field)}</div>

      {invalidFields.length > 0 && <p role="alert" className="rounded-lg border border-[var(--status-risk)] p-3 text-sm">Enter valid nonnegative numbers for {invalidFields.map((field) => field.label).join(', ')}. Estimates below are paused until every input is valid.</p>}

      {invalidFields.length === 0 && <>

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
          <div className="text-xs text-[var(--text-secondary)]">Monthly Variable Cost</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            ${metrics.monthlyVariableCost.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Theoretical Monthly Capacity Value</div>
          <div
            className={`mt-1 font-mono text-lg font-bold tabular-nums ${
              metrics.monthlyCapacityDelta >= 0 ? 'text-[var(--status-info)]' : 'text-[var(--status-risk)]'
            }`}
          >
            {metrics.monthlyCapacityDelta >= 0 ? '+' : '-'}${usd(Math.abs(metrics.monthlyCapacityDelta))}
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
          <div className="text-xs text-[var(--text-secondary)]">Illustrative Build Cost Payback</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            {payback}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <div className="text-xs text-[var(--text-secondary)]">Theoretical Break-Even Tasks / Month</div>
          <div className="mt-1 font-mono text-lg font-bold tabular-nums text-[var(--text-primary)]">
            {metrics.breakEvenVolume === null ? 'Not reachable' : usd(metrics.breakEvenVolume)}
          </div>
        </div>
      </div>
      <p className="muted text-sm">One-time build cost is separate from monthly hosting and maintenance. Token and human escalation costs vary with volume. Every draft may also need human review, which is not priced here. Released capacity is not automatically cash saved; the payback figure is only meaningful if the benefit is realized and monetized without double-counting.</p>
      <BreakEvenChart marginPerTask={metrics.marginPerTask} fixedMonthly={metrics.fixedMonthly} volume={inputs.monthlyVolume} breakEven={metrics.breakEvenVolume} />
      <div className="rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
        <h3 className="!text-sm font-semibold">Scenario assumptions</h3>
        <ul className="mt-2 list-disc pl-5">
          {scenarios.map((scenario) => <li key={scenario.label}><strong>{scenario.label}:</strong> {scenario.assumption}.</li>)}
        </ul>
        <p className="muted mt-2">The bars compare variable cost per task only. They do not include fixed cost, build cost, review of accepted drafts, support, or uncertain benefits.</p>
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
      <div tabIndex={0} role="region" aria-label="Monthly cost range table" className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] text-sm">
        <table className="w-full border-collapse text-left">
          <caption className="px-3 py-2 text-left font-semibold">Monthly cost range at {usd(inputs.monthlyVolume)} tasks</caption>
          <thead><tr className="bg-[var(--bg-elevated)]"><th scope="col" className="px-3 py-2">Scenario</th><th scope="col" className="px-3 py-2">Variable / task</th><th scope="col" className="px-3 py-2">Variable + fixed / month</th></tr></thead>
          <tbody>{scenarios.map((scenario) => <tr key={scenario.label} className="border-t border-[var(--border-subtle)]"><th scope="row" className="px-3 py-2">{scenario.label}</th><td className="px-3 py-2">${scenario.value.toFixed(2)}</td><td className="px-3 py-2">${usd(scenario.value * inputs.monthlyVolume + inputs.monthlyHosting + inputs.monthlyMaintenance)}</td></tr>)}</tbody>
        </table>
      </div>
      </>}
    </Card>
  );
}
