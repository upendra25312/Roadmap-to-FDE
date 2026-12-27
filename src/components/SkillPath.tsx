import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { Check, ClipboardCheck, FlaskConical, type LucideIcon, Search, ShieldCheck, Siren, Target, UserRound } from 'lucide-react';
import { useApp } from '../context/app';
import { STAGES, stagePath } from '../data/stages';
import { useSeenOnce } from '../hooks/useSeenOnce';
import type { StageId } from '../types/roadmap';

/* One skill from each stage, taken from that stage's own skill list. */
const SKILL: Record<StageId, [string, LucideIcon]> = {
  hear: ['Discovery interviewing', Search],
  prototype: ['Thin-slice delivery', FlaskConical],
  build: ['Retrieval and authorisation', ShieldCheck],
  ship: ['Evaluation design', ClipboardCheck],
  run: ['Incident review', Siren],
};

export function SkillPath() {
  const { state } = useApp();
  const [ref, seen] = useSeenOnce<HTMLElement>();
  return (
    <section ref={ref} aria-labelledby="path-h" data-seen={seen || undefined} className="path space-y-4 rounded-2xl p-4 sm:p-6">
      <h2 id="path-h">Your path into the role</h2>
      <div className="grid items-center gap-4 lg:grid-cols-[9rem_1fr_10rem] lg:gap-8">
        <div className="path-end space-y-1">
          <UserRound aria-hidden="true" className="h-7 w-7 text-[var(--accent)]" />
          <p className="muted text-sm">Today</p>
          <p className="font-semibold leading-snug">Architect or engineer</p>
        </div>
        <ol className="path-track">
          {STAGES.map((stage, i) => {
            const [skill, Icon] = SKILL[stage.id];
            const ticked =
              stage.proofOfWork.every((p) => state.completedProofIds.includes(p.id)) &&
              stage.starterLabs.every((l) => state.completedLabIds.includes(l.id));
            return (
              <li key={stage.id} className={i % 2 ? 'path-below' : ''}>
                <span aria-hidden="true" className="path-dot pop" style={{ '--delay': `${0.2 + i * 0.25}s` } as CSSProperties} />
                <Link to={stagePath(stage.id)} className="path-skill">
                  <Icon aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--accent)]" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug">{skill}</span>
                    <span className="block text-xs text-[var(--accent)]">Stage {i + 1} · {stage.name}</span>
                  </span>
                  {ticked && (
                    <span className="path-tick">
                      <Check aria-hidden="true" className="h-3 w-3" />
                      <span className="sr-only">Completed in My progress</span>
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ol>
        <div className="path-end path-goal space-y-1">
          <Target aria-hidden="true" className="h-7 w-7 text-[var(--accent)]" />
          <p className="muted text-sm">Goal</p>
          <p className="font-semibold leading-snug">Forward Deployed Engineer</p>
        </div>
      </div>
      <p className="muted text-center text-sm">
        One skill per stage; each stage page lists the rest. A tick appears when you have ticked all of that stage’s work in My progress.
      </p>
    </section>
  );
}
