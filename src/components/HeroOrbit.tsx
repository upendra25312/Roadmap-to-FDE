import { useState } from 'react';
import { BrainCircuit, Cloud, Code2, Database, FlaskConical, Gauge, Pause, Play, Rocket, Search, ShieldCheck, Wrench } from 'lucide-react';

/* The five stages (Discover to Operate) alternate with what they are built from. */
const ICONS = [Search, BrainCircuit, FlaskConical, Database, Wrench, Code2, Rocket, Cloud, Gauge, ShieldCheck];

/* Decoration only: a ring of glass tiles. The button stops it, and it never starts with reduced motion on. */
export function HeroOrbit() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="orbit-stage" data-paused={paused}>
      <div aria-hidden="true" className="orbit-tilt">
        <div className="orbit-ring">
          {ICONS.map((Icon, i) => (
            <span key={i} className="orbit-tile" style={{ '--a': `${(i * 360) / ICONS.length}deg` } as React.CSSProperties}>
              <Icon className="h-1/2 w-1/2" strokeWidth={1.5} />
            </span>
          ))}
        </div>
        <span className="orbit-core">FDE</span>
      </div>
      <button type="button" onClick={() => setPaused(!paused)} className="btn btn-secondary icon-btn btn-sm absolute bottom-0 right-0 motion-reduce:hidden" aria-label={paused ? 'Play animation' : 'Pause animation'}>
        {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
      </button>
    </div>
  );
}
