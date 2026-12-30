import { useState } from 'react';
import {
  Activity,
  Database,
  FileSearch,
  KeyRound,
  Server,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '../ui/Primitives';

interface ArchNode {
  icon: LucideIcon;
  label: string;
  boundary: 'Client' | 'Trust' | 'Data / Model' | 'Governance';
  detail: string;
}

interface ArchPattern {
  id: string;
  title: string;
  whenToUse: string;
  whenNotToUse: string;
  failureMode: string;
  opsOwner: string;
  nodes: ArchNode[];
}

const PATTERNS: ArchPattern[] = [
  {
    id: 'rag',
    title: '1. Secure knowledge / RAG',
    whenToUse: 'Unstructured internal policies or tickets where answers change frequently and citations are mandatory.',
    whenNotToUse: 'Structured exact-match lookups (use SQL/API) or small static FAQs (use search without generation).',
    failureMode: 'Model timeout or no permitted source → return permitted links only or escalate; never fabricate policy.',
    opsOwner: 'Data owner (source freshness & ACL sync) + App SRE (latency & eval drift).',
    nodes: [
      { icon: KeyRound, label: 'Sign-in & token', boundary: 'Client', detail: 'Caller authenticates; backend ignores browser-supplied account IDs.' },
      { icon: ShieldCheck, label: 'Entitlement filter', boundary: 'Trust', detail: 'Resolve allowed tenant/group IDs before any retrieval call runs.' },
      { icon: FileSearch, label: 'ACL-filtered retrieval', boundary: 'Data / Model', detail: 'Return only permitted, non-superseded chunks with document owner & date.' },
      { icon: Sparkles, label: 'Bounded model draft', boundary: 'Data / Model', detail: 'Draft with mandatory source IDs; no tool write authority.' },
      { icon: UserCheck, label: 'Human review / send', boundary: 'Governance', detail: 'Operator verifies citations before sending consequential replies.' },
    ],
  },
  {
    id: 'agent',
    title: '2. Tool-using workflow agent',
    whenToUse: 'Bounded multi-step tasks reading live systems and proposing updates that require typed schemas and approval.',
    whenNotToUse: 'Fixed sequential steps (use deterministic workflow code) or unattended financial/legal commitments.',
    failureMode: 'Malformed JSON, tool 503 or cap tripped → fail closed, hold action and alert reviewer; idempotency keys block duplicate writes.',
    opsOwner: 'Service owner (write-tool policies & caps) + SRE Lead (tracing & alert routing).',
    nodes: [
      { icon: KeyRound, label: 'Caller identity', boundary: 'Client', detail: 'Token propagated per request; no shared static admin keys.' },
      { icon: Server, label: 'Policy & schema gate', boundary: 'Trust', detail: 'Deterministic code validates JSON schema, rate caps and allowed actions.' },
      { icon: Wrench, label: 'Authorised tool call', boundary: 'Trust', detail: 'MCP or REST API re-checks caller permissions on every read/write.' },
      { icon: UserCheck, label: 'Human approval gate', boundary: 'Governance', detail: 'Mandatory explicit approval for irreversible or high-value actions.' },
      { icon: Activity, label: 'Audit & trace log', boundary: 'Governance', detail: 'Immutable decision trace (PII-scrubbed) feeding regression evals.' },
    ],
  },
  {
    id: 'landing-zone',
    title: '3. Enterprise AI landing zone',
    whenToUse: 'Multiple AI pods need consistent identity, networking, model gateway, observability and cost tagging.',
    whenNotToUse: 'Single early prototype testing whether data exists—do not stall discovery waiting for full platform build.',
    failureMode: 'Gateway quota hit or region failover → enforce per-team token budgets, circuit breakers and tested rollback.',
    opsOwner: 'Cloud Platform Team (Terraform/Bicep IaC & FinOps tags) + Security (policy guardrails).',
    nodes: [
      { icon: ShieldCheck, label: 'Identity & secrets', boundary: 'Trust', detail: 'Managed identities, RBAC and secret store; zero repo credentials.' },
      { icon: Server, label: 'AI model gateway', boundary: 'Trust', detail: 'Centralised routing, rate limits, fallback models and token chargeback.' },
      { icon: Database, label: 'Governed data plane', boundary: 'Data / Model', detail: 'Classification labels, retention policies and access-controlled stores.' },
      { icon: Activity, label: 'Eval & telemetry', boundary: 'Governance', detail: 'OpenTelemetry traces, scheduled regression evals and PII log scrubbing.' },
      { icon: UserCheck, label: 'CI/CD release gate', boundary: 'Governance', detail: 'Automated tests + security scan + rehearsed rollback per deployment.' },
    ],
  },
];

const BOUNDARY_TONE: Record<ArchNode['boundary'], 'neutral' | 'accent' | 'info' | 'warn'> = {
  Client: 'neutral',
  Trust: 'warn',
  'Data / Model': 'info',
  Governance: 'accent',
};

export function PracticeArchitectureDiagrams() {
  const [selectedId, setSelectedId] = useState(PATTERNS[0].id);
  const pattern = PATTERNS.find((p) => p.id === selectedId)!;

  return (
    <div className="card space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="!text-lg">Conceptual reference architectures</h3>
        <Badge tone="neutral">Conceptual reference — not deployed</Badge>
      </div>
      <p className="muted text-sm">
        Vendor-neutral component flows showing trust boundaries, identity checks, failure handling and Day-2 ownership.
        Adapt to workload risk rather than adding multi-agent or MCP complexity by default.
      </p>

      <div role="group" aria-label="Select architecture pattern" className="flex flex-wrap gap-2">
        {PATTERNS.map((p) => (
          <button
            key={p.id}
            type="button"
            aria-pressed={p.id === selectedId}
            onClick={() => setSelectedId(p.id)}
            className={`btn btn-sm ${p.id === selectedId ? 'btn-primary' : 'btn-secondary'}`}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="space-y-4">
        <ol
          aria-label={`${pattern.title} request flow`}
          className="grid gap-3 md:grid-cols-5"
        >
          {pattern.nodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <li
                key={node.label}
                className="flex flex-col gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="tile-icon flex h-8 w-8 shrink-0 items-center justify-center">
                    <Icon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <Badge tone={BOUNDARY_TONE[node.boundary]}>{node.boundary}</Badge>
                </div>
                <p className="text-sm font-semibold">
                  {idx + 1}. {node.label}
                </p>
                <p className="muted">{node.detail}</p>
              </li>
            );
          })}
        </ol>

        <dl className="grid gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs sm:grid-cols-[11rem_1fr]">
          <dt className="font-semibold">When to use</dt>
          <dd className="muted">{pattern.whenToUse}</dd>
          <dt className="font-semibold">When not to use</dt>
          <dd className="muted">{pattern.whenNotToUse}</dd>
          <dt className="font-semibold">Failure handling</dt>
          <dd className="muted">{pattern.failureMode}</dd>
          <dt className="font-semibold">Operational ownership</dt>
          <dd className="muted">{pattern.opsOwner}</dd>
        </dl>
      </div>
    </div>
  );
}
