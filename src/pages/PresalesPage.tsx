import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ResourceLoading } from '../components/ResourceLoading';
import { CopyButton, Disclosure, DownloadButton, PageHeader } from '../components/ui/Primitives';
import { WhoDelivers } from '../components/WhoDelivers';
import { useApp } from '../context/app';
import { PRESALES_ARTIFACTS } from '../data/presales';
import { DEFAULT_WEEKLY_HOURS, loadingText } from '../data/resourceLoading';
import { stageById, stagePath } from '../data/stages';
import { useItemFocus } from '../hooks/useItemFocus';
import { presalesDoc } from '../lib/artifactDoc';

export default function PresalesPage() {
  const { announce } = useApp();
  useItemFocus();
  const [hoursInput, setHoursInput] = useState(String(DEFAULT_WEEKLY_HOURS));
  const typed = Number(hoursInput);
  const weekly = typed >= 1 && typed <= 80 ? typed : DEFAULT_WEEKLY_HOURS;

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Optional resource"
        title="Pre-sales Toolkit"
        lead="Use these nine starters to make discovery, feasibility, scope, and handover decisions explicit. Start with the artifact for the stage you are working on."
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
        <p className="mt-3 text-sm">Also: <Link to={{ hash: 'who-delivers' }} className="link">Vendor, partner or your own team?</Link></p>
      </nav>

      {PRESALES_ARTIFACTS.map((item, index) => {
        const loading = item.id === 'resource-loading';
        // Copy and PDF follow the weekly hours typed on the page.
        const artifact = loading ? { ...item, example: loadingText('example', weekly) } : item;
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

            <div className="grid gap-2 sm:max-w-md sm:grid-cols-2">
              <DownloadButton filename={`${basename}-starter.pdf`} pdfTitle={starter.title} content={starter.content} pdfOptions={starter.options} label="Download starter (PDF)" onDownloaded={() => announce(`Downloaded ${artifact.title} starter`)} />
              <DownloadButton filename={`${basename}-synthetic-example.pdf`} pdfTitle={example.title} content={example.content} pdfOptions={example.options} label="Download example (PDF)" onDownloaded={() => announce(`Downloaded ${artifact.title} example`)} />
              <CopyButton text={artifact.starter} label="Copy starter" onCopied={() => announce(`Copied ${artifact.title} starter`)} />
              <CopyButton text={artifact.example} label="Copy example" onCopied={() => announce(`Copied ${artifact.title} example`)} />
            </div>

            {loading ? <ResourceLoading weekly={weekly} input={hoursInput} onInput={setHoursInput} announce={announce} /> : <Disclosure title="Completed synthetic example" open={index === 0}>
              <p className="muted">Invented support-assistant engagement. Unverified fields stay labelled.</p>
              <dl className="mt-3 grid gap-x-4 sm:grid-cols-[12rem_1fr]">
                {artifact.example.split('\n').filter((line) => !line.startsWith('# ')).map((line, i) => {
                  const [label, ...answer] = line.split(': ');
                  return (
                    <div key={i} className="contents">
                      <dt className="font-semibold sm:py-1">{label}</dt>
                      <dd className="muted pb-2 sm:py-1">{answer.join(': ')}</dd>
                    </div>
                  );
                })}
              </dl>
            </Disclosure>}

            <Disclosure title="What good looks like">
              <ul className="list-disc space-y-1 pl-5">
                {artifact.good.map((criterion) => <li key={criterion}>{criterion}</li>)}
              </ul>
              <p className="mt-2"><strong>Common mistake:</strong> {artifact.mistake}</p>
            </Disclosure>

            <p className="text-sm">
              <Link to={stagePath(artifact.stageId)} className="link">Apply this in {stage.name}</Link>
              {artifact.id === 'business-case-estimate' && <> · <Link to="/resources/calculator/" className="link">Explore cost assumptions</Link></>}
            </p>
          </section>
        );
      })}

      <WhoDelivers />
    </div>
  );
}
