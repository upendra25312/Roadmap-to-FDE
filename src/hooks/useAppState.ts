import { useCallback, useEffect, useState } from 'react';
import type { AppStateV1, StackLens, StageId, ThemeMode } from '../types/roadmap';

import { STAGES } from '../data/stages';
import { LENSES } from '../data/lenses';
import { QUALITY_IDS } from '../data/stageLearning';

const STORAGE_KEY = 'fde_map_state_v1';

const VALID_STAGE_IDS: StageId[] = ['hear', 'prototype', 'build', 'ship', 'run'];

const DEFAULT_STATE: AppStateV1 = {
  version: 1,
  theme: 'light',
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
    ...(state.qualityChecks && { qualityChecks: keep(state.qualityChecks, QUALITY_IDS) }),
  };
}

function readInitialTheme(): ThemeMode {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (attr === 'light' || attr === 'dark') {
      return attr;
    }
  }
  return 'light';
}

function loadStoredState(): AppStateV1 {
  const fallback: AppStateV1 = { ...DEFAULT_STATE, theme: readInitialTheme() };
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    if (isValidAppState(parsed)) return dropUnknownIds(parsed);
  } catch {
    // Unreadable storage or bad JSON: handled below.
  }
  // The save effect is about to overwrite what could not be read, so keep a copy.
  try {
    if (raw) window.localStorage.setItem(`${STORAGE_KEY}_unreadable`, raw);
  } catch {
    // Storage is full or blocked; the save effect will fail the same way.
  }
  return fallback;
}

export function isValidAppState(value: unknown): value is AppStateV1 {
  if (!value || typeof value !== 'object') return false;
  const obj = value as Record<string, unknown>;
  if (obj.version !== 1) return false;
  if (obj.theme !== 'dark' && obj.theme !== 'light') return false;
  if (!LENSES.some((l) => l.lens === obj.stackLens)) return false;
  if (!Array.isArray(obj.completedProofIds) || !obj.completedProofIds.every((x) => typeof x === 'string')) {
    return false;
  }
  if (!Array.isArray(obj.completedLabIds) || !obj.completedLabIds.every((x) => typeof x === 'string')) {
    return false;
  }
  if (obj.qualityChecks !== undefined && (!Array.isArray(obj.qualityChecks) || !obj.qualityChecks.every((x) => typeof x === 'string'))) {
    return false;
  }
  if (obj.selfCheckAnswers !== undefined) {
    const answers = obj.selfCheckAnswers;
    if (!answers || typeof answers !== 'object' || !Object.values(answers).every((x) => typeof x === 'boolean')) return false;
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
  const [storageFailed, setStorageFailed] = useState(false);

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
      setStorageFailed(false);
    } catch {
      setStorageFailed(true);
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
        announce(`Showing ${LENSES.find((l) => l.lens === lens)!.label} examples`);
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
        announce(exists ? 'Deliverable unchecked' : 'Deliverable marked done');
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
        announce(exists ? 'Exercise unchecked' : 'Exercise marked done');
        return { ...prev, completedLabIds };
      });
    },
    [announce]
  );

  const toggleQualityCheck = useCallback((id: string) => {
    setState((prev) => {
      const ticked = prev.qualityChecks ?? [];
      return { ...prev, qualityChecks: ticked.includes(id) ? ticked.filter((item) => item !== id) : [...ticked, id] };
    });
  }, []);

  const saveSelfCheckAnswer = useCallback((id: string, yes: boolean) => {
    // A changed answer makes the old result wrong, so it goes until the reader asks for a new one.
    setState((prev) => (prev.selfCheckAnswers?.[id] === yes ? prev : { ...prev, selfCheckAnswers: { ...prev.selfCheckAnswers, [id]: yes }, diagnosticScores: null }));
  }, []);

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
              'This is not a checklist backup from this site. Choose the file you saved with “Save backup”.',
          };
        }
        setState(dropUnknownIds(parsed));
        announce('Backup restored');
        return { ok: true };
      } catch {
        return { ok: false, error: 'That file could not be read. Choose the backup file you saved, unchanged.' };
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
    announce('Checklist reset');
  }, [announce]);

  return {
    state,
    announcement,
    storageFailed,
    announce,
    toggleTheme,
    setStackLens,
    toggleProofId,
    toggleLabId,
    toggleQualityCheck,
    saveSelfCheckAnswer,
    saveDiagnosticScores,
    exportStateJson,
    importStateJson,
    resetProgress,
  };
}
