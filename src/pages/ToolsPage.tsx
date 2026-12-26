import { useMemo, useState } from 'react';
import { useItemFocus } from '../hooks/useItemFocus';
import { useLocation } from 'react-router-dom';
import { LayoutGrid, Table } from 'lucide-react';
import type { StackLens, StageId, ToolCategory, ToolItem, ToolPriority } from '../types/roadmap';
import { TOOLS } from '../data/tools';
import { Badge, Card } from '../components/ui/Primitives';
import { CertificationStrip, PlatformDecisionStrip, StatusBadge, StatusPills } from '../components/azure/AzureLens';

const STAGES_FILTER: ('all' | StageId)[] = ['all', 'hear', 'prototype', 'build', 'ship', 'run'];
const PRIORITY_FILTER: ('all' | ToolPriority)[] = ['all', 'learn-first', 'learn-next', 'good-to-know'];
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

const CATEGORY_FILTER: ('all' | ToolCategory)[] = [
  'all',
  'Discovery',
  'Prototyping',
  'Retrieval',
  'Agents',
  'Evals',
  'Security',
  'Delivery',
  'Observability',
];

function AzureToolMeta({ tool }: { tool: ToolItem }) {
  return (
    <div className="mt-1.5 space-y-1">
      {tool.legacyNames && (
        <div className="text-xs text-[var(--text-secondary)]">formerly {tool.legacyNames.join(' + ')}</div>
      )}
      {tool.releaseStatus || tool.featureStatuses ? <StatusPills item={tool} /> : <StatusBadge status="Verify Docs" />}
      {tool.learnUrl && (
        <a
          href={tool.learnUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[var(--accent)] underline underline-offset-2"
        >
          Source
        </a>
      )}
    </div>
  );
}

export function ToolsPage({ stackLens }: { stackLens: StackLens }) {
  const [view, setView] = useState<'bubble' | 'table'>('bubble');
  const [stageFilter, setStageFilter] = useState<'all' | StageId>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | ToolPriority>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ToolCategory>('all');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const azure = stackLens === 'azure';

  // A search result must be visible, so clear any filter that could hide it.
  const itemId = useItemFocus();
  const { key } = useLocation(); // new on every navigation, even to the same tool
  const [shownKey, setShownKey] = useState<string | null>(null);
  if (itemId && key !== shownKey) {
    setShownKey(key);
    setStageFilter('all');
    setPriorityFilter('all');
    setCategoryFilter('all');
    setSearch('');
    setStatusFilter('All');
  }

  const matching = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOOLS.filter((t) => {
      if (stageFilter !== 'all' && !t.stageIds.includes(stageFilter)) return false;
      if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
      if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
      if (q) {
        const hay = `${t.name} ${t.azureEquivalent} ${t.purpose} ${t.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [stageFilter, priorityFilter, categoryFilter, search]);
  // Status describes Azure services, so it only filters under the Azure lens.
  const hasStatus = (tool: ToolItem, status: StatusFilter) => status === 'All' || statusesOf(tool).includes(status);
  const filtered = azure ? matching.filter((t) => hasStatus(t, statusFilter)) : matching;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <Badge tone="accent">DUAL-LENS TOOL MATRIX</Badge>
          <h1 className="text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            Priority Tools: Vendor-Neutral ↔ Azure Enterprise
          </h1>
          <p className="max-w-[68ch] text-sm text-[var(--text-secondary)]">
            Active lens: <strong className="text-[var(--text-primary)]">{stackLens === 'azure' ? 'Azure Enterprise' : 'Vendor-Neutral'}</strong>. Master &ldquo;Learn First&rdquo; tools before expanding into specialized layers.
          </p>
        </div>

        <div className="flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
          <button
            type="button"
            aria-pressed={view === 'bubble'}
            onClick={() => setView('bubble')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              view === 'bubble'
                ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Bubble Priority
          </button>
          <button
            type="button"
            aria-pressed={view === 'table'}
            onClick={() => setView('table')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              view === 'table'
                ? 'bg-[var(--accent)] text-[var(--text-on-accent)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Table className="h-3.5 w-3.5" />
            Comparison Table
          </button>
        </div>
      </header>

      {azure && <PlatformDecisionStrip />}
      {azure && <CertificationStrip />}

      {/* Filters */}
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by tool name, Azure service, or purpose..."
            aria-label="Filter tools"
            className="w-full max-w-sm rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]"
          />

          <select
            aria-label="Filter by stage"
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value as 'all' | StageId)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
          >
            {STAGES_FILTER.map((s) => (
              <option key={s} value={s}>
                Stage: {s === 'all' ? 'All Stages' : s.toUpperCase()}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as 'all' | ToolPriority)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
          >
            {PRIORITY_FILTER.map((p) => (
              <option key={p} value={p}>
                Priority: {p === 'all' ? 'All Tiers' : p.replace('-', ' ')}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | ToolCategory)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
          >
            {CATEGORY_FILTER.map((c) => (
              <option key={c} value={c}>
                Category: {c === 'all' ? 'All' : c}
              </option>
            ))}
          </select>
        </div>
        {azure && (
          <div role="group" aria-label="Filter by release status" className="flex flex-wrap gap-2">
            {STATUS_FILTER.map((status) => (
              <button
                key={status}
                type="button"
                aria-pressed={statusFilter === status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  statusFilter === status
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--text-on-accent)]'
                    : 'border-[var(--border-strong)] text-[var(--text-secondary)]'
                }`}
              >
                {status} ({matching.filter((t) => hasStatus(t, status)).length})
              </button>
            ))}
          </div>
        )}
      </Card>

      {view === 'bubble' ? (
        <div className="flex flex-wrap gap-3">
          {filtered.map((tool) => {
            const sizeClass =
              tool.priority === 'learn-first'
                ? 'min-h-[124px] w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.5rem)] border-[var(--accent)]/50 bg-[var(--accent-soft)]'
                : tool.priority === 'learn-next'
                ? 'min-h-[108px] w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.6rem)] bg-[var(--bg-surface)]'
                : 'min-h-[96px] w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(20%-0.6rem)] bg-[var(--bg-elevated)]/60';

            return (
              <div
                key={tool.id}
                data-item-id={`tool-${tool.id}`}
                tabIndex={0}
                aria-label={`${tool.name}, Azure equivalent ${tool.azureEquivalent}, priority ${tool.priority}`}
                className={`flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] p-4 transition-colors hover:border-[var(--accent)] ${sizeClass}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={tool.priority === 'learn-first' ? 'accent' : 'neutral'}>
                      {tool.priority.replace('-', ' ')}
                    </Badge>
                    <span className="font-mono text-xs uppercase text-[var(--text-secondary)]">
                      {tool.stageIds.join(' · ')}
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-bold text-[var(--text-primary)]">
                    {stackLens === 'azure' ? tool.azureEquivalent : tool.name}
                  </div>
                  {azure && <AzureToolMeta tool={tool} />}
                </div>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{tool.purpose}</p>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
                <th className="px-4 py-3 font-mono">Vendor-Neutral</th>
                <th className="px-4 py-3 font-mono">Azure Enterprise</th>
                <th className="px-4 py-3 font-mono">Stage</th>
                <th className="px-4 py-3 font-mono">Priority</th>
                <th className="px-4 py-3 font-mono">Starter Lab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {filtered.map((tool) => (
                <tr key={tool.id} data-item-id={`tool-${tool.id}`} tabIndex={-1} className="hover:bg-[var(--bg-elevated)]/40">
                  <td className="px-4 py-3 font-semibold text-[var(--text-primary)]">{tool.name}</td>
                  <td className="px-4 py-3 text-[var(--status-info)]">
                    {tool.azureEquivalent}
                    {azure && <AzureToolMeta tool={tool} />}
                  </td>
                  <td className="px-4 py-3 font-mono uppercase text-[var(--text-secondary)]">
                    {tool.stageIds.join(', ')}
                  </td>
                  <td className="px-4 py-3">
                    <Badge tone={tool.priority === 'learn-first' ? 'accent' : 'neutral'}>
                      {tool.priority.replace('-', ' ')}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-[var(--text-secondary)]">
                    {stackLens === 'azure' ? tool.azureStarterLab : tool.starterLab}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
export default ToolsPage;
