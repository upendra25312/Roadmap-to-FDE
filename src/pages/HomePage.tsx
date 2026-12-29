import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import supportDesk from '../assets/support-desk.webp';
import { HeroOrbit } from '../components/HeroOrbit';
import { ResourceCards } from '../components/ResourceCards';
import { ProductIcon } from '../components/StageBrief';
import { StageList } from '../components/StageList';
import { TrackChooser } from '../components/TrackChooser';
import { WhatIsFde } from '../components/WhatIsFde';
import { RoadmapExplorer } from '../components/RoadmapExplorer';
import { useApp } from '../context/app';
import { Disclosure } from '../components/ui/Primitives';
import { STAGE_GATES } from '../data/readiness';
import { TableBox } from './path/shared';
import { EXAMPLE_STORY } from '../data/stageExample';
import { STAGES, stagePath } from '../data/stages';

export default function HomePage() {
  const { openSelfCheck, openChecklist } = useApp();
  return (
    <div className="space-y-12">
      <section className="hero grid items-center gap-6 lg:!-mt-6 lg:grid-cols-[2.2fr_1fr]">
        <div className="space-y-3 lg:space-y-2">
          <h1 className="max-w-[24ch]">Take enterprise AI from <span className="grad-text">problem to production.</span></h1>
          <p className="muted prose-width text-lg lg:text-base">
            A practical FDE roadmap for architects and engineers. Learn the decisions, build the solution, and evaluate what works.
          </p>
          <div className="flex flex-wrap gap-x-4 text-sm">
            <p>
              Written by <Link to="/about/" className="link">Upendra Kumar</Link>, Azure Cloud &amp; AI Transformation Architect.
            </p>
            <p><span className="lg:hidden">Find your starting point: </span><button type="button" onClick={openSelfCheck} className="link">Take the 60-second self-check</button></p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={stagePath('hear')} className="btn btn-primary">
              Start the roadmap <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link to="/example/" className="btn btn-secondary">Follow the worked engagement</Link>
          </div>
        </div>
        <HeroOrbit />
      </section>

      <section aria-labelledby="roadmap-h" className="space-y-4 lg:!mt-4 lg:space-y-2">
        <h2 id="roadmap-h">From customer problem to production</h2>
        <StageList />
        <RoadmapExplorer />
        <Disclosure title="Time and usual failure for each stage">
          <TableBox
            label="Time and usual failure for each stage"
            head={['Stage', 'Hours', 'Usually fails when']}
            rows={STAGES.map((s) => [<Link key={s.id} to={stagePath(s.id)} className="link">{s.name}</Link>, `About ${STAGE_GATES[s.id].hours}`, STAGE_GATES[s.id].failsShort])}
          />
          <p className="muted mt-2 text-sm">Hours cover reading the stage and the smallest version of its build task. Our estimate, not measured.</p>
        </Disclosure>
        <p>
          <Link to="/roadmap/" className="link">How the stages connect, and who you work with</Link>
        </p>
      </section>

      <TrackChooser />

      <WhatIsFde />

      <section aria-labelledby="example-h" className="space-y-3">
        <h2 id="example-h">Follow one project all the way through</h2>
        <p className="muted prose-width">
          An illustrative support assistant. The company and data are invented, not a real deployment. The picture is AI-generated.
        </p>
        <img
          src={supportDesk}
          alt="Illustration: a support agent with a headset searches two screens while an engineer watches how the work is done."
          width={1536}
          height={864}
          loading="lazy"
          className="h-auto w-full rounded-2xl lg:h-72 lg:object-cover"
        />
        <ol aria-label="The project in five steps" className="relative grid gap-2 lg:-mt-16 lg:grid-cols-5 lg:px-3">
          {STAGES.map((stage) => (
            <li key={stage.id}>
              <Link to={{ pathname: '/example/', hash: stage.slug }} className="card lift flex h-full gap-3 !p-3 text-sm shadow-lg lg:flex-col lg:gap-1">
                <span className="w-24 shrink-0 font-semibold text-[var(--accent)] lg:w-auto">{stage.number}. {stage.name}</span>
                <span>{EXAMPLE_STORY[stage.id]}</span>
              </Link>
            </li>
          ))}
        </ol>
        <Link to="/example/" className="btn btn-secondary">Open the worked example</Link>
      </section>

      <section aria-labelledby="evidence-h" className="space-y-3">
        <h2 id="evidence-h">Build evidence of what you can do.</h2>
        <p className="muted prose-width">
          <button type="button" onClick={openChecklist} className="link">My progress</button> records what you tick. It does not certify production readiness.
        </p>
        <ol aria-label="What you will have produced" className="grid gap-3 lg:grid-cols-5">
          {STAGES.map((stage, n) => (
            <li key={stage.id} className="grid grid-cols-[6.5rem_1fr] items-start gap-2 lg:block lg:space-y-2">
              <Link to={stagePath(stage.id)} className="link flex min-h-6 items-center gap-1.5 text-sm font-semibold">
                <span aria-hidden="true">{n + 1}.</span>
                {stage.name}
                <ArrowRight aria-hidden="true" className="hidden h-4 w-4 lg:block" />
              </Link>
              <ul className="space-y-1 lg:grid lg:gap-2 lg:space-y-0">
                {stage.proofOfWork.map((item, k) => (
                  <li key={item.title} className="tile text-xs leading-snug">
                    <ProductIcon index={k} className="hidden h-6 w-6 lg:block" />
                    {item.title}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="resources-h" className="space-y-4">
        <h2 id="resources-h">Supporting resources</h2>
        <ResourceCards />
      </section>

      <section aria-labelledby="author-h" className="space-y-3">
        <h2 id="author-h">How this guide stays honest</h2>
        <p className="muted prose-width">
          Claims about products and incidents link to sources. Anything not confirmed is
          labelled, and example data is marked as synthetic.
        </p>
        <Link to="/about/" className="link">Author, sources and update policy</Link>
      </section>
    </div>
  );
}
