import { Link } from 'react-router-dom';
import { BookOpen, Briefcase, Calculator, FileText, Gamepad2, Handshake, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/Primitives';
import { PAGES } from '../routes/meta';

const ICONS: Record<string, LucideIcon> = {
  '/resources/exercise/': Gamepad2,
  '/resources/templates/': FileText,
  '/resources/presales/': Handshake,
  '/resources/tools/': Wrench,
  '/resources/governance/': ShieldCheck,
  '/resources/lessons/': BookOpen,
  '/resources/calculator/': Calculator,
  '/resources/career/': Briefcase,
};

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Resources" lead="Supporting material for the roadmap. Use what the current stage needs." />
      <ul className="grid gap-3 sm:grid-cols-2">
        {PAGES.filter((p) => p.path.startsWith('/resources/') && p.path !== '/resources/').map((p) => {
          const Glyph = ICONS[p.path] ?? FileText;
          return (
            <li key={p.path}>
              <Link to={p.path} className="card lift flex h-full gap-3 hover:border-[var(--accent)]">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Glyph className="h-6 w-6" />
                </span>
                <span>
                  <span className="block text-lg font-semibold">{p.title}</span>
                  <span className="muted text-sm">{p.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
