import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, Cloud, FileText, Gamepad2, ListChecks, Lock, type LucideIcon, Scale, Search, ShieldCheck, Sparkles, TriangleAlert, Wrench } from 'lucide-react';

type Card = { to: string; label: string; note: string; icons: [LucideIcon, LucideIcon, LucideIcon]; wide?: boolean };

const CARDS: Card[] = [
  { to: '/resources/exercise/', label: 'You are the FDE', note: 'Seven decisions on an invented engagement. Pay to investigate, then live with your choice.', icons: [Gamepad2, Search, Scale], wide: true },
  { to: '/resources/templates/', label: 'Templates', note: 'Specs, evaluation cases, runbooks', icons: [FileText, ListChecks, Calculator] },
  { to: '/resources/tools/', label: 'Tools by capability', note: 'General and Azure options', icons: [Wrench, Cloud, Sparkles] },
  { to: '/resources/governance/', label: 'Governance and safety', note: 'Controls and their limits', icons: [ShieldCheck, Lock, Scale] },
  { to: '/resources/lessons/', label: 'Lessons from deployments', note: 'Facts kept apart from interpretation', icons: [BookOpen, TriangleAlert, Search] },
];

/* Glowing tiles on a line: decoration only, the words below carry the meaning. */
function Art({ icons: [Main, Left, Right] }: { icons: Card['icons'] }) {
  return (
    <span aria-hidden="true" className="art">
      <span className="art-tile"><Left className="h-1/2 w-1/2" strokeWidth={1.5} /></span>
      <span className="art-tile art-main"><Main className="h-1/2 w-1/2" strokeWidth={1.5} /></span>
      <span className="art-tile"><Right className="h-1/2 w-1/2" strokeWidth={1.5} /></span>
    </span>
  );
}

export function ResourceCards() {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {CARDS.map((c) => (
        <li key={c.to} className={c.wide ? 'col-span-2 lg:col-span-4' : undefined}>
          <Link to={c.to} className="block h-full">
            <span data-theme="dark" className={`art-card lift flex h-full flex-col gap-2 rounded-2xl p-4 ${c.wide ? 'lg:flex-row lg:items-center lg:gap-8' : ''}`}>
              <span className={`block ${c.wide ? 'lg:w-72' : ''}`}><Art icons={c.icons} /></span>
              <span className="block">
                <span className="flex items-center gap-2 font-semibold">
                  {c.label}
                  {c.wide && <ArrowRight aria-hidden="true" className="h-4 w-4" />}
                </span>
                <span className="muted block text-sm">{c.note}</span>
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
