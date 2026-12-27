import { createContext, useContext } from 'react';
import type { useAppState } from '../hooks/useAppState';

export type AppContextValue = ReturnType<typeof useAppState> & { openSelfCheck: () => void; openChecklist: () => void };

export const AppContext = createContext<AppContextValue | null>(null);

export function useApp(): AppContextValue {
  const value = useContext(AppContext);
  if (!value) throw new Error('useApp must be used inside AppContext');
  return value;
}
