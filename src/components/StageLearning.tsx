import { CopyButton, Disclosure, DownloadButton } from './ui/Primitives';
import { STAGE_LEARNING } from '../data/stageLearning';
import { stageById } from '../data/stages';
import { stageDoc } from '../lib/artifactDoc';
import type { StageId } from '../types/roadmap';

export function ArtifactViewer({ id }: { id: StageId }) {
  const model = STAGE_LEARNING[id];
  const file = stageById(id).name.toLowerCase();
  const starter = stageDoc(id, 'starter');
  const example = stageDoc(id, 'example');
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
        <ul className="list-disc space-y-1 pl-5">{model.rubric.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="muted mt-3">Common mistakes are listed below. A checklist tick records your own progress; it is not a skill assessment.</p>
      </Disclosure>
    </div>
  );
}
