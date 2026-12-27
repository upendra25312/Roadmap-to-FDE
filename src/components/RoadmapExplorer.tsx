import { Link, useSearchParams } from 'react-router-dom';
import { STAGE_LEARNING } from '../data/stageLearning';
import { STAGES, stagePath } from '../data/stages';
import type { StageId } from '../types/roadmap';

export function RoadmapExplorer() {
  const [params, setParams] = useSearchParams();
  const selectedId = STAGES.find((stage) => stage.id === params.get('stage'))?.id ?? 'hear';
  const selected = STAGES.find((stage) => stage.id === selectedId)!;
  const model = STAGE_LEARNING[selected.id];
  const select = (id: StageId) => setParams((previous) => {
    const next = new URLSearchParams(previous);
    next.set('stage', id);
    return next;
  }, { replace: true, state: { keepScroll: true } });
  return (
    <div className="card space-y-3">
      <h3>Explore a stage</h3>
      <div role="group" aria-label="Choose a roadmap stage" className="flex flex-wrap gap-2">
        {STAGES.map((stage) => <button key={stage.id} type="button" aria-pressed={selectedId === stage.id} onClick={() => select(stage.id)} className={`btn btn-sm ${selectedId === stage.id ? 'btn-primary' : 'btn-secondary'}`}>{stage.name}</button>)}
      </div>
      <div aria-live="polite" className="grid gap-2 text-sm sm:grid-cols-[7rem_1fr]">
        <span className="font-semibold">Outcome</span><span>{model.outcome}</span>
        <span className="font-semibold">First task</span><span>{model.firstTask}</span>
        <span className="font-semibold">Deliverable</span><span>{selected.proofOfWork[0].title}</span>
      </div>
      <Link to={stagePath(selected.id)} className="link">Open the {selected.name} lesson</Link>
    </div>
  );
}
