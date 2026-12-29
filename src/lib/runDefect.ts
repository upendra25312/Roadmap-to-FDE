import type { SeededDefect } from '../data/path/defects';

export interface TestResult { name: string; passed: boolean; message: string }

function assert(condition: unknown, message: string) {
  if (!condition) throw new Error(message);
}

/** Runs the reader's code against a defect's tests. Call it only inside the worker (or a test). */
export async function runDefect(code: string, defect: SeededDefect): Promise<TestResult[]> {
  const results: TestResult[] = [];
  for (const test of defect.tests) {
    try {
      // A fresh copy for every test, so state cannot leak between them.
      const fn: unknown = new Function(`"use strict";\n${code}\nreturn ${defect.entry};`)();
      await new Function('fn', 'assert', `return (async () => {\n${test.body}\n})();`)(fn, assert);
      results.push({ name: test.name, passed: true, message: '' });
    } catch (error) {
      results.push({ name: test.name, passed: false, message: error instanceof Error ? error.message : String(error) });
    }
  }
  return results;
}
