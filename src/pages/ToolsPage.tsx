import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AzureGotchasCard, CertificationStrip, PlatformDecisionStrip } from '../components/azure/AzureLens';
import { StatusBadge, StatusPills } from '../components/EcosystemLens';
import { ecosystemFor } from '../data/ecosystems';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { ExternalLink, PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { STAGES } from '../data/stages';
import { MINIMAL_STACK, TOOL_EXERCISES, TOOLS } from '../data/tools';
import { useItemFocus } from '../hooks/useItemFocus';
import type { StageId, ToolItem, ToolPriority } from '../types/roadmap';

const PRIORITY_LABELS: Record<ToolPriority, string> = {
  'learn-first': 'Core',
  'learn-next': 'Add when needed',
  'good-to-know': 'Optional',
};
const STATUS_FILTER = ['All', 'GA', 'Preview', 'Verify Docs'] as const;
type StatusFilter = (typeof STATUS_FILTER)[number];

/** A mixed-maturity tool counts under each of its statuses; an unbadged one needs checking. */
function statusesOf(tool: ToolItem): StatusFilter[] {
  const found = new Set<StatusFilter>();
  for (const status of [tool.releaseStatus, ...(tool.featureStatuses ?? []).map((f) => f.status)]) {
    if (status === 'GA / Preview') found.add('GA').add('Preview');
    else if (status === 'Verify' || status === 'Verify Docs') found.add('Verify Docs');
    else if (status) found.add(status);
  }
  return found.size ? [...found] : ['Verify Docs'];
}
const hasStatus = (tool: ToolItem, status: StatusFilter) => status === 'All' || statusesOf(tool).includes(status);

export default function ToolsPage() {
  const lens = useApp().state.stackLens;
  const azure = lens === 'azure';
  const eco = ecosystemFor(lens);
  // Release statuses are recorded per Azure option, so the filter applies only to them.
  const other = eco && !azure ? eco : null;
  const [stageFilter, setStageFilter] = useState<'all' | StageId>('all');
  const [priority, setPriority] = useState<'all' | ToolPriority>('all');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<StatusFilter>('All');

  // A search result must be visible, so clear any filter that could hide it.
  const itemId = useItemFocus();
  const { key } = useLocation();
  const [shownKey, setShownKey] = useState<string | null>(null);
  if (itemId && key !== shownKey) {
    setShownKey(key);
    setStageFilter('all');
    setPriority('all');
    setSearch('');
    setStatus('All');
  }

  const q = search.trim().toLowerCase();
  const matching = TOOLS.filter(
    (t) =>
      (stageFilter === 'all' || t.stageIds.includes(stageFilter)) &&
      (priority === 'all' || t.priority === priority) &&
      `${t.capability} ${t.general.name} ${t.azure.name} ${other?.tools[t.id]?.name ?? ''} ${t.difference}`.toLowerCase().includes(q)
  );
  const shown = other ? matching : matching.filter((t) => hasStatus(t, status));

  return (
    <div className="space-y-8">
      <PageHeader title="Tools by capability" lead="Pick by the job to be done. Options in the same row may sit at different layers, so read the differences before swapping one for another." />
      <section aria-labelledby="minimal-h" className="card space-y-2">
        <h2 id="minimal-h">Start small</h2>
        <p className="muted text-sm">You do not need to learn every product here. A first system can use:</p>
        <ul className="list-disc space-y-1 pl-5 text-sm">
          {MINIMAL_STACK.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </section>
      <ExamplesToggle />

      <div className="space-y-3">
        <div className="flex flex-wrap gap-3">
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Filter by capability or product" aria-label="Filter tools" className="field w-full max-w-sm" />
          <select aria-label="Filter by stage" value={stageFilter} onChange={(e) => setStageFilter(e.target.value as 'all' | StageId)} className="field">
            <option value="all">All stages</option>
            {STAGES.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <select aria-label="Filter by priority" value={priority} onChange={(e) => setPriority(e.target.value as 'all' | ToolPriority)} className="field">
            <option value="all">All priorities</option>
            {Object.entries(PRIORITY_LABELS).map(([v, label]) => <option key={v} value={v}>{label}</option>)}
          </select>
        </div>
        {other ? <p className="muted text-sm">{other.note}</p> : <div role="group" aria-label="Filter by release status" className="flex flex-wrap items-center gap-2">
          <span className="muted text-sm">Azure release status:</span>
          {STATUS_FILTER.map((s) => (
            <button key={s} type="button" aria-pressed={status === s} onClick={() => setStatus(s)} className={`btn btn-sm ${status === s ? 'btn-primary' : 'btn-secondary'}`}>
              {s} ({matching.filter((t) => hasStatus(t, s)).length})
            </button>
          ))}
        </div>}
      </div>

      <p role="status" className="muted text-sm">{shown.length} of {TOOLS.length} capabilities shown</p>
      <ul className="space-y-4">
        {shown.map((t) => (
          <li key={t.id} data-item-id={`tool-${t.id}`} tabIndex={-1} className="card space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="!text-lg">{t.capability}</h2>
              <span className="muted text-xs">{PRIORITY_LABELS[t.priority]} · {t.stageIds.map((id) => STAGES.find((s) => s.id === id)!.name).join(', ')}</span>
            </div>
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
              {([['General option', t.general], other ? [`${other.label} option`, other.tools[t.id]] as const : ['Azure implementation option', t.azure] as const] as const).map(([label, option]) => (
                <div key={label}>
                  <dt className="muted">{label}</dt>
                  <dd>{!option ? 'None listed; use the general option.' : <>
                    <strong>{option.name}</strong> <span className="muted">· {option.layer}</span>
                    <br />
                    <ExternalLink href={option.docs}>Documentation<span className="sr-only"> for {option.name}</span></ExternalLink>
                  </>}</dd>
                </div>
              ))}
              <div><dt className="muted">Important differences</dt><dd>{other ? (other.tools[t.id]?.difference ?? 'No difference to note.') : t.difference}</dd></div>
              <div><dt className="muted">When to use it</dt><dd>{t.when}</dd></div>
            </dl>
            <details className="text-sm">
              <summary className="link cursor-pointer">Try it: a first exercise</summary>
              <p className="mt-1">{TOOL_EXERCISES[t.id][azure ? 'azure' : 'general']}</p>
            </details>
            <div className="space-y-1">
              {!other && t.legacyNames && <p className="muted text-xs">Formerly {t.legacyNames.join(' + ')}</p>}
              {!other && (t.releaseStatus || t.featureStatuses) ? <StatusPills item={t} /> : <StatusBadge status="Verify Docs" />}
            </div>
          </li>
        ))}
      </ul>

      {azure && <PlatformDecisionStrip />}
      {azure && <CertificationStrip />}
      {azure && <AzureGotchasCard />}
    </div>
  );
}
