import { useState } from 'react';
import type { StackLens } from '../types/roadmap';
import {
  GOVERNANCE_NODES,
  OWASP_2026_ITEMS,
  REGULATED_FLOW_STEPS,
} from '../data/governance';
import { Badge, Card } from '../components/ui/Primitives';

export function GovernancePage({ stackLens }: { stackLens: StackLens }) {
  const [selectedNodeId, setSelectedNodeId] = useState<string>(GOVERNANCE_NODES[0].id);
  const selectedNode =
    GOVERNANCE_NODES.find((n) => n.id === selectedNodeId) ?? GOVERNANCE_NODES[0];

  const centerNode = GOVERNANCE_NODES[0];
  const guardNodes = GOVERNANCE_NODES.slice(1);

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <Badge tone="accent">ZERO-TRUST ARCHITECTURE</Badge>
        <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          One Judgment Call in the Middle. Plain Engineering Around It.
        </h1>
        <p className="max-w-[68ch] text-sm text-[var(--text-secondary)] sm:text-base">
          An enterprise AI system is mostly deterministic software: permissions, routing, schema validation, policy gates, and human hand-offs surrounding a single probabilistic call.
        </p>
      </header>

      {/* Interactive Governance Canvas */}
      <Card className="space-y-6">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-3">
            {guardNodes.slice(0, 2).map((node) => (
              <button
                key={node.id}
                type="button"
                aria-pressed={selectedNodeId === node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  selectedNodeId === node.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-mono text-[11px] uppercase text-[var(--status-info)]">
                  Deterministic Guard
                </div>
                <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">{node.title}</div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{node.summary}</p>
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={selectedNodeId === centerNode.id}
            onClick={() => setSelectedNodeId(centerNode.id)}
            className={`flex flex-col items-center justify-center rounded-2xl border p-6 text-center transition-colors ${
              selectedNodeId === centerNode.id
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] hover:border-[var(--accent)]'
            }`}
          >
            <Badge tone="warn">PROBABILISTIC CORE</Badge>
            <div className="mt-3 text-lg font-bold text-[var(--text-primary)]">
              {centerNode.title}
            </div>
            <p className="mt-2 text-xs text-[var(--text-secondary)]">{centerNode.summary}</p>
          </button>

          <div className="space-y-3">
            {guardNodes.slice(2, 4).map((node) => (
              <button
                key={node.id}
                type="button"
                aria-pressed={selectedNodeId === node.id}
                onClick={() => setSelectedNodeId(node.id)}
                className={`w-full rounded-xl border p-4 text-left transition-colors ${
                  selectedNodeId === node.id
                    ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="font-mono text-[11px] uppercase text-[var(--status-info)]">
                  Deterministic Guard
                </div>
                <div className="mt-1 text-sm font-bold text-[var(--text-primary)]">{node.title}</div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{node.summary}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-[var(--text-primary)]">
              {selectedNode.title} — Controls ({stackLens === 'azure' ? 'Azure Enterprise' : 'Vendor-Neutral'})
            </h2>
            <Badge tone={selectedNode.role === 'probabilistic' ? 'warn' : 'info'}>
              {selectedNode.role}
            </Badge>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--text-secondary)]">
            {(stackLens === 'azure' ? selectedNode.azureControls : selectedNode.controls).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </Card>

      {/* Regulated Enterprise Flow */}
      <Card className="space-y-4">
        <div>
          <Badge tone="info">REGULATED / FINANCIAL SERVICES EXTENSION</Badge>
          <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
            Evidence -&gt; Policy Decision -&gt; Controlled Action
          </h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            An LLM may interpret risk signals and recommend an option, but deterministic policy code authorizes, declines, or holds—never the model.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {REGULATED_FLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4"
            >
              <div className="font-mono text-xs font-bold text-[var(--accent)]">{item.step}</div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">{item.actor}</div>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{item.detail}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* OWASP GenAI LLM Top 10 (2026) */}
      <Card className="space-y-4">
        <div>
          <Badge tone="risk">SECURITY STANDARD · AUG 2026</Badge>
          <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
            OWASP GenAI LLM Top 10 (2026) FDE Control Map
          </h2>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {OWASP_2026_ITEMS.map((item) => (
            <div
              key={item.code}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/50 p-3.5"
            >
              <div className="flex items-center gap-2">
                <Badge tone="risk">{item.code}</Badge>
                <span className="text-sm font-semibold text-[var(--text-primary)]">{item.name}</span>
              </div>
              <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                {stackLens === 'azure' ? item.azureControl : item.mitigation}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
export default GovernancePage;
