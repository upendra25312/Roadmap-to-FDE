import type { SearchDocument } from '../types/roadmap';
import { STAGES } from '../data/stages';
import { TOOLS } from '../data/tools';
import { TEMPLATES } from '../data/templates';
import { FAILURE_CASE_STUDIES } from '../data/failures';
import { OWASP_2026_ITEMS } from '../data/governance';
import { AZURE_GOTCHAS, FRONTIER_BADGE, PRACTICE_LINKS, PRO_BADGE, PURVIEW_PATH, STAGE_AZURE } from '../data/azure';

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const stage of STAGES) {
    docs.push({
      id: `stage-${stage.id}`,
      kind: 'stage',
      title: `Stage ${stage.number}: ${stage.name}`,
      subtitle: stage.tagline,
      keywords: `${stage.objective} ${stage.coreSkills.join(' ')} ${stage.fieldPlays.map((p) => p.title).join(' ')}`,
      route: '/',
      stageId: stage.id,
      tab: 'overview',
    });

    for (const trap of stage.traps) {
      docs.push({
        id: `trap-${trap.id}`,
        kind: 'trap',
        title: trap.trap,
        subtitle: `${stage.name} Trap → ${trap.doInstead}`,
        keywords: `${trap.consequence} ${stage.name}`,
        route: '/',
        stageId: stage.id,
        tab: 'traps',
      });
    }
  }

  for (const tool of TOOLS) {
    docs.push({
      id: `tool-${tool.id}`,
      kind: 'tool',
      title: `${tool.name} / ${tool.azureEquivalent}`,
      subtitle: `${tool.category} · ${tool.priority.replace('-', ' ')}`,
      keywords: `${tool.purpose} ${tool.stageIds.join(' ')} ${tool.starterLab} ${tool.azureStarterLab}`,
      route: '/tools',
    });
  }

  for (const tpl of TEMPLATES) {
    docs.push({
      id: `tpl-${tpl.id}`,
      kind: 'template',
      title: tpl.filename,
      subtitle: tpl.title,
      keywords: `${tpl.summary} ${tpl.stageIds.join(' ')}`,
      route: '/templates',
    });
  }

  for (const cs of FAILURE_CASE_STUDIES) {
    docs.push({
      id: `cs-${cs.id}`,
      kind: 'case-study',
      title: cs.title,
      subtitle: cs.subtitle,
      keywords: `${cs.whatHappened} ${cs.rootCause} ${cs.keyTakeaways.join(' ')}`,
      route: '/failures',
    });
  }

  for (const item of OWASP_2026_ITEMS) {
    docs.push({
      id: `owasp-${item.code}`,
      kind: 'owasp',
      title: `${item.code}: ${item.name}`,
      subtitle: item.mitigation,
      keywords: `${item.azureControl} OWASP 2026 security`,
      route: '/governance',
    });
  }

  return [...docs, ...azureDocs()];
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
    const at = { route: '/', stageId: stage.id, tab: 'overview' as const };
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

  add({ id: 'azure-gotchas', route: '/', title: 'Azure Enterprise Gotchas', subtitle: 'What Azure still does not do for you', keywords: AZURE_GOTCHAS.map((g) => `${g.title} ${g.impact} ${g.mitigation}`).join(' ') + ' resync private endpoint enable_sensitive_data', aliases: ['Spotlighting', 'resync', 'No trace data found', 'Global Standard', 'enable_sensitive_data', 'private endpoint', 'Data Zone'] });
  add({ id: 'azure-raci', route: '/governance', title: 'Shared Responsibility (RACI)', subtitle: 'Azure governance mapping', keywords: 'MXC secretless identity', aliases: ['RACI', 'MXC'] });
  add({ id: 'azure-certs', route: '/tools', title: 'Certifications and labs progression', subtitle: 'AI-901, AB-731, AI-103, AB-100', keywords: 'AI-102 AI-103 Applied Skills AI Skills Navigator', aliases: ['AI-102', 'Applied Skills', 'AI Skills Navigator'] });
  add({ id: 'azure-frontier', route: '/tools', title: FRONTIER_BADGE.title, subtitle: 'Partner badge, after the certification path', keywords: 'LevelUp Hypervelocity GH-300 GH-600' });
  add({ id: 'azure-purview-path', route: '/governance', title: PURVIEW_PATH.title, subtitle: 'Learning path for data-security teams', keywords: 'Purview DLP training' });
  add({ id: 'azure-probadge', route: '/', title: PRO_BADGE.title, subtitle: 'Shown in the self-check', keywords: 'Pro Badge GitHub Copilot', aliases: ['Pro Badge'] });
  add({ id: 'azure-finops', route: '/templates', title: 'Tokenomics and FinOps Concepts', subtitle: 'Beside the Cost-per-Task calculator', keywords: 'Tokenomics FinOps playlist', aliases: ['Tokenomics', 'FinOps'] });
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
