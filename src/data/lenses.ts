import type { StackLens } from '../types/roadmap';

/** `param` is the value of ?examples= in a shared link. */
export const LENSES: { lens: StackLens; label: string; param: string }[] = [
  { lens: 'vendor-neutral', label: 'General', param: 'general' },
  { lens: 'azure', label: 'Azure', param: 'azure' },
  { lens: 'aws', label: 'AWS', param: 'aws' },
  { lens: 'gcp', label: 'Google Cloud', param: 'gcp' },
  { lens: 'oss', label: 'Open source', param: 'oss' },
];
