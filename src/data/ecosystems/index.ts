import type { StackLens } from '../../types/roadmap';
import { STAGE_AZURE, NAMING_NOTE } from '../azure';
import { GOVERNANCE_NODES, OWASP_2026_ITEMS } from '../governance';
import { TOOLS } from '../tools';
import { AWS } from './aws';
import { GCP } from './gcp';
import { OSS } from './oss';
import type { Ecosystem, EcosystemId } from './types';

export type { Ecosystem, EcosystemId } from './types';

const AZURE: Ecosystem = {
  id: 'azure',
  label: 'Azure',
  note: NAMING_NOTE,
  stages: STAGE_AZURE,
  tools: Object.fromEntries(TOOLS.map((t) => [t.id, { ...t.azure, difference: t.difference }])),
  governance: Object.fromEntries(GOVERNANCE_NODES.map((n) => [n.id, n.azure])),
  owasp: Object.fromEntries(OWASP_2026_ITEMS.map((i) => [i.code, i.azureControl])),
};

export const ECOSYSTEMS: Record<EcosystemId, Ecosystem> = { azure: AZURE, aws: AWS, gcp: GCP, oss: OSS };

export const ecosystemFor = (lens: StackLens): Ecosystem | null => (lens === 'vendor-neutral' ? null : ECOSYSTEMS[lens]);
