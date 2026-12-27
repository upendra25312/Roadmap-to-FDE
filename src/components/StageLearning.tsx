import { CopyButton, DownloadButton } from './ui/Primitives';
import { STAGE_LEARNING } from '../data/stageLearning';
import { stageById } from '../data/stages';
import { stageDoc } from '../lib/artifactDoc';
import type { StageId } from '../types/roadmap';

export function StageVisual({ id }: { id: StageId }) {
  const model = STAGE_LEARNING[id];
  return (
    <figure className="card space-y-3" aria-labelledby="stage-visual-title">
      <h3 id="stage-visual-title">{model.visualTitle}</h3>
      <ol className="grid gap-2 md:grid-cols-5">
        {model.steps.map((step, index) => (
          <li key={step.label} className="relative rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-sm">
            <span className="block font-semibold">{index + 1}. {step.label}</span>
            <span className="muted">{step.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption className="muted text-sm">{model.visualNote} Read left to right on wide screens and top to bottom on narrow screens.</figcaption>
    </figure>
  );
}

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
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-lg border border-[var(--border-subtle)] p-4">
          <h4 className="font-semibold">Completed synthetic example</h4>
          <p className="mt-2 whitespace-pre-wrap text-sm">{model.example}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton text={model.example} label="Copy example" />
            <DownloadButton filename={`${file}-example.pdf`} pdfTitle={example.title} content={example.content} pdfOptions={example.options} label="Download example (PDF)" />
          </div>
        </div>
        <div className="rounded-lg border border-[var(--border-subtle)] p-4">
          <h4 className="font-semibold">Blank starter</h4>
          <p className="mt-2 whitespace-pre-wrap text-sm">{model.starter}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <CopyButton text={model.starter} label="Copy starter" />
            <DownloadButton filename={`${file}-starter.pdf`} pdfTitle={starter.title} content={starter.content} pdfOptions={starter.options} label="Download starter (PDF)" />
          </div>
        </div>
      </div>
      <div className="rounded-lg border border-[var(--border-subtle)] p-4">
        <h4 className="font-semibold">Quality criteria</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{model.rubric.map((item) => <li key={item}>{item}</li>)}</ul>
        <p className="muted mt-3 text-sm">Common mistakes are listed below. A checklist tick records your own progress; it is not a skill assessment.</p>
      </div>
    </div>
  );
}
