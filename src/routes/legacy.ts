import { STAGES } from '../data/stages';

const PAGE_ALIASES: Record<string, string> = {
  '/': '/',
  '/failures': '/resources/lessons/',
  '/governance': '/resources/governance/',
  '/tools': '/resources/tools/',
  '/templates': '/resources/templates/',
  '/market': '/resources/career/',
};
// Tools that were merged into another capability.
const MERGED_ITEMS: Record<string, string> = { 'tool-github-issues': 'tool-linear', 'tool-excalidraw': 'tool-mermaid', 'tool-claude-code': 'tool-cursor' };
const TAB_SECTIONS: Record<string, string> = { proof: 'deliverables', traps: 'mistakes', tools: 'tools', templates: 'templates' };

/** Maps a bookmarked "#/…" address from the old site to its new path, or null. */
export function legacyTarget(hash: string): string | null {
  if (!hash.startsWith('#/')) return null;
  const [path, query = ''] = hash.slice(1).split('?');
  const params = new URLSearchParams(query);
  const stage = STAGES.find((s) => s.id === params.get('stage'));
  if (stage) {
    const section = TAB_SECTIONS[params.get('tab') ?? ''];
    return `/roadmap/${stage.slug}/${section ? `#${section}` : ''}`;
  }
  const target = PAGE_ALIASES[path.length > 1 ? path.replace(/\/$/, '') : path] ?? '/';
  const old = params.get('item');
  if (!old) return target;
  const item = MERGED_ITEMS[old] ?? old;
  // The gotchas card moved from the home page to the tools page.
  const page = item === 'azure-gotchas' ? '/resources/tools/' : target;
  return `${page}?${new URLSearchParams({ item })}`;
}
