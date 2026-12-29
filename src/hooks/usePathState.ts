import { useCallback, useEffect, useState } from 'react';
import { PATH_KEY, emptyPath, sanitize, type PathState } from '../lib/path';

/** Sent when answers are replaced from outside the page showing them. */
export const PATH_RESTORED = 'fde-path-restored';

/** Saves restored answers and tells open pages. False when the browser refuses to save. */
export function restorePath(next: PathState): boolean {
  try {
    window.localStorage.setItem(PATH_KEY, JSON.stringify(next));
  } catch {
    return false;
  }
  window.dispatchEvent(new CustomEvent<PathState>(PATH_RESTORED, { detail: next }));
  return true;
}

function load(): PathState {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(PATH_KEY);
    const state = raw ? sanitize(JSON.parse(raw)) : null;
    if (state) return state;
  } catch {
    // Blocked storage or bad JSON: start empty.
  }
  // Keep what could not be read, because the next save replaces it.
  try {
    if (raw) window.localStorage.setItem(`${PATH_KEY}_unreadable`, raw);
  } catch {
    // Storage is blocked; the save will report it.
  }
  return emptyPath();
}

/** "Your path" answers. Kept apart from roadmap progress and never sent anywhere. */
export function usePathState() {
  const [state, setState] = useState<PathState>(load);
  const [saveFailed, setSaveFailed] = useState(false);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === PATH_KEY) setState(load());
    };
    const onRestored = () => setState(load());
    window.addEventListener('storage', onStorage);
    window.addEventListener(PATH_RESTORED, onRestored);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(PATH_RESTORED, onRestored);
    };
  }, []);

  // Saved on change only, so opening a page never writes anything.
  const update = useCallback((change: (s: PathState) => PathState) => {
    setState((previous) => {
      const next = change(previous);
      try {
        window.localStorage.setItem(PATH_KEY, JSON.stringify(next));
        setSaveFailed(false);
      } catch {
        setSaveFailed(true);
      }
      return next;
    });
  }, []);

  return { state, update, saveFailed };
}
