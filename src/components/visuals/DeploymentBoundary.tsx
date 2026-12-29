import { useState } from 'react';
import { BOUNDARIES } from '../../data/visuals';
import { Choice, Visual } from './parts';

export function DeploymentBoundary() {
  const [id, setId] = useState<(typeof BOUNDARIES)[number]['id']>('api');
  const option = BOUNDARIES.find((b) => b.id === id)!;
  const box = 'rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-center font-semibold';
  const model = <div className={`${box} !border-2 !border-[var(--accent)]`}>Model<span className="muted block text-xs font-normal">{option.host}</span></div>;

  return (
    <Visual id="boundary" title="Where the data goes" why="“No data leaves our network” can mean three designs. Embeddings, search indexes and logs are data too.">
      <Choice label="Deployment" value={id} onChange={setId} options={BOUNDARIES.map((b) => [b.id, b.name] as const)} />
      <div key={id} className="flash grid items-center gap-2 rounded-lg sm:grid-cols-[2fr_3rem_1fr]">
        <div className="space-y-2 rounded-lg border-2 border-dashed border-[var(--border-strong)] p-3">
          <p className="text-xs font-semibold">Customer’s boundary</p>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className={box}>App and data</div>
            <div className={box}>Index and logs</div>
          </div>
          {option.inside && <><div aria-hidden="true" className="flow-line" />{model}</>}
        </div>
        {!option.inside && <><div aria-hidden="true" className="flow-line" />{model}</>}
      </div>
      <p aria-live="polite" data-testid="crosses"><strong>What crosses:</strong> {option.crosses}</p>
      <dl className="grid gap-2 sm:grid-cols-2">
        {([['Model choice', option.quality], ['Latency', option.latency], ['Cost', option.cost], ['Operating effort', option.ops]] as const).map(([name, value]) => (
          <div key={name}><dt className="font-semibold">{name}</dt><dd className="muted">{value}</dd></div>
        ))}
      </dl>
    </Visual>
  );
}
