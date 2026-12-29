import { Link } from 'react-router-dom';
import { DownloadButton } from '../../components/ui/Primitives';
import { useItemFocus } from '../../hooks/useItemFocus';
import { STAGES, stagePath } from '../../data/stages';
import { STAGE_PRACTICE } from '../../data/stagePath';
import { usePathState } from '../../hooks/usePathState';
import { COMPETENCIES } from '../../data/path/model';
import { PROJECTS } from '../../data/path/evidence';
import { Entry, Facts, PathLayout } from './shared';

const EvidenceLinks = ({ project }: { project: string }) =>
  COMPETENCIES.filter((c) => c.project === project).map((c, i) => (
    <span key={c.id}>{i > 0 && ', '}<Link to={`/path/assess/?item=comp-${c.id}`} className="link">{c.name}</Link></span>
  ));

export default function ProjectsPage() {
  const { state, update, saveFailed } = usePathState();
  useItemFocus();
  const met = (id: string) => state.done.filter((d) => d.startsWith(`${id}-`)).length;
  const toggle = (key: string) =>
    update((s) => ({ ...s, done: s.done.includes(key) ? s.done.filter((d) => d !== key) : [...s.done, key] }));
  const portfolio = [
    '# My evidence portfolio',
    'Self-reported. Projects use synthetic data unless stated, and are not professional experience.',
    ...PROJECTS.filter((p) => met(p.id)).flatMap((p) => [`## ${p.id} ${p.title}`, ...p.acceptance.map((a, i) => `- [${state.done.includes(`${p.id}-${i + 1}`) ? 'x' : ' '}] ${a}`)]),
  ].join('\n\n');

  return (
    <PathLayout title="Projects and evidence" lead="Build proof you can defend. The ticks are your own self-checks: tick one only when you can show it working.">
      {saveFailed && <p role="status" className="rounded-lg border border-[var(--status-warn)] p-3 text-sm">This browser could not save your ticks.</p>}
      <div className="space-y-2">
        {PROJECTS.map((p) => (
          <Entry key={p.id} id={p.id} title={`${p.id} ${p.title}`} note={met(p.id) ? `${met(p.id)} of ${p.acceptance.length} self-checks ticked` : p.effort}>
            <Facts items={[
              ['Practises', COMPETENCIES.filter((c) => c.project === p.id).map((c) => c.name).join(', ')],
              ['Problem', p.problem],
              ['Customer context', p.context],
              ['Outcome', p.outcomes],
              ['Before you start', p.prerequisites],
              ['Architecture', p.architecture],
              ['Implementation', p.steps.join(' ')],
              ['Inputs', p.inputs],
              ['Tests', p.tests],
              ['Security', p.security],
              ['Rubric', p.rubric],
              ['Deliverables', p.deliverables],
              ['Common mistakes', p.mistakes],
              ['Effort (estimate)', p.effort],
              ['Cost', p.paid],
            ]} />
            <fieldset className="space-y-2">
              <legend className="font-semibold">Acceptance criteria (self-check)</legend>
              {p.acceptance.map((a, i) => (
                <label key={a} className="flex min-h-6 items-start gap-2">
                  <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]" checked={state.done.includes(`${p.id}-${i + 1}`)} onChange={() => toggle(`${p.id}-${i + 1}`)} />
                  {a}
                </label>
              ))}
            </fieldset>
            <p><strong>Next:</strong> record what you made as evidence for <EvidenceLinks project={p.id} />.</p>
            <p>
              <strong>Roadmap stages:</strong>{' '}
              {STAGES.filter((stage) => STAGE_PRACTICE[stage.id].projects.includes(p.id)).map((stage) => <Link key={stage.id} to={{ pathname: stagePath(stage.id), hash: 'deliverables' }} className="link mr-3">{stage.name}</Link>)}
              {p.id === 'P03' && <Link to={{ pathname: '/resources/governance/', hash: 'attack-h' }} className="link">Try the attack exercise</Link>}
            </p>
          </Entry>
        ))}
      </div>
      {state.done.length > 0 && <DownloadButton filename="fde-portfolio.md" content={portfolio} label="Export my portfolio" />}
    </PathLayout>
  );
}
