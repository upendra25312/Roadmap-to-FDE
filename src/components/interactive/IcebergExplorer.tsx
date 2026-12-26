import { useState } from 'react';
import { Badge, Card } from '../ui/Primitives';

const BELOW_WATERLINE_LAYERS = [
  'Data ACLs & hygiene',
  'Messy edge-case evals',
  'Deterministic policy gates',
  'Tool error & timeout handling',
  'Security & PII masking',
  'Human hand-off with context',
  'Cost & token telemetry',
  'Drift & ownership handover',
];

export function IcebergExplorer() {
  const [focus, setFocus] = useState<'above' | 'below'>('below');

  return (
    <Card bento className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Badge tone="info">REALITY CHECK</Badge>
          <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
            Below the Waterline: Demo vs. Production
          </h2>
        </div>

        <div role="group" aria-label="Iceberg depth toggle" className="flex gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            aria-pressed={focus === 'above'}
            onClick={() => setFocus('above')}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              focus === 'above'
                ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Above Waterline (Demo)
          </button>
          <button
            type="button"
            aria-pressed={focus === 'below'}
            onClick={() => setFocus('below')}
            className={`rounded-md px-3 py-1 text-xs font-medium ${
              focus === 'below'
                ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            Below Waterline (Production)
          </button>
        </div>
      </div>

      <div className="grid items-center gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <svg
            viewBox="0 0 360 240"
            role="img"
            aria-label="Iceberg diagram contrasting weekend demo above the waterline with 8 production engineering layers below"
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2"
          >
            {/* Waterline */}
            <line
              x1="12"
              y1="82"
              x2="348"
              y2="82"
              stroke="var(--status-info)"
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text x="16" y="74" fill="var(--status-info)" fontSize="10" fontFamily="var(--font-mono)">
              WATERLINE (~10% VISIBLE)
            </text>

            {/* Above tip */}
            <polygon
              points="180,22 222,82 138,82"
              fill={focus === 'above' ? 'var(--accent)' : 'var(--bg-elevated)'}
              fillOpacity={focus === 'above' ? '0.35' : '0.8'}
              stroke={focus === 'above' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="2"
            />
            <text x="180" y="62" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600">
              Weekend Demo
            </text>

            {/* Below mass */}
            <polygon
              points="138,82 222,82 288,162 240,224 118,224 72,158"
              fill={focus === 'below' ? 'var(--accent)' : 'var(--bg-elevated)'}
              fillOpacity={focus === 'below' ? '0.18' : '0.55'}
              stroke={focus === 'below' ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="2"
            />
            <text x="180" y="138" textAnchor="middle" fill="var(--text-primary)" fontSize="12" fontWeight="700">
              Last-Mile Engineering
            </text>
            <text x="180" y="158" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">
              8 Production Layers
            </text>
          </svg>
        </div>

        <div className="lg:col-span-7">
          {focus === 'above' ? (
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
              <div className="font-mono text-xs text-[var(--accent)]">ABOVE WATERLINE · ~WEEKEND OF WORK</div>
              <p className="mt-2 text-sm text-[var(--text-primary)]">
                Calling a frontier model API with 5 clean sample PDFs and a slick chat UI takes 48 hours. It impresses in a boardroom—and fails on day one of real traffic.
              </p>
            </div>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {BELOW_WATERLINE_LAYERS.map((layer, idx) => (
                <div
                  key={layer}
                  className="bento-card flex items-center gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/70 px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]/60"
                >
                  <span className="font-mono text-[var(--accent)]">0{idx + 1}</span>
                  <span>{layer}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
