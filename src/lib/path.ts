/** Pure assessment and storage logic for "Your path". No scores, percentages or hiring odds. */
import { COMPETENCIES, ROLES, PATHWAYS, competency, need, pathway, type CompetencyId, type Target } from '../data/path/model';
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

const size = (value: unknown) => (value && typeof value === 'object' ? Object.keys(value).length : -1);

/**
 * Reads answers from either backup file: the “Your path” one, or “My progress”, which holds them under `path`.
 * Stricter than sanitize: a restore replaces saved answers, so a file with missing or impossible ratings is refused.
 */
export function fromBackup(value: unknown): PathState | null {
  const v = value as { completedProofIds?: unknown; path?: unknown } | null;
  const raw = (v?.completedProofIds ? v.path : v) as Partial<PathState> | null | undefined;
  const clean = sanitize(raw);
  if (!clean || !Array.isArray(raw!.done)) return null;
  return size(raw!.ratings) === size(clean.ratings) && size(raw!.evidence) === size(clean.evidence) ? clean : null;
}

export type Readiness = 'not-assessed' | 'exploring' | 'developing' | 'evidence' | 'compare';

export const READINESS: Record<Readiness, { label: string; meaning: string }> = {
  'not-assessed': { label: 'Not assessed yet', meaning: 'Rate at least one competency to see where you stand.' },
  exploring: { label: 'Exploring', meaning: 'Some essential competencies are still not assessed.' },
  developing: { label: 'Developing', meaning: 'Every essential is rated, and some are below the level this pathway needs.' },
  evidence: { label: 'Building evidence', meaning: 'You rate every essential at the level needed. Some have no artifact recorded yet.' },
  compare: { label: 'Ready to compare with a job posting', meaning: 'You have rated every essential at the level needed and recorded an artifact for each. This is your own record, not a check by this site or an employer.' },
};

export function assess(state: PathState) {
  const chosen = pathway(state.pathway);
  const rating = ([id]: Target) => state.ratings[id];
  // COMPETENCIES lists prerequisites first, so its order is the learning order.
  const position = (id: CompetencyId) => COMPETENCIES.findIndex((x) => x.id === id);
  const order = ([a]: Target, [b]: Target) => position(a) - position(b);
  const below = (t: Target) => rating(t) !== undefined && rating(t)! < t[1];
  const all = [...chosen.essential, ...chosen.recommended];

  const essentialGaps = chosen.essential.filter(below).sort(order);
  const recommendedGaps = chosen.recommended.filter(below).sort(order);
  const unassessed = all.filter((t) => rating(t) === undefined).sort(order);
  const mandatoryOpen = chosen.essential.filter((t) => rating(t) === undefined || below(t)).sort(order);
  const strengths = COMPETENCIES.filter((x) => (state.ratings[x.id] ?? -1) >= 3).map((x) => x.id);
  const evidenceGaps = all.filter((t) => rating(t) !== undefined && !below(t) && (state.evidence[t[0]] ?? 0) < 2).sort(order).map(([id]) => id);

  // Only assessed gaps are estimated; an unanswered question is not treated as zero.
  const gapHours = (gaps: Target[]) =>
    Math.round(gaps.reduce((sum, [id, target]) => sum + (competency(id).hours * (target - state.ratings[id]!)) / 3, 0));
  const hours = gapHours([...essentialGaps, ...recommendedGaps]);
  const weeks = validHours(state.hours) && hours > 0 ? Math.ceil(hours / state.hours) : null;

  let readiness: Readiness = 'compare';
  if (all.every((t) => rating(t) === undefined)) readiness = 'not-assessed';
  else if (chosen.essential.some((t) => rating(t) === undefined)) readiness = 'exploring';
  else if (essentialGaps.length) readiness = 'developing';
  else if (chosen.essential.some(([id]) => (state.evidence[id] ?? 0) < 2)) readiness = 'evidence';

  const count = (list: Target[]) => ({ rated: list.filter((t) => rating(t) !== undefined).length, total: list.length });

  return { chosen, relevant: count(all), essentials: count(chosen.essential), strengths, essentialGaps, recommendedGaps, unassessed, mandatoryOpen, evidenceGaps, hours, weeks, readiness };
}

export interface NextStep {
  kind: 'assess' | 'gap' | 'evidence' | 'compare';
  /** The competency to work on; none when comparing with a posting. */
  id?: CompetencyId;
  /** The competency this one unlocks, when it is a prerequisite rather than the gap itself. */
  unlocks?: CompetencyId;
  /** Prerequisites nobody has rated: worth checking, not confirmed weaknesses. */
  unrated: CompetencyId[];
  /** Every self-check in the matching project is already ticked. */
  projectDone: boolean;
}

/** One next step, by fixed rules: missing prerequisite, essential gap, rating, evidence, then a real posting. */
export function nextStep(state: PathState): NextStep {
  const { chosen, essentialGaps, evidenceGaps } = assess(state);
  // A prerequisite the pathway does not list still needs to be more than unknown territory.
  const missing = (id: CompetencyId): CompetencyId | undefined => {
    for (const p of competency(id).prerequisites) {
      const found = missing(p) ?? (state.ratings[p] !== undefined && state.ratings[p]! < (need(chosen, p).level || 1) ? p : undefined);
      if (found) return found;
    }
    return undefined;
  };
  const step = (kind: NextStep['kind'], id: CompetencyId, unlocks?: CompetencyId): NextStep => {
    const project = PROJECTS.find((p) => p.id === competency(id).project)!;
    return {
      kind, id, unlocks,
      unrated: kind === 'gap' ? competency(id).prerequisites.filter((p) => state.ratings[p] === undefined) : [],
      projectDone: project.acceptance.every((_, i) => state.done.includes(`${project.id}-${i + 1}`)),
    };
  };

  if (essentialGaps.length) {
    const [gap] = essentialGaps[0];
    const first = missing(gap);
    return first ? step('gap', first, gap) : step('gap', gap);
  }
  const unrated = COMPETENCIES.map((c) => c.id).filter((id) => chosen.essential.some(([e]) => e === id) && state.ratings[id] === undefined);
  if (unrated.length) {
    const expected = ROLES.find((r) => r.id === state.role)?.gaps.find((id) => unrated.includes(id));
    return step('assess', expected ?? unrated[0]);
  }
  const proof = evidenceGaps.find((id) => chosen.essential.some(([e]) => e === id));
  return proof ? step('evidence', proof) : { kind: 'compare', unrated: [], projectDone: false };
}
