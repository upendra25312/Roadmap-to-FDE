import { useState } from 'react';
import { DELIVERIES, RECEIPT_LABEL, replay } from '../../data/visuals';
import { Visual } from './parts';

export function RetrySequence() {
  const [step, setStep] = useState(0);
  const delivery = DELIVERIES[step];
  const { store, result } = replay(step);

  return (
    <Visual id="retries" title="Retries and tenant boundaries" why="Networks deliver twice. Key every action by customer and event, so a retry is harmless and customers stay apart.">
      <ol aria-label="Four deliveries" className="grid gap-2 sm:grid-cols-4">
        {DELIVERIES.map((d, i) => (
          <li key={d.title}>
            <button type="button" aria-current={step === i ? 'step' : undefined} className={`btn h-full w-full ${step === i ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setStep(i)}>{i + 1}. {d.title}</button>
          </li>
        ))}
      </ol>
      <div key={step} aria-live="polite" className="flash space-y-1 rounded-lg border border-[var(--border-strong)] p-3">
        <p className="font-mono text-xs">{delivery.tenant} · event {delivery.eventId} · “{delivery.payload}”</p>
        <p data-testid="receipt"><strong>{RECEIPT_LABEL[result]}.</strong> {delivery.lesson}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {['Customer A', 'Customer B'].map((tenant, i) => (
          <div key={tenant} className={`rounded-lg border p-3 ${i === 1 ? 'border-l-4 !border-l-[var(--accent)]' : ''} border-[var(--border-subtle)]`}>
            <h3>{tenant} records</h3>
            {store.some((r) => r.tenant === tenant)
              ? <ul className="font-mono text-xs">{store.filter((r) => r.tenant === tenant).map((r) => <li key={r.eventId}>{r.eventId}: {r.payload}</li>)}</ul>
              : <p className="muted">None yet.</p>}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <button type="button" className="btn btn-secondary btn-sm" aria-disabled={step === 0} onClick={() => setStep(Math.max(step - 1, 0))}>Previous</button>
        <button type="button" className="btn btn-secondary btn-sm" aria-disabled={step === DELIVERIES.length - 1} onClick={() => setStep(Math.min(step + 1, DELIVERIES.length - 1))}>Next step</button>
      </div>
    </Visual>
  );
}
