import { useState } from 'react';
import { Lock, LockOpen, TriangleAlert } from 'lucide-react';
import { retrieve, type Role } from '../../data/visuals';
import { Choice, Visual } from './parts';

const STATE = {
  sent: { icon: LockOpen, label: 'Sent to the model', border: 'border-[var(--status-info)]' },
  locked: { icon: Lock, label: 'Locked in the index', border: 'border-dashed border-[var(--border-strong)]' },
  leaked: { icon: TriangleAlert, label: 'Restricted, but sent to the model', border: 'border-[var(--status-risk)]' },
};

export function PermissionShelves() {
  const [role, setRole] = useState<Role>('sales');
  const [filter, setFilter] = useState<'prompt' | 'index'>('prompt');
  const shelves = retrieve(role, filter);
  const leaked = shelves.filter((s) => s.state === 'leaked').length;

  return (
    <Visual id="shelves" title="Locked library shelves" why="Text the model has received can come back out. Filter before the search returns it, not in the prompt.">
      <Choice label="Who is asking" value={role} onChange={setRole} options={[['sales', 'Sales'], ['hr', 'HR']]} />
      <Choice label="Mode" value={filter} onChange={setFilter} options={[['prompt', 'Bad: prompt filter'], ['index', 'Good: index filter']]} />
      <ul className="grid gap-2 sm:grid-cols-2">
        {shelves.map((shelf) => {
          const { icon: Icon, label, border } = STATE[shelf.state];
          return (
            <li key={`${shelf.title}-${shelf.state}`} className={`flash space-y-1 rounded-lg border-2 p-3 ${border}`}>
              <p className="flex items-center gap-2 font-semibold"><Icon aria-hidden="true" className="h-4 w-4 shrink-0" /> {shelf.title}</p>
              <p className="text-xs font-semibold">{label}</p>
              <p className="muted">{shelf.state === 'locked' ? 'Not retrieved.' : shelf.text}</p>
            </li>
          );
        })}
      </ul>
      <p aria-live="polite" data-testid="shelf-verdict">
        <strong>Result:</strong> {leaked > 0 ? `${leaked} restricted ${leaked === 1 ? 'document reaches' : 'documents reach'} the model. Only a polite instruction stands between that text and the reader.` : 'Only permitted documents reach the model. This relies on correct access tags.'}
      </p>
    </Visual>
  );
}
