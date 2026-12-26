export type StageId = 'hear' | 'prototype' | 'build' | 'ship' | 'run';

export type StageTabId = 'overview' | 'proof' | 'traps' | 'tools' | 'templates';

export type StackLens = 'vendor-neutral' | 'azure';

export type ThemeMode = 'dark' | 'light';

export type ToolPriority = 'learn-first' | 'learn-next' | 'good-to-know';

export type ToolCategory =
  | 'Agents'
  | 'Retrieval'
  | 'Evals'
  | 'Security'
  | 'Delivery'
  | 'Observability'
  | 'Discovery'
  | 'Prototyping';

export type ActiveOverlay =
  | null
  | { type: 'stage'; stageId: StageId; tab: StageTabId }
  | { type: 'command' }
  | { type: 'diagnostic' }
  | { type: 'progress' }
  | { type: 'sources' };

export interface ProofOfWorkItem {
  id: string;
  title: string;
  summary: string;
  whatGoodLooksLike: string[];
}

export interface StageTrap {
  id: string;
  trap: string;
  doInstead: string;
  consequence: string;
}

export interface StarterLab {
  id: string;
  title: string;
  task: string;
  azureTask: string;
}

export interface FieldPlay {
  title: string;
  detail: string;
}

export interface StageData {
  id: StageId;
  number: string;
  name: string;
  tagline: string;
  objective: string;
  azureEnterpriseTip: string;
  expertUpgradeNote?: string;
  fieldPlays: FieldPlay[];
  proofOfWork: ProofOfWorkItem[];
  traps: StageTrap[];
  coreSkills: string[];
  starterLabs: StarterLab[];
}

export interface ToolItem {
  id: string;
  name: string;
  azureEquivalent: string;
  stageIds: StageId[];
  priority: ToolPriority;
  category: ToolCategory;
  purpose: string;
  starterLab: string;
  azureStarterLab: string;
}

export interface TemplateItem {
  id: string;
  filename: string;
  title: string;
  format: 'markdown' | 'json';
  stageIds: StageId[];
  summary: string;
  content: string;
}

export interface FailureCaseStudy {
  id: 'air-canada' | 'klarna';
  title: string;
  subtitle: string;
  dateLabel: string;
  whatHappened: string;
  rootCause: string;
  outcome: string;
  keyTakeaways: string[];
  citation: string;
  links: SourceLink[];
}

export interface FailureQuizQuestion {
  id: string;
  scenario: string;
  stageId: StageId;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GovernanceNode {
  id: string;
  title: string;
  role: 'probabilistic' | 'deterministic';
  summary: string;
  controls: string[];
  azureControls: string[];
}

export interface OwaspItem {
  code: string;
  name: string;
  mitigation: string;
  azureControl: string;
}

export interface CompensationBand {
  segment: string;
  tier: 'Junior (0–2 yrs)' | 'Mid (2–5 yrs)' | 'Senior (5+ yrs)';
  minLpa: number;
  maxLpa: number;
  notes: string;
}

export interface SourceCitation {
  id: string;
  category: 'Case Study' | 'Market Context' | 'Technical Standard' | 'Conceptual Inspiration';
  title: string;
  details: string;
  links: SourceLink[];
}

export interface SourceLink {
  label: string;
  url: string;
}

export interface AppStateV1 {
  version: 1;
  theme: ThemeMode;
  stackLens: StackLens;
  completedProofIds: string[];
  completedLabIds: string[];
  diagnosticScores: Record<StageId, number> | null;
}

export interface SearchDocument {
  id: string;
  kind: 'stage' | 'tool' | 'trap' | 'template' | 'case-study' | 'owasp';
  title: string;
  subtitle: string;
  keywords: string;
  route: string;
  stageId?: StageId;
  tab?: StageTabId;
}
