import { Link } from 'react-router-dom';
import { useItemFocus } from '../../hooks/useItemFocus';
import { BACKGROUNDS, PUBLIC_GUIDES, RAMP, READINESS_CHECKED_ON, STAGE_GATES, TOTAL_HOURS } from '../../data/readiness';
import { STAGES, stagePath } from '../../data/stages';
import { PathLayout, TableBox } from './shared';

const PACE = 3;

export default function BreakInPage() {
  useItemFocus();
  let spent = 0;
  const rows = STAGES.map((stage) => {
    const { hours } = STAGE_GATES[stage.id];
    const first = Math.floor(spent / PACE) + 1;
    spent += hours;
    const last = Math.ceil(spent / PACE);
    return [<Link key={stage.id} to={stagePath(stage.id)} className="link">{stage.name}</Link>, `About ${hours}`, first === last ? `${first}` : `${first}–${last}`];
  });
  return (
    <PathLayout title="Break into FDE" lead="A 90-day plan and a weekly pace. What sets the role apart is customer context, and you get that by shipping to a real user, including a team you already work with.">
      <section id="break-in" tabIndex={-1} aria-labelledby="ramp-h" className="space-y-3">
        <h2 id="ramp-h">90 days</h2>
        <ol className="grid gap-3 lg:grid-cols-3">
          {RAMP.map((phase) => (
            <li key={phase.when} className="card space-y-2 !p-4">
              <p className="text-sm font-semibold text-[var(--accent)]">{phase.when}</p>
              <h3 className="!text-base">{phase.title}</h3>
              <p className="text-sm">{phase.do}</p>
            </li>
          ))}
        </ol>
        <p className="muted prose-width text-sm">This assumes you can already program and have several hours most days. With less time it takes longer. It does not promise a job. <Link to="/path/assess/" className="link">Estimate your own gaps</Link>.</p>
      </section>

      <section aria-labelledby="start-h" className="space-y-3">
        <h2 id="start-h">Where you start from</h2>
        <ul className="grid gap-3 md:grid-cols-3">
          {BACKGROUNDS.map((b) => (
            <li key={b.from} className="card space-y-2 !p-4 text-sm">
              <h3 className="!text-base">{b.from}</h3>
              <p><strong>Use:</strong> {b.have}</p>
              <p><strong>Add:</strong> {b.add}</p>
              <Link to={b.to} className="link inline-block min-h-11 py-3">{b.to === '/path/assess/' ? 'Assess your gaps' : 'Pick a project'}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pace-h" className="space-y-3">
        <h2 id="pace-h">The roadmap at {PACE} hours a week</h2>
        <TableBox label="Weekly pace through the five stages" head={['Stage', 'Hours', 'Weeks']} rows={rows} />
        <p className="muted prose-width text-sm">About {TOTAL_HOURS} hours, or {Math.ceil(TOTAL_HOURS / PACE)} weeks, to read the five stages and do the smallest version of each build task. Our estimate, not measured. It is not the time needed to become proficient.</p>
      </section>

      <p className="text-sm">Next: <Link to="/path/interviews/" className="link">prepare for interviews</Link>.</p>
      <p className="muted text-xs">The plan and starting points are adapted from <a href={PUBLIC_GUIDES.playbook.url} target="_blank" rel="noreferrer" className="link">{PUBLIC_GUIDES.playbook.label}</a>. Checked {READINESS_CHECKED_ON}.</p>
    </PathLayout>
  );
}
