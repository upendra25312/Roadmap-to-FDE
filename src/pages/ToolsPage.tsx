import { useMemo, useState } from 'react';
import { useItemFocus } from '../hooks/useItemFocus';
import { useLocation } from 'react-router-dom';
import { LayoutGrid, Table } from 'lucide-react';
import type { StackLens, StageId, ToolCategory, ToolPriority } from '../types/roadmap';
import { TOOLS } from '../data/tools';
import { Badge, Card } from '../components/ui/Primitives';

const STAGES_FILTER: ('all' | StageId)[] = ['all', 'hear', 'prototype', 'build', 'ship', 'run'];
const PRIORITY_FILTER: ('all' | ToolPriority)[] = ['all', 'learn-first', 'learn-next', 'good-to-know'];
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

export function ToolsPage({ stackLens }: { stackLens: StackLens }) {
  const [view, setView] = useState<'bubble' | 'table'>('bubble');
  const [stageFilter, setStageFilter] = useState<'all' | StageId>('all');
  const [priorityFilter, setPriorityFilter] = useState<'all' | ToolPriority>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ToolCategory>('all');
  const [search, setSearch] = useState('');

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
  }

  const filtered = useMemo(() => {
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
                  <td className="px-4 py-3 text-[var(--status-info)]">{tool.azureEquivalent}</td>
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
