import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AzureStageSection } from '../components/azure/AzureLens';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { CopyButton, Disclosure, DownloadButton, ExternalLink } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { AZURE_STAGE_TIPS, STAGES, stagePath } from '../data/stages';
import { EXAMPLE_BEATS } from '../data/stageExample';
import { TEMPLATES } from '../data/templates';
import { TOOLS } from '../data/tools';
import { useItemFocus } from '../hooks/useItemFocus';
import { STAGE_LEARNING } from '../data/stageLearning';
import { ArtifactViewer, StageVisual } from '../components/StageLearning';
import { PRESALES_ARTIFACTS } from '../data/presales';
import type { StageData } from '../types/roadmap';

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-h`} className="space-y-4">
      <h2 id={`${id}-h`}>{title}</h2>
      {children}
    </section>
  );
}

function Check({ checked, onChange, label }: { checked: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-5 w-5 shrink-0 accent-[var(--accent)]" />
      {label}
    </label>
  );
}

export default function StagePage({ stage }: { stage: StageData }) {
  const { state, toggleProofId, toggleLabId, announce } = useApp();
  useItemFocus();
  const azure = state.stackLens === 'azure';
  const index = STAGES.indexOf(stage);
  const prev = STAGES[index - 1];
  const next = STAGES[index + 1];
  const beat = EXAMPLE_BEATS[stage.id];
  const learning = STAGE_LEARNING[stage.id];
  const tools = TOOLS.filter((t) => t.stageIds.includes(stage.id));
  const templates = TEMPLATES.filter((t) => t.stageIds.includes(stage.id));
  const sources = tools.flatMap((t) => (azure ? [t.general, t.azure] : [t.general]));
  const presales = PRESALES_ARTIFACTS.filter((artifact) => artifact.stageId === stage.id);

  return (
    <article className="space-y-12">
      <header className="space-y-3">
        <p className="text-sm font-medium text-[var(--accent)]">Stage {stage.number} of {STAGES.length}</p>
        <h1>{stage.name}</h1>
        <p className="prose-width text-lg">{learning.outcome}</p>
        <p className="muted prose-width"><strong>Why it matters:</strong> {learning.relevance}</p>
        <div className="card space-y-2">
          <p><strong>Main decision:</strong> {learning.decision}</p>
          <p><strong>Start here:</strong> {learning.firstTask}</p>
          <a href="#actions" className="link">Go to the practical task</a>
        </div>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {[['visual', 'Visual'], ['actions', 'Actions'], ['artifact', 'Example and rubric'], ['deliverables', 'Deliverables'], ['completion', 'Ready to move on?'], ['mistakes', 'Mistakes'], ['tools', 'Tools'], ['templates', 'Templates']].map(([id, label]) => (
            <Link key={id} to={{ hash: id }} className="link">{label}</Link>
          ))}
        </nav>
      </header>

      <Section id="why" title="Why this stage matters">
        <p className="prose-width">{stage.why}</p>
      </Section>

      <Section id="visual" title="How the decision works">
        <StageVisual id={stage.id} />
      </Section>

      <Section id="actions" title="What to do">
        <ol className="list-decimal space-y-3 pl-5">
          {stage.actions.map((a) => (
            <li key={a.title} className="prose-width">
              <strong>{a.title}.</strong> <span className="muted">{a.detail}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="example" title="In the worked example">
        <dl className="card grid gap-3 sm:grid-cols-[8rem_1fr]">
          {([['Problem', beat.problem], ['Constraint', beat.constraint], ['Decision', beat.decision], ['Evidence', beat.evidence], ['Next action', beat.next]] as const).map(([term, text]) => (
            <div key={term} className="contents">
              <dt className="font-semibold">{term}</dt>
              <dd className="muted">{text}</dd>
            </div>
          ))}
        </dl>
        <p className="muted text-sm">
          Illustrative, not a real deployment. <Link to={{ pathname: '/example/', hash: stage.slug }} className="link">See the {stage.name} detail in the worked example</Link>
        </p>
      </Section>

      <Section id="artifact" title="Example, starter and quality check">
        <ArtifactViewer id={stage.id} />
      </Section>

      <Section id="deliverables" title="What to produce">
        {stage.proofOfWork.map((item) => (
          <div key={item.id} className="card space-y-3">
            <h3>{item.title}</h3>
            <dl className="space-y-2 text-sm">
              <div><dt className="inline font-semibold">Decision it supports: </dt><dd className="muted inline">{item.decision}</dd></div>
              <div>
                <dt className="font-semibold">Evidence it should contain</dt>
                <dd><ul className="muted list-disc pl-5">{item.evidence.map((e) => <li key={e}>{e}</li>)}</ul></dd>
              </div>
              <div><dt className="inline font-semibold">Who reviews it: </dt><dd className="muted inline">{item.reviewer}</dd></div>
              <div><dt className="inline font-semibold">What would change the decision: </dt><dd className="muted inline">{item.changes}</dd></div>
            </dl>
            <Check label={`Done: ${item.title}`} checked={state.completedProofIds.includes(item.id)} onChange={() => toggleProofId(item.id)} />
          </div>
        ))}
        <Disclosure title="Practice exercises">
          <ul className="space-y-4">
            {stage.starterLabs.map((lab) => (
              <li key={lab.id}>
                <Check label={lab.title} checked={state.completedLabIds.includes(lab.id)} onChange={() => toggleLabId(lab.id)} />
                <p className="muted pl-8">{azure ? lab.azureTask : lab.task}</p>
              </li>
            ))}
          </ul>
        </Disclosure>
        <p className="muted text-sm">Your ticks are saved in this browser only. Open My progress to see them all or save a backup.</p>
      </Section>

      <Section id="completion" title="Ready to move on?">
        <ul className="list-disc space-y-2 pl-5">
          {stage.completion.map((c) => <li key={c} className="prose-width">{c}</li>)}
        </ul>
      </Section>

      <Disclosure title="Optional: delivery and pre-sales decision">
        <p>{learning.deliveryDecision}</p>
        <p className="mt-2">{presales.length > 0 ? 'Related toolkit starters: ' : 'Review the business case after operating data is available: '}
          {presales.length > 0 ? presales.map((artifact, i) => <span key={artifact.id}>{i > 0 && ', '}<Link to={`/resources/presales/#${artifact.id}`} className="link">{artifact.title}</Link></span>) : <Link to="/resources/presales/#business-case-estimate" className="link">Business-case and estimation worksheet</Link>}.
        </p>
      </Disclosure>

      <Section id="mistakes" title="Common mistakes">
        {stage.traps.map((t) => (
          <div key={t.id} className="card space-y-1 text-sm">
            <h3>{t.trap}</h3>
            <p><strong>Instead:</strong> {t.doInstead}</p>
            <p className="muted"><strong>Otherwise:</strong> {t.consequence}</p>
          </div>
        ))}
      </Section>

      <Section id="tools" title="Tools and implementation options">
        <p className="muted">Skills: {stage.coreSkills.join(', ')}. You do not need every product listed; pick the smallest set that does the job.</p>
        <ExamplesToggle />
        <ul className="space-y-2">
          {tools.map((t) => {
            const option = azure ? t.azure : t.general;
            return (
              <li key={t.id} className="card !py-3 text-sm">
                <strong>{t.capability}:</strong> {option.name} <span className="muted">({option.layer.toLowerCase()})</span>
              </li>
            );
          })}
        </ul>
        <p><Link to="/resources/tools/" className="link">Compare options and when to use each</Link></p>
        {azure && <p><strong>Azure tip:</strong> {AZURE_STAGE_TIPS[stage.id]}</p>}
        {azure && <AzureStageSection key={stage.id} stageId={stage.id} />}
      </Section>

      <Section id="templates" title="Templates">
        {templates.map((tpl) => (
          <div key={tpl.id} className="card flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <Link to={`/resources/templates/?item=tpl-${tpl.id}`} className="link font-semibold">{tpl.title}</Link>
              <p className="muted text-sm">{tpl.summary}</p>
            </div>
            <div role="group" aria-label={tpl.title} className="flex gap-2">
              <CopyButton text={tpl.content} onCopied={() => announce(`Copied ${tpl.filename}`)} />
              <DownloadButton filename={tpl.filename} pdfTitle={tpl.title} label="Download PDF" content={tpl.content} onDownloaded={() => announce(`Downloaded ${tpl.title} as PDF`)} />
            </div>
          </div>
        ))}
      </Section>

      <Section id="sources" title="Sources">
        <p className="muted text-sm">Official documentation for the options above. Product details change; check them before you commit.</p>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {[...new Map(sources.map((s) => [s.docs, s])).values()].map((s) => (
            <li key={s.docs}><ExternalLink href={s.docs}>{s.name}</ExternalLink></li>
          ))}
        </ul>
      </Section>

      {stage.fieldStories && (
        <Section id="stories" title="Read the Field Story">
          <ul className="space-y-2 text-sm">
            {stage.fieldStories.map((s) => (
              <li key={s.url}>
                <a href={s.url} className="link" aria-label={`${s.title} (opens on portfolio.upendrakumar.com)`}>{s.title}</a>
                <span className="muted"> · {s.date}{s.readTime && ` · ${s.readTime}`}</span>
                {s.note && <span className="muted block text-xs">{s.note}</span>}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <nav aria-label="Previous and next stage" className="flex flex-wrap justify-between gap-3 border-t border-[var(--border-subtle)] pt-6">
        {prev ? (
          <Link to={stagePath(prev.id)} className="btn btn-secondary">
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Previous: {prev.name}
          </Link>
        ) : <span />}
        {next ? (
          <Link to={stagePath(next.id)} className="btn btn-primary">
            Next: {next.name} <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        ) : (
          <Link to="/resources/" className="btn btn-primary">Browse resources</Link>
        )}
      </nav>
    </article>
  );
}
