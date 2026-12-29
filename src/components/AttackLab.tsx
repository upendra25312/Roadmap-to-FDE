import { useState } from 'react';
import { ATTACKS, CONTROLS, EFFECT_LABEL, verdict, type ControlId } from '../data/attackLab';

export function AttackLab() {
  const [attackId, setAttackId] = useState(ATTACKS[0].id);
  const [on, setOn] = useState<Set<ControlId>>(new Set(['prompt']));
  const attack = ATTACKS.find((a) => a.id === attackId)!;
  const result = verdict(attack, on);

  const toggle = (id: ControlId) => setOn((prev) => {
    const next = new Set(prev);
    if (!next.delete(id)) next.add(id);
    return next;
  });

  return (
    <section aria-labelledby="attack-h" className="space-y-3">
      <h2 id="attack-h">Try an attack</h2>
      <p className="muted prose-width text-sm">Pick an attack, switch controls on and off, and see which ones stop it in code. This is a teaching model with invented data: no model runs, and a real system needs its own tests.</p>
      <div className="card space-y-4 text-sm">
        <label className="grid grid-cols-1 gap-1">Attack
          <select className="field w-full" value={attackId} onChange={(e) => setAttackId(e.target.value)}>
            {ATTACKS.map((a) => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
        </label>
        <p>{attack.setup} <span className="muted">OWASP {attack.owasp.join(', ')}.</span></p>
        <p className="rounded-lg bg-[var(--bg-elevated)] p-3 font-mono text-xs">{attack.payload}</p>
        <fieldset>
          <legend className="font-semibold">Controls switched on</legend>
          {CONTROLS.map((c) => (
            <label key={c.id} className="flex min-h-11 cursor-pointer items-center gap-2">
              <input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={on.has(c.id)} onChange={() => toggle(c.id)} />
              {c.label}
            </label>
          ))}
        </fieldset>
        <div aria-live="polite" className="space-y-2 rounded-lg border border-[var(--border-strong)] p-3">
          <p data-testid="attack-verdict"><strong>Result:</strong> {EFFECT_LABEL[result]}</p>
          {on.size === 0 ? <p className="muted">No control is on.</p> : (
            <ul className="list-disc space-y-1 pl-5">
              {CONTROLS.filter((c) => on.has(c.id)).map((c) => <li key={c.id}><strong>{c.label}:</strong> {EFFECT_LABEL[attack.effects[c.id][0]].toLowerCase()}. <span className="muted">{attack.effects[c.id][1]}</span></li>)}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
