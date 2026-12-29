import { CopyButton, Disclosure, DownloadButton } from './ui/Primitives';
import { STAGE_LEARNING, qualityId } from '../data/stageLearning';
import { useApp } from '../context/app';
import { stageById } from '../data/stages';
import { stageDoc } from '../lib/artifactDoc';
import type { StageId } from '../types/roadmap';

export function ArtifactViewer({ id }: { id: StageId }) {
  const model = STAGE_LEARNING[id];
  const file = stageById(id).name.toLowerCase();
  const starter = stageDoc(id, 'starter');
  const example = stageDoc(id, 'example');
  const { state, toggleQualityCheck } = useApp();
  const ticked = new Set(state.qualityChecks ?? []);
  const met = model.rubric.filter((item) => ticked.has(qualityId(id, item))).length;
  return (
    <div className="card space-y-4">
      <div>
        <h3>Inspect an artifact, then make your own</h3>
        <p className="muted text-sm">The example is synthetic. Use the criteria below to review your own work with the named stage reviewer.</p>
      </div>
      <div className="grid gap-2 sm:max-w-md sm:grid-cols-2">
        <DownloadButton filename={`${file}-starter.pdf`} pdfTitle={starter.title} content={starter.content} pdfOptions={starter.options} label="Download starter (PDF)" />
        <DownloadButton filename={`${file}-example.pdf`} pdfTitle={example.title} content={example.content} pdfOptions={example.options} label="Download example (PDF)" />
        <CopyButton text={model.starter} label="Copy starter" />
        <CopyButton text={model.example} label="Copy example" />
      </div>
      <Disclosure title="Completed synthetic example">
        <p>{model.example}</p>
      </Disclosure>
      <Disclosure title="Quality criteria">
        <p className="mb-2 font-medium">Self-review: {met} of {model.rubric.length} ticked</p>
        <ul>
          {model.rubric.map((item) => (
            <li key={item}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3">
                <input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={ticked.has(qualityId(id, item))} onChange={() => toggleQualityCheck(qualityId(id, item))} />
                {item}
              </label>
            </li>
          ))}
        </ul>
        <p className="muted mt-3">Common mistakes are listed below. A tick records your own review; it is not a skill assessment.</p>
      </Disclosure>
    </div>
  );
}
