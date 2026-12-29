import { useSeenOnce } from '../hooks/useSeenOnce';
import { Disclosure } from './ui/Primitives';
import { TableBox } from '../pages/path/shared';
import { PUBLIC_GUIDES, ROLE_COLUMNS, ROLE_ROWS } from '../data/readiness';

const SKILLS = [
  { name: ['Customer', 'discovery'], does: 'Find the real problem and agree what success looks like.', color: '#a333b0', x: 200, y: 122, tx: 200, ty: 62, from: ['0px', '-30px'] },
  { name: ['Software', 'engineering'], does: 'Build it, test it and connect it to real systems.', color: '#e8622f', x: 135, y: 232, tx: 88, ty: 270, from: ['-30px', '20px'] },
  { name: ['Solution', 'architecture'], does: 'Make it secure, affordable and fit to run where the customer works.', color: '#e0a11c', x: 265, y: 232, tx: 312, ty: 270, from: ['30px', '20px'] },
];
const R = 115;

/* Three circles drift together once; where all three meet is the role. */
export function WhatIsFde() {
  const [ref, seen] = useSeenOnce<HTMLElement>();
  const [a, b, c] = SKILLS;
  return (
    <section ref={ref} aria-labelledby="what-h" data-seen={seen || undefined} className="grid items-center gap-6 lg:grid-cols-2">
      <svg viewBox="0 0 400 360" role="img" aria-label="Three overlapping circles: customer discovery, software engineering and solution architecture. A Forward Deployed Engineer works where all three meet." className="order-last mx-auto w-full max-w-md lg:order-none">
        <defs>
          <clipPath id="venn-a"><circle cx={a.x} cy={a.y} r={R} /></clipPath>
          <clipPath id="venn-b"><circle cx={b.x} cy={b.y} r={R} /></clipPath>
        </defs>
        {SKILLS.map((s) => (
          <circle key={s.color} cx={s.x} cy={s.y} r={R} fill={s.color} fillOpacity="0.26" stroke={s.color} strokeOpacity="0.7" className="venn-circle" style={{ '--dx': s.from[0], '--dy': s.from[1] } as React.CSSProperties} />
        ))}
        <g className="venn-core">
          <g clipPath="url(#venn-a)">
            <circle cx={c.x} cy={c.y} r={R} fill="#8c1c55" clipPath="url(#venn-b)" />
          </g>
          <text x="200" y="204" textAnchor="middle" fontSize="28" fontWeight="700" fill="#fff">FDE</text>
        </g>
        {SKILLS.map((s) => (
          <text key={s.color} x={s.tx} y={s.ty} textAnchor="middle" fontSize="18" fontWeight="600" fill="var(--text-primary)">
            <tspan x={s.tx}>{s.name[0]}</tspan>
            <tspan x={s.tx} dy="21">{s.name[1]}</tspan>
          </text>
        ))}
      </svg>
      <div className="space-y-3">
        <h2 id="what-h">What is a <span className="text-[var(--accent)]">Forward Deployed Engineer</span>?</h2>
        <p className="prose-width">
          An engineer who builds close to the customer: finds the real problem with the people who have it, builds the system that solves it, and stays until it works in daily use.
        </p>
        <ul className="space-y-2">
          {SKILLS.map((s) => (
            <li key={s.color} className="border-l-4 pl-3 text-sm" style={{ borderColor: s.color }}>
              <span className="block font-semibold">{s.name.join(' ')}</span>
              <span className="muted">{s.does}</span>
            </li>
          ))}
        </ul>
        <p className="muted text-sm">Job titles differ between companies. This is how this guide uses the term.</p>
      </div>
      <div className="min-w-0 lg:col-span-2">
        <Disclosure title="FDE, solutions architect, sales engineer or consultant?">
          <TableBox label="How the roles usually differ" head={ROLE_COLUMNS} rows={ROLE_ROWS} />
          <p className="muted mt-2 text-sm">Typical patterns, not rules: the same title covers different work at different employers.</p>
          <p className="mt-2 text-sm">
            Vendors are building whole organisations around the role: AWS <a href={PUBLIC_GUIDES.aws.url} target="_blank" rel="noreferrer" className="link">announced one on 30 June 2026</a>. Specialist variants exist, so read each posting.
          </p>
        </Disclosure>
      </div>
    </section>
  );
}
