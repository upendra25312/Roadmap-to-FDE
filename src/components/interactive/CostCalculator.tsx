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
};

function clampNonNeg(value: number, max?: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  if (max !== undefined && value > max) return max;
  return value;
}

export function CostCalculator({ compact = false }: { compact?: boolean }) {
  const [inputs, setInputs] = useState<CostInputs>(DEFAULT_INPUTS);

  const updateField = (key: keyof CostInputs, raw: string, max?: number) => {
    const parsed = parseFloat(raw);
    setInputs((prev) => ({
      ...prev,
      [key]: clampNonNeg(Number.isNaN(parsed) ? 0 : parsed, max),
    }));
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
    const monthlySavings = monthlyManualBaseline - monthlyRunRate;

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
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Token prices below are <strong>editable sample assumptions</strong>. Always include retry loops and human escalation costs.
          </p>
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
            value={inputs.avgInputTokens}
            onChange={(e) => updateField('avgInputTokens', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Avg Output Tokens</span>
          <input
            type="number"
            min={0}
            value={inputs.avgOutputTokens}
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
            value={inputs.callsPerTask}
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
            value={inputs.loopMultiplier}
            onChange={(e) => updateField('loopMultiplier', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
        <label className="block text-xs">
          <span className="text-[var(--text-secondary)]">Monthly Tasks</span>
          <input
            type="number"
            min={0}
            value={inputs.monthlyVolume}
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
            value={inputs.pricePer1MInput}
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
            value={inputs.pricePer1MOutput}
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
            value={inputs.escalationPct}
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
            value={inputs.humanEscalationCost}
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
            value={inputs.manualBaselineCost}
            onChange={(e) => updateField('manualBaselineCost', e.target.value)}
            className="mt-1 w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 font-mono text-xs text-[var(--text-primary)]"
          />
        </label>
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
            {metrics.monthlySavings >= 0 ? '+' : '-'}$
            {Math.abs(metrics.monthlySavings).toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
        </div>
      </div>

      {/* Inline SVG Sensitivity Chart */}
      <div>
        <div className="mb-2 text-xs font-medium text-[var(--text-secondary)]">
          Break-Even Sensitivity ($ per task vs. Manual Baseline)
        </div>
        <svg
          viewBox="0 0 540 135"
          role="img"
          aria-label="Break-even sensitivity bar chart comparing manual baseline and AI blended cost"
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2"
        >
          {bars.map((bar, idx) => {
            const y = 12 + idx * 30;
            const width = Math.max(4, Math.min(310, (bar.value / maxBar) * 310));
            return (
              <g key={bar.label}>
                <text x="8" y={y + 15} fill="var(--text-secondary)" fontSize="11" fontFamily="var(--font-sans)">
                  {bar.label}
                </text>
                <rect
                  x="150"
                  y={y + 3}
                  width={width}
                  height="16"
                  rx="4"
                  fill={bar.color}
                  fillOpacity="0.88"
                />
                <text
                  x={158 + width}
                  y={y + 15}
                  fill="var(--text-primary)"
                  fontSize="11"
                  fontFamily="var(--font-mono)"
                >
                  ${bar.value.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </Card>
  );
}
