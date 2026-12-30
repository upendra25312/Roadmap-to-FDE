import { SEEDED_DEFECTS } from '../data/path/defects';
import { runDefect } from './runDefect';

// The exercises need no network. Removing these stops an accidental request from edited or pasted code.
for (const name of ['fetch', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'importScripts', 'indexedDB', 'caches']) {
  Object.defineProperty(self, name, { value: undefined, configurable: false });
}

self.onmessage = async (event: MessageEvent<{ id: string; code: string }>) => {
  const defect = SEEDED_DEFECTS.find((d) => d.id === event.data.id);
  if (defect) self.postMessage(await runDefect(event.data.code, defect));
};
self.postMessage('ready');
