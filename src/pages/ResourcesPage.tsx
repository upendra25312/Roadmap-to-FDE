import { Link } from 'react-router-dom';
import { Award, BookOpen, Briefcase, Calculator, FileText, FolderKanban, Gamepad2, Handshake, MessageSquare, Search, ShieldCheck, Wrench, type LucideIcon } from 'lucide-react';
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
  '/path/credentials/': Award,
  '/path/projects/': FolderKanban,
  '/path/jobs/': Search,
  '/path/interviews/': MessageSquare,
};

const PATH_LINKS = ['/path/credentials/', '/path/projects/', '/path/jobs/', '/path/interviews/'];

function Cards({ paths }: { paths: string[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {PAGES.filter((p) => paths.includes(p.path)).map((p) => {
        const Glyph = ICONS[p.path] ?? FileText;
        return (
          <li key={p.path}>
            <Link to={p.path} className="card lift flex h-full gap-3 hover:border-[var(--accent)]">
              <span aria-hidden="true" className="tile-icon flex h-12 w-12 shrink-0 items-center justify-center">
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
  );
}

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Resources" lead="Supporting material for the roadmap. Use what the current stage needs." />
      <Cards paths={PAGES.map((p) => p.path).filter((path) => path.startsWith('/resources/') && path !== '/resources/')} />
      <section aria-labelledby="path-h" className="space-y-3">
        <h2 id="path-h">Also in Your path</h2>
        <Cards paths={PATH_LINKS} />
      </section>
    </div>
  );
}
