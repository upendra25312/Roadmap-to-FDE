import { Link } from 'react-router-dom';
import { Activity, ArrowRight, ChevronDown, ChevronRight, FlaskConical, Hammer, LayoutGrid, Rocket, Search } from 'lucide-react';
import { STAGE_AZURE } from '../../data/azure';
import { DIAGRAM_STEPS, RECOMMENDATIONS, toAzure, type DiagramTool } from '../../data/azureDiagram';
import { stagePath } from '../../data/stages';
import { StatusBadge } from '../azure/AzureLens';
import type { StageId } from '../../types/roadmap';

const ICONS: Record<StageId, typeof Search> = { hear: Search, prototype: FlaskConical, build: Hammer, ship: Rocket, run: Activity };

function statusOf(stage: StageId, tool: DiagramTool) {
  if (tool.noStatus || !tool.service) return undefined;
  const { core, scaleOut } = STAGE_AZURE[stage];
  const found = [...core, ...scaleOut].find((s) => s.name === tool.service);
  const status = found?.releaseStatus ?? found?.featureStatuses?.[0].status;
  return status === 'Verify' ? 'Verify Docs' : status;
}

const item = 'link-quiet flex min-h-6 items-start gap-1 rounded py-0.5 text-left';
const chevron = <ChevronRight aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 text-[var(--accent)]" />;

export function AzureStepRoadmapDiagram() {
  return (
    <section data-item-id="azure-diagram" tabIndex={-1} aria-labelledby="azure-diagram-h" className="scroll-mt-24 space-y-4">
      <header className="space-y-2">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
          <LayoutGrid aria-hidden="true" className="h-4 w-4 text-[var(--accent)]" />
          <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent)]">Azure Enterprise · Dec 2026</span>
          <span className="mx-1 -skew-x-12 rounded bg-[var(--bg-elevated)] px-2.5 py-1 text-[var(--text-secondary)]">Step-by-step roadmap</span>
          <span className="muted ml-auto rounded-full border border-[var(--border-subtle)] px-2.5 py-1 font-medium normal-case tracking-normal">
            Post-Ignite Nov 2026 · Click any item to inspect
          </span>
        </div>
        <h2 id="azure-diagram-h">Roadmap: Enterprise Agentic AI on Azure</h2>
        <p className="muted prose-width">
          From discovery and landing zone to deterministic build, red-teaming, and Day-2 fleet control. Click any step, topic
          or tool to open its deep dive.
        </p>
      </header>

      <ol className="grid gap-x-2 gap-y-1 md:grid-cols-2 md:gap-y-3 lg:grid-cols-5">
        {DIAGRAM_STEPS.map((step, i) => {
          const Icon = ICONS[step.stage];
          const number = `0${i + 1}`;
          return (
            <li key={step.stage} data-step-card className="flex min-w-0 flex-col gap-1">
              {i > 0 && <ChevronDown aria-hidden="true" className="h-5 w-5 self-center text-[var(--accent)] md:hidden" />}
              <span aria-hidden="true" className="chevron-strip hidden h-3 lg:-mx-1 lg:block" style={{ background: step.color }} />
              <div className="card flex flex-1 flex-col !p-0">
                <p className="step-cap rounded-t-[0.7rem] px-3 py-2 text-xs font-semibold uppercase tracking-wide text-white">{step.cap}</p>
                <div className="flex flex-1 flex-col gap-3 p-3">
                  <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="text-center text-base font-bold">
                    <Link to={toAzure({ path: stagePath(step.stage) })} className="link-quiet">
                      {i + 1}. {step.title}
                    </Link>
                  </h3>
                  <p className="self-center rounded-full border border-[var(--border-strong)] px-2 py-0.5 text-center text-xs font-semibold uppercase">
                    <span className="sr-only">Level: </span>
                    {step.level}
                  </p>
                  <div>
                    <p className="text-xs font-semibold uppercase">Topics:</p>
                    <ul className="text-sm">
                      {step.topics.map((t) => (
                        <li key={t.label}>
                          <Link to={toAzure(t.target)} data-diagram-link className={item}>
                            {chevron}
                            <span className="min-w-0">{t.label}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase">Tools:</p>
                    <ul className="text-sm">
                      {step.tools.map((t) => {
                        const status = statusOf(step.stage, t);
                        return (
                          <li key={t.label} className="flex flex-wrap items-center gap-x-1.5">
                            <Link to={toAzure(t.target)} data-diagram-link className={item}>
                              {chevron}
                              <span className="min-w-0">{t.label}</span>
                            </Link>
                            {status && <StatusBadge status={status} />}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                  <Link to={toAzure({ path: stagePath(step.stage) })} data-diagram-link className="link mt-auto flex items-center gap-1 pt-1 text-sm font-semibold">
                    Open Stage {number} deep dive <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="card !p-4">
        <p className="text-xs font-bold uppercase tracking-wide">Key recommendation:</p>
        <ol className="mt-2 grid gap-2 text-sm lg:grid-cols-3">
          {RECOMMENDATIONS.map((r, i) => (
            <li key={r.label}>
              <Link to={toAzure(r.target)} data-diagram-link className="link flex min-h-6 gap-1.5">
                <span aria-hidden="true" className="font-semibold">{i + 1}.</span>
                {r.label}
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
