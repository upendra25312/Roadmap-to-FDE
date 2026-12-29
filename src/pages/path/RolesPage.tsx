import { Link } from 'react-router-dom';
import { useItemFocus } from '../../hooks/useItemFocus';
import { ROLES, competency, pathway, type CompetencyId } from '../../data/path/model';
import { INTERVIEWS, PROJECTS } from '../../data/path/evidence';
import { Entry, Facts, PathLayout } from './shared';

const names = (ids: CompetencyId[]) => ids.map((id) => competency(id).name).join(', ');

export default function RolesPage() {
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
              ['Projects', r.projects.map((id) => `${id} ${PROJECTS.find((p) => p.id === id)!.title}`).join('; ')],
              ['Possible pathways', r.pathways.map((id) => pathway(id).name).join('; ')],
              ['Interview topics', r.interviews.map((id) => INTERVIEWS.find((i) => i.id === id)!.topic).join(', ')],
              ['Evidence to show', r.evidence],
            ]} />
          </Entry>
        ))}
      </div>
      <p className="muted prose-width text-sm">These are starting assumptions, not facts about you. Your experience may differ. <Link to="/path/assess/" className="link">Rate yourself to personalise the plan</Link>.</p>
    </PathLayout>
  );
}
