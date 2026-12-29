import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { DownloadButton } from '../../components/ui/Primitives';
import { useItemFocus } from '../../hooks/useItemFocus';
import { usePathState } from '../../hooks/usePathState';
import { useApp } from '../../context/app';
import { STAGES, focusStages } from '../../data/stages';
import { STAGE_PRACTICE } from '../../data/stagePath';
import { PROJECTS } from '../../data/path/evidence';
import { COMPETENCIES, EVIDENCE_LEVELS, LEVELS, PATHWAYS, ROLES, competency, need, type Competency, type CompetencyId, type Need, type Target } from '../../data/path/model';
import { ECOSYSTEMS, READINESS, assess, emptyPath, fromBackup, nextStep, validHours, type PathState, type Readiness } from '../../lib/path';
import { Entry, PathLayout } from './shared';

const ECOSYSTEM_NOTE: Record<string, string> = {
  Azure: 'Practise the same skills on Azure services, and check the Microsoft certifications.',
  AWS: 'Practise the same skills on AWS services, and check the AWS certification.',
  'Google Cloud': 'Practise the same skills on Google Cloud, and check the Google certification.',
  Databricks: 'Practise the same skills on Databricks, and check the Databricks certification.',
  NVIDIA: 'Practise the same skills with NVIDIA’s tools, and check the NVIDIA certifications.',
  OpenAI: 'Practise the same skills with OpenAI’s models and tools. OpenAI says its Academy course badges are not certifications.',
  'Anthropic (Claude)': 'Practise the same skills with Claude models and tools. Claude certifications are open only to organisations in the Claude Partner Network.',
  'Open source (CNCF)': 'Practise the same skills with open-source models and tools such as Kubernetes, and check the CKAD certification.',
};

function Names({ ids, empty }: { ids: CompetencyId[]; empty: string }) {
  if (!ids.length) return <p className="muted text-sm">{empty}</p>;
  return <ul className="flex flex-wrap gap-2">{ids.map((id) => <li key={id} className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1 text-sm">{competency(id).name}</li>)}</ul>;
}

/** One recommendation, why it was chosen, and a link straight to it. */
function NextStepCard({ state }: { state: PathState }) {
  const step = nextStep(state);
  const c = step.id && competency(step.id);
  const project = c && PROJECTS.find((p) => p.id === c.project)!;
  const list = (ids: CompetencyId[]) => ids.map((id) => competency(id).name).join(' and ');
  const toProject = project && <Link to={`/path/projects/?item=${project.id}`} className="btn btn-secondary btn-sm">Open {project.id} {project.title}</Link>;
  return (
    <div data-testid="next-step" className="card space-y-2 text-sm">
      <h3 className="!text-base">Next step</h3>
      {step.kind === 'assess' && c && (
        <>
          <p><strong>Rate {c.name}.</strong> It is essential for this pathway and you have not rated it yet. That is not a weakness, only an open question.</p>
          <p><Link to={`/path/assess/?item=comp-${c.id}`} className="btn btn-secondary btn-sm">Rate {c.name}</Link></p>
          <p className="muted">Prefer to build first? The default starting project is <Link to="/path/projects/?item=P01" className="link">P01 {PROJECTS[0].title}</Link>.</p>
        </>
      )}
      {step.kind === 'gap' && c && project && (
        <>
          <p><strong>Work on {c.name}.</strong> {step.unlocks ? `${competency(step.unlocks).name} builds on it, and you rated it below the level needed.` : 'It is the first essential you rated below the level needed.'}{step.unrated.length > 0 && ` It builds on ${list(step.unrated)}, which you have not rated.`}</p>
          <p><strong>Start small:</strong> {c.exercise}</p>
          {step.projectDone
            ? <p>You have ticked every self-check in {project.id}. If the work holds up, <Link to={`/path/assess/?item=comp-${c.id}`} className="link">rate {c.name} again</Link>.</p>
            : <p><strong>Then use it in {project.id}.</strong> Before that project: {project.prerequisites}</p>}
          <p>{toProject}</p>
        </>
      )}
      {step.kind === 'evidence' && c && (
        <>
          <p><strong>Record evidence for {c.name}.</strong> You rate it at the level needed and have no artifact recorded.</p>
          <p><strong>What to show:</strong> {c.evidence}</p>
          <p className="flex flex-wrap items-center gap-3">{toProject}<Link to={`/path/assess/?item=comp-${c.id}`} className="link">I already have one: record it</Link></p>
        </>
      )}
      {step.kind === 'compare' && (
        <>
          <p><strong>Compare yourself with one posting.</strong> Go through what it requires, then what it prefers, then conditions such as location and travel. Employers may still ask for professional experience.</p>
          <p><Link to="/path/jobs/" className="btn btn-secondary btn-sm">See example postings</Link></p>
        </>
      )}
      {step.kind !== 'compare' && <p><Link to="/path/projects/" className="link">Choose another project</Link></p>}
    </div>
  );
}

/** One skill: choose a level first, read about it below. Evidence is asked for once the level is reached. */
function SkillEntry({ c, needed, level, evidence, setLevel, children }: {
  c: Competency;
  needed: ReturnType<typeof need>;
  level: number | undefined;
  evidence: number | undefined;
  setLevel: (key: 'ratings' | 'evidence', id: CompetencyId, value: string) => void;
  children: ReactNode;
}) {
  const options = [...LEVELS.map((label, n) => ({ value: String(n), label: `${n}: ${label}` })), { value: '', label: 'Not assessed' }];
  // Saved evidence always stays visible, whatever the level.
  const showEvidence = evidence !== undefined || (level !== undefined && level >= Math.max(needed.level, 1));
  return (
    <Entry id={`comp-${c.id}`} title={c.name} note={<><span className={level === undefined ? '' : 'font-semibold text-[var(--text-primary)]'}>You: {level === undefined ? 'not assessed' : `level ${level}`}</span> · {needed.level ? `${needed.label} · needs level ${needed.level}` : 'Optional for this pathway'}</>}>
      <p>{c.description}</p>
      <fieldset aria-label={`${c.name}: your level`} className="space-y-2">
        <legend className="mb-2 font-medium">What can you do today?</legend>
        {options.map(({ value, label }) => (
          <label key={value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border border-[var(--border-strong)] px-3 py-2 has-checked:border-[var(--accent)] has-checked:bg-[var(--accent-soft)] has-checked:font-semibold">
            <input type="radio" name={`level-${c.id}`} value={value} checked={value === String(level ?? '')} onChange={() => setLevel('ratings', c.id, value)} />
            <span>{label}{needed.level > 0 && value === String(needed.level) && <span className="muted font-normal"> (needed)</span>}</span>
          </label>
        ))}
      </fieldset>
      {showEvidence && (
        <label className="grid grid-cols-1 gap-1 font-medium">Your evidence
          <select className="field" aria-label={`${c.name}: your evidence`} value={evidence ?? 0} onChange={(e) => setLevel('evidence', c.id, e.target.value)}>
            {EVIDENCE_LEVELS.map((label, n) => <option key={label} value={n}>{label}</option>)}
          </select>
        </label>
      )}
      {children}
      <p><strong>Objective:</strong> {c.objective} <strong>Exercise:</strong> {c.exercise} <strong>Evidence:</strong> {c.evidence}</p>
      <p className="muted">Practice budget: about {c.hours} hours from no exposure to working independently. It is our estimate for planning, and your pace will differ.{c.prerequisites.length > 0 && ` Builds on ${c.prerequisites.map((id) => competency(id).name.toLowerCase()).join(' and ')}.`}</p>
    </Entry>
  );
}

export default function AssessPage() {
  const { state, update, saveFailed } = usePathState();
  const { state: { diagnosticScores }, openSelfCheck } = useApp();
  const startStage = diagnosticScores && (focusStages(diagnosticScores)[0] ?? STAGES[0]);
  const [hoursText, setHoursText] = useState(state.hours?.toString() ?? '');
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');
  useItemFocus();

  // The box keeps its own text while you type. A change from another tab or a restore refills it.
  const typed = validHours(Number(hoursText)) ? Number(hoursText) : null;
  if (typed !== state.hours) setHoursText(state.hours?.toString() ?? '');

  const result = assess(state);
  const { chosen } = result;
  const role = ROLES.find((r) => r.id === state.role);
  const set = <K extends keyof PathState>(key: K, value: PathState[K]) => update((s) => ({ ...s, [key]: value }));
  const setLevel = (key: 'ratings' | 'evidence', id: CompetencyId, value: string) =>
    update((s) => {
      const next = { ...s[key] };
      if (value === '') delete next[id];
      else next[id] = Number(value);
      return { ...s, [key]: next };
    });
  const hoursInvalid = hoursText !== '' && !validHours(Number(hoursText));
  const skills = (test: (label: Need) => boolean) => COMPETENCIES.map((c) => c.id).filter((id) => test(need(chosen, id).label));
  const essentialIds = skills((label) => label === 'Essential' || label === 'Baseline');
  const recommendedIds = skills((label) => label === 'Recommended');
  const groups = [
    { title: 'Essential for this pathway', ids: essentialIds },
    { title: 'Recommended for this pathway', ids: recommendedIds },
    { title: 'Other skills', ids: skills((label) => label === 'Not listed') },
  ];
  /** The next unrated skill after this one: every essential first, then the recommended ones. */
  const nextUnrated = (from?: CompetencyId) => {
    for (const ids of [essentialIds, recommendedIds]) {
      const open = ids.filter((id) => id !== from && state.ratings[id] === undefined);
      if (open.length) return open.find((id) => ids.indexOf(id) > ids.indexOf(from!)) ?? open[0];
    }
    return undefined;
  };
  const ratedText = `${result.essentials.rated} of ${result.essentials.total} essentials rated`;
  const early = result.relevant.rated > 0 && result.essentials.rated < result.essentials.total;
  const soFar = early && <strong>So far, from {result.essentials.rated} of {result.essentials.total} essentials: </strong>;
  const openEssentials = result.mandatoryOpen.length - result.essentialGaps.length;
  const plan: Target[] = [...result.essentialGaps, ...result.recommendedGaps];

  async function restore(file: File | undefined) {
    if (!file) return;
    let restored: PathState | null = null;
    try {
      restored = fromBackup(JSON.parse(await file.text()));
    } catch {
      restored = null;
    }
    if (restored) {
      update(() => restored);
      setHoursText(restored.hours?.toString() ?? '');
      setMessage('Answers restored.');
    } else setMessage('That file is not a “Your path” backup. Nothing changed.');
  }

  return (
    <PathLayout title="Assess and plan" lead="Rate what you can do today. Leave anything you are unsure of as Not assessed. Answers stay in this browser.">
      {saveFailed && <p role="status" className="rounded-lg border border-[var(--status-warn)] p-3 text-sm">This browser could not save your answers. Use Save a backup before leaving.</p>}

      <section aria-labelledby="goal-h" className="space-y-3">
        <h2 id="goal-h">Your goal</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid grid-cols-1 gap-1 text-sm font-medium">Current role
            <select className="field" value={state.role} onChange={(e) => set('role', e.target.value)}>
              <option value="">Prefer not to say</option>
              {ROLES.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </label>
          <label className="grid grid-cols-1 gap-1 text-sm font-medium">Target pathway
            <select className="field" value={state.pathway} onChange={(e) => set('pathway', e.target.value)}>
              {PATHWAYS.map((p) => <option key={p.id} value={p.id}>{p.name}{p.adjacent ? ' (adjacent)' : ''}</option>)}
            </select>
          </label>
        </div>
        {role && (
          <div className="card space-y-2 text-sm">
            <p><strong>Starting assumption for a {role.name}.</strong> Your own ratings below decide the plan.</p>
            <p className="font-medium">Often transfers</p><Names ids={role.strengths} empty="" />
            <p className="font-medium">Often needs work</p><Names ids={role.gaps} empty="" />
            <p><Link to={`/path/roles/?item=role-${role.id}`} className="link">See the {role.name} guide</Link></p>
          </div>
        )}
      </section>

      <section aria-labelledby="rate-h" className="space-y-3">
        <h2 id="rate-h">Rate yourself</h2>
        <p className="muted prose-width text-sm">Open a skill and choose the level that fits today. Opening it changes nothing. {ratedText}.</p>
        {startStage
          ? <p className="text-sm"><strong>Your 60-second self-check suggests starting with {startStage.name}.</strong> Rate these first:{' '}{STAGE_PRACTICE[startStage.id].competencies.map((id) => <Link key={id} to={`/path/assess/?item=comp-${id}`} className="link mr-3 inline-block py-1">{competency(id).name}</Link>)}</p>
          : <p className="text-sm">Not sure where to start? <button type="button" onClick={openSelfCheck} className="link min-h-11 cursor-pointer">Take the 60-second self-check</button></p>}
        <p id="evidence-h" className="muted prose-width scroll-mt-20 text-sm"><strong>Your level and your evidence are separate.</strong> This site checks neither. The evidence question appears once you reach the level needed. Choose “External review reported by user” only if someone else really reviewed the work.</p>
        {groups.map(({ title, ids }) => ids.length > 0 && (
          <div key={title} className="space-y-2">
            <h3 className="!text-base">{title}</h3>
            {ids.map((id) => {
              const nextId = nextUnrated(id);
              return (
                <SkillEntry key={id} c={competency(id)} needed={need(chosen, id)} level={state.ratings[id]} evidence={state.evidence[id]} setLevel={setLevel}>
                  <p className="flex flex-wrap items-center gap-3">
                    <span className="mr-auto">{ratedText}</span>
                    {/* Closing this row first keeps the list short; the link then opens the next one. */}
                    {nextId && <Link to={`/path/assess/?item=comp-${nextId}`} replace onClick={(e) => { e.currentTarget.closest('details')!.open = false; }} className="btn btn-primary btn-sm">Next skill: {competency(nextId).name}</Link>}
                    <Link to="/path/assess/#result-h" className="btn btn-secondary btn-sm">See my result</Link>
                  </p>
                </SkillEntry>
              );
            })}
          </div>
        ))}
      </section>

      <section aria-labelledby="result-h" className="space-y-4">
        <h2 id="result-h">Where you stand</h2>
        <ol aria-label="Readiness steps" className="grid gap-2 sm:grid-cols-5">
          {(Object.keys(READINESS) as Readiness[]).map((key) => (
            <li key={key} aria-current={key === result.readiness ? 'step' : undefined}
              className={`rounded-lg border-2 p-2 text-sm font-medium ${key === result.readiness ? 'border-[var(--accent)] bg-[var(--accent-soft)]' : 'muted border-[var(--border-subtle)]'}`}>
              {READINESS[key].label}
            </li>
          ))}
        </ol>
        <p role="status" className="prose-width">{soFar}<strong>{READINESS[result.readiness].label}.</strong> {READINESS[result.readiness].meaning}</p>
        <p className="prose-width text-sm">Rated: <strong>{result.relevant.rated} of {result.relevant.total}</strong> competencies this pathway uses, including <strong>{result.essentials.rated} of {result.essentials.total}</strong> essentials.{result.relevant.rated > 0 && result.unassessed.length > 0 && " This is a partial result."}</p>
        {early && <p className="text-sm">This can change as you rate more. <Link to={`/path/assess/?item=comp-${nextUnrated()}`} className="link inline-block py-1">Keep rating: {competency(nextUnrated()!).name}</Link></p>}
        <NextStepCard state={state} />
        <p className="muted prose-width text-sm">Essentials need level 3, baselines level 2, and recommended items level 2 or 1. A strength in one area never cancels a missing essential. This is not a hiring prediction.</p>

        {result.readiness !== 'not-assessed' && (
          <>
            <h3 className="!text-base">Essentials still open: rated below the level needed</h3>
            <Names ids={result.essentialGaps.map(([id]) => id)} empty={openEssentials ? 'None among the essentials you have rated.' : 'None for this pathway.'} />
            <h3 className="!text-base">Strengths</h3>
            <Names ids={result.strengths} empty="None rated 3 or higher yet." />
            <h3 className="!text-base">Not assessed</h3>
            <Names ids={result.unassessed.map(([id]) => id)} empty="Everything this pathway uses is rated." />
            <h3 className="!text-base">Evidence gaps</h3>
            <Names ids={result.evidenceGaps} empty="Nothing you rated at the level needed is missing an artifact." />
          </>
        )}
      </section>

      <section aria-labelledby="plan-h" className="space-y-3">
        <h2 id="plan-h">Your plan</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid grid-cols-1 gap-1 text-sm font-medium">Study hours a week
            <input className="field" type="number" inputMode="numeric" min={1} max={60} value={hoursText} aria-invalid={hoursInvalid} aria-describedby="hours-help"
              onChange={(e) => { setHoursText(e.target.value); const n = Number(e.target.value); set('hours', validHours(n) ? n : null); }} />
            <span id="hours-help" className={hoursInvalid ? 'text-[var(--status-risk)]' : 'muted font-normal'}>{hoursInvalid && 'Not used in your plan. '}A whole number from 1 to 60.</span>
          </label>
          <label className="grid grid-cols-1 gap-1 text-sm font-medium">Preferred ecosystem
            <select className="field" value={state.ecosystem} onChange={(e) => set('ecosystem', e.target.value)}>
              {ECOSYSTEMS.map((x) => <option key={x} value={x}>{x === 'Any' ? 'No preference or not listed' : x}</option>)}
            </select>
            <span className="muted font-normal">Optional. It only changes the practice suggestion, not your results.</span>
          </label>
        </div>
        {plan.length === 0 ? <p className="muted text-sm">No rated gaps to plan for. The plan covers only competencies you have rated below the level needed.</p> : (
          <>
            <p className="prose-width">{soFar}About <strong>{result.hours} hours</strong> of practice for the gaps you have rated{result.weeks ? <>, or <strong>{result.weeks} {result.weeks === 1 ? 'week' : 'weeks'}</strong> at {state.hours} hours a week</> : '. Enter weekly hours to see weeks'}. {result.unassessed.length > 0 && `${result.unassessed.length} unrated ${result.unassessed.length === 1 ? 'area is' : 'areas are'} not included. `}This is a practice budget, not a date you will be job-ready.</p>
            <p className="muted prose-width text-sm">In learning order. Each competency is counted once.</p>
            <ol className="space-y-2">
              {plan.map(([id, target]) => {
                const c = competency(id);
                return (
                  <li key={id} className="card !p-3 text-sm">
                    <strong>{c.name}</strong> <span className="muted">· {c.stage} · {need(chosen, id).label} · level {state.ratings[id]} to {target}</span>
                    <span className="block">{c.exercise}</span>
                  </li>
                );
              })}
            </ol>
          </>
        )}
        {ECOSYSTEM_NOTE[state.ecosystem] && <p className="text-sm">{ECOSYSTEM_NOTE[state.ecosystem]} <Link to="/path/credentials/" className="link">Certifications</Link></p>}
      </section>

      <section aria-labelledby="data-h" className="space-y-3">
        <h2 id="data-h">Your answers</h2>
        <div className="flex flex-wrap items-center gap-3">
          <DownloadButton filename="fde-path.json" content={JSON.stringify(state, null, 2)} mimeType="application/json" label="Save a backup" />
          <label className="grid min-w-0 grid-cols-1 gap-1 text-sm font-medium">Restore a backup
            <input type="file" accept="application/json,.json" className="field w-full" onChange={(e) => { void restore(e.target.files?.[0]); e.target.value = ''; }} />
          </label>
          {confirming ? (
            <>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => { update(emptyPath); setHoursText(''); setConfirming(false); setMessage('Answers deleted.'); }}>Yes, delete my answers</button>
              <button type="button" className="btn btn-sm" onClick={() => setConfirming(false)}>Keep them</button>
            </>
          ) : <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirming(true)}>Reset answers</button>}
        </div>
        <p role="status" className="text-sm">{message}</p>
        <p className="muted text-sm">Reset clears this page’s answers only. Your roadmap ticks are not touched.</p>
      </section>
    </PathLayout>
  );
}
