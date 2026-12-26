import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import type { ActiveOverlay, SearchDocument, StageId, StageTabId } from './types/roadmap';
import { useAppState } from './hooks/useAppState';
import { TOTAL_CHECKPOINTS } from './data/stages';
import { NAMING_NOTE } from './data/azure';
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

const ROUTE_META: Record<string, [title: string, description: string]> = {
  '/': ['FDE//MAP — Roadmap to Forward Deployed Engineer', 'Interactive field guide and 5-stage engineering roadmap for Forward Deployed Engineers closing the last mile of enterprise AI deployment.'],
  '/failures': ['Why Projects Fail — FDE//MAP', 'Air Canada and Klarna case studies: policy boundaries, escalation design and the metrics that catch failure.'],
  '/governance': ['Governance — FDE//MAP', 'Deterministic controls around one model call, with an OWASP GenAI LLM Top 10 (2026) control map.'],
  '/tools': ['Tools — FDE//MAP', 'Priority tools for Forward Deployed Engineers, vendor-neutral and Azure equivalents side by side.'],
  '/templates': ['Templates and Calculator — FDE//MAP', 'Copy-ready starter templates, a 20-case eval matrix and a cost-per-task calculator.'],
  '/market': ['Market — FDE//MAP', 'May 2026 enterprise AI deployment ventures and published India pay figures.'],
};

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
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

  useEffect(() => {
    const [title, description] = ROUTE_META[location.pathname] ?? ROUTE_META['/'];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [location.pathname]);

  // Set while a history "back" is in flight, so a double Escape cannot leave the site.
  const closing = useRef(false);
  useEffect(() => {
    closing.current = false;
  }, [location.key]);

  // Opening the drawer adds one history entry; tab and stage changes replace it.
  const openStage = useCallback(
    (stageId: StageId, tab: StageTabId = 'overview') => {
      setModalOverlay(null);
      const search = `?${new URLSearchParams({ stage: stageId, tab })}`;
      if (activeStageId) {
        navigate({ search }, { replace: true, state: location.state });
      } else {
        navigate({ search }, { state: { drawer: true } });
      }
    },
    [activeStageId, location.state, navigate]
  );

  const closeStage = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    if ((location.state as { drawer?: boolean } | null)?.drawer) {
      navigate(-1);
    } else {
      navigate({ search: '' }, { replace: true });
    }
  }, [location.state, navigate]);

  const openGlobalModal = useCallback(
    (overlay: Exclude<ActiveOverlay, null | { type: 'stage' }>) => {
      if (activeStageId) closeStage();
      setModalOverlay(overlay);
    },
    [activeStageId, closeStage]
  );

  useCommandPaletteShortcut(() => {
    // Opening search would unmount the self-check and lose the answers.
    if (modalOverlay?.type !== 'diagnostic') openGlobalModal({ type: 'command' });
  });

  const handleSearchSelect = (doc: SearchDocument) => {
    setModalOverlay(null);
    if (doc.lens === 'azure') setStackLens('azure');
    if (doc.stageId) {
      const search = `?${new URLSearchParams({ stage: doc.stageId, tab: doc.tab ?? 'overview' })}`;
      navigate({ pathname: '/', search }, { state: { drawer: true } });
    } else {
      navigate({ pathname: doc.route, search: `?${new URLSearchParams({ item: doc.id })}` });
    }
  };

  const totalCompleted = state.completedProofIds.length + state.completedLabIds.length;

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <ScrollToTop />

      <a
        href="#main-content"
        onClick={(e) => {
          e.preventDefault(); // the hash belongs to the router
          document.getElementById('main-content')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--text-on-accent)]"
      >
        Skip to main content
      </a>

      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {announcement}
      </div>

      <Header
        theme={state.theme}
        onToggleTheme={toggleTheme}
        stackLens={state.stackLens}
        onChangeStackLens={setStackLens}
        completedCount={totalCompleted}
        totalCount={TOTAL_CHECKPOINTS}
        onOpenSearch={() => openGlobalModal({ type: 'command' })}
        onOpenProgress={() => openGlobalModal({ type: 'progress' })}
      />

      {state.stackLens === 'azure' && (
        <p className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-center text-xs text-[var(--text-secondary)]">
          {NAMING_NOTE}
        </p>
      )}

      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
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
            <Route path="/failures" element={<FailuresPage stackLens={state.stackLens} />} />
            <Route path="/governance" element={<GovernancePage stackLens={state.stackLens} />} />
            <Route path="/tools" element={<ToolsPage stackLens={state.stackLens} />} />
            <Route path="/templates" element={<TemplatesPage stackLens={state.stackLens} onAnnounce={announce} />} />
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

      {/* Mounted only while open, so it always starts from the saved scores. */}
      {modalOverlay?.type === 'diagnostic' && (
        <DiagnosticModal
          savedScores={state.diagnosticScores}
          onClose={() => setModalOverlay(null)}
          onSave={saveDiagnosticScores}
          stackLens={state.stackLens}
          onOpenStage={(id) => openStage(id, 'overview')}
        />
      )}

      {modalOverlay?.type === 'progress' && (
        <ProgressModal
          completedProofIds={state.completedProofIds}
          completedLabIds={state.completedLabIds}
          exportJson={exportStateJson()}
          onClose={() => setModalOverlay(null)}
          onImportJson={importStateJson}
          onReset={resetProgress}
        />
      )}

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
