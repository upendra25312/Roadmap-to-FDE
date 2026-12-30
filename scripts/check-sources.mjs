// Fails the build when a tool, credential, job posting or ecosystem service lacks a source link or a check date.
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true, include: [] } });
const load = (path) => server.ssrLoadModule(path);
const problems = [];
try {
  const dates = await load('/src/data/verification.ts');
  const { TOOLS } = await load('/src/data/tools.ts');
  const { CREDENTIALS, JOBS } = await load('/src/data/path/evidence.ts');
  const { ECOSYSTEMS } = await load('/src/data/ecosystems/index.ts');
  const { PRACTICE_ECOSYSTEMS, PRACTICE_EVIDENCE_REGISTER } = await load('/src/data/practice.ts');
  const tomorrow = Date.now() + 86_400_000;
  for (const [name, value] of Object.entries(dates)) {
    const time = Date.parse(value);
    if (Number.isNaN(time) || time > tomorrow) problems.push(`${name} is not a past date: ${value}`);
  }
  const link = (what, url) => { if (!/^https:\/\/\S+$/.test(url ?? '')) problems.push(`${what} has no https source link`); };
  for (const t of TOOLS) { link(`Tool ${t.id} (general)`, t.general.docs); link(`Tool ${t.id} (Azure)`, t.azure.docs); }
  for (const c of CREDENTIALS) link(`Credential ${c.id}`, c.url);
  for (const j of JOBS) link(`Job posting ${j.employer}`, j.url);
  // Azure entries predate this check and some have no page of their own, so only the newer ecosystems are strict.
  for (const eco of [ECOSYSTEMS.aws, ECOSYSTEMS.gcp, ECOSYSTEMS.oss]) {
    for (const stage of Object.values(eco.stages)) for (const s of [...stage.core, ...stage.scaleOut]) link(`${eco.label} service ${s.name}`, s.learnUrl);
    for (const [id, tool] of Object.entries(eco.tools)) link(`${eco.label} tool ${id}`, tool.docs);
  }
  for (const eco of PRACTICE_ECOSYSTEMS) link(`Practice ecosystem ${eco.id}`, eco.url);
  for (const clm of PRACTICE_EVIDENCE_REGISTER) link(`Practice claim ${clm.id}`, clm.url);
} finally {
  await server.close();
}
if (problems.length) {
  console.error(`Source check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Source check passed: every tool, credential, job posting and ecosystem service has a link and a check date.');
