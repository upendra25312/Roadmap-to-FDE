import { AzureStepRoadmapDiagram } from '../components/interactive/AzureStepRoadmapDiagram';
import { StageList } from '../components/StageList';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { Disclosure, PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { DEMO_VS_PRODUCTION, STAKEHOLDERS, THREADS } from '../data/roadmapExtras';
import { STAGES } from '../data/stages';
import { useItemFocus } from '../hooks/useItemFocus';

export default function RoadmapPage() {
  const { state, openSelfCheck } = useApp();
  useItemFocus();
  return (
    <div className="space-y-12">
      <PageHeader
        title="The FDE roadmap"
        lead="Five stages from a customer’s problem to a system their team can run. Forward deployed engineering (FDE) means building close to the customer."
      />
      <div className="space-y-4">
        <StageList />
        <button type="button" onClick={openSelfCheck} className="btn btn-secondary">Take the 60-second self-check</button>
      </div>

      <section aria-labelledby="demo-h" className="space-y-3">
        <h2 id="demo-h">A demo is not a deployment</h2>
        <Disclosure title="What changes between the two">
          <dl className="space-y-3">
            {DEMO_VS_PRODUCTION.map(([area, demo, production]) => (
              <div key={area}>
                <dt className="font-semibold">{area}</dt>
                <dd className="muted">Demo: {demo}. Production: {production}.</dd>
              </div>
            ))}
          </dl>
        </Disclosure>
      </section>

      <section aria-labelledby="stake-h" className="space-y-3">
        <h2 id="stake-h">Who you work with</h2>
        <p className="muted prose-width">You sit between the customer and your own engineering teams.</p>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {([['customer', 'Customer side'], ['yours', 'Your side']] as const).map(([side, label]) => (
            <div key={side} className="space-y-3">
              <h3 className="text-base font-bold">{label}</h3>
              <ul className="space-y-3">
                {STAKEHOLDERS.filter((s) => s.side === side).map((s) => (
                  <li key={s.role} className="card space-y-1 !p-4 text-sm">
                    <h4 className="font-semibold">{s.role}</h4>
                    <p className="muted">{s.caresAbout}.</p>
                    <details>
                      <summary className="link w-fit cursor-pointer py-1">What to ask</summary>
                      <p>“{s.question}”</p>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="threads-h" className="space-y-3">
        <h2 id="threads-h">What to watch at each stage</h2>
        <div aria-hidden="true" className="muted hidden grid-cols-5 gap-2 text-xs font-semibold md:grid">
          {STAGES.map((stage) => <span key={stage.id}>{stage.number}. {stage.name}</span>)}
        </div>
        {THREADS.map((t) => (
          <div key={t.name} className="space-y-1.5">
            <h3 className="text-sm font-semibold">{t.name}</h3>
            <ul className="grid gap-2 text-sm md:grid-cols-5">
              {STAGES.map((stage) =>
                t.at[stage.id] ? (
                  <li key={stage.id} className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1.5">
                    <span className="font-semibold md:sr-only">{stage.name}: </span>
                    {t.at[stage.id]}
                  </li>
                ) : (
                  <li key={stage.id} aria-hidden="true" className="hidden rounded-lg border border-dashed border-[var(--border-subtle)] md:block" />
                ),
              )}
            </ul>
          </div>
        ))}
        <h3 className="text-sm font-semibold">Visibility</h3>
        <p className="rounded-lg border border-[var(--accent)] bg-[var(--accent-soft)] px-2.5 py-1.5 text-sm">
          Every stage ends with something the client can inspect.
        </p>
      </section>

      <ExamplesToggle />
      {state.stackLens === 'azure' && <AzureStepRoadmapDiagram />}
    </div>
  );
}
