import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AzureStageSection } from '../components/azure/AzureLens';
import { STAGE_DEPTH, STAGE_GATES, buildId, explainId } from '../data/readiness';
import { EcosystemStageSection } from '../components/EcosystemLens';
import { ecosystemFor } from '../data/ecosystems';
import { competency } from '../data/path/model';
import { PROJECTS } from '../data/path/evidence';
import { STAGE_PRACTICE } from '../data/stagePath';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { CopyButton, Disclosure, DownloadButton, ExternalLink } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { AZURE_STAGE_TIPS, STAGES, stagePath } from '../data/stages';
import { TEMPLATES } from '../data/templates';
import { TOOLS } from '../data/tools';
import { useItemFocus } from '../hooks/useItemFocus';
import { STAGE_LEARNING } from '../data/stageLearning';
import { ArtifactViewer } from '../components/StageLearning';
import { PRESALES_ARTIFACTS } from '../data/presales';
import { BriefActions, BriefDone, BriefExample, BriefFlow, BriefMistakes, More, ProductIcon } from '../components/StageBrief';
import { AgentVsScript } from '../components/visuals/AgentVsScript';
import { DeploymentBoundary } from '../components/visuals/DeploymentBoundary';
import { PermissionShelves } from '../components/visuals/PermissionShelves';
import { RetrySequence } from '../components/visuals/RetrySequence';
import { WalkAwayCheck } from '../components/visuals/WalkAwayCheck';
import type { StageData, StageId } from '../types/roadmap';

/** The interactive visuals each stage carries, with the id its "On this page" link jumps to. */
const STAGE_VISUALS: Partial<Record<StageId, { anchor: string; content: ReactNode }>> = {
  hear: { anchor: 'walk-away', content: <WalkAwayCheck /> },
  prototype: { anchor: 'agent-or-script', content: <AgentVsScript /> },
  build: { anchor: 'shelves', content: <><PermissionShelves /><RetrySequence /></> },
  ship: { anchor: 'boundary', content: <DeploymentBoundary /> },
};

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
  const { state, toggleProofId, toggleLabId, toggleQualityCheck, announce } = useApp();
  useItemFocus();
  const azure = state.stackLens === 'azure';
  const eco = ecosystemFor(state.stackLens);
  const index = STAGES.indexOf(stage);
  const prev = STAGES[index - 1];
  const next = STAGES[index + 1];
  const learning = STAGE_LEARNING[stage.id];
  const gate = STAGE_GATES[stage.id];
  const depth = STAGE_DEPTH[stage.id];
  const visual = STAGE_VISUALS[stage.id];
  const ticked = new Set(state.qualityChecks ?? []);
  const tools = TOOLS.filter((t) => t.stageIds.includes(stage.id));
  const templates = TEMPLATES.filter((t) => t.stageIds.includes(stage.id));
  const sources = tools.flatMap((t) => (eco?.tools[t.id] ? [t.general, eco.tools[t.id]] : [t.general]));
  const presales = PRESALES_ARTIFACTS.filter((artifact) => artifact.stageId === stage.id);

  return (
    <article className="space-y-12">
      <header className="hero page-hero space-y-3">
        <p className="text-sm font-medium text-[var(--accent)]">Stage {stage.number} of {STAGES.length} · about {gate.hours} hours with the build task</p>
        <h1>{stage.name}</h1>
        <p className="prose-width text-lg">{learning.outcome}</p>
        <p className="muted prose-width"><strong>Why it matters:</strong> {learning.relevance}</p>
        <More><p className="prose-width">{stage.why}</p></More>
        <div className="card space-y-4 border-l-4 !border-l-[var(--accent)]">
          <p><strong>Main decision:</strong> {learning.decision}</p>
          <p><strong>Start here:</strong> {learning.firstTask}</p>
          <div>
            <p className="text-sm font-semibold">You leave with</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-3">
              {stage.proofOfWork.map((item, i) => (
                <li key={item.id}>
                  <Link to={{ hash: 'deliverables' }} className="flex min-h-11 items-center gap-2 rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-sm font-medium">
                    <ProductIcon index={i} className="h-5 w-5" /> {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <nav aria-label="On this page" className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {[['visual', 'Visual'], ...(visual ? [[visual.anchor, 'Try it']] : []), ['actions', 'Actions'], ['artifact', 'Example and rubric'], ['deliverables', 'Deliverables'], ['completion', 'Ready to move on?'], ['mistakes', 'Mistakes'], ['tools', 'Tools'], ['templates', 'Templates']].map(([id, label]) => (
            <Link key={id} to={{ hash: id }} className="link">{label}</Link>
          ))}
        </nav>
      </header>

      <Section id="visual" title="How the decision works">
        <BriefFlow id={stage.id} />
      </Section>

      {/* Keyed so a visual starts fresh when the stage changes. */}
      {visual && <div key={stage.id} className="space-y-12">{visual.content}</div>}

      <Section id="actions" title="What to do">
        <BriefActions id={stage.id} actions={stage.actions} />
      </Section>

      <Section id="example" title="In the worked example">
        <BriefExample id={stage.id} />
        <p className="muted text-sm">
          Illustrative, not a real deployment. <Link to={{ pathname: '/example/', hash: stage.slug }} className="link">See the {stage.name} detail in the worked example</Link>
        </p>
      </Section>

      <Section id="artifact" title="Example, starter and quality check">
        <ArtifactViewer id={stage.id} />
      </Section>

      <Section id="deliverables" title="What to produce">
        <div className="grid gap-3 lg:grid-cols-3">
        {stage.proofOfWork.map((item, i) => {
          const detail = (
            <dl className="space-y-2 text-sm">
              <div><dt className="inline font-semibold">Decision it supports: </dt><dd className="muted inline">{item.decision}</dd></div>
              <div>
                <dt className="font-semibold">Evidence it should contain</dt>
                <dd><ul className="muted list-disc pl-5">{item.evidence.map((e) => <li key={e}>{e}</li>)}</ul></dd>
              </div>
              <div><dt className="inline font-semibold">Who reviews it: </dt><dd className="muted inline">{item.reviewer}</dd></div>
              <div><dt className="inline font-semibold">What would change the decision: </dt><dd className="muted inline">{item.changes}</dd></div>
            </dl>
          );
          return (
            <div key={item.id} className="card flex flex-col !gap-2 !p-4">
              <div className="flex items-center gap-3 lg:flex-col lg:items-start"><ProductIcon index={i} className="h-6 w-6 lg:h-8 lg:w-8" /><h3>{item.title}</h3></div>
              <p className="text-sm"><strong>Rethink if:</strong> {item.changes}</p><More label="What goes in it">{detail}</More>
              <div className="mt-auto">
                <Check label={`Done: ${item.title}`} checked={state.completedProofIds.includes(item.id)} onChange={() => toggleProofId(item.id)} />
              </div>
            </div>
          );
        })}
        </div>
        <Disclosure title="Practice exercises" open>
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
        <p className="text-sm"><strong>Practise this stage:</strong>{' '}
          {STAGE_PRACTICE[stage.id].projects.map((id) => <Link key={id} to={`/path/projects/?item=${id}`} className="link mr-3">{id} {PROJECTS.find((p) => p.id === id)!.title}</Link>)}
        </p>
        <p className="text-sm"><strong>Rate yourself on:</strong>{' '}
          {STAGE_PRACTICE[stage.id].competencies.map((id) => <Link key={id} to={`/path/assess/?item=comp-${id}`} className="link mr-3">{competency(id).name}</Link>)}
        </p>
      </Section>

      <Section id="completion" title="Ready to move on?">
        <BriefDone items={stage.completion} />
        <div className="grid gap-3 md:grid-cols-2">
          <p className="card !p-4 text-sm"><strong>Exit gate:</strong> {gate.moveOn}</p>
          <p className="card border-l-4 !border-l-[var(--status-warn)] !p-4 text-sm"><strong>How it usually fails:</strong> {gate.fails}</p>
        </div>
        <div className="card !py-3">
          <h3 className="!text-base">Build it, then check yourself</h3>
          <Check label={`Built: ${gate.build}`} checked={ticked.has(buildId(stage.id))} onChange={() => toggleQualityCheck(buildId(stage.id))} />
          <Check label={`Checkpoint: ${gate.explain}`} checked={ticked.has(explainId(stage.id))} onChange={() => toggleQualityCheck(explainId(stage.id))} />
        </div>
        {stage.id === 'run' && <p className="text-sm">Still the right engagement? <Link to={{ pathname: stagePath('hear'), hash: 'walk-away' }} className="link">Run the walk-away check</Link>.</p>}
      </Section>

      {depth && (
        <Section id="depth" title="Going further">
          {depth.map((block) => (
            <Disclosure key={block.title} title={block.title}>
              <ul className="list-disc space-y-1 pl-5 text-sm">{block.points.map((p) => <li key={p}>{p}</li>)}</ul>
              {block.link && <p className="mt-2 text-sm"><Link to={block.link.to} className="link">{block.link.label}</Link></p>}
            </Disclosure>
          ))}
        </Section>
      )}

      <Disclosure title="Optional: delivery and pre-sales decision">
        <p>{learning.deliveryDecision}</p>
        <p className="mt-2">{presales.length > 0 ? 'Related toolkit starters: ' : 'Review the business case after operating data is available: '}
          {presales.length > 0 ? presales.map((artifact, i) => <span key={artifact.id}>{i > 0 && ', '}<Link to={`/resources/presales/#${artifact.id}`} className="link">{artifact.title}</Link></span>) : <Link to="/resources/presales/#business-case-estimate" className="link">Business-case and estimation worksheet</Link>}.
        </p>
      </Disclosure>

      <Section id="mistakes" title="Common mistakes">
        <BriefMistakes traps={stage.traps} />
      </Section>

      <Section id="tools" title="Tools and implementation options">
        <p className="muted">Pick the smallest set that does the job.</p><More label="Skills used here"><p>{stage.coreSkills.join(', ')}. You do not need every product listed.</p></More>
        <ExamplesToggle />
        <ul className="grid gap-2 md:grid-cols-3">
          {tools.map((t) => {
            const option = eco?.tools[t.id] ?? t.general;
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
        {eco && !azure && <EcosystemStageSection key={eco.id} eco={eco} stageId={stage.id} />}
      </Section>

      <Section id="templates" title="Templates">
        <div className="card !py-2">
          <ul className="divide-y divide-[var(--border-subtle)]">
            {templates.map((tpl) => (
              <li key={tpl.id} className="flex flex-wrap items-center justify-between gap-x-3 py-1">
                <Link to={`/resources/templates/?item=tpl-${tpl.id}`} className="link py-2 text-sm font-semibold">{tpl.title}</Link>
                <div role="group" aria-label={tpl.title} className="flex gap-2 py-1">
                  <CopyButton text={tpl.content} onCopied={() => announce(`Copied ${tpl.filename}`)} />
                  <DownloadButton filename={tpl.filename} pdfTitle={tpl.title} label="PDF" content={tpl.content} onDownloaded={() => announce(`Downloaded ${tpl.title} as PDF`)} />
                </div>
              </li>
            ))}
          </ul>
          <More label="What each is for">
            {templates.map((tpl) => <p key={tpl.id}><strong>{tpl.title}:</strong> {tpl.summary}</p>)}
          </More>
        </div>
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
