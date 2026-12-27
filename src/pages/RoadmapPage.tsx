import { AzureGotchasCard } from '../components/azure/AzureLens';
import { AzureStepRoadmapDiagram } from '../components/interactive/AzureStepRoadmapDiagram';
import { StageList } from '../components/StageList';
import { ExamplesToggle } from '../components/ui/ExamplesToggle';
import { Disclosure, PageHeader } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import { DEMO_VS_PRODUCTION, STAKEHOLDERS, THREADS } from '../data/roadmapExtras';
import { useItemFocus } from '../hooks/useItemFocus';

export default function RoadmapPage() {
  const { state, openSelfCheck } = useApp();
  useItemFocus();
  return (
    <div className="space-y-12">
      <PageHeader
        title="Delivery roadmap"
        lead="Five stages from customer problem to production. Forward deployed engineering means working close to the customer: finding the real problem, building inside their environment and staying accountable until their team can run it."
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
        <h2 id="stake-h">Stakeholders</h2>
        <p className="muted prose-width">You sit between the customer and your own engineering teams.</p>
        {STAKEHOLDERS.map((s) => (
          <Disclosure key={s.role} title={s.role}>
            <p><strong>Cares about:</strong> {s.caresAbout}.</p>
            <p><strong>Ask:</strong> “{s.question}”</p>
          </Disclosure>
        ))}
      </section>

      <section aria-labelledby="threads-h" className="space-y-3">
        <h2 id="threads-h">Four things that run through every stage</h2>
        <dl className="space-y-3">
          {THREADS.map((t) => (
            <div key={t.name}>
              <dt className="font-semibold">{t.name}</dt>
              <dd className="muted">{t.path}</dd>
            </div>
          ))}
        </dl>
      </section>

      <ExamplesToggle />
      {state.stackLens === 'azure' && (
        <>
          <AzureStepRoadmapDiagram />
          <AzureGotchasCard />
        </>
      )}
    </div>
  );
}
