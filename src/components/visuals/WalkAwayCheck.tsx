import { useState } from 'react';
import { WALK_SIGNALS } from '../../data/visuals';
import { Visual } from './parts';

export function WalkAwayCheck() {
  const [on, setOn] = useState<string[]>([]);
  const found = WALK_SIGNALS.filter((s) => on.includes(s.id));

  return (
    <Visual id="walk-away" title="Should you walk away?" why="Saying no early is cheaper than a pilot nobody can use. Set your own threshold for “too small”.">
      <fieldset>
        <legend className="font-semibold">What is true of this engagement?</legend>
        {WALK_SIGNALS.map((signal) => (
          <label key={signal.id} className="flex min-h-11 cursor-pointer items-center gap-3">
            <input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={on.includes(signal.id)} onChange={() => setOn(on.includes(signal.id) ? on.filter((x) => x !== signal.id) : [...on, signal.id])} />
            {signal.label}
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" data-testid="walk-verdict" className={`rounded-lg border-2 p-3 ${found.length ? 'border-[var(--status-risk)]' : 'border-[var(--status-info)]'}`}>
        {found.length
          ? <p><strong>Walk away, for now.</strong> Come back if you can {found.map((s) => s.fix).join(', and ')}.</p>
          : <p><strong>No walk-away signal ticked.</strong> That is not a yes: still agree the outcome and its owner.</p>}
      </div>
    </Visual>
  );
}
