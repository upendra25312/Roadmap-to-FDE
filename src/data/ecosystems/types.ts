import type { AzureService, StackLens, StageId, ToolOption } from '../../types/roadmap';

export type EcosystemId = Exclude<StackLens, 'vendor-neutral'>;

export interface EcosystemStage {
  core: AzureService[];
  scaleOut: AzureService[];
  replaces: string;
}

export interface Ecosystem {
  id: EcosystemId;
  label: string;
  /** Said once above the examples. */
  note: string;
  stages: Record<StageId, EcosystemStage>;
  /** By tool id. A tool with no entry has no option specific to this ecosystem. */
  tools: Record<string, ToolOption & { difference: string }>;
  /** By governance node id. */
  governance: Record<string, string>;
  /** By OWASP code. */
  owasp: Record<string, string>;
}
