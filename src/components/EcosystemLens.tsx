import type { Ecosystem } from '../data/ecosystems';
import type { AzureService, ReleaseStatus, RolloutTier, StageId } from '../types/roadmap';
import { Badge, ExternalLink } from './ui/Primitives';

const TONES: Record<ReleaseStatus, 'accent' | 'warn' | 'info' | 'neutral'> = {
  GA: 'accent',
  Preview: 'warn',
  'GA / Preview': 'info',
  'Verify Docs': 'neutral',
};

export function StatusBadge({ status, capability }: { status: ReleaseStatus; capability?: string }) {
  const label = capability ? `${capability}: ${status}` : status;
  return (
    <span role="img" aria-label={`Status: ${label}`}>
      <Badge tone={TONES[status]}>{label}</Badge>
    </span>
  );
}

export function StatusPills({ item }: { item: Pick<AzureService, 'releaseStatus' | 'featureStatuses'> }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {item.releaseStatus && <StatusBadge status={item.releaseStatus} />}
      {item.featureStatuses?.map((f) => (
        <StatusBadge key={f.capability} capability={f.capability} status={f.status === 'Verify' ? 'Verify Docs' : f.status} />
      ))}
    </div>
  );
}

export function ServiceList({ tier, services, itemId }: { tier: RolloutTier; services: AzureService[]; itemId: (name: string) => string }) {
  return (
    <section className="space-y-2.5">
      <h3>{tier}</h3>
      {services.map((s) => (
        <div key={s.name} data-item-id={itemId(s.name)} tabIndex={-1} className="card !p-4 space-y-1.5">
          <div className="text-sm font-semibold text-[var(--text-primary)]">{s.name}</div>
          {s.legacyNames && <div className="text-xs text-[var(--text-secondary)]">formerly {s.legacyNames.join(' + ')}</div>}
          <StatusPills item={s} />
          <p className="text-sm text-[var(--text-secondary)] break-words">{s.detail}</p>
          {s.learnUrl && (
            <p className="text-sm">
              <ExternalLink href={s.learnUrl}>Source for {s.name}</ExternalLink>
            </p>
          )}
        </div>
      ))}
    </section>
  );
}

const cloudItem = (eco: string, stageId: StageId, name: string) => `${eco}-${stageId}-${name}`;

export function ReplacesNote({ children }: { children: string }) {
  return (
    <p className="text-sm text-[var(--text-secondary)]">
      <strong className="text-[var(--text-primary)]">General tools these can stand in for:</strong> {children}. They are not one-for-one equivalents.
    </p>
  );
}

/** The two rollout tiers of one stage, for any ecosystem without extras of its own. */
export function EcosystemStageSection({ eco, stageId }: { eco: Ecosystem; stageId: StageId }) {
  const content = eco.stages[stageId];
  const itemId = (name: string) => cloudItem(eco.id, stageId, name);
  return (
    <div className="space-y-5">
      <p className="muted text-sm">{eco.note}</p>
      <ServiceList tier="Week-1 Core" services={content.core} itemId={itemId} />
      <ServiceList tier="Enterprise Scale-Out" services={content.scaleOut} itemId={itemId} />
      <ReplacesNote>{content.replaces}</ReplacesNote>
    </div>
  );
}
