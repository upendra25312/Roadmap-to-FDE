import { useState } from 'react';
import { Badge, Card } from '../ui/Primitives';

interface Stakeholder {
  id: string;
  side: 'Client Side' | 'Build Side';
  role: string;
  caresAbout: string;
  question: string;
}

const STAKEHOLDERS: Stakeholder[] = [
  {
    id: 'biz-owner',
    side: 'Client Side',
    role: 'Business Owner / Sponsor',
    caresAbout: 'Measurable cycle-time reduction, ROI, and zero reputational or legal surprises.',
    question: '"Which single metric makes this a clear win in 90 days?"',
  },
  {
    id: 'end-users',
    side: 'Client Side',
    role: 'Daily End Users / Operators',
    caresAbout: 'Fewer clicks, trustworthy answers with citations, and fast manual override.',
    question: '"Show me the last 3 tickets that forced you to copy-paste across 4 tabs."',
  },
  {
    id: 'it-sec',
    side: 'Client Side',
    role: 'IT, InfoSec & Legal',
    caresAbout: 'Index-time ACLs, PII masking, audit trails, and strict forbidden-promise boundaries.',
    question: '"What data must never cross tenant boundaries, and what may the AI never promise?"',
  },
  {
    id: 'core-team',
    side: 'Build Side',
    role: 'Core Product Team',
    caresAbout: 'Reusable platform capabilities rather than one-off client snowflakes.',
    question: '"Which pattern from this deployment should graduate into the core product?"',
  },
  {
    id: 'models-plat',
    side: 'Build Side',
    role: 'Models & Platforms',
    caresAbout: 'Latency budgets, eval regression gates, token economics, and gateway quotas.',
    question: '"What is the smallest model that passes our 20-case acceptance matrix?"',
  },
  {
    id: 'pod',
    side: 'Build Side',
    role: 'Pod of 2–4 Engineers',
    caresAbout: 'Clear 1-page specs, recorded-LLM CI tests, and clean Day-2 handover.',
    question: '"Are our unhappy paths and rollback triggers tested before pilot?"',
  },
];

export function StakeholderDiagram() {
  const [selectedId, setSelectedId] = useState<string>(STAKEHOLDERS[0].id);
  const selected = STAKEHOLDERS.find((s) => s.id === selectedId) ?? STAKEHOLDERS[0];

  const clientSide = STAKEHOLDERS.filter((s) => s.side === 'Client Side');
  const buildSide = STAKEHOLDERS.filter((s) => s.side === 'Build Side');

  return (
    <Card className="space-y-4">
      <div>
        <Badge tone="info">OPERATING POSITION</Badge>
        <h2 className="mt-2 text-xl font-bold text-[var(--text-primary)]">
          Where You Sit: Client Side &lt;-&gt; FDE &lt;-&gt; Engineering Side
        </h2>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Select any stakeholder to inspect what they care about and the discovery question to ask them.
        </p>
      </div>

      <div className="grid items-center gap-4 lg:grid-cols-3">
        <div className="space-y-2">
          <div className="font-mono text-xs uppercase text-[var(--text-secondary)]">Client Side</div>
          {clientSide.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selectedId === item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                selectedId === item.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {item.role}
            </button>
          ))}
        </div>

        <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] p-5 text-center">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
            THE FDE BRIDGE
          </div>
          <div className="mt-1 text-base font-bold text-[var(--text-primary)]">
            Translates Messy Reality Into Deterministic Systems
          </div>
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            Owns discovery, prototype triage, production integration, and Day-2 handover.
          </p>
        </div>

        <div className="space-y-2">
          <div className="font-mono text-xs uppercase text-[var(--text-secondary)]">Build Side</div>
          {buildSide.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={selectedId === item.id}
              onClick={() => setSelectedId(item.id)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                selectedId === item.id
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {item.role}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 p-4 sm:grid-cols-2">
        <div>
          <div className="font-mono text-[11px] uppercase text-[var(--accent)]">
            What {selected.role} Cares About
          </div>
          <p className="mt-1 text-sm text-[var(--text-primary)]">{selected.caresAbout}</p>
        </div>
        <div>
          <div className="font-mono text-[11px] uppercase text-[var(--status-info)]">
            Discovery Question to Ask
          </div>
          <p className="mt-1 text-sm italic text-[var(--text-primary)]">{selected.question}</p>
        </div>
      </div>
    </Card>
  );
}
