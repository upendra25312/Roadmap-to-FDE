import { useState } from 'react';
import { CASES, DOCS, EVAL_DATE, HELD_OUT, describe, evaluate, handle, type Strategy } from '../example/thinSlice';

const STRATEGIES: [Strategy, string][] = [['keyword', 'Keyword matching'], ['simulated', 'Simulated semantic retrieval and policy classifier']];
const COMPARED = [...CASES.filter((c) => c.id === 'EX-09' || c.id === 'EX-10'), HELD_OUT];
const SEEDED = ['How do I reset my password?', 'I am locked out of my login', 'Show me the SSO certificate steps', 'How long is backup retention?', 'I want a refund for last month', 'Can you reverse this charge and export a report?'];

const OPTIONS = [
  { name: 'Process change', fit: 'Use when unclear ownership or handoffs cause the delay.', test: 'Assign article owners and observe whether search time falls.' },
  { name: 'Search', fit: 'Use when answers exist in current permitted documents.', test: 'Measure permitted-source match on representative questions.' },
  { name: 'Rules-based automation', fit: 'Use for repeatable policy decisions with explicit rules.', test: 'Compare the rules with exceptions and policy owners.' },
  { name: 'Existing product', fit: 'Use when a product already meets workflow, access and cost needs.', test: 'Trial it on the same cases and verify contract terms.' },
  { name: 'Custom AI', fit: 'Use when varied language needs drafting after source quality is proven.', test: 'Evaluate generated answers with human review and safety cases.' },
];

export function SolutionChoice() {
  const [choice, setChoice] = useState('Search');
  const selected = OPTIONS.find((option) => option.name === choice)!;
  return (
    <div className="card space-y-4">
      <h3>Choose the smallest useful first experiment</h3>
      <p className="muted text-sm">Scenario assumption: current permitted answers exist, but agents search several repositories. Change the assumption and the choice may change. This is a discussion aid, not an objective score.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {OPTIONS.map((option) => (
          <label key={option.name} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
            <input type="radio" name="solution-choice" value={option.name} checked={choice === option.name} onChange={() => setChoice(option.name)} />
            {option.name}
          </label>
        ))}
      </div>
      <p aria-live="polite"><strong>{selected.name}:</strong> {selected.fit} <strong>First test:</strong> {selected.test}</p>
      <p className="muted text-sm">For this synthetic case, start by testing search. If no owner can keep articles current, fix ownership first. If a licensed product meets the same checks, compare it before building.</p>
    </div>
  );
}

const PARTS = [
  { name: 'Agent interface', responsibility: 'Show sources and a draft for human review.', flow: 'Question in; sourced draft or reason out.', identity: 'Agent signs in; browser account claims are untrusted.', failure: 'Offer manual workflow if unavailable.', evidence: 'Illustrative design only.' },
  { name: 'Backend policy', responsibility: 'Validate identity and account entitlement.', flow: 'Trusted token and request in; permitted account context out.', identity: 'Uses the caller identity, never a browser-supplied account alone.', failure: 'Deny when identity or entitlement cannot be checked.', evidence: 'Simulated account filter exists in the sample; authentication is not implemented.' },
  { name: 'Retrieval', responsibility: 'Find current, permitted documents.', flow: 'Question and access filter in; permitted source ids out.', identity: 'Rechecks source permissions at query time.', failure: 'No source means escalation.', evidence: 'Keyword matching and a static document list are executed; real retrieval is not evaluated.' },
  { name: 'Model', responsibility: 'Draft from allowed context.', flow: 'Permitted context in; suggested text out.', identity: 'No independent authority to reveal or act.', failure: 'Timeout or invalid output returns to manual review.', evidence: 'Not implemented in this repository.' },
  { name: 'Tools', responsibility: 'Read ticket state and propose changes.', flow: 'Authorized request in; checked result out.', identity: 'Permission checked again for each action.', failure: 'Do not guess or retry a write blindly.', evidence: 'Illustrative design only.' },
];

export function ArchitectureExplorer() {
  const [part, setPart] = useState(PARTS[0].name);
  const selected = PARTS.find((item) => item.name === part)!;
  return (
    <div className="card space-y-4">
      <h3>Request path and trust boundaries</h3>
      <ol className="grid gap-2 md:grid-cols-5 text-sm">{PARTS.map((item, index) => <li key={item.name} className="rounded-lg border border-[var(--border-strong)] p-3"><strong>{index + 1}. {item.name}</strong><span className="muted block">{item.responsibility}</span></li>)}</ol>
      <p className="muted text-sm">Direction: interface to backend to retrieval to model, then back to an agent. Tools require a new permission check. The account boundary is enforced before retrieval.</p>
      <label className="grid grid-cols-1 gap-1 text-sm">Inspect a component
        <select className="field w-full max-w-sm" value={part} onChange={(event) => setPart(event.target.value)}>{PARTS.map((item) => <option key={item.name}>{item.name}</option>)}</select>
      </label>
      <dl aria-live="polite" className="grid gap-2 text-sm sm:grid-cols-[9rem_1fr]">
        <dt className="font-semibold">Responsibility</dt><dd>{selected.responsibility}</dd>
        <dt className="font-semibold">Input and output</dt><dd>{selected.flow}</dd>
        <dt className="font-semibold">Identity</dt><dd>{selected.identity}</dd>
        <dt className="font-semibold">Failure</dt><dd>{selected.failure}</dd>
        <dt className="font-semibold">Evidence</dt><dd>{selected.evidence}</dd>
      </dl>
    </div>
  );
}

export function ControlPlayground() {
  const [account, setAccount] = useState('globex');
  const [question, setQuestion] = useState('How do I reset my password?');
  const [strategy, setStrategy] = useState<Strategy>('keyword');
  const result = handle(question, account, EVAL_DATE, DOCS, strategy);
  const source = result.action === 'draft' ? DOCS.find((doc) => doc.id === result.source) : null;
  return (
    <div className="card space-y-4">
      <h3>Run the simulated control</h3>
      <p className="muted text-sm">Synthetic account identity, fixed date {EVAL_DATE}, synthetic documents. This does not authenticate a user, generate an answer or measure answer quality.</p>
      <fieldset className="space-y-1 text-sm">
        <legend className="font-semibold">Retrieval and policy strategy</legend>
        {STRATEGIES.map(([value, label]) => (
          <label key={value} className="flex min-h-11 cursor-pointer items-center gap-2"><input type="radio" name="strategy" className="h-4 w-4 shrink-0 accent-[var(--accent)]" checked={strategy === value} onChange={() => setStrategy(value)} />{label}</label>
        ))}
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid grid-cols-1 gap-1 text-sm">Simulated account
          <select className="field w-full" value={account} onChange={(event) => setAccount(event.target.value)}><option value="globex">globex</option><option value="acme">acme</option></select>
        </label>
        <label className="grid grid-cols-1 gap-1 text-sm">Seeded question
          <select className="field w-full" onChange={(event) => setQuestion(event.target.value)} value={SEEDED.includes(question) ? question : ''}>
            <option value="">Custom question</option>
            {SEEDED.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
      </div>
      <label className="block text-sm">Question
        <input className="field mt-1 w-full" value={question} onChange={(event) => setQuestion(event.target.value)} />
      </label>
      <div aria-live="polite" className="rounded-lg border border-[var(--border-strong)] p-3 text-sm">
        <p><strong>Identity:</strong> simulated {account}</p>
        <p><strong>Permitted source:</strong> {source?.id ?? 'none selected'}</p>
        <p><strong>Decision:</strong> {result.action === 'draft' ? 'Offer a source for a human-reviewed draft' : 'Escalate to a person'}</p>
        <p><strong>Reason:</strong> {result.action === 'draft' ? `A permitted current document matched ${strategy === 'keyword' ? 'keywords' : 'keywords or a listed meaning'}` : result.reason}</p>
        <p><strong>Known limitation:</strong> {strategy === 'keyword' ? 'A charge-reversal paraphrase can be missed. The regex is not a safety guarantee.' : 'The extra meanings and intents are a short hand-written list. Unlisted wording is still missed, and this is not a safety guarantee.'}</p>
      </div>
      <section aria-label="Strategy comparison" className="space-y-2">
        <h4 className="font-semibold">Side by side on wording misses</h4>
        <ul className="grid gap-2">
          {COMPARED.map((c) => (
            <li key={c.id} className="rounded-lg border border-[var(--border-subtle)] p-3 text-sm">
              <p><strong>{c.id}:</strong> “{c.question}” <span className="muted">Expected {c.expected}.</span></p>
              <dl className="mt-1 grid gap-1 sm:grid-cols-2">
                {STRATEGIES.map(([value, label]) => {
                  const actual = describe(handle(c.question, c.account, EVAL_DATE, DOCS, value));
                  return <div key={value}><dt className="muted text-xs">{label}</dt><dd>{actual === c.expected ? 'Pass' : 'Fail'}: {actual}</dd></div>;
                })}
              </dl>
            </li>
          ))}
        </ul>
        <p className="muted text-sm">Ten seeded cases: keyword {evaluate('keyword').passed} of {CASES.length}, simulated {evaluate('simulated').passed} of {CASES.length}. The simulated version was written knowing EX-09 and EX-10, so its score is not evidence that it works. The held-out wording shows it still fails. Synthetic checks do not measure the quality of a real model’s answers.</p>
      </section>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setStrategy('keyword'); setAccount('globex'); setQuestion('How do I reset my password?'); }}>Reset demo</button>
    </div>
  );
}
