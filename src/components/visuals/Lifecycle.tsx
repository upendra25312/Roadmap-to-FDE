import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Ban, RotateCcw } from 'lucide-react';
import { STAGE_GATES } from '../../data/readiness';
import { STAGE_LEARNING } from '../../data/stageLearning';
import { STAGES, stagePath } from '../../data/stages';
import { BACKWARD_GATES } from '../../data/visuals';
import { Visual } from './parts';

export function Lifecycle() {
  const [selected, setSelected] = useState<string>(STAGES[0].id);
  const stage = STAGES.find((s) => s.id === selected);
  const back = BACKWARD_GATES.find((g) => g.id === selected);

  return (
    <Visual id="lifecycle" title="Walk the five stages" why="Work does not only move forward. Choose a stage, or one of the two ways back or out.">
      <ol aria-label="Five stages" className="grid gap-2 sm:grid-cols-5">
        {STAGES.map((s) => (
          <li key={s.id}>
            <button type="button" aria-pressed={selected === s.id} className={`btn w-full ${selected === s.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSelected(s.id)}>{s.number}. {s.name}</button>
          </li>
        ))}
      </ol>
      <div className="space-y-1">
        <div aria-hidden="true" className="flow-line flow-back" />
        <p className="muted text-center text-xs">Field lessons go back to the product team, and into the next Discover.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {BACKWARD_GATES.map((g) => {
          const Icon = g.id === 'rescope' ? RotateCcw : Ban;
          return (
            <button key={g.id} type="button" aria-pressed={selected === g.id} className={`btn btn-sm ${selected === g.id ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setSelected(g.id)}>
              <Icon aria-hidden="true" className="h-4 w-4" /> Backward gate: {g.title}
            </button>
          );
        })}
      </div>
      <div key={selected} aria-live="polite" className="flash space-y-2 rounded-lg border border-[var(--border-strong)] p-3">
        {stage ? (
          <>
            <p><strong>First task:</strong> {STAGE_LEARNING[stage.id].firstTask}</p>
            <p><strong>Exit criterion:</strong> {STAGE_GATES[stage.id].moveOn}</p>
            <p><strong>How it usually fails:</strong> {STAGE_GATES[stage.id].fails}</p>
            <p><Link to={stagePath(stage.id)} className="link">Open the {stage.name} stage</Link></p>
          </>
        ) : (
          <>
            <p><strong>When:</strong> {back!.when}</p>
            <p><strong>Then:</strong> {back!.then}</p>
          </>
        )}
      </div>
    </Visual>
  );
}
