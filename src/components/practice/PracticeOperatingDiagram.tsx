import { Code2, Compass, FlaskConical, RefreshCw, Rocket, ShieldCheck } from 'lucide-react';
import { Flow } from '../Flow';

export function PracticeOperatingDiagram() {
  return (
    <div className="space-y-4">
      <div className="card lifecycle space-y-3">
        <h3 className="!text-base">Practice operating lifecycle</h3>
        <div aria-hidden="true" className="lifecycle-bar h-1 rounded-full" />
        <Flow
          label="Practice operating lifecycle"
          steps={[
            { icon: Compass, label: '1. Discover', detail: 'Named owner, baseline and data access. Scope and exclusions agreed.' },
            { icon: FlaskConical, label: '2. Prototype', detail: 'Test the riskiest assumption with the customer\u2019s experts.' },
            { icon: Code2, label: '3. Build', detail: 'The pod builds and pairs with the customer.' },
            { icon: ShieldCheck, label: '4. Launch', detail: 'Tests on unseen examples, OWASP security checks and a rehearsed rollback.' },
            { icon: Rocket, label: '5. Operate', detail: 'Customer-led drill and a named operational owner.' },
          ]}
        />
        <p className="flex items-center justify-center gap-2 text-center md:items-end text-sm text-[var(--accent)] md:mx-[10%] md:h-9 md:rounded-b-xl md:border-x-2 md:border-b-2 md:border-dashed md:border-[var(--accent)] md:pb-1.5">
          <RefreshCw aria-hidden="true" className="h-4 w-4 shrink-0" />
          Reusable tools and product feedback from Operate feed the next Discover.
        </p>
      </div>

    </div>
  );
}
