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

export type ReleaseStatus = 'GA' | 'Preview' | 'GA / Preview' | 'Verify Docs';

export type RolloutTier = 'Week-1 Core' | 'Enterprise Scale-Out';

/** Optional release metadata shared by tools and Azure services. */
export interface ReleaseInfo {
  releaseStatus?: ReleaseStatus;
  featureStatuses?: Array<{ capability: string; status: 'GA' | 'Preview' | 'Verify' }>;
  statusNote?: string;
  legacyNames?: string[];
  learnUrl?: string;
}

export interface AzureService extends ReleaseInfo {
  name: string;
  detail: string;
  iqWorkload?: 'Foundry IQ' | 'Fabric IQ' | 'Work IQ' | 'Web IQ';
  rolloutTier?: RolloutTier;
  verifyPricingOrTerms?: boolean;
}

export interface AzureStageContent {
  core: AzureService[];
  scaleOut: AzureService[];
  replaces: string;
  playbooks: Array<{ title: string; items: string[]; tone?: 'warn' }>;
}

export interface AzureGotcha {
  id: string;
  title: string;
  impact: string;
  mitigation: string;
  status?: 'GA' | 'Preview' | 'Architecture' | 'Verify';
}

export interface PracticeLink {
  title: string;
  type: 'Interactive Lab' | 'Applied Skill' | 'Playlist' | 'Learning Path' | 'Certification' | 'Video' | 'Pro Badge' | 'Guide' | 'Partner Badge';
  level: 'Beginner' | 'Intermediate' | 'Expert' | 'All Roles';
  durationOrFormat: string;
  valueNote: string;
  url?: string;
  searchHintOnAsn?: string;
  examUpdateNote?: string;
}

export interface ToolItem extends ReleaseInfo {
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
  kind: 'stage' | 'tool' | 'trap' | 'template' | 'case-study' | 'owasp' | 'azure';
  title: string;
  subtitle: string;
  keywords: string;
  route: string;
  stageId?: StageId;
  tab?: StageTabId;
  /** Exact queries that should rank this first, e.g. "SK" or "AOAI". */
  aliases?: string[];
  /** Set when the result only exists under the Azure Enterprise lens. */
  lens?: 'azure';
}
