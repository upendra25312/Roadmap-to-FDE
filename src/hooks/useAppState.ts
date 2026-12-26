import { useCallback, useEffect, useState } from 'react';
import type { AppStateV1, StackLens, StageId, ThemeMode } from '../types/roadmap';

import { STAGES } from '../data/stages';

const STORAGE_KEY = 'fde_map_state_v1';

const VALID_STAGE_IDS: StageId[] = ['hear', 'prototype', 'build', 'ship', 'run'];

const DEFAULT_STATE: AppStateV1 = {
  version: 1,
  theme: 'dark',
  stackLens: 'vendor-neutral',
  completedProofIds: [],
  completedLabIds: [],
  diagnosticScores: null,
};

const PROOF_IDS = new Set(STAGES.flatMap((s) => s.proofOfWork.map((p) => p.id)));
const LAB_IDS = new Set(STAGES.flatMap((s) => s.starterLabs.map((l) => l.id)));

/** Keeps each known checkpoint once, so totals cannot exceed the number of checkpoints. */
function dropUnknownIds(state: AppStateV1): AppStateV1 {
  const keep = (ids: string[], known: Set<string>) => [...new Set(ids)].filter((id) => known.has(id));
  return {
    ...state,
    completedProofIds: keep(state.completedProofIds, PROOF_IDS),
    completedLabIds: keep(state.completedLabIds, LAB_IDS),
  };
}

function readInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }
  return 'dark';
}

function loadStoredState(): AppStateV1 {
  const fallback: AppStateV1 = { ...DEFAULT_STATE, theme: readInitialTheme() };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (!isValidAppState(parsed)) return fallback;
    return dropUnknownIds(parsed);
  } catch {
    return fallback;
  }
}

export function isValidAppState(value: unknown): value is AppStateV1 {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (obj.version !== 1) return false;
  if (obj.theme !== 'dark' && obj.theme !== 'light') return false;
  if (obj.stackLens !== 'vendor-neutral' && obj.stackLens !== 'azure') return false;
  if (!Array.isArray(obj.completedProofIds) || !obj.completedProofIds.every((x) => typeof x === 'string')) {
    return false;
  }
  if (!Array.isArray(obj.completedLabIds) || !obj.completedLabIds.every((x) => typeof x === 'string')) {
    return false;
  }
  if (obj.diagnosticScores !== null) {
    if (typeof obj.diagnosticScores !== 'object') return false;
    const scores = obj.diagnosticScores as Record<string, unknown>;
    for (const id of VALID_STAGE_IDS) {
      if (typeof scores[id] !== 'number' || Number.isNaN(scores[id])) return false;
    }
  }
  return true;
}

export function useAppState() {
  const [state, setState] = useState<AppStateV1>(() => loadStoredState());
  const [announcement, setAnnouncement] = useState<string>('');

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    document.documentElement.style.colorScheme = state.theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota / private mode failures safely
    }
  }, [state]);

  // Another tab saved: take its state, or this tab's next save would erase it.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setState(loadStoredState());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => {
      const next: ThemeMode = prev.theme === 'dark' ? 'light' : 'dark';
      announce(`Theme switched to ${next} mode`);
      return { ...prev, theme: next };
    });
  }, [announce]);

  const setStackLens = useCallback(
    (lens: StackLens) => {
      setState((prev) => {
        if (prev.stackLens === lens) return prev;
        announce(
          `Stack lens switched to ${lens === 'azure' ? 'Azure Enterprise' : 'Vendor-Neutral'}`
        );
        return { ...prev, stackLens: lens };
      });
    },
    [announce]
  );

  const toggleProofId = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.completedProofIds.includes(id);
        const completedProofIds = exists
          ? prev.completedProofIds.filter((item) => item !== id)
          : [...prev.completedProofIds, id];
        announce(exists ? 'Proof-of-work item unchecked' : 'Proof-of-work item completed');
        return { ...prev, completedProofIds };
      });
    },
    [announce]
  );

  const toggleLabId = useCallback(
    (id: string) => {
      setState((prev) => {
        const exists = prev.completedLabIds.includes(id);
        const completedLabIds = exists
          ? prev.completedLabIds.filter((item) => item !== id)
          : [...prev.completedLabIds, id];
        announce(exists ? 'Starter lab unchecked' : 'Starter lab completed');
        return { ...prev, completedLabIds };
      });
    },
    [announce]
  );

  const saveDiagnosticScores = useCallback(
    (scores: Record<StageId, number>) => {
      setState((prev) => ({ ...prev, diagnosticScores: scores }));
      announce('60-second self-check results saved');
    },
    [announce]
  );

  const exportStateJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importStateJson = useCallback(
    (rawJson: string): { ok: true } | { ok: false; error: string } => {
      try {
        const parsed: unknown = JSON.parse(rawJson);
        if (!isValidAppState(parsed)) {
          return {
            ok: false,
            error:
              'Invalid progress file schema. Expected fde_map_state_v1 JSON with valid version, theme, stackLens, and checkpoint arrays.',
          };
        }
        setState(dropUnknownIds(parsed));
        announce('Progress imported successfully');
        return { ok: true };
      } catch {
        return { ok: false, error: 'Could not parse JSON file. Check file syntax and try again.' };
      }
    },
    [announce]
  );

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      stackLens: prev.stackLens,
    }));
    announce('Progress reset');
  }, [announce]);

  return {
    state,
    announcement,
    announce,
    toggleTheme,
    setStackLens,
    toggleProofId,
    toggleLabId,
    saveDiagnosticScores,
    exportStateJson,
    importStateJson,
    resetProgress,
  };
}
