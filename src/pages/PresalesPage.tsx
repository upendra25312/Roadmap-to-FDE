import { Link } from 'react-router-dom';
import { CopyButton, DownloadButton, PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { PRESALES_ARTIFACTS } from '../data/presales';
import { stageById, stagePath } from '../data/stages';
import { useItemFocus } from '../hooks/useItemFocus';
import { presalesDoc } from '../lib/artifactDoc';

export default function PresalesPage() {
  const { announce } = useApp();
  useItemFocus();

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Optional resource"
        title="Pre-sales Toolkit"
        lead="Use these eight starters to make discovery, feasibility, scope, and handover decisions explicit. Start with the artifact for the stage you are working on."
      />
      <p className="prose-width text-sm muted">
        Engineering work and evidence remain in the <Link to="/roadmap/" className="link">five-stage roadmap</Link>.
        Each filled example below is synthetic and is a model for reasoning, not a customer result or a delivery commitment.
      </p>

      <nav aria-label="Toolkit artifacts" className="card !p-4">
        <h2 className="!text-base">Choose an artifact</h2>
        <ol className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {PRESALES_ARTIFACTS.map((artifact, index) => (
            <li key={artifact.id} className="text-sm">
              <Link to={{ hash: artifact.id }} className="link">{index + 1}. {artifact.title}</Link>
              <span className="muted ml-2">{stageById(artifact.stageId).name}</span>
            </li>
          ))}
        </ol>
      </nav>

      {PRESALES_ARTIFACTS.map((artifact, index) => {
        const stage = stageById(artifact.stageId);
        const basename = `presales-${artifact.id}`;
        const starter = presalesDoc(artifact, 'starter');
        const example = presalesDoc(artifact, 'example');
        return (
          <section
            key={artifact.id}
            id={artifact.id}
            data-item-id={`presales-${artifact.id}`}
            tabIndex={-1}
            aria-labelledby={`${artifact.id}-title`}
            className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-7"
          >
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[var(--accent)]">{index + 1} of {PRESALES_ARTIFACTS.length} · {stage.name}</p>
              <h2 id={`${artifact.id}-title`}>{artifact.title}</h2>
              <p className="prose-width"><strong>Decision:</strong> {artifact.decision}</p>
              <p className="prose-width text-sm"><strong>Reviewer:</strong> {artifact.reviewer}</p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="card min-w-0 space-y-3">
                <h3>Blank starter</h3>
                <p className="muted text-sm">Replace every bracketed field with evidence from your own work.</p>
                <div className="flex flex-wrap gap-2">
                  <CopyButton text={artifact.starter} label="Copy starter" onCopied={() => announce(`Copied ${artifact.title} starter`)} />
                  <DownloadButton filename={`${basename}-starter.pdf`} pdfTitle={starter.title} content={starter.content} pdfOptions={starter.options} label="Download starter (PDF)" onDownloaded={() => announce(`Downloaded ${artifact.title} starter`)} />
                </div>
                <pre tabIndex={0} aria-label={`${artifact.title} blank starter`} className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-[var(--bg-elevated)] p-4 text-sm leading-relaxed print:max-h-none print:overflow-visible"><code>{artifact.starter}</code></pre>
              </div>
              <div className="card min-w-0 space-y-3">
                <h3>Completed synthetic example</h3>
                <p className="muted text-sm">Invented support-assistant engagement. Unverified fields stay labelled.</p>
                <div className="flex flex-wrap gap-2">
                  <CopyButton text={artifact.example} label="Copy example" onCopied={() => announce(`Copied ${artifact.title} example`)} />
                  <DownloadButton filename={`${basename}-synthetic-example.pdf`} pdfTitle={example.title} content={example.content} pdfOptions={example.options} label="Download example (PDF)" onDownloaded={() => announce(`Downloaded ${artifact.title} example`)} />
                </div>
                <pre tabIndex={0} aria-label={`${artifact.title} completed synthetic example`} className="max-h-96 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-[var(--bg-elevated)] p-4 text-sm leading-relaxed print:max-h-none print:overflow-visible"><code>{artifact.example}</code></pre>
              </div>
            </div>

            <div className="card space-y-2">
              <h3>What good looks like</h3>
              <ul className="list-disc space-y-1 pl-5 text-sm">
                {artifact.good.map((criterion) => <li key={criterion}>{criterion}</li>)}
              </ul>
              <p className="text-sm"><strong>Common mistake:</strong> {artifact.mistake}</p>
            </div>

            <p className="text-sm">
              <Link to={stagePath(artifact.stageId)} className="link">Apply this in {stage.name}</Link>
              {artifact.id === 'business-case-estimate' && <> · <Link to="/resources/calculator/" className="link">Explore cost assumptions</Link></>}
            </p>
          </section>
        );
      })}
    </div>
  );
}
