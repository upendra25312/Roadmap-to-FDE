// Run by hand, not in the build: other sites go down and some refuse scripts.
import { readFileSync } from 'node:fs';

const links = readFileSync(new URL('../tests/e2e/link-allowlist.txt', import.meta.url), 'utf8').split(/\r?\n/).filter((l) => l.startsWith('https://'));
let dead = 0;
for (const url of links) {
  try {
    const { status } = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (status === 404 || status === 410) { dead += 1; console.log(`DEAD ${status} ${url}`); }
    else if (status >= 400) console.log(`unchecked ${status} ${url}`);
  } catch (error) {
    console.log(`unchecked (${error.name}) ${url}`);
  }
}
console.log(`${links.length} links, ${dead} dead.`);
process.exit(dead ? 1 : 0);
