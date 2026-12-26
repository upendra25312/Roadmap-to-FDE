import type { SearchDocument } from '../types/roadmap';
import { STAGES } from '../data/stages';
import { TOOLS } from '../data/tools';
import { TEMPLATES } from '../data/templates';
import { FAILURE_CASE_STUDIES } from '../data/failures';
import { OWASP_2026_ITEMS } from '../data/governance';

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
        subtitle: `${stage.name} Trap -> ${trap.doInstead}`,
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
      let score = 0;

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
