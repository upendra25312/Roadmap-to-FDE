export type StageId = 'hear' | 'prototype' | 'build' | 'ship' | 'run';

export type StackLens = 'vendor-neutral' | 'azure' | 'aws' | 'gcp' | 'oss';

export type ThemeMode = 'dark' | 'light';

export type ToolPriority = 'learn-first' | 'learn-next' | 'good-to-know';

export interface ProofOfWorkItem {
  id: string;
  title: string;
  decision: string;
  evidence: string[];
  reviewer: string;
  changes: string;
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

export interface StageData {
  id: StageId;
  slug: string;
  number: string;
  name: string;
  summary: string;
  /** A few words for the roadmap diagram. */
  tagline: string;
  /** Companion essays on the portfolio site. */
  fieldStories?: Array<{ title: string; date: string; url: string; readTime?: string; note?: string }>;
  why: string;
  actions: Array<{ title: string; detail: string }>;
  proofOfWork: ProofOfWorkItem[];
  completion: string[];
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
  /** Stable page anchor: #gotcha-<anchor>. */
  anchor: string;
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

export type ToolLayer =
  | 'Developer tool'
  | 'Framework'
  | 'Database extension'
  | 'Workflow platform'
  | 'Open standard'
  | 'SDK'
  | 'Hosting platform'
  | 'Managed service'
  | 'Protocol'
  | 'Observability tool';

export interface ToolOption {
  name: string;
  layer: ToolLayer;
  docs: string;
}

export interface ToolItem extends ReleaseInfo {
  id: string;
  capability: string;
  general: ToolOption;
  azure: ToolOption;
  difference: string;
  when: string;
  stageIds: StageId[];
  priority: ToolPriority;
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
  id: 'air-canada' | 'klarna' | 'rite-aid';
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
  behaviour: 'Probabilistic' | 'Deterministic' | 'Mixed' | 'Human judgment';
  summary: string;
  controls: string[];
  azure: string;
}

export interface OwaspItem {
  code: string;
  name: string;
  mitigation: string;
  azureControl: string;
}

export interface SourceCitation {
  id: string;
  category: 'Case Study' | 'Market Context' | 'Technical Standard';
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
  /** Self-review ticks as "<stage>:<criterion>". Absent in older saves and backups. */
  qualityChecks?: string[];
  /** 60-second self-check answers as "<stage>-<question number>". Absent in older saves and backups. */
  selfCheckAnswers?: Record<string, boolean>;
}

export interface SearchDocument {
  id: string;
  kind: 'page' | 'stage' | 'tool' | 'trap' | 'template' | 'case-study' | 'owasp' | 'azure' | 'cloud' | 'path';
  title: string;
  subtitle: string;
  keywords: string;
  route: string;
  /** Section of the page to open, e.g. "mistakes". */
  hash?: string;
  /** Exact queries that should rank this first, e.g. "SK" or "AOAI". */
  aliases?: string[];
  /** Set when the result only exists with that ecosystem's examples shown. */
  lens?: Exclude<StackLens, 'vendor-neutral'>;
}
