import { ClipboardList, Code2, FlaskConical, GitPullRequest, Rocket, ScanSearch } from 'lucide-react';
import { Flow } from '../../components/Flow';
import { useItemFocus } from '../../hooks/useItemFocus';
import { INTERVIEWS, SEEDED_DEFECTS } from '../../data/path/evidence';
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
      <p className="muted text-sm">Rubric for every scenario: clarifies first, gives a working approach, names a trade-off, and says how to check it. This page does not run code.</p>

      <section aria-labelledby="ai-h" className="space-y-3">
        <h2 id="ai-h">Coding with AI assistants</h2>
        <p className="prose-width text-sm">Tools such as GitHub Copilot, Claude Code and Codex can draft code. You still give the context, review it, test it, check new dependencies and explain every line. Generated code is not automatically safe or correct.</p>
        <Flow steps={AI_STEPS} label="AI-assisted engineering workflow" />
        <h3 className="!text-base">Find the defect</h3>
        {SEEDED_DEFECTS.map((d, n) => (
          <div key={d.title} className="card space-y-2 text-sm">
            <p className="font-semibold">{n + 1}. {d.title}</p>
            <pre className="overflow-x-auto rounded-lg bg-[var(--bg-elevated)] p-3 text-xs" tabIndex={0} aria-label={`${d.title} code`}><code>{d.code}</code></pre>
            <details><summary className="min-h-6 font-medium">Show the defect</summary><p className="mt-2">{d.defect}</p></details>
          </div>
        ))}
      </section>
    </PathLayout>
  );
}
