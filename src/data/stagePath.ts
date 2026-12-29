import type { StageId } from '../types/roadmap';
import type { CompetencyId } from './path/model';

/** Which Your path projects and competencies practise each roadmap stage. */
export const STAGE_PRACTICE: Record<StageId, { projects: string[]; competencies: CompetencyId[] }> = {
  hear: { projects: ['P06'], competencies: ['discovery', 'outcomes'] },
  prototype: { projects: ['P02'], competencies: ['ai', 'evaluation'] },
  build: { projects: ['P03', 'P04'], competencies: ['apis', 'data', 'security', 'agents'] },
  ship: { projects: ['P02', 'P05'], competencies: ['deployment', 'evaluation'] },
  run: { projects: ['P05', 'P06'], competencies: ['reliability', 'adoption'] },
};
