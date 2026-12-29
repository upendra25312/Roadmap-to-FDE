import { Link } from 'react-router-dom';
import { usePathState } from '../../hooks/usePathState';
import { useItemFocus } from '../../hooks/useItemFocus';
import { ROLES, competency, pathway, type CompetencyId } from '../../data/path/model';
import { INTERVIEWS, PROJECTS } from '../../data/path/evidence';
import { Entry, Facts, PathLayout } from './shared';

const names = (ids: CompetencyId[]) => ids.map((id) => competency(id).name).join(', ');

const Links = ({ items }: { items: [to: string, label: string][] }) => (
  <ul className="flex flex-wrap gap-x-4 gap-y-1">{items.map(([to, label]) => <li key={to}><Link to={to} className="link inline-block py-1">{label}</Link></li>)}</ul>
);

export default function RolesPage() {
  const { update } = usePathState();
  useItemFocus();
  return (
    <PathLayout title="Start from your role" lead="Fifteen starting points: what often transfers, what is often missing and what to show.">
      <div className="space-y-2">
        {ROLES.map((r) => (
          <Entry key={r.id} id={`role-${r.id}`} title={r.name}>
            <Facts items={[
              ['Often transfers', names(r.strengths)],
              ['Often missing', names(r.gaps)],
              ['Coding and data', r.coding],
              ['Learn first', names(r.gaps.slice(0, 3))],
              ['First exercise', r.exercise],
              ['Projects', <Links key="p" items={r.projects.map((id) => [`/path/projects/?item=${id}`, `${id} ${PROJECTS.find((p) => p.id === id)!.title}`])} />],
              ['Possible pathways', <Links key="w" items={r.pathways.map((id) => [`/path/?item=path-${id}`, pathway(id).name])} />],
              ['Interview topics', r.interviews.map((id) => INTERVIEWS.find((i) => i.id === id)!.topic).join(', ')],
              ['Evidence to show', r.evidence],
            ]} />
            <p><Link to="/path/assess/" onClick={() => update((s) => ({ ...s, role: r.id }))} className="link inline-block py-1">Assess yourself from this role</Link></p>
          </Entry>
        ))}
      </div>
      <p className="muted prose-width text-sm">These are starting assumptions, not facts about you. Your experience may differ. <Link to="/path/assess/" className="link">Rate yourself to personalise the plan</Link>.</p>
    </PathLayout>
  );
}
