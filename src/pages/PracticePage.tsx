import { useEffect, useState, useSyncExternalStore, type KeyboardEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronsDownUp, ChevronsUpDown, CircleCheck, CircleX, Code2, Flag, Layers, Network, ShieldCheck, Users } from 'lucide-react';
import { Flow } from '../components/Flow';
import { GlowIcon } from '../components/GlowIcon';
import { PracticeArchitectureDiagrams } from '../components/practice/PracticeArchitectureDiagrams';
import { PracticeEconomicsCalculator } from '../components/practice/PracticeEconomicsCalculator';
import { PracticeOperatingDiagram } from '../components/practice/PracticeOperatingDiagram';
import { PracticeReadinessAssessment } from '../components/practice/PracticeReadinessAssessment';
import { CopyButton, Disclosure, DownloadButton, ExternalLink } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import {
  AUDIENCE_JOURNEYS,
  BUYER_EVALUATION_CHECKLIST,
  CAPABILITY_GROUPS,
  COE_STAGES,
  COMMERCIAL_MODELS,
  CUSTOMER_VALUE_FRAMEWORK,
  DELIVERY_BRIDGE,
  DELIVERY_MODEL_COMPARISON,
  NINETY_DAY_ROADMAP,
  OPERATING_MODELS,
  OTHER_VENDOR_LEARNING,
  PRACTICE_ACCELERATORS,
  PRACTICE_CERTIFICATIONS,
  PRACTICE_ECOSYSTEMS,
  PRACTICE_EVIDENCE_REGISTER,
  PRACTICE_KPIS,
  PRACTICE_PLAYBOOK_TEMPLATES,
  PRACTICE_RACI,
  PRACTICE_ROLES,
  PRACTICE_VERIFIED_ON,
  PRODUCTION_RELEASE_GATES,
  QUALIFICATION_GATES,
  SERVICE_PORTFOLIO,
  STANDARDS,
} from '../data/practice';
import { PROJECTS } from '../data/path/evidence';
import { useItemFocus } from '../hooks/useItemFocus';
import { Entry, Facts, TableBox } from './path/shared';

// The same stage names as the operating model; the last group supports the others.
const SERVICE_GROUPS = [
  { title: 'Discover', ids: ['svc-discovery'] },
  { title: 'Prototype', ids: ['svc-prototype'] },
  { title: 'Build', ids: ['svc-agentic', 'svc-modernisation'] },
  { title: 'Launch', ids: ['svc-pilot-prod'] },
  { title: 'Operate', ids: ['svc-agentops'] },
  { title: 'Supports every stage', ids: ['svc-landing-zone', 'svc-enablement'], note: 'These support the services above. A landing zone alone is not a complete FDE engagement.' },
];
const SERVICES = SERVICE_GROUPS.flatMap((g) => g.ids.map((id) => SERVICE_PORTFOLIO.find((svc) => svc.id === id)!));

// Old section ids stay as hashes, so links and search results still open the right tab.
const TABS = [
  { id: 'overview', label: 'Overview', hashes: ['why', 'ecosystems'] },
  { id: 'operating', label: 'Operating model', hashes: ['operating-model'] },
  { id: 'readiness', label: 'Readiness', hashes: ['readiness', 'readiness-roadmap', 'evidence-register'] },
  { id: 'delivery', label: 'Discovery to production', hashes: ['delivery', 'architecture'] },
  { id: 'capability', label: 'Capability & toolkit', hashes: ['capability', 'talent', 'gtm', 'commercial'] },
];

const COE_ICONS = [Flag, Layers, Network];
const COE_FLOW = COE_STAGES.map((c, i) => ({ icon: COE_ICONS[i], label: `${i + 1}. ${c.name}`, detail: `${c.detail} ${c.coe}.` }));

const FDE_TEST = [
  { icon: CircleCheck, title: 'Yes, if', text: 'The workflow is unclear, the data is messy and someone will own the system afterwards.' },
  { icon: CircleX, title: 'No, if', text: 'The requirements are stable or a packaged product does most of the job. Simpler models cost less and carry lower risk.' },
];

// Skill, reskill or hire, who to start from, and what counts as proof.
const TALENT_SKILLS = [
  ['Application code, retrieval and tool contracts', 'Reskill', 'Software engineers', 'A working thin slice that passes peer review.'],
  ['Cloud platform, identity and infrastructure as code', 'Reskill', 'Cloud engineers and architects', 'An environment deployed from code, with sign-in and permissions tested.'],
  ['Problem framing and customer alignment', 'Reskill', 'Solution architects and consultants', 'A discovery brief the business owner signs.'],
  ['Automated AI evaluation', 'Hire first', 'Engineers who have run evaluations on live AI systems', 'An evaluation set that blocks a bad release.'],
  ['Data permissions and pipelines', 'Hire first', 'Data engineers with access-control experience', 'A test showing users cannot retrieve what they may not see.'],
  ['Production reliability and incidents', 'Hire first', 'Site reliability engineers with on-call experience', 'A rollback and an incident drill, both rehearsed.'],
];

const TALENT_PROOF = [
  { icon: Users, label: '1. Pair on real work', detail: 'Passes when they deliver part of a small end-to-end build.' },
  { icon: Code2, label: '2. Peer code review', detail: 'Passes when the tests pass and review comments are closed.' },
  { icon: ShieldCheck, label: '3. Handover drill', detail: 'Passes when the receiving team deploys and rolls back unaided.' },
];

// Subsections whose whole content sits in one panel, so a link to them has to open it.
const FOLDED = ['#ecosystems', '#architecture', '#talent', '#gtm', '#commercial'];

const noSubscribe = () => () => {};

export default function PracticePage() {
  const { announce } = useApp();
  useItemFocus();

  // False in the prerendered HTML, so readers without JavaScript get every section and no dead tabs.
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  const { hash, key } = useLocation();
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    if (FOLDED.includes(hash)) document.querySelector(`${hash} > details`)?.setAttribute('open', '');
  }, [hash, key]);
  // The address decides the tab, so links, search, Back and reload all agree.
  const active = TABS.find((t) => t.hashes.includes(hash.slice(1))) ?? TABS[0];

  const select = (tab: (typeof TABS)[number]) => {
    setShowAll(false);
    // keepScroll: the reader and the keyboard focus stay on the tabs.
    navigate({ hash: tab.hashes[0] }, { replace: true, state: { keepScroll: true } });
  };
  // The added sections can all be off screen, so bring the tabs to the top to show what changed.
  const toggleAll = (bar: HTMLElement) => {
    setShowAll(!showAll);
    announce(showAll ? 'Showing one section at a time' : `Showing all ${TABS.length} sections`);
    requestAnimationFrame(() => bar.scrollIntoView({ block: 'start' }));
  };
  const onTabKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const i = TABS.indexOf(active);
    const next = { ArrowLeft: i - 1, ArrowRight: i + 1, Home: 0, End: TABS.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const tab = TABS[(next + TABS.length) % TABS.length];
    select(tab);
    document.getElementById(`tab-${tab.id}`)?.focus();
  };
  const panel = (id: string) => ({
    id: `panel-${id}`,
    className: 'practice-panel space-y-12',
    ...(hydrated && { role: 'tabpanel', 'aria-labelledby': `tab-${id}`, hidden: !showAll && active.id !== id }),
  });

  return (
    <article className="space-y-12">
      {/* Executive overview (30-second journey) */}
      <header className="hero page-hero space-y-4">
        <p className="text-sm font-medium text-[var(--accent)]">Enterprise AI Delivery Playbook</p>
        <h1 className="max-w-[26ch]">Build an enterprise <span className="grad-text">FDE practice.</span></h1>
        <p className="muted prose-width text-lg">
          Enterprise AI often stalls between pilot and production when ownership, authorised data access and operating
          controls were never built.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to={{ hash: 'readiness' }} className="btn btn-primary">
            Assess readiness <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <Link to={{ hash: 'operating-model' }} className="btn btn-secondary">
            Operating model
          </Link>
        </div>
      </header>

      {/* How to read this playbook */}
      <p className="muted prose-width text-sm">
        Vendor facts are sourced and dated (<Link to="#evidence-register" className="link">see the sources</Link>). The
        models and gates here are my proposals, not industry standards.
      </p>

      {/* Audience decision guide */}
      <section aria-labelledby="audience-h" className="space-y-3">
        <h2 id="audience-h">Who this playbook serves</h2>
        <p className="muted prose-width text-sm">
          Written by <Link to="/about/" className="link">Upendra Kumar</Link>. Pick your question.
        </p>
        <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {AUDIENCE_JOURNEYS.map((a) => (
            <li key={a.audience}>
              <Link to={{ hash: a.targetHash }} className="block h-full">
                <span className="card lift block h-full !p-3.5 text-sm hover:border-[var(--accent)]">
                  <strong className="block text-[var(--accent)]">
                    <span className="link">{a.audience}</span>&nbsp;<span aria-hidden="true">→</span>
                  </strong>
                  <span className="muted">{a.decision}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {hydrated && (
        <div className="practice-tablist flex scroll-mt-24 flex-wrap items-center gap-2">
          <div role="tablist" aria-label="Playbook sections" onKeyDown={onTabKey} className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                id={`tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={active.id === t.id}
                aria-controls={`panel-${t.id}`}
                tabIndex={active.id === t.id ? 0 : -1}
                onClick={() => select(t)}
                className="btn btn-secondary btn-sm aria-selected:!border-[var(--accent)] aria-selected:!bg-[var(--accent-soft)]"
              >
                {t.label}
              </button>
            ))}
          </div>
          <button type="button" onClick={(e) => toggleAll(e.currentTarget.parentElement!)} className="btn btn-secondary btn-sm">
            {showAll ? <ChevronsDownUp aria-hidden="true" className="h-4 w-4" /> : <ChevronsUpDown aria-hidden="true" className="h-4 w-4" />}
            {showAll ? 'Show one section at a time' : `Show full playbook (all ${TABS.length} sections)`}
          </button>
        </div>
      )}

      <div {...panel('overview')}>
      <section aria-labelledby="why-ai-h" className="space-y-3 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="why-ai-h">1. Why enterprise AI stalls</h2>
        <p className="prose-width">
          Strategy picks the work, people build it, a secure platform runs it and delivery takes it to production. A gap
          in any one of these leaves a pilot that nobody can launch.
        </p>
      </section>

      <section id="why" tabIndex={-1} aria-labelledby="why-h" className="space-y-3 scroll-mt-24">
        <h3 id="why-h" className="!text-lg">Do you need forward deployed engineering?</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          {FDE_TEST.map((t) => (
            <div key={t.title} className="card flex items-start gap-3 !p-4 text-sm">
              <GlowIcon icon={t.icon} size={2.5} />
              <div>
                <h4 className="font-semibold">{t.title}</h4>
                <p className="muted">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
        <Disclosure title="Compare the delivery models">
          <div className="space-y-3">
        <div className="[&_tbody_tr:first-child]:bg-[var(--accent-soft)]">
          <TableBox
            stack
            label="Which delivery model fits your situation"
            head={['If your situation is', 'Use', 'Watch out for']}
            rows={DELIVERY_MODEL_COMPARISON.map((d) => [d.when, <strong>{d.model}</strong>, d.watch])}
          />
        </div>
        <Disclosure title={`Full comparison of the ${DELIVERY_MODEL_COMPARISON.length} delivery models`}>
          <TableBox
            stack
            label="Delivery models compared in full"
            head={['Delivery model', 'Where it fits', 'Where it fails', 'Who owns the result', 'Trade-off']}
            rows={DELIVERY_MODEL_COMPARISON.map((d) => [d.model, d.fits, d.fails, d.ownership, d.tradeOff])}
          />
        </Disclosure>
          </div>
        </Disclosure>
      </section>

      <section id="ecosystems" tabIndex={-1} aria-labelledby="ecosystems-h" className="space-y-3 scroll-mt-24">
        <h3 id="ecosystems-h" className="!text-lg">Which partner programmes can you join?</h3>
        <p className="prose-width">Start with the platform your customers already run, and keep your operating model vendor-neutral. Checked {PRACTICE_VERIFIED_ON}.</p>
        <Disclosure title="Vendor programmes and official sources">
          <div className="space-y-4">
        <TableBox
          stack
          label="Vendor partner programmes compared"
          head={['Vendor', 'Can a services firm join?', 'What the firm needs', 'What people need']}
          rows={PRACTICE_ECOSYSTEMS.map((eco) => [eco.name, eco.join, eco.firm, eco.people])}
        />
        <h3 className="!text-base">Details and official sources</h3>
        <div className="space-y-2">
          {PRACTICE_ECOSYSTEMS.map((eco) => (
            <Entry key={eco.id} id={`eco-${eco.id}`} title={eco.name}>
              <p>{eco.summary}</p>
              <p className="muted">{eco.limit}</p>
              <p>
                <ExternalLink href={eco.url}>Official source for {eco.name}</ExternalLink>
              </p>
              {eco.also && (
                <p>
                  <ExternalLink href={eco.also.url}>{eco.also.label}</ExternalLink>
                </p>
              )}
            </Entry>
          ))}
        </div>
          </div>
        </Disclosure>
      </section>
      </div>

      <div {...panel('operating')}>
      <section id="operating-model" tabIndex={-1} aria-labelledby="operating-model-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="operating-model-h">2. Operating model and maturity</h2>
        <p className="prose-width">Give every decision exactly one accountable owner, and agree who runs the system before anyone builds it.</p>

        <PracticeOperatingDiagram />

        <ul className="list-disc space-y-1 pl-5 text-sm">
          <li>You can extend an existing Cloud Center of Excellence instead of creating a separate AI one.</li>
          <li>FDE scope varies by employer and engagement. Pre-sales solutioning can feed into it.</li>
          <li>FDE does not replace enterprise architects, product managers or platform engineers.</li>
        </ul>

        <h3 className="!text-lg">How the Center of Excellence changes</h3>
        <div className="lifecycle">
          <Flow label="AI Center of Excellence maturity" steps={COE_FLOW} />
        </div>
        <p className="muted text-sm">
          Control moves outwards as teams mature. These three stages are this guide’s adaptation, not a required sequence.
        </p>

        <Disclosure title="Choose an operating model">
          <div className="space-y-3">
        <TableBox
          stack
          label="Which operating model fits you"
          head={['If you are', 'Model', 'Builds', 'Runs it after', 'Watch out for']}
          rows={OPERATING_MODELS.map((m) => [m.you, <strong>{m.name}</strong>, m.builds, m.runs, m.watch])}
        />
        <Disclosure title={`Full comparison of the ${OPERATING_MODELS.length} operating models`}>
          <TableBox
            stack
            label="Operating models compared in full"
            head={['Model', 'Purpose', 'Ownership', 'IP and data', 'Where it fits', 'Limitation']}
            rows={OPERATING_MODELS.map((m) => [m.name, m.purpose, m.ownership, m.ipAndData, m.fit, m.limit])}
          />
        </Disclosure>
          </div>
        </Disclosure>

        <Disclosure title={`Roles (${PRACTICE_ROLES.length})`}>
          <TableBox
            stack
            label="Practice roles and allocation table"
            head={['Role', 'Group', 'Typical allocation', 'Primary accountability']}
            rows={PRACTICE_ROLES.map((r) => [r.role, r.group, r.allocation, r.owns])}
          />
          <p className="mt-2 text-sm">
            <Link to="/resources/presales/#resource-loading" className="link inline-block py-1">Resource loading by phase (synthetic example)</Link>
          </p>
        </Disclosure>

        <Disclosure title="Decision rights & RACI across Discover → Operate">
          <p className="muted mb-2 text-xs">
            Illustrative model: Responsible does the work, one Accountable owner decides, Consulted is asked before and
            Informed is told after. “(Customer)” marks a person the customer names. Actual accountability depends on customer governance and SOW terms.
          </p>
          <p className="muted mb-2 text-xs">
            This version assumes a partner-led engagement. Your SRE / Managed Services Lead owns incidents only if the
            customer buys managed operations from you. Otherwise the customer’s operations team takes this over at handover.
          </p>
          <TableBox
            stack
            label="Practice decision rights RACI table"
            head={['Decision', 'Stage', 'Responsible', 'Accountable (1)', 'Consulted', 'Informed']}
            rows={PRACTICE_RACI.map((r) => [r.decision, r.stage, r.responsible, r.accountable, r.consulted, r.informed])}
          />
        </Disclosure>
      </section>
      </div>

      <div {...panel('readiness')}>
      <section aria-labelledby="ready-h" className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="ready-h">3. Is your enterprise ready to scale AI?</h2>
        <PracticeReadinessAssessment />
      </section>

      <section id="readiness-roadmap" tabIndex={-1} aria-labelledby="readiness-roadmap-h" className="space-y-3 scroll-mt-24">
        <h3 id="readiness-roadmap-h" className="!text-lg">What to do in the first 90 days</h3>
        <Disclosure title="Proposed 90-day implementation roadmap">
          <div className="space-y-3">
          <p className="muted prose-width text-xs">
            Planning structure only—does not guarantee production deployment or commercial success within 90 days.
          </p>
          <div className="grid gap-3 lg:grid-cols-3">
            {NINETY_DAY_ROADMAP.map((phase) => (
              <div key={phase.phase} className="card space-y-2 !p-4 text-sm">
                <h4 className="font-semibold text-[var(--accent)]">{phase.phase}</h4>
                <p><strong>Owner:</strong> {phase.owner}</p>
                <p className="muted"><strong>Deliverables:</strong> {phase.deliverables}</p>
                <p className="muted"><strong>Exit gate:</strong> {phase.exit}</p>
                <Disclosure title="Go deeper">
                  <div className="space-y-2 text-xs">
                    <p className="muted"><strong>Entry:</strong> {phase.entry}</p>
                    <p className="muted"><strong>Dependencies:</strong> {phase.dependencies}</p>
                    <p className="muted"><strong>Risk &amp; mitigation:</strong> {phase.risk} → {phase.mitigation}</p>
                    <p><strong>Review decision:</strong> {phase.decision}</p>
                  </div>
                </Disclosure>
              </div>
            ))}
          </div>
          </div>
        </Disclosure>
      </section>

      <section id="evidence-register" tabIndex={-1} aria-labelledby="evidence-register-h" className="space-y-3 scroll-mt-24">
        <h3 id="evidence-register-h" className="!text-lg">Claim-to-source evidence register</h3>
        <p className="muted prose-width text-sm">
          Material external claims are separated from proposed reference models and checked against primary sources.
        </p>
        <Disclosure title={`Show the register (${PRACTICE_EVIDENCE_REGISTER.length} claims)`}>
          <TableBox
            stack
            label="Evidence register table"
            head={['ID', 'Classification', 'Claim & scope', 'Publisher & source', 'Verified / cadence']}
            rows={PRACTICE_EVIDENCE_REGISTER.map((c) => [
              c.id,
              c.classification,
              <>
                <span className="block">{c.claim}</span>
                <span className="muted block text-xs">Scope: {c.scope}</span>
              </>,
              <ExternalLink key={c.id} href={c.url}>{c.publisher}</ExternalLink>,
              `${c.verifiedOn} · ${c.reviewCadence}`,
            ])}
          />
        </Disclosure>
      </section>
      </div>

      <div {...panel('delivery')}>
      <section id="delivery" tabIndex={-1} aria-labelledby="delivery-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="delivery-h">4. From discovery to production</h2>
        <p className="prose-width">Five stages, not a straight line: evaluation, governance and business feedback run all the time.</p>
        <TableBox
          stack
          label="Who does what at each delivery stage"
          head={['Stage', 'Delivery team', 'Platform and CoE', 'Business owner']}
          rows={DELIVERY_BRIDGE.map((d) => [
            <Link key={d.slug} to={`/roadmap/${d.slug}/`} className="link inline-block py-1">{d.stage}</Link>,
            d.team,
            d.support,
            d.business,
          ])}
        />
      </section>

      <section id="architecture" tabIndex={-1} aria-labelledby="architecture-h" className="space-y-3 scroll-mt-24">
        <h3 id="architecture-h" className="!text-lg">Architecture and release gates</h3>
        <p className="prose-width">Start with the simplest design that meets security and evaluation requirements. Multi-agent, MCP and RAG must earn their place.</p>
        <Disclosure title="Patterns, accelerators and release gates">
          <div className="space-y-4">
        <PracticeArchitectureDiagrams />

        <Disclosure title={`Reusable engineering accelerators (${PRACTICE_ACCELERATORS.length} assets)`}>
          <TableBox
            stack
            label="Reusable engineering accelerators table"
            head={['Asset', 'Purpose', 'Inputs', 'Limitations', 'Owner & version', 'Status']}
            rows={PRACTICE_ACCELERATORS.map((a) => [
              a.asset,
              a.purpose,
              a.inputs,
              a.limits,
              `${a.owner} · ${a.version}`,
              a.status,
            ])}
          />
        </Disclosure>

        <Disclosure title={`Production release gates (${PRODUCTION_RELEASE_GATES.length} gates mapped to NIST / CAF / WAF / OWASP)`}>
          <p className="muted mb-2 text-xs">
            Framework mapping supports structured review—it does not constitute regulatory compliance certification.
          </p>
          <TableBox
            stack
            label="Production release gates table"
            head={['Gate', 'NIST AI RMF', 'CAF / WAF', 'OWASP', 'Fail-closed rule']}
            rows={PRODUCTION_RELEASE_GATES.map((g) => [g.gate, g.nist, g.cafWaf, g.owasp, g.failClosed])}
          />
        </Disclosure>

        <p className="text-sm">
          Explore interactive threat controls on{' '}
          <Link to="/resources/governance/" className="link">Governance &amp; safety</Link> and trust boundaries in the{' '}
          <Link to="/example/#build" className="link">worked example</Link>.
        </p>
          </div>
        </Disclosure>
      </section>
      </div>

      <div {...panel('capability')}>
      <section id="capability" tabIndex={-1} aria-labelledby="capability-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="capability-h">5. Capability, governance and toolkit</h2>
        <p className="prose-width">Proof of work counts for more than certificates.</p>
        <TableBox
          stack
          label="Capabilities to demonstrate"
          head={['Capability', 'Show that you can deliver', 'Build it in', 'Learn']}
          rows={CAPABILITY_GROUPS.map((c) => [
            c.group,
            c.show,
            <ul key="p">
              {c.projects.map((id) => (
                <li key={id}>
                  <Link to={`/path/projects/?item=${id}`} className="link inline-block py-1">{PROJECTS.find((p) => p.id === id)!.title}</Link>
                </li>
              ))}
            </ul>,
            <ul key="l">
              {c.learn.map((l) => (
                <li key={l.url}>
                  <ExternalLink href={l.url}>{l.label}</ExternalLink>
                </li>
              ))}
            </ul>,
          ])}
        />

        <p className="text-sm">
          Ready to use: <Link to="/resources/presales/" className="link inline-block py-1">Pre-sales Toolkit</Link>,{' '}
          <Link to="/resources/templates/" className="link inline-block py-1">Templates</Link> and{' '}
          <Link to="/resources/governance/" className="link inline-block py-1">Governance and safety</Link>.
        </p>

        <Disclosure title="Learning from other vendors">
          <p className="muted mb-2 text-sm">Not equivalent to each other or to Microsoft’s certifications.</p>
          <ul className="space-y-1 text-sm">
            {OTHER_VENDOR_LEARNING.map((v) => (
              <li key={v.url}>
                <ExternalLink href={v.url}>{v.label}</ExternalLink>: {v.offers}
              </li>
            ))}
          </ul>
        </Disclosure>

        <Disclosure title="Standards behind this guide">
          <p className="muted mb-2 text-sm">
            Reading or following a framework does not make you compliant. Laws and regulations are separate and binding.
          </p>
          <ul className="space-y-1 text-sm">
            {STANDARDS.map((x) => (
              <li key={x.url}>
                <ExternalLink href={x.url}>{x.name}</ExternalLink>: {x.kind}. {x.use}.
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm">
            Control checks are on <Link to="/resources/governance/" className="link inline-block py-1">Governance and safety</Link>.
          </p>
        </Disclosure>
      </section>

      <section id="talent" tabIndex={-1} aria-labelledby="talent-h" className="space-y-3 scroll-mt-24">
        <h3 id="talent-h" className="!text-lg">Reskill or hire</h3>
        <Disclosure title="Skills, proof and certifications">
          <div className="space-y-4">
        <TableBox
          stack
          label="Which skills to reskill or hire"
          head={['Skill', 'Reskill or hire', 'Start from', 'How they prove it']}
          rows={TALENT_SKILLS}
        />

        <div className="card lifecycle space-y-3 !p-4">
          <h3 className="!text-base">Prove it, whichever you choose</h3>
          <Flow label="How to prove capability" steps={TALENT_PROOF} />
          <p className="muted text-sm">Add partner and cloud learning tracks alongside. Certifications alone do not prove readiness.</p>
        </div>

        <Disclosure title="Certifications: who each suits and what partner programmes need">
          <p className="muted text-sm">
            Microsoft’s Frontier Partner specialization also needs five Frontier Transformation Engineer badges.
          </p>
          <TableBox
            stack
            label="Certification mapping table"
            head={['Certification', 'Who it suits', 'Needed for a partner programme?']}
            rows={PRACTICE_CERTIFICATIONS.map((c) => [
              <ExternalLink key={c.code} href={c.url}>{`${c.code}: ${c.name}`}</ExternalLink>,
              c.suits,
              c.partner,
            ])}
          />
        </Disclosure>

        <p className="text-sm">
          Learning the role yourself? <Link to="/path/roles/" className="link">Find your role</Link>,{' '}
          <Link to="/path/assess/" className="link">check your skills</Link>,{' '}
          <Link to="/path/projects/" className="link">build proof</Link> and{' '}
          <Link to="/path/credentials/" className="link">pick credentials</Link>.
        </p>
          </div>
        </Disclosure>
      </section>

      <section id="gtm" tabIndex={-1} aria-labelledby="gtm-h" className="space-y-3 scroll-mt-24">
        <h3 id="gtm-h" className="!text-lg">What should a services firm sell?</h3>
        <Disclosure title="Services, qualification and buyer questions">
          <div className="space-y-4">
        <TableBox
          stack
          label="Which service to offer"
          head={['If the customer says', 'Offer', 'Billed as', 'What they receive']}
          rows={SERVICES.map((svc) => [svc.says, svc.name, svc.commercial, svc.deliverables])}
        />

        <h4 className="font-semibold">The services, by stage</h4>
        {SERVICE_GROUPS.map((group) => (
          <div key={group.title} className="space-y-2">
            <h4 className="font-semibold">{group.title}</h4>
            {group.note && <p className="muted text-sm">{group.note}</p>}
            {SERVICE_PORTFOLIO.filter((svc) => group.ids.includes(svc.id)).map((svc) => (
              <Entry
                key={svc.id}
                id={svc.id}
                title={svc.name}
                note={<>{svc.commercial}<span className="mt-1 block text-[var(--text-primary)]">Use when {svc.trigger}</span></>}
              >
                <Facts items={[['Deliverables', svc.deliverables], ['Acceptance', svc.acceptance]]} />
                <Disclosure title="Buyer, fit and risks">
                  <Facts
                    items={[
                      ['Target buyer', svc.buyer],
                      ['Value proposition', svc.valueProp],
                      ['Qualify when', svc.qualify],
                      ['Disqualify when', svc.disqualify],
                      ['Prerequisites', svc.prerequisites],
                      ['Customer duties', svc.customerResponsibilities],
                      ['Exclusions', svc.exclusions],
                      ['Primary risk', svc.risk],
                    ]}
                  />
                </Disclosure>
              </Entry>
            ))}
          </div>
        ))}

        <h4 className="font-semibold">Tools for deciding</h4>
        <Disclosure title="Sales qualification go/no-go gate (10 criteria)">
          {[
            ['Prototype', 'Stop: do not start the prototype without these'],
            ['Build', 'Fix before Build starts'],
          ].map(([before, title]) => (
            <div key={before} className="mt-3 space-y-2">
              <h4 className="font-semibold">{title}</h4>
              <TableBox
                stack
                label={title}
                head={['Criterion', 'If missing']}
                rows={QUALIFICATION_GATES.filter((q) => q.before === before).map((q) => [q.criterion, q.ifMissing])}
              />
            </div>
          ))}
        </Disclosure>

        <Disclosure title="Commercial models compared (6 structures)">
          <TableBox
            stack
            label="Commercial models comparison table"
            head={['Model', 'Best for', 'Provider risk', 'Buyer risk', 'Mitigation']}
            rows={COMMERCIAL_MODELS.map((c) => [c.model, c.bestFor, c.providerRisk, c.buyerRisk, c.mitigation])}
          />
        </Disclosure>

        <Disclosure title="If you are the customer: 10 questions to ask a provider">
          <ol className="list-decimal space-y-1.5 pl-5 text-sm">
            {BUYER_EVALUATION_CHECKLIST.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Disclosure>

        <p className="text-sm">
          For discovery questions and statement-of-work (SOW) starters, see the{' '}
          <Link to="/resources/presales/" className="link">Pre-sales Toolkit</Link> and{' '}
          <Link to="/resources/templates/" className="link">Templates</Link>.
        </p>
          </div>
        </Disclosure>
      </section>

      <section id="commercial" tabIndex={-1} aria-labelledby="commercial-h" className="space-y-3 scroll-mt-24">
        <h3 id="commercial-h" className="!text-lg">What does the practice earn?</h3>
        <Disclosure title="Economics calculator, KPIs and downloads">
          <div className="space-y-4">
        <PracticeEconomicsCalculator />

        <Disclosure title="Customer-side value realisation framework (7 steps)">
          <TableBox
            stack
            label="Customer value framework table"
            head={['Step', 'Measurement method', 'Owner', 'Timing']}
            rows={CUSTOMER_VALUE_FRAMEWORK.map((v) => [v.step, v.method, v.owner, v.timing])}
          />
        </Disclosure>

        <Disclosure title={`Practice & customer-value KPI scorecard (${PRACTICE_KPIS.length} measures)`}>
          <TableBox
            stack
            label="Practice and customer value KPIs table"
            head={['KPI', 'Perspective', 'Formula / method', 'Owner', 'Cadence', 'Limitation']}
            rows={PRACTICE_KPIS.map((k) => [k.name, k.side, k.formula, k.owner, k.freq, k.limit])}
          />
        </Disclosure>

        <div className="space-y-2">
          <h3 className="!text-base">Original practice playbook starters ({PRACTICE_PLAYBOOK_TEMPLATES.length} downloads)</h3>
          <ul className="grid gap-3 md:grid-cols-2">
            {PRACTICE_PLAYBOOK_TEMPLATES.map((tpl) => (
              <li key={tpl.id} className="card flex flex-col justify-between gap-3 !p-4 text-sm">
                <div>
                  <p className="font-semibold">{tpl.title}</p>
                  <p className="muted text-xs">{tpl.summary}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <CopyButton text={tpl.content} onCopied={() => announce(`Copied ${tpl.filename}`)} />
                  <DownloadButton
                    filename={tpl.filename}
                    pdfTitle={tpl.title}
                    label="PDF"
                    variant="secondary"
                    content={tpl.content}
                    pdfOptions={'options' in tpl ? tpl.options : undefined}
                    onDownloaded={() => announce(`Downloaded ${tpl.title} as PDF`)}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
          </div>
        </Disclosure>
      </section>
      </div>
    </article>
  );
}
