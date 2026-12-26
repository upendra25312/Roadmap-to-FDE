import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { StageList } from '../components/StageList';
import { useApp } from '../context/app';
import { stagePath } from '../data/stages';

const RESOURCES = [
  { to: '/resources/templates/', label: 'Templates', note: 'Specs, evaluation cases, runbooks' },
  { to: '/resources/tools/', label: 'Tools by capability', note: 'General and Azure options' },
  { to: '/resources/governance/', label: 'Governance and safety', note: 'Controls and their limits' },
  { to: '/resources/lessons/', label: 'Lessons from deployments', note: 'Facts kept apart from interpretation' },
];

export default function HomePage() {
  const { openSelfCheck } = useApp();
  return (
    <div className="space-y-16">
      <section className="space-y-5 py-4 sm:py-10">
        <p className="font-medium text-[var(--accent)]">Roadmap to Forward Deployed Engineering</p>
        <h1 className="max-w-[18ch]">Build AI systems that work in the real world.</h1>
        <p className="muted prose-width text-lg">
          A practical guide for engineers and architects moving into forward deployed engineering. Learn to understand a
          customer’s workflow, build with their data, deploy safely, and help their team operate the solution.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to={stagePath('hear')} className="btn btn-primary">
            Start the roadmap <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link to="/example/" className="btn btn-secondary">See a worked example</Link>
        </div>
        <p className="muted text-sm">
          Five stages. Practical tasks. Clear deliverables.{' '}
          <button type="button" onClick={openSelfCheck} className="link cursor-pointer text-left">
            Not sure where to start? Take the 60-second self-check.
          </button>
        </p>
      </section>

      <section aria-labelledby="roadmap-h" className="space-y-4">
        <h2 id="roadmap-h">From customer problem to production</h2>
        <p className="muted prose-width">
          Follow the stages in order, or open the one you need today. Each stage explains the work, the deliverables, and how
          to judge whether you are ready to continue.
        </p>
        <StageList />
        <p>
          <Link to="/roadmap/" className="link">How the stages connect, and who you work with</Link>
        </p>
      </section>

      <section aria-labelledby="example-h" className="space-y-3">
        <h2 id="example-h">Follow one project all the way through</h2>
        <p className="muted prose-width">
          Follow an illustrative support assistant from discovery to operation. Examine the decisions, implementation,
          evaluations, and handover documents at each stage.
        </p>
        <Link to="/example/" className="btn btn-secondary">Open the worked example</Link>
      </section>

      <section aria-labelledby="evidence-h" className="space-y-3">
        <h2 id="evidence-h">Build evidence of what you can do.</h2>
        <p className="muted prose-width">
          Use the tasks and templates to document your decisions and implementation. Your checklist records your progress. It
          does not certify production readiness.
        </p>
        <ul className="muted list-disc space-y-1 pl-5">
          <li>An outcome spec and acceptance cases</li>
          <li>A tested thin slice and a written decision</li>
          <li>An architecture design and access test results</li>
          <li>An evaluation report, release gate and rollback plan</li>
          <li>A quality report, incident note and handover runbook</li>
        </ul>
      </section>

      <section aria-labelledby="resources-h" className="space-y-4">
        <h2 id="resources-h">Supporting resources</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {RESOURCES.map((r) => (
            <li key={r.to}>
              <Link to={r.to} className="card block h-full hover:border-[var(--accent)]">
                <span className="block font-semibold">{r.label}</span>
                <span className="muted text-sm">{r.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="author-h" className="space-y-3">
        <h2 id="author-h">Who writes this, and how it stays honest</h2>
        <p className="muted prose-width">
          Upendra Kumar curates this guide. Claims about products and incidents link to sources. Anything not confirmed is
          labelled, and example data is marked as synthetic.
        </p>
        <Link to="/about/" className="link">Author, sources and update policy</Link>
      </section>
    </div>
  );
}
