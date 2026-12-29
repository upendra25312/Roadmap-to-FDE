import { Eye, FlaskConical, ListChecks, PauseCircle, Split, Wrench } from 'lucide-react';
import { Disclosure } from './ui/Primitives';

const STEPS = [
  { icon: Split, name: 'Sort by risk', line: 'Rules in code, not the model, decide what needs a person.' },
  { icon: Eye, name: 'Protect attention', line: 'Show the action, the evidence and the cost of being wrong.' },
  { icon: PauseCircle, name: 'Fail safe', line: 'No answer never means approve.' },
  { icon: ListChecks, name: 'Sample', line: 'Check some of what the rules let through.' },
  { icon: FlaskConical, name: 'Test', line: 'Check reviewers still catch errors, using safe test cases.' },
  { icon: Wrench, name: 'Act', line: 'Decide beforehand what result triggers a change.' },
];

export function HumanReview() {
  return (
    <section data-item-id="human-review" tabIndex={-1} aria-labelledby="review-h" className="scroll-mt-24 space-y-3">
      <h2 id="review-h">When human review stops working</h2>
      <p className="muted prose-width">A person who approves everything without reading is not a control. This is the guide’s view, not a standard.</p>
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
          <li><strong>Limits.</strong> Let rules act alone only on actions that are small and within a total limit per customer and period. Also cap the total across all customers per hour, so a bad prompt or a retry loop cannot run until the next check. Treat both limits as the loss you accept. Send anything hard to undo to a person, unless you have accepted losing it.</li>
          <li><strong>Staff time.</strong> Before launch, check that peak daily actions × share sent to a person × minutes per review fits the hours your reviewers have.</li>
          <li><strong>Attention.</strong> Limit how many one person reviews in a sitting, and make rejecting as easy as approving.</li>
          <li><strong>Safe default.</strong> Choose it for each action. It is usually to hold and tell someone, but holding a fraud block or a safety alert can cause harm.</li>
          <li><strong>Backed-up queue.</strong> Agree beforehand what happens: pause new work, use another route or add trained reviewers. Otherwise someone may add bulk approve.</li>
          <li><strong>Sampling.</strong> It finds bad rules. It does not recover money already lost.</li>
          <li><strong>Learning.</strong> Turn rejections and corrections into test cases, and fix the rule or prompt behind them.</li>
          <li><strong>Testing.</strong> Block test cases silently where the action would run, and test that block first. Tell the reviewer afterwards, and keep test cases out of business reports.</li>
          <li><strong>Measures.</strong> Known errors only cover mistakes you thought of, so also count real errors found later and good actions wrongly rejected. Measure across the whole queue, not person by person. Name who owns the result.</li>
          <li><strong>Fairness.</strong> Tell reviewers that tests exist. Use results to improve the system, not to blame people, and check whether staff or legal consultation is needed.</li>
          <li><strong>Reasons to look.</strong> Very fast approvals, almost no rejections, or a queue cleared just before a deadline. None proves a problem.</li>
        </ul>
        <p className="mt-3"><strong>Illustrative example, not a real deployment:</strong> an assistant drafts refunds. Small refunds within policy and a monthly limit per customer are paid by rule, within an hourly total for all customers, and sampled weekly. Others go to a team lead with the order history beside the draft, and stay unpaid until answered. A few drafts with a wrong amount are mixed in, and the payment step silently refuses them.</p>
      </Disclosure>
    </section>
  );
}
