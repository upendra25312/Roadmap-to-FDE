import {
  Briefcase,
  ClipboardCheck,
  Code2,
  Compass,
  Layers,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Flow } from '../Flow';

export function PracticeOperatingDiagram() {
  return (
    <div className="space-y-4">
      <div className="card space-y-3">
        <h3 className="!text-base">Practice operating lifecycle</h3>
        <Flow
          label="Practice operating lifecycle"
          steps={[
            { icon: Compass, label: '1. Intake & qualify', detail: 'Named owner, baseline & data access check.' },
            { icon: Briefcase, label: '2. Sales handover', detail: 'Scope, exclusions & customer pairing agreed.' },
            { icon: Code2, label: '3. Pod build', detail: 'Discover → Prototype → Build with customer SMEs.' },
            { icon: ShieldCheck, label: '4. Release gate', detail: 'Held-out evals, OWASP tests & rehearsed rollback.' },
            { icon: Rocket, label: '5. Day-2 handover', detail: 'Client-led drill & named operational owner.' },
            { icon: RefreshCw, label: '6. Asset reuse', detail: 'Sanitised accelerators & product feedback.' },
          ]}
        />
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="card space-y-1.5 !p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold text-[var(--accent)]">
            <Users aria-hidden="true" className="h-4 w-4" /> Dedicated engagement pod
          </p>
          <p className="muted">1 FDE Lead + 1–2 AI/Software Engineers (+ Data Engineer where data pipelines are primary).</p>
        </div>
        <div className="card space-y-1.5 !p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold text-[var(--accent)]">
            <Layers aria-hidden="true" className="h-4 w-4" /> Shared practice capabilities
          </p>
          <p className="muted">Enterprise/Solution Architect, Cloud Platform (IaC), Security Architect, Delivery &amp; SRE Leads.</p>
        </div>
        <div className="card space-y-1.5 !p-4 text-sm">
          <p className="flex items-center gap-2 font-semibold text-[var(--accent)]">
            <ClipboardCheck aria-hidden="true" className="h-4 w-4" /> Customer &amp; vendor roles
          </p>
          <p className="muted">Named Business Product Owner, Security/Data Owner, Operational Owner (+ vendor escalation).</p>
        </div>
      </div>
    </div>
  );
}
