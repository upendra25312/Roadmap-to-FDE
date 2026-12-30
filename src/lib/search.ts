import type { SearchDocument } from '../types/roadmap';
import { STAGES, stagePath } from '../data/stages';
import { PAGES } from '../routes/meta';
import { TOOLS } from '../data/tools';
import { TEMPLATES } from '../data/templates';
import { FAILURE_CASE_STUDIES } from '../data/failures';
import { OWASP_2026_ITEMS } from '../data/governance';
import { ECOSYSTEMS } from '../data/ecosystems';
import { LENSES } from '../data/lenses';
import { AZURE_GOTCHAS, FRONTIER_BADGE, PRACTICE_LINKS, PURVIEW_PATH, STAGE_AZURE } from '../data/azure';
import { PRESALES_ARTIFACTS } from '../data/presales';
import { COMPETENCIES, PATHWAYS, ROLES } from '../data/path/model';
import { CREDENTIALS, INTERVIEWS, PROJECTS } from '../data/path/evidence';
import { PRACTICE_ECOSYSTEMS, PRACTICE_PLAYBOOK_TEMPLATES, SERVICE_PORTFOLIO } from '../data/practice';

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const stage of STAGES) {
    docs.push({
      id: `stage-${stage.id}`,
      kind: 'stage',
      title: `Stage ${stage.number}: ${stage.name}`,
      subtitle: stage.summary,
      // The id keeps the old stage names ("hear", "ship") findable.
      keywords: `${stage.id} ${stage.why} ${stage.coreSkills.join(' ')} ${stage.actions.map((a) => a.title).join(' ')}`,
      route: stagePath(stage.id),
    });

    for (const trap of stage.traps) {
      docs.push({
        id: `trap-${trap.id}`,
        kind: 'trap',
        title: trap.trap,
        subtitle: `${stage.name} mistake → ${trap.doInstead}`,
        keywords: `${trap.consequence} ${stage.name}`,
        route: stagePath(stage.id),
        hash: 'mistakes',
      });
    }
  }

  for (const page of PAGES) {
    if (page.path.startsWith('/roadmap/') && page.path !== '/roadmap/') continue;
    docs.push({ id: `page-${page.path}`, kind: 'page', title: page.title, subtitle: page.description, keywords: '', route: page.path });
  }

  for (const tool of TOOLS) {
    docs.push({
      id: `tool-${tool.id}`,
      kind: 'tool',
      title: `${tool.general.name} / ${tool.azure.name}`,
      subtitle: tool.capability,
      keywords: `${tool.difference} ${tool.when} ${tool.stageIds.join(' ')} ${tool.legacyNames?.join(' ') ?? ''}`,
      route: '/resources/tools/',
    });
  }

  for (const tpl of TEMPLATES) {
    docs.push({
      id: `tpl-${tpl.id}`,
      kind: 'template',
      title: tpl.filename,
      subtitle: tpl.title,
      keywords: `${tpl.summary} ${tpl.stageIds.join(' ')}`,
      route: '/resources/templates/',
    });
  }

  for (const artifact of PRESALES_ARTIFACTS) {
    docs.push({
      id: `presales-${artifact.id}`,
      kind: 'page',
      title: artifact.title,
      subtitle: `Optional Pre-sales Toolkit: ${artifact.decision}`,
      keywords: `${artifact.reviewer} ${artifact.stageId} ${artifact.good.join(' ')}`,
      route: '/resources/presales/',
      hash: artifact.id,
    });
  }

  for (const cs of FAILURE_CASE_STUDIES) {
    docs.push({
      id: `cs-${cs.id}`,
      kind: 'case-study',
      title: cs.title,
      subtitle: cs.subtitle,
      keywords: `${cs.whatHappened} ${cs.rootCause} ${cs.keyTakeaways.join(' ')}`,
      route: '/resources/lessons/',
    });
  }

  for (const item of OWASP_2026_ITEMS) {
    docs.push({
      id: `owasp-${item.code}`,
      kind: 'owasp',
      title: `${item.code}: ${item.name}`,
      subtitle: item.mitigation,
      keywords: `${item.azureControl} OWASP 2026 security`,
      route: '/resources/governance/',
    });
  }

  const path = (id: string, title: string, subtitle: string, route: string, keywords = '') =>
    docs.push({ id, kind: 'path', title, subtitle, keywords, route });
  for (const c of COMPETENCIES) path(`comp-${c.id}`, c.name, `Competency · ${c.stage}`, '/path/assess/', c.description);
  for (const p of PATHWAYS) path(`path-${p.id}`, p.name, 'Pathway', '/path/', p.focus);
  for (const r of ROLES) path(`role-${r.id}`, r.name, 'Move to FDE from this role', '/path/roles/', r.coding);
  for (const p of PROJECTS) path(p.id, `${p.id} ${p.title}`, 'Project', '/path/projects/', p.problem);
  path('break-in', 'Break into FDE: 90-day or 6-month plan', 'Weekly pace and starting points', '/path/break-in/', 'career ramp 30 60 90 transition');
  path('interview-rounds', 'Interview rounds and self-audit', 'Interview practice', '/path/interviews/', 'decomposition timed build role-play system design red flags');
  for (const i of INTERVIEWS) path(`interview-${i.id}`, `${i.topic} practice`, 'Interview practice', '/path/interviews/', i.scenario);
  for (const c of CREDENTIALS) path(`cred-${c.id}`, c.title, `Certification · ${c.issuer}`, '/path/credentials/', c.type);

  for (const [id, title, route, keywords] of [
    ['lifecycle', 'Walk the five stages', '/roadmap/', 'backward gate re-scope walk away exit criterion feedback loop'],
    ['progress', 'Roadmap at a glance', '/roadmap/', 'progress tracker build it checkpoint hours'],
    ['shelves', 'Locked library shelves', '/roadmap/build/', 'permission aware retrieval ACL sales HR leak'],
    ['agent-or-script', 'Script or agent?', '/roadmap/prototype/', 'deterministic cost latency approval queue audit log MCP'],
    ['retries', 'Retries and tenant boundaries', '/roadmap/build/', 'idempotency duplicate conflict multi-tenant isolation'],
    ['boundary', 'Where the data goes', '/roadmap/launch/', 'CISO provider API customer cloud self-hosted VPC data residency'],
    ['walk-away', 'Should you walk away?', '/roadmap/discover/', 'champion political contract value qualification'],
  ]) docs.push({ id, kind: 'path', title, subtitle: 'Interactive visual', keywords, route, hash: id });

  return [...docs, ...azureDocs(), ...cloudDocs()];
}

/** Extra shorthands per Azure service or topic, matched as whole queries. */
const SHORTHANDS: Record<string, string[]> = {
  'Microsoft Foundry (ai.azure.com)': ['Azure AI Foundry', 'AOAI', 'RBAC', 'GUID'],
  'Microsoft Entra Agent ID sponsor': ['Entra Agent ID'],
  'Azure AI Landing Zones': ['Private DNS'],
  'Model Router': ['Model Router', 'PTU'],
  'Foundry IQ (Azure AI Search)': ['Azure AI Search', 'Foundry IQ'],
  'Azure AI Gateway': ['APIM'],
  'Microsoft Agent Framework 1.0': ['Semantic Kernel', 'AutoGen', 'SK', 'FIDES'],
  'Azure Content Understanding': ['Content Understanding'],
  'Microsoft Agent 365': ['Agent 365'],
};

function azureDocs(): SearchDocument[] {
  const docs: SearchDocument[] = [];
  const seen = new Set<string>();
  const add = (doc: Omit<SearchDocument, 'kind' | 'lens' | 'keywords'> & { keywords?: string }) =>
    docs.push({ ...doc, kind: 'azure', lens: 'azure', keywords: `${doc.keywords ?? ''} ${doc.aliases?.join(' ') ?? ''}` });

  for (const stage of STAGES) {
    const content = STAGE_AZURE[stage.id];
    const at = { route: stagePath(stage.id), hash: 'tools' };
    for (const service of [...content.core, ...content.scaleOut]) {
      if (seen.has(service.name)) continue;
      seen.add(service.name);
      add({ ...at, id: `az-${stage.id}-${service.name}`, title: service.name, subtitle: `Azure · Stage ${stage.name}`, keywords: `${service.legacyNames?.join(' ') ?? ''} ${service.detail}`, aliases: SHORTHANDS[service.name] });
    }
    for (const link of PRACTICE_LINKS[stage.id]) {
      add({ ...at, id: `az-practice-${link.title}`, title: link.title, subtitle: `Practice & Validate · Stage ${stage.name}`, keywords: `${link.type} ${link.valueNote} AI Skills Navigator ${link.type === 'Applied Skill' ? 'Applied Skills' : ''} ${link.durationOrFormat}` });
    }
    for (const book of content.playbooks) {
      add({ ...at, id: `az-book-${stage.id}-${book.title}`, title: book.title, subtitle: `Azure playbook · Stage ${stage.name}`, keywords: book.items.join(' '), aliases: stage.id === 'build' && book.title === '3-plane identity' ? ['OBO', 'Azure AD', 'Azure Active Directory'] : stage.id === 'build' && book.title === 'Transactional tool safety' ? ['Idempotency'] : undefined });
    }
  }

  add({ id: 'azure-diagram', route: '/roadmap/', title: 'Step-by-step roadmap diagram', subtitle: 'Azure · five steps with topics and tools', keywords: 'step roadmap diagram Agent Framework Foundry IQ Agent 365', aliases: ['step roadmap', 'diagram'] });
  add({ id: 'azure-gotchas', route: '/resources/tools/', title: 'Azure Enterprise Gotchas', subtitle: 'What Azure still does not do for you', keywords: AZURE_GOTCHAS.map((g) => `${g.title} ${g.impact} ${g.mitigation}`).join(' ') + ' resync private endpoint enable_sensitive_data', aliases: ['Spotlighting', 'resync', 'No trace data found', 'Global Standard', 'enable_sensitive_data', 'private endpoint', 'Data Zone'] });
  add({ id: 'human-review', route: '/resources/governance/', title: 'When human review stops working', subtitle: 'Six steps for approval and oversight', keywords: 'human in the loop reviewer fatigue automation bias approval' });
  add({ id: 'who-delivers', route: '/resources/presales/', title: 'Vendor, partner or your own team?', subtitle: 'Who delivers and who owns it', keywords: 'vendor FDE service partner system integrator ownership' });
  add({ id: 'azure-raci', route: '/resources/governance/', title: 'Shared Responsibility (RACI)', subtitle: 'Azure governance mapping', keywords: 'MXC secretless identity', aliases: ['RACI', 'MXC'] });
  add({ id: 'azure-certs', route: '/resources/tools/', title: 'Certifications and labs progression', subtitle: 'AI-901, AB-731, AI-103, AB-100', keywords: 'AI-102 AI-103 Applied Skills AI Skills Navigator', aliases: ['AI-102', 'Applied Skills', 'AI Skills Navigator'] });
  add({ id: 'azure-frontier', route: '/resources/tools/', title: FRONTIER_BADGE.title, subtitle: 'Partner badge, after the certification path', keywords: 'LevelUp Hypervelocity GH-300 GH-600' });
  add({ id: 'azure-purview-path', route: '/resources/governance/', title: PURVIEW_PATH.title, subtitle: 'Learning path for data-security teams', keywords: 'Purview DLP training' });
  add({ id: 'azure-finops', route: '/resources/calculator/', title: 'Tokenomics and FinOps Concepts', subtitle: 'Beside the Cost-per-Task calculator', keywords: 'Tokenomics FinOps playlist', aliases: ['Tokenomics', 'FinOps'] });
  return docs;
}

/** AWS, Google Cloud and open-source services. Choosing one switches to its examples. */
function cloudDocs(): SearchDocument[] {
  const docs: SearchDocument[] = [];
  for (const eco of [ECOSYSTEMS.aws, ECOSYSTEMS.gcp, ECOSYSTEMS.oss]) {
    const seen = new Set<string>();
    const label = LENSES.find((l) => l.lens === eco.id)!.label;
    for (const stage of STAGES) {
      for (const service of [...eco.stages[stage.id].core, ...eco.stages[stage.id].scaleOut]) {
        if (seen.has(service.name)) continue;
        seen.add(service.name);
        docs.push({ id: `${eco.id}-${stage.id}-${service.name}`, kind: 'cloud', lens: eco.id, title: service.name, subtitle: `${label} · Stage ${stage.name}`, keywords: `${label} ${service.legacyNames?.join(' ') ?? ''} ${service.detail}`, route: stagePath(stage.id), hash: 'tools', aliases: service.legacyNames });
      }
    }
  }

  for (const eco of PRACTICE_ECOSYSTEMS) {
    docs.push({
      id: `practice-eco-${eco.id}`,
      kind: 'page',
      title: `${eco.name} FDE ecosystem`,
      subtitle: eco.partnerMechanism,
      keywords: `${eco.modelSummary} ${eco.engineeringFocus} practice${eco.id === 'microsoft' ? ' Foundry Purview' : ''}`,
      route: '/practice/',
      hash: 'ecosystems',
    });
  }
  for (const svc of SERVICE_PORTFOLIO) {
    docs.push({
      id: `practice-${svc.id}`,
      kind: 'page',
      title: svc.name,
      subtitle: svc.buyer,
      keywords: `${svc.trigger} ${svc.deliverables} ${svc.commercial} practice GTM`,
      route: '/practice/',
      hash: 'gtm',
    });
  }
  for (const tpl of PRACTICE_PLAYBOOK_TEMPLATES) {
    docs.push({
      id: `practice-tpl-${tpl.id}`,
      kind: 'template',
      title: tpl.title,
      subtitle: tpl.summary,
      keywords: `${tpl.filename} practice playbook`,
      route: '/practice/',
      hash: 'commercial',
    });
  }

  return docs;
}

export function searchDocuments(docs: SearchDocument[], query: string): SearchDocument[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return docs.slice(0, 12);

  const tokens = trimmed.split(/\s+/).filter(Boolean);

  const scored = docs
    .map((doc) => {
      const titleLower = doc.title.toLowerCase();
      const subLower = doc.subtitle.toLowerCase();
      const kwLower = doc.keywords.toLowerCase();
      // An exact alias such as "SK" must beat every accidental substring match.
      let score = doc.aliases?.some((a) => a.toLowerCase() === trimmed) ? 100 : 0;

      for (const token of tokens) {
        if (titleLower.includes(token)) {
          score += titleLower.startsWith(token) ? 12 : 8;
        } else if (subLower.includes(token)) {
          score += 5;
        } else if (kwLower.includes(token)) {
          score += 2;
        } else {
          return null;
        }
      }

      return { doc, score };
    })
    .filter((item): item is { doc: SearchDocument; score: number } => item !== null)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, 14).map((s) => s.doc);
}
