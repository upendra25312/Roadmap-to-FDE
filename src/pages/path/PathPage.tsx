import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ClipboardCheck, FileCheck2, Flag, Hammer, Map, Target, UserRound } from 'lucide-react';
import { Flow } from '../../components/Flow';
import { TrackChooser } from '../../components/TrackChooser';
import { usePathState } from '../../hooks/usePathState';
import { useItemFocus } from '../../hooks/useItemFocus';
import { CONTENT_VERSION, PATHWAYS, competency, type Pathway } from '../../data/path/model';
import { PATH_QUESTIONS } from '../../data/path/questions';
import { PathwayMatrix } from './PathwayMatrix';
import { Entry, Facts, PathLayout, TableBox } from './shared';

const JOURNEY = [
  { icon: UserRound, label: 'Your role', to: '/path/roles/' },
  { icon: Target, label: 'Your goal', to: '/path/#matrix-h' },
  { icon: ClipboardCheck, label: 'Assess', to: '/path/assess/#rate-h' },
  { icon: Map, label: 'Plan', to: '/path/assess/#plan-h' },
  { icon: Hammer, label: 'Build', to: '/path/projects/' },
  { icon: FileCheck2, label: 'Evidence', to: '/path/assess/#evidence-h' },
  { icon: Flag, label: 'Readiness', to: '/path/assess/#result-h' },
];

const listed = (targets: Pathway['essential'], level?: number) =>
  targets.filter(([, l]) => !level || l === level).map(([id]) => competency(id).name).join(', ');

const CORE_PATHWAYS = PATHWAYS.filter((p) => !p.adjacent);
const ADJACENT_PATHWAYS = PATHWAYS.filter((p) => p.adjacent);

export default function PathPage() {
  const { update } = usePathState();
  const [faqCommand, setFaqCommand] = useState<{ open: boolean; seq: number } | null>(null);
  useItemFocus();

  const toggleAllFaqs = () => {
    const nextOpen = !(faqCommand?.open ?? false);
    setFaqCommand({ open: nextOpen, seq: (faqCommand?.seq ?? 0) + 1 });
  };

  const renderPathway = (p: Pathway) => (
    <Entry key={p.id} id={`path-${p.id}`} title={p.name} note={p.adjacent ? 'Adjacent role, not at every employer' : undefined}>
      <p>{p.focus}</p>
      <Facts items={[
        ['Essential', listed(p.essential, 3)],
        ...(p.essential.some(([, l]) => l === 2) ? [['Baseline', listed(p.essential, 2)] as [string, string]] : []),
        ['Recommended', listed(p.recommended)],
        ['Employer-specific', p.employerSpecific.join('; ')],
        ['Seniority', p.seniority],
        ['Evidence', p.evidence],
      ]} />
      <p><Link to="/path/assess/" onClick={() => update((s) => ({ ...s, pathway: p.id }))} className="link">Assess yourself for this pathway</Link></p>
    </Entry>
  );

  return (
    <PathLayout title="Your path to FDE" lead="Moving into an AI-focused FDE role: find where you stand, what to learn or build next, and what evidence you need. You can browse everything without an assessment.">
      <Flow steps={JOURNEY} label="The path in seven steps" />
      <div className="space-y-2">
        <p className="prose-width text-sm">New to code? <Link to="?item=path-question-3" className="link">See how much coding is expected</Link>, or <Link to="#team-h" className="link">compare FDE with other roles</Link>.</p>
        <p className="flex flex-wrap items-center gap-3">
          <Link to="/path/assess/" className="btn btn-primary">Assess and plan</Link>
          <span className="muted text-sm">Closing gaps typically takes weeks to a few months depending on your starting role and weekly hours.</span>
        </p>
      </div>

      <TrackChooser />

      <section aria-labelledby="questions-h" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="questions-h">Twelve common questions</h2>
          <button type="button" onClick={toggleAllFaqs} className="btn btn-secondary btn-sm">
            {faqCommand?.open ? 'Collapse all' : 'Expand all'}
          </button>
        </div>
        {PATH_QUESTIONS.map(({ question, answer, to, action }, i) => (
          <Entry key={question} id={`path-question-${i + 1}`} title={question} defaultOpen={i === 0} openCommand={faqCommand}>
            <p>{answer}</p>
            {to && <p><Link to={to} className="link">{action}</Link></p>}
          </Entry>
        ))}
      </section>

      <section aria-labelledby="matrix-h" className="space-y-3">
        <h2 id="matrix-h">What each pathway needs</h2>
        <p className="muted prose-width">Employers define FDE differently. These pathways are this guide’s recommendations for AI-focused FDE work, not a standard.</p>
        <PathwayMatrix />
        <h3 className="!text-lg pt-2">Five FDE pathways</h3>
        {CORE_PATHWAYS.map(renderPathway)}
        <h3 className="!text-lg pt-2">Four adjacent roles</h3>
        <p className="muted prose-width text-sm">These adjacent roles overlap with FDE work and are excluded from the engineering matrix above.</p>
        {ADJACENT_PATHWAYS.map(renderPathway)}
      </section>

      <section aria-labelledby="team-h" className="space-y-3">
        <h2 id="team-h">Who does what</h2>
        <p className="muted prose-width">An illustration, not a universal RACI. An FDE does not automatically replace specialists.</p>
        <h3 className="!text-lg">Illustrative ownership by activity</h3>
        <TableBox
          label="Illustrative ownership by activity"
          head={['Activity', 'Usually leads', 'Usually contributes']}
          rows={[
            ['Customer discovery', 'FDE, deployment strategist', 'CSM, SA'],
            ['Success criteria', 'Customer owner, deployment strategist', 'FDE, PM'],
            ['Architecture', 'SA, FDE', 'EA'],
            ['Coding', 'FDE, software engineer', 'SA'],
            ['Governance', 'EA, risk owners', 'FDE'],
            ['Security', 'Security team', 'FDE, SA, software engineer'],
            ['Operations', 'Customer’s operations team', 'FDE, software engineer'],
            ['Adoption', 'CSM, customer owner', 'FDE, PM'],
            ['Product feedback', 'FDE', 'CSM, software engineer'],
          ]}
        />
        <h3 className="!text-lg pt-2">How ownership often differs by organisation</h3>
        <TableBox
          label="How ownership often differs by organisation"
          head={['Setting', 'What tends to change']}
          rows={[
            ['Startup', 'One person may cover discovery, build and operations.'],
            ['Large vendor', 'FDEs work alongside solution architects, customer success and product teams.'],
            ['System integrator', 'Programme management, architecture and delivery are usually separate people.'],
            ['Regulated enterprise', 'Security, risk and compliance hold approvals the FDE cannot give.'],
          ]}
        />
      </section>
      <p className="muted text-sm">These are this guide’s recommendations, not an industry standard. Content version {CONTENT_VERSION}. <Link to="/example/" className="link">Follow an illustrative problem to production</Link></p>
    </PathLayout>
  );
}
