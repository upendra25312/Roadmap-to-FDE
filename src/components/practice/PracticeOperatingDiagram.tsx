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
import { GlowIcon } from '../GlowIcon';

const TEAMS = [
  { icon: Users, title: 'Dedicated engagement pod', roles: ['1 FDE Lead', '1–2 AI / Software Engineers', 'Data Engineer where data pipelines are primary'] },
  { icon: Layers, title: 'Shared practice capabilities', roles: ['Enterprise Architect', 'Solution Architect', 'Cloud Platform (IaC)', 'Security Architect', 'Delivery Lead', 'SRE Lead'] },
  { icon: ClipboardCheck, title: 'Customer & vendor roles', roles: ['Business Product Owner', 'Security / Data Owner', 'Operational Owner', 'Vendor escalation'] },
];

export function PracticeOperatingDiagram() {
  return (
    <div className="space-y-4">
      <div className="card lifecycle space-y-3">
        <h3 className="!text-base">Practice operating lifecycle</h3>
        <div aria-hidden="true" className="lifecycle-bar h-1 rounded-full" />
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
        <p className="flex items-center justify-center gap-2 text-center md:items-end text-sm text-[var(--accent)] md:mx-[8%] md:h-9 md:rounded-b-xl md:border-x-2 md:border-b-2 md:border-dashed md:border-[var(--accent)] md:pb-1.5">
          <RefreshCw aria-hidden="true" className="h-4 w-4 shrink-0" />
          What step 6 captures feeds the next intake.
        </p>
      </div>

      <ul className="grid gap-3 md:grid-cols-3">
        {TEAMS.map((t) => (
          <li key={t.title} className="card space-y-3 !p-4 text-sm">
            <div className="flex items-center gap-3">
              <GlowIcon icon={t.icon} size={2.5} />
              <p className="font-semibold">{t.title}</p>
            </div>
            <ul className="flex flex-wrap gap-1.5">
              {t.roles.map((role) => (
                <li key={role} className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs">{role}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
