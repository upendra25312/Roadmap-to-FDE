import { Boxes, MessagesSquare } from 'lucide-react';
import { STAGES } from '../data/stages';
import { useSeenOnce } from '../hooks/useSeenOnce';
import { GlowIcon } from './GlowIcon';

/* Both lists are picked from the skills the stage pages already name. */
const SIDES = [
  { title: 'Technical capability', icon: Boxes, tone: 'text-[#f472b6]', skills: ['Thin-slice delivery', 'Retrieval and authorisation', 'Typed tool interfaces', 'Observability'] },
  { title: 'Consulting capability', icon: MessagesSquare, tone: 'text-[#fb9a4b]', skills: ['Discovery interviewing', 'Workflow observation', 'Observing users', 'Team enablement'] },
];

export function Capabilities() {
  const [ref, seen] = useSeenOnce<HTMLElement>();
  return (
    <section ref={ref} aria-labelledby="cap-h" data-seen={seen || undefined} data-theme="dark" className="caps rounded-2xl p-5 sm:p-8">
      <h2 id="cap-h" className="text-center">Two capabilities, five connected stages</h2>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {SIDES.map((side, i) => (
          <div key={side.title} className={`flex flex-col items-center gap-3 text-center ${i ? 'md:flex-row-reverse md:text-right' : 'md:flex-row md:text-left'} md:items-center md:gap-6`}>
            <GlowIcon icon={side.icon} size={5.5} />
            <div>
              <h3 className={`text-xl font-bold ${side.tone}`}>{side.title}</h3>
              <ul className="muted text-sm">
                {side.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
      <ol aria-label="The five stages that use both" className="caps-line mt-8">
        {STAGES.map((stage, i) => (
          <li key={stage.id}>
            <span aria-hidden="true" className="caps-dot pop" style={{ '--delay': `${i * 0.25}s` } as React.CSSProperties} />
            <span className="text-xs font-semibold sm:text-sm">{stage.name}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
