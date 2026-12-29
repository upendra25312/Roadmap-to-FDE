import type { AzureService } from '../../types/roadmap';

/** A service whose release status the page we read did not state, so it is left for the reader to check. */
export const svc = (name: string, detail: string, learnUrl: string, legacyNames?: string[]): AzureService => ({ name, detail, learnUrl, legacyNames, releaseStatus: 'Verify Docs' });
