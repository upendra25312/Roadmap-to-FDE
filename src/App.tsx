import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import type { ActiveOverlay, SearchDocument, StageId, StageTabId } from './types/roadmap';
import { useAppState } from './hooks/useAppState';
import { useCommandPaletteShortcut } from './hooks/useKeyboardShortcuts';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { StageDrawer } from './components/interactive/StageDrawer';
import { CommandPalette } from './components/interactive/CommandPalette';
import { DiagnosticModal } from './components/interactive/DiagnosticModal';
import { ProgressModal } from './components/interactive/ProgressModal';
import { SourcesModal } from './components/interactive/SourcesModal';

const HomePage = lazy(() => import('./pages/HomePage'));
const FailuresPage = lazy(() => import('./pages/FailuresPage'));
const GovernancePage = lazy(() => import('./pages/GovernancePage'));
const ToolsPage = lazy(() => import('./pages/ToolsPage'));
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'));
const MarketPage = lazy(() => import('./pages/MarketPage'));

const VALID_STAGES: StageId[] = ['hear', 'prototype', 'build', 'ship', 'run'];
const VALID_TABS: StageTabId[] = ['overview', 'proof', 'traps', 'tools', 'templates'];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const {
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
  } = useAppState();

  const [modalOverlay, setModalOverlay] = useState<Exclude<ActiveOverlay, { type: 'stage' }> | null>(null);

  const stageParam = searchParams.get('stage');
  const tabParam = searchParams.get('tab');
  const activeStageId: StageId | null = VALID_STAGES.includes(stageParam as StageId)
    ? (stageParam as StageId)
    : null;
  const activeTab: StageTabId = VALID_TABS.includes(tabParam as StageTabId)
    ? (tabParam as StageTabId)
    : 'overview';

  const openStage = useCallback(
    (stageId: StageId, tab: StageTabId = 'overview') => {
      setModalOverlay(null);
      setSearchParams({ stage: stageId, tab });
    },
    [setSearchParams]
  );

  const closeStage = useCallback(() => {
    setSearchParams({});
  }, [setSearchParams]);

  const openGlobalModal = useCallback(
    (overlay: Exclude<ActiveOverlay, null | { type: 'stage' }>) => {
      if (activeStageId) {
        setSearchParams({});
      }
      setModalOverlay(overlay);
    },
    [activeStageId, setSearchParams]
  );

  useCommandPaletteShortcut(() => openGlobalModal({ type: 'command' }));

  const handleSearchSelect = (doc: SearchDocument) => {
    setModalOverlay(null);
    if (doc.stageId) {
      navigate('/');
      setSearchParams({ stage: doc.stageId, tab: doc.tab ?? 'overview' });
    } else {
      navigate(doc.route);
    }
  };

  const totalCompleted = state.completedProofIds.length + state.completedLabIds.length;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollToTop />

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      <Header
        theme={state.theme}
        onToggleTheme={toggleTheme}
        stackLens={state.stackLens}
        onChangeStackLens={setStackLens}
        completedCount={totalCompleted}
        totalCount={30}
        onOpenSearch={() => openGlobalModal({ type: 'command' })}
        onOpenProgress={() => openGlobalModal({ type: 'progress' })}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <Suspense
          fallback={
            <div className="py-16 text-center font-mono text-xs text-[var(--text-secondary)]">
              Loading view...
            </div>
          }
        >
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  stackLens={state.stackLens}
                  completedProofIds={state.completedProofIds}
                  completedLabIds={state.completedLabIds}
                  onOpenStage={(id) => openStage(id, 'overview')}
                  onOpenDiagnostic={() => openGlobalModal({ type: 'diagnostic' })}
                />
              }
            />
            <Route path="/failures" element={<FailuresPage />} />
            <Route path="/governance" element={<GovernancePage stackLens={state.stackLens} />} />
            <Route path="/tools" element={<ToolsPage stackLens={state.stackLens} />} />
            <Route path="/templates" element={<TemplatesPage onAnnounce={announce} />} />
            <Route path="/market" element={<MarketPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onOpenSources={() => openGlobalModal({ type: 'sources' })} />

      <StageDrawer
        stageId={modalOverlay ? null : activeStageId}
        activeTab={activeTab}
        stackLens={state.stackLens}
        completedProofIds={state.completedProofIds}
        completedLabIds={state.completedLabIds}
        onClose={closeStage}
        onChangeStage={(id) => openStage(id, activeTab)}
        onChangeTab={(tab) => activeStageId && openStage(activeStageId, tab)}
        onToggleProof={toggleProofId}
        onToggleLab={toggleLabId}
        onAnnounce={announce}
      />

      <CommandPalette
        isOpen={modalOverlay?.type === 'command'}
        onClose={() => setModalOverlay(null)}
        onSelect={handleSearchSelect}
      />

      <DiagnosticModal
        isOpen={modalOverlay?.type === 'diagnostic'}
        savedScores={state.diagnosticScores}
        onClose={() => setModalOverlay(null)}
        onSave={saveDiagnosticScores}
        onOpenStage={(id) => openStage(id, 'overview')}
      />

      <ProgressModal
        isOpen={modalOverlay?.type === 'progress'}
        completedProofIds={state.completedProofIds}
        completedLabIds={state.completedLabIds}
        exportJson={exportStateJson()}
        onClose={() => setModalOverlay(null)}
        onImportJson={importStateJson}
        onReset={resetProgress}
      />

      <SourcesModal
        isOpen={modalOverlay?.type === 'sources'}
        onClose={() => setModalOverlay(null)}
      />
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
}

export default App;
