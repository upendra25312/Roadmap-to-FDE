import { useEffect, useRef, useState } from 'react';
import { DownloadButton, PageHeader } from '../components/ui/Primitives';
import { BUDGET_DAYS, ROUNDS, type Fact } from '../data/exercise';
import { ENDINGS, ending, letter, newFacts, note, record, score, whenEachFits, type Turn } from '../lib/exercise';

const signed = (n: number) => (n > 0 ? `+${n}` : `${n}`);

export default function ExercisePage() {
  // Facts are drawn on the click, so the prerendered page and the first render match.
  const [facts, setFacts] = useState<Fact[] | null>(null);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [looked, setLooked] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);

  const index = turns.length;
  const done = index === ROUNDS.length;

  useEffect(() => {
    if (facts) heading.current?.focus();
  }, [facts, index]);

  const start = () => {
    setFacts(newFacts());
    setTurns([]);
    setLooked(false);
    setPicked(null);
  };

  const next = () => {
    if (picked === null) return;
    setTurns([...turns, { pick: picked, looked }]);
    setLooked(false);
    setPicked(null);
  };

  const header = (
    <>
      <PageHeader
        eyebrow="Decision exercise"
        title="You are the FDE"
        lead="A support team searches several places to answer each customer question. Get from a request to something the team can run."
      />
      <p className="card prose-width text-sm"><strong>This is an invented engagement.</strong> Every person, message, number and result is made up. The points show direction and are not estimates for real work.</p>
    </>
  );

  if (!facts) {
    return (
      <div className="space-y-6">
        {header}
        <ul className="muted prose-width list-disc space-y-1 pl-5">
          <li>{ROUNDS.length} decisions, each with one hidden fact that changes from game to game.</li>
          <li>Investigating shows you the fact and costs days. You have {BUDGET_DAYS} working days, not enough to check everything safely.</li>
          <li>Serious mistakes are permanent.</li>
          <li>Leaving this page ends the game.</li>
        </ul>
        <button type="button" className="btn btn-primary" onClick={start}>Start</button>
      </div>
    );
  }

  // Includes the choice just made, so the totals move as soon as you choose.
  const current = picked === null ? turns : [...turns, { pick: picked, looked }];
  const totals = score(facts, current);
  const daysUsed = totals.days + (looked && picked === null && !done ? ROUNDS[index].investigate.days : 0);

  if (done) {
    const [headline, message] = ENDINGS[ending(facts, turns)];
    return (
      <div className="space-y-6">
        {header}
        <section className="card space-y-3" aria-labelledby="ending-title">
          <h2 id="ending-title" ref={heading} tabIndex={-1} className="scroll-mt-24">{headline}</h2>
          <p>{message}</p>
          <p className="muted text-sm">Days: {daysUsed} of {BUDGET_DAYS}. Trust: {totals.trust} (started at 5).</p>
          <div className="grid gap-2 sm:max-w-md sm:grid-cols-2">
            <DownloadButton filename="you-are-the-fde.pdf" pdfTitle="Decision record: You are the FDE" content={record(facts, turns)} pdfOptions={{ fill: true, footerNote: 'Invented engagement | Upendra Kumar | fde.upendrakumar.com' }} label="Download record (PDF)" />
            <button type="button" className="btn btn-secondary btn-sm" onClick={start}>Play again with a different customer</button>
          </div>
        </section>
        <h2>What was behind each decision</h2>
        <ol className="space-y-3">
          {ROUNDS.map((round, i) => (
            <li key={round.name} className="card space-y-2 text-sm">
              <h3>{i + 1}. {round.name}</h3>
              <p><strong>This customer:</strong> {round.facts[facts[i]]}</p>
              <p><strong>You chose {letter(turns[i].pick)}</strong>{turns[i].looked ? ' after checking' : ' without checking'}. {round.choices[turns[i].pick].outcomes[facts[i]].text}</p>
              <p className="muted">{whenEachFits(round)}</p>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  const round = ROUNDS[index];
  const extra = note(index, facts, turns);
  const outcome = picked === null ? null : round.choices[picked].outcomes[facts[index]];

  return (
    <div className="space-y-6">
      {header}
      <p className="text-sm font-semibold">Days used: {daysUsed} of {BUDGET_DAYS} · Trust: {totals.trust}</p>
      <section className="card space-y-4" aria-labelledby="round-title">
        <h2 id="round-title" ref={heading} tabIndex={-1} className="scroll-mt-24">Round {index + 1} of {ROUNDS.length}: {round.name}</h2>
        {extra && <p className="muted text-sm">{extra}</p>}
        <p className="prose-width"><strong>{round.speaker}:</strong> “{round.message}”</p>

        {looked ? (
          <p role="status" className="prose-width rounded-lg border border-[var(--accent)] p-3 text-sm"><strong>You find:</strong> {round.facts[facts[index]]}</p>
        ) : picked === null && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setLooked(true)}>
            Investigate: {round.investigate.action} ({round.investigate.days} {round.investigate.days === 1 ? 'day' : 'days'})
          </button>
        )}

        <ul className="space-y-2" aria-label="Choices">
          {round.choices.map((choice, i) => (
            <li key={choice.text}>
              <button
                type="button"
                className={`btn btn-secondary w-full !justify-start text-left ${picked === i ? '!border-[var(--accent)] !bg-[var(--accent-soft)]' : ''}`}
                aria-pressed={picked === i}
                disabled={picked !== null && picked !== i}
                onClick={() => setPicked(i)}
              >
                <span className="flex-1">{letter(i)}. {choice.text}</span>
                <span className="muted shrink-0 text-xs">{choice.days} days</span>
              </button>
            </li>
          ))}
        </ul>

        <div aria-live="polite">
          {outcome && <p className="prose-width">{outcome.text} <span className="muted text-sm">Trust {signed(outcome.trust)}.</span></p>}
        </div>
        {outcome && (
          <button type="button" className="btn btn-primary" onClick={next}>
            {index + 1 === ROUNDS.length ? 'See how it ended' : 'Next round'}
          </button>
        )}
      </section>
    </div>
  );
}
