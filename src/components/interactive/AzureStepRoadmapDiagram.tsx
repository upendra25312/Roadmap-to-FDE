import { useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowRight, ChevronRight, FlaskConical, Hammer, RotateCcw, Rocket, Search } from 'lucide-react';
import { STAGE_AZURE } from '../../data/azure';
import { DIAGRAM_STEPS, RECOMMENDATIONS, toAzure, type DiagramTool } from '../../data/azureDiagram';
import { stagePath } from '../../data/stages';
import { useSeenOnce } from '../../hooks/useSeenOnce';
import type { StageId } from '../../types/roadmap';

const ICONS: Record<StageId, typeof Search> = { hear: Search, prototype: FlaskConical, build: Hammer, ship: Rocket, run: Activity };

const SYMBOLS: Record<string, string> = { GA: '●', 'GA / Preview': '◐', Preview: '○', 'Verify Docs': '?' };

function statusOf(stage: StageId, tool: DiagramTool) {
  if (tool.noStatus || !tool.service) return undefined;
  const { core, scaleOut } = STAGE_AZURE[stage];
  const found = [...core, ...scaleOut].find((s) => s.name === tool.service);
  const status = found?.releaseStatus ?? found?.featureStatuses?.[0].status;
  return status === 'Verify' ? 'Verify Docs' : status;
}

/** One part of a picture; `n` is its turn in the light-up order. */
function Node({ n, className = '', children }: { n: number; className?: string; children: ReactNode }) {
  return (
    <span data-seq style={{ '--delay': `${n * 0.35}s` } as CSSProperties} className={`rounded-lg border border-[var(--border-strong)] px-2.5 py-1.5 text-center ${className}`}>
      {children}
    </span>
  );
}

const arrow = <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--accent)]" />;
const row = 'flex flex-wrap items-center justify-center gap-2';

const PICTURES: Record<StageId, { caption: string; body: ReactNode }> = {
  hear: {
    caption: 'Where may data be processed?',
    body: (
      <Node n={0} className="flex w-full flex-col items-center gap-1.5 !rounded-3xl">
        Global
        <Node n={1} className="flex w-4/5 flex-col items-center gap-1.5 !rounded-3xl">
          Data Zone
          <Node n={2} className="w-3/4 !rounded-3xl font-semibold">Regional</Node>
        </Node>
      </Node>
    ),
  },
  prototype: {
    caption: 'Pick the spike that tests the risk',
    body: (
      <div className={row}>
        <Node n={0}>Use case</Node>
        {arrow}
        <div className="flex flex-col gap-2">
          <Node n={1}>Low-code</Node>
          <Node n={2}>Code, messy data</Node>
        </div>
      </div>
    ),
  },
  build: {
    caption: 'No action without identity and approval',
    body: (
      <div className={row}>
        <Node n={0}>User</Node>
        {arrow}
        <Node n={1}>Agent</Node>
        {arrow}
        <Node n={2} className="font-semibold">Approval</Node>
        {arrow}
        <Node n={3}>Tool</Node>
      </div>
    ),
  },
  ship: {
    caption: 'Each gate must pass',
    body: (
      <div className={row}>
        <Node n={0}>Dev</Node>
        {arrow}
        <Node n={1} className="font-semibold">Evals</Node>
        {arrow}
        <Node n={2}>UAT</Node>
        {arrow}
        <Node n={3} className="font-semibold">Red team</Node>
        {arrow}
        <Node n={4}>Prod</Node>
      </div>
    ),
  },
  run: {
    caption: 'Production teaches the next round',
    body: (
      <div className={row}>
        <Node n={0}>Traces</Node>
        {arrow}
        <Node n={1}>Evals</Node>
        {arrow}
        <Node n={2}>Fix</Node>
        <RotateCcw aria-hidden="true" className="h-5 w-5 text-[var(--accent)]" />
      </div>
    ),
  },
};

const item = 'link-quiet flex min-h-6 items-start gap-1 rounded py-0.5 text-left';
const chevron = <ChevronRight aria-hidden="true" className="mt-1 h-3 w-3 shrink-0 text-[var(--accent)]" />;

// Kept outside the component so Back from a deep dive returns to the same step.
let lastStep = 0;

export function AzureStepRoadmapDiagram() {
  const [active, setActive] = useState(lastStep);
  const [all, setAll] = useState(false);
  const [stepsRef, play] = useSeenOnce<HTMLDivElement>();

  const select = (i: number) => {
    lastStep = i;
    setActive(i);
    setAll(false);
  };
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = DIAGRAM_STEPS.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next);
    (e.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <section data-item-id="azure-diagram" tabIndex={-1} aria-labelledby="azure-diagram-h" className="scroll-mt-24 space-y-4">
      <header className="space-y-2">
        <h2 id="azure-diagram-h">The same five stages on Azure</h2>
        <p className="muted">Pick a step. Every item opens its deep dive.</p>
      </header>

      <div ref={stepsRef} className={`relative ${play ? 'tracks-play' : ''}`}>
        {/* The line runs between the first and last circle and fills up to the chosen step. */}
        <span aria-hidden="true" data-track-line style={{ '--delay': '0s', '--dur': '1.6s' } as CSSProperties} className="absolute left-[10%] right-[10%] top-5 h-0.5 bg-[var(--border-strong)]">
          <span className="block h-full bg-[var(--accent)] motion-safe:transition-[width] motion-safe:duration-500" style={{ width: `${(active / (DIAGRAM_STEPS.length - 1)) * 100}%` }} />
        </span>
        <div role="tablist" aria-label="Steps" onKeyDown={onKey} className="relative grid grid-cols-5">
          {DIAGRAM_STEPS.map((step, i) => {
            const Icon = ICONS[step.stage];
            const on = i === active;
            return (
              <button key={step.stage} type="button" role="tab" id={`az-tab-${step.stage}`} aria-selected={on} aria-controls={`az-panel-${step.stage}`} tabIndex={on ? 0 : -1} onClick={() => select(i)} className="group flex min-w-0 flex-col items-center gap-1 rounded-lg pb-1">
                <span data-track-dot style={{ '--delay': `${i * 0.4}s`, background: step.color } as CSSProperties} className={`flex h-10 w-10 items-center justify-center rounded-[28%] text-white motion-safe:transition-transform group-hover:scale-110 ${on ? 'scale-110 ring-4 ring-[var(--accent-soft)]' : ''}`}>
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <span className={`text-xs sm:text-sm ${on ? 'font-bold text-[var(--accent)]' : 'muted'}`}>{step.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {DIAGRAM_STEPS.map((step, i) => {
        const picture = PICTURES[step.stage];
        return (
          <div key={step.stage} data-step-panel role="tabpanel" id={`az-panel-${step.stage}`} aria-labelledby={`az-tab-${step.stage}`} hidden={!all && i !== active} className="card space-y-4 !p-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-base font-bold">
                <Link to={toAzure({ path: stagePath(step.stage) })} className="link-quiet">
                  {i + 1}. {step.title}
                </Link>
              </h3>
              <p className="rounded-full border border-[var(--border-strong)] px-2 py-0.5 text-xs font-semibold uppercase">
                <span className="sr-only">Level: </span>
                {step.level}
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <figure className="seq flex flex-col items-center justify-center gap-2 rounded-lg bg-[var(--bg-elevated)] p-3 text-sm">
                {picture.body}
                <figcaption className="muted text-center text-xs">{picture.caption}</figcaption>
              </figure>
              <ul className="self-center text-sm">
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
            <ul aria-label="Tools" className="flex flex-wrap gap-2 text-sm">
              {step.tools.map((t) => {
                const status = statusOf(step.stage, t);
                return (
                  <li key={t.label} className="flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] px-2.5 py-1">
                    <Link to={toAzure(t.target)} data-diagram-link className="link-quiet inline-flex min-h-6 items-center">
                      {t.label}
                    </Link>
                    {status && (
                      <span role="img" aria-label={`Status: ${status}`} title={status} className="muted font-semibold">
                        {SYMBOLS[status]}
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
            <Link to={toAzure({ path: stagePath(step.stage) })} data-diagram-link className="link flex w-fit items-center gap-1 text-sm font-semibold">
              Open Stage 0{i + 1} {arrow}
            </Link>
          </div>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="muted flex flex-wrap gap-x-3 text-xs">
          {Object.entries(SYMBOLS).map(([name, symbol]) => (
            <span key={name}>
              <span aria-hidden="true">{symbol}</span> {name}
            </span>
          ))}
        </p>
        <button type="button" aria-pressed={all} onClick={() => setAll(!all)} className="btn btn-secondary btn-sm">
          Show all steps
        </button>
      </div>

      <ul aria-label="Key recommendations" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {RECOMMENDATIONS.map((r) => (
          <li key={r.label}>
            <Link to={toAzure(r.target)} data-diagram-link className="link flex min-h-6">
              {r.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
