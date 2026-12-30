import { useEffect, useRef, useState } from 'react';
import type { SeededDefect } from '../data/path/defects';
import type { TestResult } from '../lib/runDefect';

const TIME_LIMIT_MS = 3000;
const LOAD_LIMIT_MS = 30000;

export function DefectRunner({ defect, number }: { defect: SeededDefect; number: number }) {
  const [code, setCode] = useState(defect.code);
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [status, setStatus] = useState('');
  const worker = useRef<Worker | null>(null);
  const timer = useRef(0);

  const stop = () => {
    window.clearTimeout(timer.current);
    worker.current?.terminate();
    worker.current = null;
  };
  useEffect(() => stop, []);

  const run = () => {
    stop();
    setResults(null);
    setStatus('Running tests…');
    const next = new Worker(new URL('../lib/defect.worker.ts', import.meta.url), { type: 'module' });
    worker.current = next;
    const finish = (message: string, list: TestResult[] | null) => {
      stop();
      setResults(list);
      setStatus(message);
    };
    next.onmessage = (event: MessageEvent<TestResult[] | 'ready'>) => {
      const data = event.data;
      if (data !== 'ready') return finish(`${data.filter((r) => r.passed).length} of ${data.length} tests pass.`, data);
      // Time the tests only, not the download of the worker.
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => finish(`Stopped after ${TIME_LIMIT_MS / 1000} seconds. Check for a loop that never ends.`, null), TIME_LIMIT_MS);
      next.postMessage({ id: defect.id, code });
    };
    next.onerror = () => finish('The tests could not run in this browser.', null);
    timer.current = window.setTimeout(() => finish('The tests could not load. Try again.', null), LOAD_LIMIT_MS);
  };

  const block = 'overflow-x-auto rounded-lg bg-[var(--bg-elevated)] p-3 text-xs';
  return (
    <div className="card space-y-3 text-sm" data-testid={`defect-${defect.id}`}>
      <p className="font-semibold">{number}. {defect.title}</p>
      <label className="block">
        <span className="muted text-xs">Edit the code, then run the tests</span>
        <textarea className="field mt-1 block w-full whitespace-pre font-mono !text-xs" rows={code.split('\n').length + 1} spellCheck={false} autoCapitalize="off" autoCorrect="off" wrap="off" aria-label={`${defect.title} code`} value={code} onChange={(e) => { setCode(e.target.value); setResults(null); setStatus(''); }} />
      </label>
      <noscript><p>Running the tests needs JavaScript. You can still review the code and the tests here.</p></noscript>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary btn-sm" onClick={run}>Run tests</button>
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => { stop(); setCode(defect.code); setResults(null); setStatus(''); }}>Reset code</button>
      </div>
      <p role="status" className="font-medium">{status}</p>
      <ul aria-label={`${defect.title} tests`} className="space-y-1.5">
        {defect.tests.map((test, i) => {
          const result = results?.[i];
          return (
            <li key={test.name}>
              <strong className={result ? (result.passed ? 'text-[var(--accent)]' : 'text-[var(--status-warn)]') : 'muted'}>{result ? (result.passed ? 'Pass' : 'Fail') : 'Not run'}:</strong> {test.name}
              {result && !result.passed && <span className="muted block break-words text-xs">{result.message}</span>}
            </li>
          );
        })}
      </ul>
      <details>
        <summary className="min-h-6 font-medium">Show the test code</summary>
        {defect.tests.map((test) => <pre key={test.name} className={`${block} mt-2`} tabIndex={0} aria-label={`Test: ${test.name}`}><code>{`// ${test.name}\n${test.body}`}</code></pre>)}
      </details>
      <details>
        <summary className="min-h-6 font-medium">Show the defect and one solution</summary>
        <p className="mt-2">{defect.defect}</p>
        <pre className={`${block} mt-2`} tabIndex={0} aria-label={`${defect.title} reference solution`}><code>{defect.solution}</code></pre>
      </details>
    </div>
  );
}
