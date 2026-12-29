import { Eye, FlaskConical, ListChecks, PauseCircle, Split, Wrench } from 'lucide-react';
import { Disclosure } from './ui/Primitives';

const STEPS = [
  { icon: Split, name: 'Sort by risk', line: 'Rules in code, not the model, decide what needs a person.' },
  { icon: Eye, name: 'Protect attention', line: 'Show the action, the evidence and the cost of being wrong.' },
  { icon: PauseCircle, name: 'Fail safe', line: 'No answer never means approve.' },
  { icon: ListChecks, name: 'Sample', line: 'Check some of what rules allow, to catch bad rules early. It recovers no losses.' },
  { icon: FlaskConical, name: 'Test', line: 'Check reviewers still catch errors, using safe test cases.' },
  { icon: Wrench, name: 'Act', line: 'Decide beforehand what result triggers a change.' },
];

export function HumanReview() {
  return (
    <section data-item-id="human-review" tabIndex={-1} aria-labelledby="review-h" className="scroll-mt-24 space-y-3">
      <h2 id="review-h">When human review stops working</h2>
      <p className="muted prose-width">A person who approves everything without reading is not a control.</p>
      <ol aria-label="Six steps for human review" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map(({ icon: Glyph, name, line }, i) => (
          <li key={name} className="card flex gap-3 !p-3 text-sm">
            <span aria-hidden="true" className="tile-icon flex h-10 w-10 shrink-0 items-center justify-center">
              <Glyph className="h-5 w-5" />
            </span>
            <div>
              <h3 className="!text-base">{i + 1}. {name}</h3>
              <p className="muted">{line}</p>
            </div>
          </li>
        ))}
      </ol>
      <Disclosure title="Read more: limits, testing and an example">
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Limits.</strong> Rules act alone only on small actions, within a limit per customer and period and an hourly cap for everyone, sized to the loss you can accept. Stop retry loops with idempotency keys, so a repeated request does nothing; caps alone will not. Decide what a tripped cap does: hold or pause. Send anything hard to undo to a person, unless you have accepted losing it.</li>
          <li><strong>Staff time.</strong> Before launch, time reviews on real samples. Check peak-hour volume against the hours reviewers actually have free, not headcount.</li>
          <li><strong>Attention.</strong> Limit how many one person reviews in a sitting, and make rejecting as easy as approving.</li>
          <li><strong>Automation bias.</strong> Careful reviewers can still accept fluent, plausible errors, and checking the evidence can take nearly as long as the task. Before scaling, test that they catch subtle errors and save time. If not, name who can return to the manual process.</li>
          <li><strong>Safe default.</strong> Choose it for each action. It is usually to hold and tell someone, but holding a fraud block or a safety alert can cause harm.</li>
          <li><strong>Backed-up queue.</strong> Set a backlog limit and name who triggers the fallback: pause intake, use a manual route or add pre-trained backup staff. Ban bulk approve.</li>
          <li><strong>Learning.</strong> Look for patterns in rejections before changing rules or prompts, and run the full regression tests on every fix.</li>
          <li><strong>Testing.</strong> Run calibration in a separate test mode or queue that cannot execute live actions. Keep test records out of production ledgers and reports.</li>
          <li><strong>Measures.</strong> Count real errors found later and good actions wrongly rejected. Inspect the queue after very fast approvals, few rejections or a rush before deadlines. A named owner shares queue-wide results; individual patterns stay private, for coaching, not punishment.</li>
          <li><strong>Fairness.</strong> Tell reviewers that tests exist, and check HR and legal rules first.</li>
        </ul>
        <p className="mt-3"><strong>Illustrative example, not a real deployment:</strong> an assistant drafts refunds. Rules pay small ones, within a monthly customer limit and an hourly total, once per request ID; a tripped limit holds them. A sample is checked weekly. A team lead reviews the rest with the order history, and they stay unpaid until answered. Calibration runs in a test queue with no payment credentials.</p>
      </Disclosure>
    </section>
  );
}
