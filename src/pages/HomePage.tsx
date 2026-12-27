import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { StageList } from '../components/StageList';
import { useApp } from '../context/app';
import { EXAMPLE_BEATS } from '../data/stageExample';
import { STAGES, stagePath } from '../data/stages';

const RESOURCES = [
  { to: '/resources/templates/', label: 'Templates', note: 'Specs, evaluation cases, runbooks' },
  { to: '/resources/tools/', label: 'Tools by capability', note: 'General and Azure options' },
  { to: '/resources/governance/', label: 'Governance and safety', note: 'Controls and their limits' },
  { to: '/resources/lessons/', label: 'Lessons from deployments', note: 'Facts kept apart from interpretation' },
];

/** What each stage leaves behind, in stage order. */
const OUTPUTS = [
  'Outcome spec and acceptance cases',
  'Tested thin slice and a written decision',
  'Architecture design and access test results',
  'Evaluation report, release gate and rollback plan',
  'Quality report, incident note and handover runbook',
];

const PREVIEW = [
  ['Problem', EXAMPLE_BEATS.hear.problem],
  ['Decision', EXAMPLE_BEATS.hear.decision],
  ['Prototype result', EXAMPLE_BEATS.prototype.evidence],
];

export default function HomePage() {
  const { openSelfCheck } = useApp();
  return (
    <div className="space-y-12">
      <section className="space-y-5">
        <h1 className="max-w-[24ch]">Build AI systems that work in the real world.</h1>
        <p className="muted prose-width text-lg">
          A practical guide for engineers and architects moving into forward deployed engineering.
        </p>
        <p className="text-sm">
          Written by <Link to="/about/" className="link">Upendra Kumar</Link>, Azure Cloud &amp; AI Transformation Architect and Microsoft Certified Trainer.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to={stagePath('hear')} className="btn btn-primary">
            Start the roadmap <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link to="/example/" className="btn btn-secondary">See a worked example</Link>
          <button type="button" onClick={openSelfCheck} className="btn btn-secondary">
            Take the 60-second self-check
          </button>
        </div>
      </section>

      <section aria-labelledby="roadmap-h" className="space-y-4">
        <h2 id="roadmap-h">From customer problem to production</h2>
        <StageList />
        <p>
          <Link to="/roadmap/" className="link">How the stages connect, and who you work with</Link>
        </p>
      </section>

      <section aria-labelledby="example-h" className="space-y-3">
        <h2 id="example-h">Follow one project all the way through</h2>
        <p className="muted prose-width">
          An illustrative support assistant. The company and data are invented, not a real deployment.
        </p>
        <ol className="grid gap-3 lg:grid-cols-3">
          {PREVIEW.map(([label, text]) => (
            <li key={label} className="card !p-4 text-sm">
              <span className="block font-semibold text-[var(--accent)]">{label}</span>
              {text}
            </li>
          ))}
        </ol>
        <Link to="/example/" className="btn btn-secondary">Open the worked example</Link>
      </section>

      <section aria-labelledby="evidence-h" className="space-y-3">
        <h2 id="evidence-h">Build evidence of what you can do.</h2>
        <p className="muted prose-width">
          My progress records what you tick. It does not certify production readiness.
        </p>
        <ol aria-label="What you will have produced" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {STAGES.map((stage, i) => (
            <li key={stage.id} className="border-l-2 border-[var(--accent)] pl-3 text-sm">
              <span className="block font-semibold">{stage.name}</span>
              <span className="muted">{OUTPUTS[i]}</span>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="resources-h" className="space-y-4">
        <h2 id="resources-h">Supporting resources</h2>
        <ul className="grid grid-cols-2 gap-3">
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
          Upendra Kumar writes and maintains this guide. Claims about products and incidents link to sources. Anything not confirmed is
          labelled, and example data is marked as synthetic.
        </p>
        <Link to="/about/" className="link">Author, sources and update policy</Link>
      </section>
    </div>
  );
}
