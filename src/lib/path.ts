/** Pure assessment and storage logic for "Your path". No scores, percentages or hiring odds. */
import { COMPETENCIES, ROLES, PATHWAYS, STAGE_ORDER, pathway, type CompetencyId, type Target } from '../data/path/model';
import { PROJECTS } from '../data/path/evidence';

export const PATH_KEY = 'fde_path_state_v1';

export interface PathState {
  version: 1;
  role: string;
  pathway: string;
  hours: number | null;
  ecosystem: string;
  /** A missing entry means "not assessed", which is not the same as 0. */
  ratings: Partial<Record<CompetencyId, number>>;
  evidence: Partial<Record<CompetencyId, number>>;
  done: string[];
}

export const emptyPath = (): PathState => ({ version: 1, role: '', pathway: 'application', hours: null, ecosystem: 'Any', ratings: {}, evidence: {}, done: [] });

export const ECOSYSTEMS = ['Any', 'Azure', 'AWS', 'Google Cloud', 'Databricks', 'NVIDIA', 'OpenAI', 'Anthropic (Claude)', 'Open source (CNCF)'];

export const CRITERION_IDS = new Set(PROJECTS.flatMap((p) => p.acceptance.map((_, i) => `${p.id}-${i + 1}`)));

export const validHours = (h: unknown): h is number => typeof h === 'number' && Number.isInteger(h) && h >= 1 && h <= 60;

function levels(value: unknown, max: number): Partial<Record<CompetencyId, number>> {
  const out: Partial<Record<CompetencyId, number>> = {};
  if (!value || typeof value !== 'object') return out;
  for (const { id } of COMPETENCIES) {
    const n = (value as Record<string, unknown>)[id];
    if (typeof n === 'number' && Number.isInteger(n) && n >= 0 && n <= max) out[id] = n;
  }
  return out;
}

/** Returns a usable state, or null when the value is not a version 1 state. Running it twice changes nothing. */
export function sanitize(value: unknown): PathState | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  if (v.version !== 1) return null;
  return {
    version: 1,
    role: ROLES.some((r) => r.id === v.role) ? (v.role as string) : '',
    pathway: PATHWAYS.some((p) => p.id === v.pathway) ? (v.pathway as string) : 'application',
    hours: validHours(v.hours) ? v.hours : null,
    ecosystem: ECOSYSTEMS.includes(v.ecosystem as string) ? (v.ecosystem as string) : 'Any',
    ratings: levels(v.ratings, 4),
    evidence: levels(v.evidence, 3),
    done: Array.isArray(v.done) ? [...new Set(v.done.filter((x): x is string => typeof x === 'string' && CRITERION_IDS.has(x)))] : [],
  };
}

/** Reads answers from either backup file: the “Your path” one, or “My progress”, which holds them under `path`. */
export function fromBackup(value: unknown): PathState | null {
  const v = value as { completedProofIds?: unknown; path?: unknown } | null;
  return sanitize(v?.completedProofIds ? v.path : v);
}

export type Readiness = 'not-assessed' | 'exploring' | 'developing' | 'evidence' | 'compare';

export const READINESS: Record<Readiness, { label: string; meaning: string }> = {
  'not-assessed': { label: 'Not assessed yet', meaning: 'Rate at least one competency to see where you stand.' },
  exploring: { label: 'Exploring', meaning: 'Some essential competencies are still not assessed.' },
  developing: { label: 'Developing', meaning: 'All essentials are assessed, and some are below the level this pathway needs.' },
  evidence: { label: 'Building evidence', meaning: 'You rate every essential at the needed level. Some have no documented work yet.' },
  compare: { label: 'Ready to compare with a job posting', meaning: 'Essentials are rated and documented. Now check each mandatory requirement of a specific posting.' },
};

export function assess(state: PathState) {
  const chosen = pathway(state.pathway);
  const rating = ([id]: Target) => state.ratings[id];
  const order = ([a]: Target, [b]: Target) =>
    STAGE_ORDER.indexOf(COMPETENCIES.find((x) => x.id === a)!.stage) - STAGE_ORDER.indexOf(COMPETENCIES.find((x) => x.id === b)!.stage);
  const below = (t: Target) => rating(t) !== undefined && rating(t)! < t[1];
  const all = [...chosen.essential, ...chosen.recommended];

  const essentialGaps = chosen.essential.filter(below).sort(order);
  const recommendedGaps = chosen.recommended.filter(below).sort(order);
  const unassessed = all.filter((t) => rating(t) === undefined).sort(order);
  const mandatoryOpen = chosen.essential.filter((t) => rating(t) === undefined || below(t)).sort(order);
  const strengths = COMPETENCIES.filter((x) => (state.ratings[x.id] ?? -1) >= 3).map((x) => x.id);
  const evidenceGaps = all.filter((t) => rating(t) !== undefined && !below(t) && (state.evidence[t[0]] ?? 0) < 2).map(([id]) => id);

  // Only assessed gaps are estimated; an unanswered question is not treated as zero.
  const gapHours = (gaps: Target[]) =>
    Math.round(gaps.reduce((sum, [id, target]) => sum + (COMPETENCIES.find((x) => x.id === id)!.hours * (target - state.ratings[id]!)) / 3, 0));
  const hours = gapHours([...essentialGaps, ...recommendedGaps]);
  const weeks = validHours(state.hours) && hours > 0 ? Math.ceil(hours / state.hours) : null;

  let readiness: Readiness = 'compare';
  if (all.every((t) => rating(t) === undefined)) readiness = 'not-assessed';
  else if (chosen.essential.some((t) => rating(t) === undefined)) readiness = 'exploring';
  else if (essentialGaps.length) readiness = 'developing';
  else if (chosen.essential.some(([id]) => (state.evidence[id] ?? 0) < 2)) readiness = 'evidence';

  return { chosen, strengths, essentialGaps, recommendedGaps, unassessed, mandatoryOpen, evidenceGaps, hours, weeks, readiness };
}
