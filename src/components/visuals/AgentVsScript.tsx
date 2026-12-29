import { useState } from 'react';
import { WORKFLOW, WRITES, gauges, type Level } from '../../data/visuals';
import { Visual } from './parts';

const WIDTH: Record<Level, string> = { Low: '25%', Medium: '60%', High: '95%' };
const COLOUR: Record<Level, string> = { Low: 'var(--status-info)', Medium: 'var(--status-warn)', High: 'var(--status-risk)' };

export function AgentVsScript() {
  const [agent, setAgent] = useState<boolean[]>(() => WORKFLOW.map(() => false));
  const [log, setLog] = useState<{ id: string; line: string }[]>([]);
  const result = gauges(agent);

  return (
    <Visual id="agent-or-script" title="Script or agent?" why="Use a model where the input is messy, and code where the rule is fixed. Gate every write.">
      <ul className="space-y-2">
        {WORKFLOW.map((step, i) => (
          <li key={step.name} className="rounded-lg border border-[var(--border-subtle)] p-3">
            <label className="flex min-h-11 cursor-pointer items-center gap-3">
              <input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={agent[i]} onChange={() => setAgent(agent.map((on, j) => (j === i ? !on : on)))} />
              <span><strong>{step.name}</strong>: use an AI agent</span>
            </label>
            <p className="muted pl-8">{agent[i] ? step.agent : step.script}</p>
          </li>
        ))}
      </ul>
      <dl className="grid gap-3 sm:grid-cols-3" aria-live="polite">
        {([['Cost', result.cost], ['Latency', result.latency], ['Failure risk', result.risk]] as const).map(([name, level]) => (
          <div key={name} data-testid={`gauge-${name}`} className="space-y-1">
            <dt className="font-semibold">{name}: {level}</dt>
            <dd aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]"><div className="h-full rounded-full transition-[width] motion-reduce:transition-none" style={{ width: WIDTH[level], background: COLOUR[level] }} /></dd>
          </div>
        ))}
      </dl>
      <p className="muted text-xs">Relative levels for comparison, not measurements. {result.misfits === 0 ? 'Every step now uses the better fit.' : `${result.misfits} of ${WORKFLOW.length} steps use the poorer fit.`}</p>

      <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
        <h3>Approval queue for tool calls (MCP or any other)</h3>
        <ul className="space-y-2">
          {WRITES.map((write) => {
            const decided = log.some((entry) => entry.id === write.id);
            return (
              <li key={write.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] p-3">
                <div><p className="font-semibold">{write.title}</p><p className="muted">{write.note}</p></div>
                {write.blocked ? <span className="font-semibold text-[var(--status-risk)]">Blocked</span> : (
                  <span className="flex gap-2">
                    {(['Approve', 'Reject'] as const).map((action) => (
                      <button key={action} type="button" aria-disabled={decided} aria-label={`${action}: ${write.title}`} className="btn btn-secondary btn-sm" onClick={() => !decided && setLog((prev) => [...prev, { id: write.id, line: `${action === 'Approve' ? 'Approved' : 'Rejected'}: ${write.title}` }])}>{action}</button>
                    ))}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
        <div className="flex items-center justify-between gap-2">
          <h3>Audit log</h3>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setLog([])}>Reset queue</button>
        </div>
        <div role="log" aria-label="Audit log">
        <ol className="list-decimal space-y-1 pl-5">
          {WRITES.filter((w) => w.blocked).map((w) => <li key={w.id}>Blocked by policy: {w.title}</li>)}
          {log.map((entry) => <li key={entry.id} className="flash">{entry.line}</li>)}
        </ol>
        </div>
      </div>
    </Visual>
  );
}
