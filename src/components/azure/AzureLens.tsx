import type { AzureService, PracticeLink, ReleaseStatus, RolloutTier, StageId } from '../../types/roadmap';
import {
  AZURE_GOTCHAS,
  CERT_PATH,
  CERT_TIP,
  FRONTIER_BADGE,
  GOVERNANCE_EXAMPLE,
  GOVERNANCE_MAPPING,
  IQ_FOOTNOTE,
  IQ_WORKLOADS,
  NOT_DEFAULT_NOTE,
  PLATFORM_CHOICES,
  PRACTICE_LINKS,
  PURVIEW_PATH,
  RACI_PARTIES,
  RACI_ROWS,
  SECRETLESS_NOTE,
  STAGE_AZURE,
} from '../../data/azure';
import { bookItem, practiceItem, serviceItem } from '../../data/azureDiagram';
import { Badge, Card, ExternalLink } from '../ui/Primitives';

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

const box = 'card !p-4';
const muted = 'text-sm text-[var(--text-secondary)]';
const strong = 'text-sm font-semibold text-[var(--text-primary)]';

function ServiceList({ tier, services, stageId }: { tier: RolloutTier; services: AzureService[]; stageId: StageId }) {
  return (
    <section className="space-y-2.5">
      <h3>{tier}</h3>
      {services.map((s) => (
        <div key={s.name} data-item-id={serviceItem(stageId, s.name)} tabIndex={-1} className={`${box} space-y-1.5`}>
          <div className={strong}>{s.name}</div>
          {s.legacyNames && <div className="text-xs text-[var(--text-secondary)]">formerly {s.legacyNames.join(' + ')}</div>}
          <StatusPills item={s} />
          <p className={`${muted} break-words`}>{s.detail}</p>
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

export function PracticeCard({ link }: { link: PracticeLink }) {
  return (
    <div className="space-y-1">
      <div className={strong}>{link.title}</div>
      <div className="text-xs text-[var(--text-secondary)]">
        {link.type} · {link.level} · {link.durationOrFormat}
      </div>
      <p className={muted}>{link.valueNote}</p>
      {link.examUpdateNote && <p className="text-sm text-[var(--status-warn)]">{link.examUpdateNote}</p>}
      {link.url && (
        <p className="text-sm">
          <ExternalLink href={link.url}>{link.searchHintOnAsn ? 'Open AI Skills Navigator' : `Open ${link.title}`}</ExternalLink>
          {link.searchHintOnAsn && <span className="text-[var(--text-secondary)]"> and search for “{link.searchHintOnAsn}”</span>}
        </p>
      )}
    </div>
  );
}

export function PracticeValidateStrip({ links, itemId }: { links: PracticeLink[]; itemId?: string }) {
  return (
    <details data-item-id={itemId} tabIndex={-1} className={box}>
      <summary className="cursor-pointer text-sm font-semibold text-[var(--text-primary)]">
        Practice &amp; Validate: labs and credentials
      </summary>
      <div className="mt-3 space-y-4">
        {links.map((link) => (
          <PracticeCard key={link.title} link={link} />
        ))}
      </div>
    </details>
  );
}

export function IqWorkloadsStrip() {
  return (
    <section aria-label="Microsoft IQ workloads" className="space-y-2">
      <h3 className={strong}>Microsoft IQ workloads</h3>
      <div className="grid gap-2 sm:grid-cols-2">
        {IQ_WORKLOADS.map((w) => (
          <div key={w.name} className={box}>
            <div className={strong}>{w.name}</div>
            <p className={muted}>{w.use}</p>
          </div>
        ))}
      </div>
      <p className="text-xs text-[var(--text-secondary)]">{IQ_FOOTNOTE}</p>
    </section>
  );
}

export function AzureStageSection({ stageId }: { stageId: StageId }) {
  const content = STAGE_AZURE[stageId];
  return (
    <div className="space-y-5">
      <ServiceList tier="Week-1 Core" services={content.core} stageId={stageId} />
      <ServiceList tier="Enterprise Scale-Out" services={content.scaleOut} stageId={stageId} />
      <p className={muted}>
        <strong className="text-[var(--text-primary)]">General tools these can stand in for:</strong> {content.replaces}. They are not one-for-one equivalents.
      </p>
      {stageId === 'build' && <IqWorkloadsStrip />}
      {content.playbooks.map((p) => (
        <section
          key={p.title}
          data-item-id={bookItem(stageId, p.title)}
          tabIndex={-1}
          className={p.tone === 'warn' ? 'rounded-xl border border-[var(--status-warn)]/40 bg-[var(--status-warn)]/10 p-4' : box}
        >
          <h3 className={strong}>{p.title}</h3>
          <ul className={`${muted} mt-1.5 list-disc space-y-1 pl-4`}>
            {p.items.map((item) => (
              <li key={item} className="break-words">{item}</li>
            ))}
          </ul>
        </section>
      ))}
      <PracticeValidateStrip links={PRACTICE_LINKS[stageId]} itemId={practiceItem(stageId)} />
    </div>
  );
}

export function AzureGotchasCard() {
  return (
    <section id="azure-gotchas" data-item-id="azure-gotchas" tabIndex={-1} aria-label="Azure field gotchas" className="scroll-mt-24 space-y-3">
      <h2>What Azure still does not do for you</h2>
      <div className="grid gap-3 md:grid-cols-2">
        {AZURE_GOTCHAS.map((g) => (
          <div
            key={g.id}
            id={`gotcha-${g.anchor}`}
            data-item-id={`gotcha-${g.anchor}`}
            tabIndex={-1}
            className={`${box} scroll-mt-24 space-y-1.5 md:[&:last-child:nth-child(odd)]:col-span-2`}
          >
            <div className={strong}>{g.title}</div>
            {g.status && <Badge tone={g.status === 'Preview' ? 'warn' : 'neutral'}>{g.status}</Badge>}
            <p className={muted}>
              <strong className="text-[var(--text-primary)]">Impact:</strong> {g.impact}
            </p>
            <p className={muted}>
              <strong className="text-[var(--text-primary)]">Mitigation:</strong> {g.mitigation}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PlatformDecisionStrip() {
  return (
    <section data-item-id="azure-platforms" tabIndex={-1} aria-label="Platform decision" className="space-y-3">
      <h2 className="text-lg font-bold text-[var(--text-primary)]">Which Microsoft platform?</h2>
      <div className="grid gap-3 md:grid-cols-3">
        {PLATFORM_CHOICES.map((c) => (
          <Card key={c.name}>
            <div className={strong}>{c.name}</div>
            <p className={`${muted} mt-1`}>{c.when}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function CertificationStrip() {
  return (
    <section data-item-id="azure-certs" tabIndex={-1} aria-label="Certifications and labs progression" className={`${box} space-y-2`}>
      <h2 className={strong}>Certifications and labs progression</h2>
      <ol className="flex flex-wrap items-center gap-2 text-sm">
        {CERT_PATH.map((step, i) => (
          <li key={step.label} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">→</span>}
            <span className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1.5">
              <span className="font-semibold text-[var(--text-primary)]">{step.label}</span>
              {step.links.map((l) => (
                <span key={l.url} className="ml-2">
                  <ExternalLink href={l.url}>{l.label} page</ExternalLink>
                </span>
              ))}
            </span>
          </li>
        ))}
      </ol>
      <p className="text-xs text-[var(--text-secondary)]">{CERT_TIP}</p>
      <div className="border-t border-[var(--border-subtle)] pt-3">
        <div data-item-id="azure-frontier" tabIndex={-1}>
          <PracticeCard link={FRONTIER_BADGE} />
        </div>
      </div>
    </section>
  );
}

function SharedResponsibilityStrip() {
  return (
    <section data-item-id="azure-raci" tabIndex={-1} aria-label="Shared responsibility (RACI)" className="space-y-2">
      <h3 className={strong}>Shared Responsibility (RACI)</h3>
      <div className="overflow-x-auto rounded-xl border border-[var(--border-subtle)]" tabIndex={0} role="group" aria-label="RACI table, scrollable">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="bg-[var(--bg-elevated)] text-[var(--text-secondary)]">
              <th scope="col" className="px-3 py-2">Area</th>
              {RACI_PARTIES.map((p) => (
                <th key={p} scope="col" className="px-3 py-2">{p}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-subtle)]">
            {RACI_ROWS.map(([area, ...cells]) => (
              <tr key={area}>
                <th scope="row" className="px-3 py-2 font-semibold text-[var(--text-primary)]">{area}</th>
                {cells.map((c, i) => (
                  <td key={RACI_PARTIES[i]} className="px-3 py-2 text-[var(--text-secondary)]">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function AzureGovernanceSection() {
  return (
    <div className="space-y-6">
      <Card className="space-y-3">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Azure mapping: Evidence → Policy Decision → Controlled Action</h2>
        <p className={muted}>{GOVERNANCE_EXAMPLE}</p>
        <dl className="space-y-2">
          {GOVERNANCE_MAPPING.map((m) => (
            <div key={m.control}>
              <dt className={strong}>{m.control}</dt>
              <dd className={muted}>{m.azure}</dd>
            </div>
          ))}
        </dl>
        <h3 className={strong}>3-plane identity</h3>
        <ul className={`${muted} list-disc space-y-1 pl-4`}>
          {STAGE_AZURE.build.playbooks[0].items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className={muted}>{SECRETLESS_NOTE}</p>
        <div data-item-id="azure-purview-path" tabIndex={-1}>
          <PracticeCard link={PURVIEW_PATH} />
        </div>
      </Card>
      <SharedResponsibilityStrip />
      <section className={box}>
        <h3 className={strong}>When Azure Native Isn’t the Default</h3>
        <p className={`${muted} mt-1`}>{NOT_DEFAULT_NOTE}</p>
      </section>
    </div>
  );
}
