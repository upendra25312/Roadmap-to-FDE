import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/Primitives';
import { PAGES } from '../routes/meta';

export default function ResourcesPage() {
  return (
    <div className="space-y-8">
      <PageHeader title="Resources" lead="Supporting material for the roadmap. Use what the current stage needs." />
      <ul className="grid gap-3 sm:grid-cols-2">
        {PAGES.filter((p) => p.path.startsWith('/resources/') && p.path !== '/resources/').map((p) => (
          <li key={p.path}>
            <Link to={p.path} className="card block h-full hover:border-[var(--accent)]">
              <span className="block text-lg font-semibold">{p.title}</span>
              <span className="muted text-sm">{p.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
