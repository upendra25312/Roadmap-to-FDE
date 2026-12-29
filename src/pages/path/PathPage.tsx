import { Link } from 'react-router-dom';
import { ClipboardCheck, FileCheck2, Flag, Hammer, Map, Target, UserRound } from 'lucide-react';
import { Flow } from '../../components/Flow';
import { usePathState } from '../../hooks/usePathState';
import { useItemFocus } from '../../hooks/useItemFocus';
import { CONTENT_VERSION, PATHWAYS, competency, type Pathway } from '../../data/path/model';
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

const QUESTIONS: [string, string, string?, string?][] = [
  ['What does an FDE do?', 'Works close to a customer to turn a problem into a system in production: discover, prototype, build, launch and operate. Employers define the title differently.', '/roadmap/', 'See the five stages'],
  ['Can I transition from my current role?', 'Often, yes. What transfers and what is missing depends on the role and on your own experience.', '/path/roles/', 'Find your role'],
  ['Can I transition without coding or data engineering?', 'Without data engineering: often, because advanced data engineering is not needed for every FDE role. Without code: not for engineering roles, which expect programming, testing, debugging and delivery. AI-assisted coding does not remove the need to understand the code. Adjacent deployment roles may suit people who do not want engineering depth.', '/path/assess/', 'Check your gaps'],
  ['Which capabilities are essential?', 'Every engineering pathway here needs programming, testing and debugging, API integration, secure data handling, deployment basics, customer discovery, clear outcomes and communication. Each pathway then goes deeper in its own area.', '/path/assess/', 'Pick a pathway'],
  ['Which skills are transferable?', 'Delivery, stakeholder, architecture, security, operations and domain skills can all transfer.', '/path/roles/', 'Compare roles'],
  ['Which skills are employer-specific?', 'A particular cloud, model provider, data platform or language, and often agents, MCP or fine-tuning. No single one is universal.', '/path/jobs/', 'Read selected postings'],
  ['Which certifications are relevant?', 'Some support a pathway. None proves you are ready for a job.', '/path/credentials/', 'See certifications'],
  ['Does FDE replace EA, SA, PM or CSM roles?', 'No. An FDE overlaps with each and does not automatically replace any of them.', undefined, undefined],
  ['What should I build?', 'Six projects, from a small API integration to a full capstone with synthetic data.', '/path/projects/', 'Choose a project'],
  ['When should I apply?', 'When you can answer a specific posting. Check what it requires first, then what it prefers, then its conditions, such as location, travel and work authorisation. Studying a topic, finishing an exercise and doing the work professionally are different things. Say which one you have. The employer decides who is eligible.', '/path/jobs/', 'Read selected postings'],
  ['When can I call myself an FDE?', 'When your actual work is forward deployed engineering. Until then, say what you are building and what you have done.', undefined, undefined],
  ['How should I prepare for interviews?', 'Practise coding, debugging, design, discovery and trade-offs out loud, and defend your own projects.', '/path/interviews/', 'Practise'],
];

const listed = (targets: Pathway['essential'], level?: number) =>
  targets.filter(([, l]) => !level || l === level).map(([id]) => competency(id).name).join(', ');

export default function PathPage() {
  const { update } = usePathState();
  useItemFocus();
  return (
    <PathLayout title="Your path to FDE" lead="Moving into an AI-focused FDE role: find where you stand, what to learn or build next, and what evidence you need. You can browse everything without an assessment.">
      <Flow steps={JOURNEY} label="The path in seven steps" />
      <p><Link to="/path/assess/" className="btn btn-primary">Assess and plan</Link></p>
      <p className="prose-width text-sm">New to code? <Link to="?item=path-question-3" className="link">See how much coding is expected</Link>, or <Link to="#team-h" className="link">compare FDE with other roles</Link>.</p>

      <section aria-labelledby="questions-h" className="space-y-3">
        <h2 id="questions-h">Twelve common questions</h2>
        {QUESTIONS.map(([question, answer, to, action], i) => (
          <Entry key={question} id={`path-question-${i + 1}`} title={question}>
            <p>{answer}</p>
            {to && <p><Link to={to} className="link">{action}</Link></p>}
          </Entry>
        ))}
      </section>

      <section aria-labelledby="matrix-h" className="space-y-3">
        <h2 id="matrix-h">What each pathway needs</h2>
        <p className="muted prose-width">Employers define FDE differently. These pathways are this guide’s recommendations for AI-focused FDE work, not a standard.</p>
        <PathwayMatrix />
        {PATHWAYS.map((p) => (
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
        ))}
      </section>

      <section aria-labelledby="team-h" className="space-y-3">
        <h2 id="team-h">Who does what</h2>
        <p className="muted prose-width">An illustration, not a universal RACI. An FDE does not automatically replace specialists.</p>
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
