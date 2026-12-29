import { ClipboardList, Code2, FlaskConical, GitPullRequest, Rocket, ScanSearch } from 'lucide-react';
import { Flow } from '../../components/Flow';
import { useItemFocus } from '../../hooks/useItemFocus';
import { INTERVIEWS } from '../../data/path/evidence';
import { SEEDED_DEFECTS } from '../../data/path/defects';
import { INTERVIEW_ROUNDS, PUBLIC_GUIDES, READINESS_CHECKED_ON, SELF_AUDIT, auditId } from '../../data/readiness';
import { useApp } from '../../context/app';
import { DefectRunner } from '../../components/DefectRunner';
import { Entry, Facts, PathLayout } from './shared';

const AI_STEPS = [
  { icon: ClipboardList, label: 'Requirement' },
  { icon: Code2, label: 'Generate' },
  { icon: ScanSearch, label: 'Review' },
  { icon: FlaskConical, label: 'Test' },
  { icon: GitPullRequest, label: 'Check deps and security' },
  { icon: Rocket, label: 'Deploy' },
];

export default function InterviewsPage() {
  useItemFocus();
  const { state, toggleQualityCheck } = useApp();
  const ticked = new Set(state.qualityChecks ?? []);
  const audited = SELF_AUDIT.filter((_, n) => ticked.has(auditId(n))).length;
  return (
    <PathLayout title="Interview practice" lead="Independent practice scenarios. They are not any employer’s real questions.">
      <div className="space-y-2">
        {INTERVIEWS.map((i) => (
          <Entry key={i.id} id={`interview-${i.id}`} title={i.topic} note={i.competency}>
            <p><strong>Scenario:</strong> {i.scenario}</p>
            <Facts items={[['Strong answer', i.strong], ['Weak answer', i.weak], ['Follow-up', i.followUps], ['To improve', i.improve]]} />
          </Entry>
        ))}
      </div>
      <p className="muted text-sm">Rubric for every scenario: clarifies first, gives a working approach, names a trade-off, and says how to check it. These written scenarios are not scored.</p>

      <section id="interview-rounds" tabIndex={-1} aria-labelledby="rounds-h" className="space-y-3">
        <h2 id="rounds-h">Four kinds of round</h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {INTERVIEW_ROUNDS.map((r) => (
            <li key={r.name} className="card space-y-2 !p-4 text-sm">
              <h3 className="!text-base">{r.name}</h3>
              <p>{r.what}</p>
              <p><strong>Practise:</strong> {r.practise}</p>
            </li>
          ))}
        </ul>
        <p className="muted text-xs">Employers differ, so ask the recruiter what yours involves. Adapted from <a href={PUBLIC_GUIDES.interview.url} target="_blank" rel="noreferrer" className="link">{PUBLIC_GUIDES.interview.label}</a>, one person’s guide and not an employer’s statement. Checked {READINESS_CHECKED_ON}.</p>
      </section>

      <section aria-labelledby="audit-h" className="space-y-3">
        <h2 id="audit-h">Self-audit before you interview</h2>
        <ul className="card space-y-1 !py-3">
          {SELF_AUDIT.map((item, n) => (
            <li key={item}>
              <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm">
                <input type="checkbox" checked={ticked.has(auditId(n))} onChange={() => toggleQualityCheck(auditId(n))} className="h-5 w-5 shrink-0 accent-[var(--accent)]" />
                {item}
              </label>
            </li>
          ))}
        </ul>
        <p className="muted text-sm" role="status">{audited} of {SELF_AUDIT.length} ticked. An unticked line is what to practise next. Saved in this browser only.</p>
      </section>

      <section aria-labelledby="ai-h" className="space-y-3">
        <h2 id="ai-h">Coding with AI assistants</h2>
        <p className="prose-width text-sm">Tools such as GitHub Copilot, Claude Code and Codex can draft code. You still give the context, review it, test it, check new dependencies and explain every line. Generated code is not automatically safe or correct.</p>
        <Flow steps={AI_STEPS} label="AI-assisted engineering workflow" />
        <h3 className="!text-base">Find the defect</h3>
        <p className="prose-width text-sm">Each sample is JavaScript with a planted defect and tests that fail because of it. The tests run in your browser, in a background worker; nothing is sent or saved. Passing them shows only that these cases are handled.</p>
        {SEEDED_DEFECTS.map((d, n) => <DefectRunner key={d.id} defect={d} number={n + 1} />)}
      </section>
    </PathLayout>
  );
}
