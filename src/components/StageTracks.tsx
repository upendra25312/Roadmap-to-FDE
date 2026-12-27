import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { THREADS } from '../data/roadmapExtras';
import { STAGES } from '../data/stages';
import type { StageId } from '../types/roadmap';

/** Seconds the sweep takes from one stage to the next. */
const STEP = 0.4;
const timing = (delay: number, duration = STEP) => ({ '--delay': `${delay}s`, '--dur': `${duration}s` }) as CSSProperties;

/** One line per topic across the five stages. A side-by-side row from md up, a vertical list below it. */
export function StageTracks() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);
  const [picked, setPicked] = useState<StageId | null>(null);
  const [hovered, setHovered] = useState<StageId | null>(null);
  const focus = hovered ?? picked;

  // Draw the lines once, when they come into view. Without this they are simply already drawn.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setPlay(true);
      observer.disconnect();
    }, { rootMargin: '0px 0px -20% 0px' });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`space-y-5 ${play ? 'tracks-play' : ''}`}>
      <div className="hidden grid-cols-[9rem_1fr] md:grid">
        <span />
        <div role="group" aria-label="Highlight a stage" className="grid grid-cols-5" onMouseLeave={() => setHovered(null)}>
          {STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              aria-pressed={picked === stage.id}
              onClick={() => setPicked(picked === stage.id ? null : stage.id)}
              onMouseEnter={() => setHovered(stage.id)}
              className={`min-h-9 cursor-pointer rounded-lg text-sm font-semibold ${focus === stage.id ? 'bg-[var(--accent)] text-[var(--text-on-accent)]' : 'muted hover:bg-[var(--accent-soft)]'}`}
            >
              {stage.number}. {stage.name}
            </button>
          ))}
        </div>
      </div>

      {THREADS.map((thread) => {
        const marked = STAGES.flatMap((s, i) => (thread.at[s.id] === undefined ? [] : [i]));
        const first = marked[0];
        const last = marked[marked.length - 1];
        return (
          <div key={thread.name} className="md:grid md:grid-cols-[9rem_1fr]">
            <h3 className="text-sm font-semibold">{thread.name}</h3>
            <div>
              <div className="relative">
                <span
                  aria-hidden="true"
                  data-track-line
                  className="absolute top-[7px] hidden h-0.5 bg-[var(--accent)] md:block"
                  style={{ left: `${(first + 0.5) * 20}%`, width: `${(last - first) * 20}%`, ...timing(first * STEP, (last - first) * STEP) }}
                />
                <ul className={`relative ml-2 mt-2 space-y-2 border-l-2 border-[var(--accent)] md:ml-0 md:mt-0 md:grid md:grid-cols-5 md:space-y-0 md:border-l-0 ${thread.note ? 'hidden' : ''}`}>
                  {STAGES.map((stage, i) => {
                    const text = thread.at[stage.id];
                    if (text === undefined) return <li key={stage.id} aria-hidden="true" className="hidden md:block" />;
                    const dim = focus !== null && focus !== stage.id;
                    return (
                      <li key={stage.id} className="-ml-[9px] flex items-start gap-2 text-sm md:ml-0 md:flex-col md:items-center md:gap-1.5 md:px-1 md:text-center">
                        <span aria-hidden="true" data-track-dot style={timing(i * STEP)} className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 md:mt-0 ${dim ? 'border-[var(--border-strong)] bg-[var(--bg-canvas)]' : 'border-[var(--accent)] bg-[var(--accent)]'}`} />
                        <span className={focus === stage.id ? 'font-bold' : dim ? 'muted' : ''}>
                          <span className="font-semibold md:sr-only">{stage.name}{text && ': '}</span>
                          {text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
              {thread.note && <p className="muted mt-1.5 text-sm md:text-center">{thread.note}</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
