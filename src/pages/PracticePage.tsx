import { useState, useSyncExternalStore, type CSSProperties, type KeyboardEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Award, Boxes, Building2, ChevronsDownUp, ChevronsUpDown, CircleCheck, CircleX, ClipboardCheck, Code2, GraduationCap, Hammer, Handshake, KeyRound, Lock, Route, ShieldCheck, Target, TriangleAlert, UserPlus, Users } from 'lucide-react';
import { Flow } from '../components/Flow';
import { GlowIcon } from '../components/GlowIcon';
import { PracticeArchitectureDiagrams } from '../components/practice/PracticeArchitectureDiagrams';
import { PracticeEconomicsCalculator } from '../components/practice/PracticeEconomicsCalculator';
import { PracticeOperatingDiagram } from '../components/practice/PracticeOperatingDiagram';
import { PracticeReadinessAssessment } from '../components/practice/PracticeReadinessAssessment';
import { Badge, CopyButton, Disclosure, DownloadButton, ExternalLink } from '../components/ui/Primitives';
import { useApp } from '../context/app';
import {
  AUDIENCE_JOURNEYS,
  BUYER_EVALUATION_CHECKLIST,
  COMMERCIAL_MODELS,
  CUSTOMER_VALUE_FRAMEWORK,
  DELIVERY_MODEL_COMPARISON,
  NINETY_DAY_ROADMAP,
  OPERATING_MODELS,
  PRACTICE_ACCELERATORS,
  PRACTICE_CASE_EVIDENCE,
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
} from '../data/practice';
import { useItemFocus } from '../hooks/useItemFocus';
import { Entry, Facts, TableBox } from './path/shared';

// Grouped in the order an engagement usually runs; the last group supports the others.
const SERVICE_GROUPS = [
  { title: 'Start', ids: ['svc-discovery', 'svc-prototype'] },
  { title: 'Build and launch', ids: ['svc-agentic', 'svc-pilot-prod', 'svc-modernisation'] },
  { title: 'Run', ids: ['svc-agentops'] },
  { title: 'Foundations and skills', ids: ['svc-landing-zone', 'svc-enablement'], note: 'These support the services above. A landing zone alone is not a complete FDE engagement.' },
];

const TABS = [
  { id: 'overview', label: 'Overview & Ecosystems', hashes: ['why', 'ecosystems'] },
  { id: 'operating', label: 'Operating Model', hashes: ['operating-model'] },
  { id: 'gtm', label: 'GTM & Talent', hashes: ['gtm', 'talent'] },
  { id: 'arch-comm', label: 'Architecture & Commercial', hashes: ['architecture', 'commercial'] },
  { id: 'readiness', label: 'Readiness & Evidence', hashes: ['readiness-roadmap', 'readiness', 'evidence-register'] },
];

const FDE_TEST = [
  { icon: CircleCheck, title: 'Yes, if', text: 'The workflow is unclear, the data is messy and someone will own the system afterwards.' },
  { icon: CircleX, title: 'No, if', text: 'The requirements are stable or a packaged product does most of the job. Simpler models cost less and carry lower risk.' },
];

const TALENT_MOVES = [
  { icon: GraduationCap, title: 'Reskill your people', text: 'Architects and engineers learn through supervised end-to-end builds, evaluation and security labs.' },
  { icon: UserPlus, title: 'Hire the gaps', text: 'Go outside for skills that are hard to build: hands-on AI evaluation, data permissions, production SRE.' },
];

const TALENT_PROOF = [
  { icon: Users, label: '1. Pair on real work', detail: 'Supervised, on a small end-to-end build.' },
  { icon: Code2, label: '2. Peer code review', detail: 'Another engineer checks the work.' },
  { icon: ShieldCheck, label: '3. Handover drill', detail: 'The receiving team runs it unaided.' },
];

const TALENT_PATH = [
  { icon: Route, label: '1. Find your role', detail: '15 role transitions', to: '/path/roles/' },
  { icon: ClipboardCheck, label: '2. Check your skills', detail: '16-competency assessment', to: '/path/assess/' },
  { icon: Hammer, label: '3. Build proof', detail: '6 evidence projects', to: '/path/projects/' },
  { icon: Award, label: '4. Pick credentials', detail: 'Full certification registry', to: '/path/credentials/' },
];

// Same order as OPERATING_MODELS.
const MODEL_ICONS = [Boxes, Handshake, Building2];
const MODEL_FACTS = [
  ['Ownership', KeyRound, 'ownership'],
  ['IP & data', Lock, 'ipAndData'],
  ['Fit', Target, 'fit'],
  ['Limitation', TriangleAlert, 'limit'],
] as const;

const noSubscribe = () => () => {};

export default function PracticePage() {
  const { announce } = useApp();
  useItemFocus();

  // False in the prerendered HTML, so readers without JavaScript get every section and no dead tabs.
  const hydrated = useSyncExternalStore(noSubscribe, () => true, () => false);
  const { hash } = useLocation();
  const navigate = useNavigate();
  const [showAll, setShowAll] = useState(false);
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
          A practical guide for technology leaders building the teams, engineering capabilities and operating models
          needed to take enterprise AI into production.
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
        operating model, RACI, go-to-market and release gates are my proposals, not industry standards. Prices and costs
        are sample figures you can change.
      </p>

      {/* Audience decision guide */}
      <section aria-labelledby="audience-h" className="space-y-3">
        <h2 id="audience-h">Who this playbook serves</h2>
        <p className="muted prose-width text-sm">
          Written by <Link to="/about/" className="link">Upendra Kumar</Link> for a 30-second executive scan, a
          5-minute strategic review, or a full implementation study with RACI, economics and release gates. Reading
          durations are design targets, not measured usability results.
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
      {/* Section 1: when to use FDE */}
      <section id="why" tabIndex={-1} aria-labelledby="why-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="why-h">1. Do you need forward deployed engineering?</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {FDE_TEST.map((t) => (
            <div key={t.title} className="card flex items-start gap-3 !p-4 text-sm">
              <GlowIcon icon={t.icon} size={2.5} />
              <div>
                <h3 className="!text-base">{t.title}</h3>
                <p className="muted">{t.text}</p>
              </div>
            </div>
          ))}
        </div>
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
      </section>

      {/* Section 2: Market intelligence and vendor ecosystems */}
      <section id="ecosystems" tabIndex={-1} aria-labelledby="eco-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="eco-h">2. Market intelligence and vendor ecosystems</h2>
        <p className="muted prose-width text-sm">
          <strong>What is changing:</strong> Major cloud and model providers are formalising partner FDE programmes.
          Keep the core operating model vendor-neutral, and separate platform usage, individual credentials,
          organisation-level specialisations, co-sell eligibility and marketplace listings. Last verified{' '}
          {PRACTICE_VERIFIED_ON}.
        </p>
        <div className="space-y-2">
          {PRACTICE_ECOSYSTEMS.map((eco) => (
            <Entry
              key={eco.id}
              id={`eco-${eco.id}`}
              title={eco.name}
              note={eco.classification}
             
            >
              <Facts
                items={[
                  ['Documented approach', eco.modelSummary],
                  ['Partner mechanism', eco.partnerMechanism],
                  ['Individual vs. org', eco.individualVsOrg],
                  ['Engineering focus', eco.engineeringFocus],
                  ['Commercial notes', eco.commercialImplications],
                  ['Restrictions', eco.restrictions],
                  ['Verified on', eco.verifiedOn],
                ]}
              />
              <p>
                <ExternalLink href={eco.url}>Official source for {eco.name}</ExternalLink>
              </p>
            </Entry>
          ))}
        </div>

        <Disclosure title="Case evidence: announced partner & alliance programmes">
          <p className="muted mb-3 text-xs">
            An announced programme or marketplace listing is not proof of customer production outcomes or guaranteed
            procurement demand.
          </p>
          <div className="space-y-3">
            {PRACTICE_CASE_EVIDENCE.map((c) => (
              <div key={c.partner} className="rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>{c.partner}</strong>
                  <Badge tone="neutral">{c.classification}</Badge>
                </div>
                <p className="mt-1">{c.objective}</p>
                <p className="muted mt-1 text-xs">
                  <strong>Scope:</strong> {c.scope} · <strong>Limitation:</strong> {c.limitation}
                </p>
                <p className="mt-1 text-xs">
                  <ExternalLink href={c.url}>Primary announcement / source</ExternalLink>
                </p>
              </div>
            ))}
          </div>
        </Disclosure>
      </section>

      </div>

      <div {...panel('operating')}>
      {/* Section 3: Operating model and organizational design */}
      <section id="operating-model" tabIndex={-1} aria-labelledby="op-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="op-h">3. Operating model and organisational design</h2>
        <p className="prose-width">
          <strong>Key decision:</strong> Pick Vendor-led, Partner-led or Enterprise-led FDE based on where IP,
          domain context and Day-2 operations must live—and assign exactly one accountable owner per decision.
        </p>

        <ul className="seq grid gap-3 md:grid-cols-3">
          {OPERATING_MODELS.map((m, i) => (
            <li
              key={m.name}
              data-seq
              className="card flex flex-col gap-3 !p-4 text-sm"
              style={{ '--delay': `${i * 0.5}s` } as CSSProperties}
            >
              <div className="flex items-center gap-3">
                <GlowIcon icon={MODEL_ICONS[i]} />
                <h3 className="!text-base">{m.name}</h3>
              </div>
              <p>{m.purpose}</p>
              <div className="flex items-end gap-2 rounded-lg bg-[var(--bg-elevated)] p-2.5 text-xs">
                <div>
                  <p className="muted">Builds</p>
                  <p className="font-semibold">{m.builds}</p>
                </div>
                <div aria-hidden="true" className="mb-1.5 flex min-w-8 flex-1 items-center text-[var(--accent)]">
                  <span className="handover h-0.5 flex-1 bg-current" style={{ '--delay': `${i * 0.5 + 0.2}s` } as CSSProperties} />
                  <ArrowRight className="-ml-1 h-3.5 w-3.5" />
                </div>
                <div className="text-right">
                  <p className="muted">Runs it after</p>
                  <p className="font-semibold">{m.runs}</p>
                </div>
              </div>
              <dl className="space-y-2.5 text-xs">
                {MODEL_FACTS.map(([label, icon, key]) => {
                  const Icon = icon;
                  return (
                    <div key={key} className="relative pl-6">
                      <dt className="font-semibold">
                        <Icon aria-hidden="true" className="absolute left-0 top-0.5 h-4 w-4 text-[var(--accent)]" />
                        {label}
                      </dt>
                      <dd className="muted">{m[key]}</dd>
                    </div>
                  );
                })}
              </dl>
            </li>
          ))}
        </ul>

        <PracticeOperatingDiagram />

        <Disclosure title={`Role allocation & pod structure (${PRACTICE_ROLES.length} roles)`}>
          <TableBox
            stack
            label="Practice roles and allocation table"
            head={['Role', 'Group', 'Typical allocation', 'Primary accountability']}
            rows={PRACTICE_ROLES.map((r) => [r.role, r.group, r.allocation, r.owns])}
          />
        </Disclosure>

        <Disclosure title="Decision rights & RACI across Discover → Operate">
          <p className="muted mb-2 text-xs">
            Illustrative model: Responsible does the work, one Accountable owner decides, Consulted is asked before and
            Informed is told after. “(Customer)” marks a person the customer names. Actual accountability depends on customer governance and SOW terms.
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

      <div {...panel('gtm')}>
      {/* Section 4: GTM and service portfolio */}
      <section id="gtm" tabIndex={-1} aria-labelledby="gtm-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="gtm-h">4. Services to offer (go-to-market)</h2>
        <p className="prose-width">
          <strong>Why it matters:</strong> A service with clear entry checks stops proofs of concept that nobody owns.
          These eight are a proposed menu. Open one to see who buys it and what it delivers.
        </p>

        {SERVICE_GROUPS.map((group) => (
          <div key={group.title} className="space-y-2">
            <h3>{group.title}</h3>
            {group.note && <p className="muted text-sm">{group.note}</p>}
            {SERVICE_PORTFOLIO.filter((svc) => group.ids.includes(svc.id)).map((svc) => (
              <Entry
                key={svc.id}
                id={svc.id}
                title={svc.name}
                note={<>{svc.commercial}<span className="mt-1 block text-[var(--text-primary)]">Use when {svc.trigger}</span></>}
              >
                  <Facts
                    items={[
                      ['Target buyer', svc.buyer],
                      ['Value proposition', svc.valueProp],
                      ['Qualify when', svc.qualify],
                      ['Disqualify when', svc.disqualify],
                      ['Prerequisites', svc.prerequisites],
                      ['Customer duties', svc.customerResponsibilities],
                      ['Exclusions', svc.exclusions],
                      ['Deliverables', svc.deliverables],
                      ['Acceptance', svc.acceptance],
                      ['Primary risk', svc.risk],
                    ]}
                  />
              </Entry>
            ))}
          </div>
        ))}

        <h3>Tools for deciding</h3>
        <Disclosure title="Sales qualification go/no-go gate (10 criteria)">
          <TableBox
            stack
            label="Sales qualification criteria table"
            head={['Criterion', 'Gate timing', 'If missing']}
            rows={QUALIFICATION_GATES.map((q) => [q.criterion, q.required, q.ifMissing])}
          />
        </Disclosure>

        <Disclosure title="Commercial models compared (6 structures)">
          <TableBox
            stack
            label="Commercial models comparison table"
            head={['Model', 'Best for', 'Provider risk', 'Buyer risk', 'Mitigation']}
            rows={COMMERCIAL_MODELS.map((c) => [c.model, c.bestFor, c.providerRisk, c.buyerRisk, c.mitigation])}
          />
        </Disclosure>

        <Disclosure title="Buyer-side evaluation checklist (10 questions for FDE providers)">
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
      </section>

      {/* Section 5: Talent and engineering capabilities */}
      <section id="talent" tabIndex={-1} aria-labelledby="talent-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="talent-h">5. Build the team: reskill, hire or both</h2>
        <p className="prose-width">
          <strong>What to decide:</strong> which skills to grow in your own people and which to hire. Non-engineering
          roles drive discovery and adoption, but they do not replace hands-on software and evaluation engineers.
        </p>

        <div className="grid gap-3 md:grid-cols-2">
          {TALENT_MOVES.map((move) => (
            <div key={move.title} className="card lift flex items-start gap-3 !p-4 text-sm">
              <GlowIcon icon={move.icon} size={2.5} />
              <div>
                <h3 className="!text-base">{move.title}</h3>
                <p className="muted">{move.text}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="card lifecycle space-y-3 !p-4">
          <h3 className="!text-base">Prove it, whichever you choose</h3>
          <Flow label="How to prove capability" steps={TALENT_PROOF} />
          <p className="muted text-sm">Add partner and cloud learning tracks alongside. Certifications alone do not prove readiness.</p>
        </div>

        <div className="lifecycle space-y-3">
          <h3 className="!text-base">Where to start</h3>
          <Flow label="Where to start" steps={TALENT_PATH} />
        </div>

        <Disclosure title="Microsoft & partner certification mapping (learning vs. programme requirements)">
          <TableBox
            stack
            label="Certification mapping table"
            head={['Track', 'Code', 'Credential', 'Role fit', 'Programme note', 'Source']}
            rows={PRACTICE_CERTIFICATIONS.map((c) => [
              c.group,
              c.code,
              c.name,
              c.roleFit,
              c.partnerNote,
              <ExternalLink key={`${c.code}-src`} href={c.url}>{c.issuer}</ExternalLink>,
            ])}
          />
        </Disclosure>
      </section>

      </div>

      <div {...panel('arch-comm')}>
      {/* Section 6: Architecture, delivery and governance */}
      <section id="architecture" tabIndex={-1} aria-labelledby="arch-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="arch-h">6. Architecture, delivery and governance</h2>
        <p className="prose-width">
          <strong>Architecture principle:</strong> Start with the simplest design that meets security and evaluation
          requirements. Treat multi-agent orchestration, MCP and RAG as earned complexity—not defaults.
        </p>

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
      </section>

      {/* Section 7: Commercial model, calculator and KPIs */}
      <section id="commercial" tabIndex={-1} aria-labelledby="comm-h" className="space-y-4 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="comm-h">7. Commercial model and performance</h2>
        <p className="prose-width">
          <strong>Two separate sums:</strong> what your practice earns is worked out here. The value your customer gets
          is tracked separately, below, and is never added to your revenue.
        </p>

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
      </section>

      </div>

      <div {...panel('readiness')}>
      {/* Section 8: Practice readiness and 90-day roadmap */}
      <section id="readiness-roadmap" tabIndex={-1} aria-labelledby="rr-h" className="space-y-6 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="rr-h">8. Practice readiness and 90-day roadmap</h2>
        <PracticeReadinessAssessment />

        <div className="space-y-3">
          <h3 className="!text-lg">Proposed 90-day implementation roadmap</h3>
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
      </section>

      {/* Claim-to-source evidence register */}
      <section id="evidence-register" tabIndex={-1} aria-labelledby="ev-h" className="space-y-3 scroll-mt-24 border-t border-[var(--border-subtle)] pt-8">
        <h2 id="ev-h">Claim-to-source evidence register</h2>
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
    </article>
  );
}
