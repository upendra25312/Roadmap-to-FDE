import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DownloadButton } from '../../components/ui/Primitives';
import { useItemFocus } from '../../hooks/useItemFocus';
import { PATH_RESTORED, usePathState } from '../../hooks/usePathState';
import { COMPETENCIES, EVIDENCE_LEVELS, LEVELS, PATHWAYS, ROLES, STAGE_ORDER, competency, type CompetencyId, type Target } from '../../data/path/model';
import { ECOSYSTEMS, READINESS, assess, emptyPath, fromBackup, validHours, type PathState, type Readiness } from '../../lib/path';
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

export default function AssessPage() {
  const { state, update, saveFailed } = usePathState();
  const [hoursText, setHoursText] = useState(state.hours?.toString() ?? '');
  const [confirming, setConfirming] = useState(false);
  const [message, setMessage] = useState('');
  useItemFocus();

  // The hours box keeps its own text, so a restore from My progress has to refill it.
  useEffect(() => {
    const refill = (event: Event) => setHoursText((event as CustomEvent<PathState>).detail.hours?.toString() ?? '');
    window.addEventListener(PATH_RESTORED, refill);
    return () => window.removeEventListener(PATH_RESTORED, refill);
  }, []);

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
  const need = (id: CompetencyId) =>
    chosen.essential.find(([c]) => c === id) ? 'Essential' : chosen.recommended.find(([c]) => c === id) ? 'Recommended' : 'Optional';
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
          <label className="grid grid-cols-1 gap-1 text-sm font-medium">Study hours a week
            <input className="field" type="number" inputMode="numeric" min={1} max={60} value={hoursText} aria-invalid={hoursInvalid} aria-describedby="hours-help"
              onChange={(e) => { setHoursText(e.target.value); const n = Number(e.target.value); set('hours', validHours(n) ? n : null); }} />
            <span id="hours-help" className={hoursInvalid ? 'text-[var(--status-risk)]' : 'muted font-normal'}>A whole number from 1 to 60.</span>
          </label>
          <label className="grid grid-cols-1 gap-1 text-sm font-medium">Preferred ecosystem
            <select className="field" value={state.ecosystem} onChange={(e) => set('ecosystem', e.target.value)}>
              {ECOSYSTEMS.map((x) => <option key={x} value={x}>{x === 'Any' ? 'No preference or not listed' : x}</option>)}
            </select>
            <span className="muted font-normal">Optional. It only changes the practice suggestion, not your results.</span>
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
        <p className="muted prose-width text-sm">Open a competency to rate it. Confidence and evidence are recorded separately. This site cannot check work automatically, and you should mark “Independently reviewed” only if someone really reviewed it.</p>
        {STAGE_ORDER.map((stage) => (
          <div key={stage} className="space-y-2">
            <h3 className="!text-base">{stage}</h3>
            {COMPETENCIES.filter((c) => c.stage === stage).map((c) => (
              <Entry key={c.id} id={`comp-${c.id}`} title={c.name} note={need(c.id)}>
                <p>{c.description}</p>
                <p><strong>Objective:</strong> {c.objective} <strong>Exercise:</strong> {c.exercise} <strong>Evidence:</strong> {c.evidence}</p>
                <p className="muted">Planning estimate: about {c.hours} hours from no exposure to working independently.{c.prerequisites.length > 0 && ` Builds on ${c.prerequisites.map((id) => competency(id).name.toLowerCase()).join(' and ')}.`}</p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <label className="grid grid-cols-1 gap-1 font-medium">Your level
                    <select className="field" aria-label={`${c.name}: your level`} value={state.ratings[c.id] ?? ''} onChange={(e) => setLevel('ratings', c.id, e.target.value)}>
                      <option value="">Not assessed</option>
                      {LEVELS.map((label, n) => <option key={label} value={n}>{n}: {label}</option>)}
                    </select>
                  </label>
                  <label className="grid grid-cols-1 gap-1 font-medium">Your evidence
                    <select className="field" aria-label={`${c.name}: your evidence`} value={state.evidence[c.id] ?? 0} onChange={(e) => setLevel('evidence', c.id, e.target.value)}>
                      {EVIDENCE_LEVELS.map((label, n) => <option key={label} value={n}>{label}</option>)}
                    </select>
                  </label>
                </div>
              </Entry>
            ))}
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
        <p role="status" className="prose-width"><strong>{READINESS[result.readiness].label}.</strong> {READINESS[result.readiness].meaning}</p>
        <p className="muted prose-width text-sm">How this works: essentials need level 3 (adjacent roles sometimes 2) and recommended items level 2 (sometimes 1). A strength in one area never cancels a missing essential. There is no percentage and no hiring prediction.</p>

        {result.readiness !== 'not-assessed' && (
          <>
            <h3 className="!text-base">Essentials still open (gaps or not assessed)</h3>
            <Names ids={result.mandatoryOpen.map(([id]) => id)} empty="None for this pathway." />
            <h3 className="!text-base">Strengths</h3>
            <Names ids={result.strengths} empty="None rated 3 or higher yet." />
            <h3 className="!text-base">Not assessed</h3>
            <Names ids={result.unassessed.map(([id]) => id)} empty="Everything this pathway uses is rated." />
            <h3 className="!text-base">Evidence gaps</h3>
            <Names ids={result.evidenceGaps} empty="No rated strength is missing documented work." />
          </>
        )}
      </section>

      <section aria-labelledby="plan-h" className="space-y-3">
        <h2 id="plan-h">Your plan</h2>
        {plan.length === 0 ? <p className="muted text-sm">Rate competencies above to build a plan. Areas you already meet are left out.</p> : (
          <>
            <p className="prose-width">About <strong>{result.hours} hours</strong> for the gaps you have rated{result.weeks ? <>, or <strong>{result.weeks} weeks</strong> at {state.hours} hours a week</> : '. Enter weekly hours to see weeks'}. Unrated areas are not included, and real timelines vary.</p>
            <ol className="space-y-2">
              {plan.map(([id, target]) => {
                const c = competency(id);
                return (
                  <li key={id} className="card !p-3 text-sm">
                    <strong>{c.name}</strong> <span className="muted">· {c.stage} · {need(id)} · level {state.ratings[id]} to {target}</span>
                    <span className="block">{c.exercise}</span>
                  </li>
                );
              })}
            </ol>
          </>
        )}
        {ECOSYSTEM_NOTE[state.ecosystem] && <p className="text-sm">{ECOSYSTEM_NOTE[state.ecosystem]} <Link to="/path/credentials/" className="link">Certifications</Link></p>}
        <p className="text-sm"><strong>Next:</strong> <Link to="/path/projects/" className="link">pick a project that produces the evidence</Link>.</p>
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
