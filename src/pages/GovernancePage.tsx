import { FileSearch, Scale, Zap } from 'lucide-react';
import { AttackLab } from '../components/AttackLab';
import { Flow } from '../components/Flow';
import { HumanReview } from '../components/HumanReview';
import { AzureGovernanceSection } from '../components/azure/AzureLens';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { Badge, ExternalLink, PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { ecosystemFor } from '../data/ecosystems';
import { GOVERNANCE_NODES, OWASP_2026_ITEMS, REGULATED_FLOW_STEPS } from '../data/governance';
import { SOURCES_REGISTRY } from '../data/sources';
import { useItemFocus } from '../hooks/useItemFocus';

export default function GovernancePage() {
  const lens = useApp().state.stackLens;
  const azure = lens === 'azure';
  const eco = ecosystemFor(lens);
  useItemFocus();
  return (
    <div className="space-y-12">
      <PageHeader
        title="Governance and safety"
        lead="One useful pattern puts a model call inside conventional software that controls what it can read and do. It is not the only architecture. Some controls are deterministic; model behaviour and semantic checks remain probabilistic, so test, monitor and plan for failure."
      />
      <ExamplesToggle />

      <section aria-labelledby="controls-h" className="space-y-3">
        <h2 id="controls-h">Six different checks, six different guarantees</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {GOVERNANCE_NODES.map((n) => (
            <li key={n.id} className="card space-y-2 text-sm">
              <h3>{n.title}</h3>
              <Badge tone={n.behaviour === 'Deterministic' ? 'info' : 'warn'}>{n.behaviour}</Badge>
              <p className="muted">{n.summary}</p>
              <ul className="list-disc space-y-1 pl-5">
                {n.controls.map((c) => <li key={c}>{c}</li>)}
              </ul>
              {eco && <p><strong>{eco.label} option:</strong> {eco.governance[n.id]}</p>}
            </li>
          ))}
        </ul>
      </section>

      <AttackLab />

      <HumanReview />

      <section aria-labelledby="flow-h" className="space-y-3">
        <h2 id="flow-h">For regulated decisions: evidence, policy, action</h2>
        <p className="muted prose-width">A model may read signals and recommend an option. Policy code or an authorised person approves, declines or holds it.</p>
        <Flow
          headings
          steps={REGULATED_FLOW_STEPS.map((item, i) => ({
            icon: [FileSearch, Scale, Zap][i],
            label: item.step,
            detail: <><p className="font-medium text-[var(--text-primary)]">{item.actor}</p><p>{item.detail}</p></>,
          }))}
        />
      </section>

      <section aria-labelledby="owasp-h" className="space-y-3">
        <h2 id="owasp-h">OWASP GenAI LLM Top 10 (2026)</h2>
        <p className="muted prose-width text-sm">
          The names are OWASP’s. The mitigations and product mappings are our summaries: they reduce risk and do not remove it.
        </p>
        <p className="flex flex-wrap gap-x-4 text-sm">
          {SOURCES_REGISTRY.find((s) => s.id === 'src-owasp-2026')!.links.map((l) => (
            <ExternalLink key={l.url} href={l.url}>{l.label}</ExternalLink>
          ))}
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {OWASP_2026_ITEMS.map((item) => (
            <li key={item.code} data-item-id={`owasp-${item.code}`} tabIndex={-1} className="card space-y-1.5 text-sm">
              <h3>{item.code}: {item.name}</h3>
              <p className="muted">{item.mitigation}</p>
              {eco && <p><strong>{eco.label} option:</strong> {eco.owasp[item.code]}</p>}
            </li>
          ))}
        </ul>
      </section>

      {azure && <AzureGovernanceSection />}
      {eco && !azure && <p className="muted prose-width text-sm">{eco.note} The extra Azure material (shared-responsibility table, learning paths and platform pitfalls) has no {eco.label} counterpart here.</p>}
    </div>
  );
}
