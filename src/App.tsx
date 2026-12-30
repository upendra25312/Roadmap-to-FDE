import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { AppContext } from './context/app';
import { useAppState } from './hooks/useAppState';
import { useCommandPaletteShortcut } from './hooks/useKeyboardShortcuts';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/interactive/CommandPalette';
import { DiagnosticModal } from './components/interactive/DiagnosticModal';
import { ProgressModal } from './components/interactive/ProgressModal';
import { STAGES, stagePath } from './data/stages';
import { LENSES } from './data/lenses';
import { documentTitle, metaFor, SITE_URL } from './routes/meta';
import { legacyTarget } from './routes/legacy';
import HomePage from './pages/HomePage';
import RoadmapPage from './pages/RoadmapPage';
import StagePage from './pages/StagePage';
import ExamplePage from './pages/ExamplePage';
import ResourcesPage from './pages/ResourcesPage';
import TemplatesPage from './pages/TemplatesPage';
import ToolsPage from './pages/ToolsPage';
import GovernancePage from './pages/GovernancePage';
import LessonsPage from './pages/LessonsPage';
import CalculatorPage from './pages/CalculatorPage';
import CareerPage from './pages/CareerPage';
import AboutPage from './pages/AboutPage';
import PresalesPage from './pages/PresalesPage';
import ExercisePage from './pages/ExercisePage';
import PracticePage from './pages/PracticePage';
import PathPage from './pages/path/PathPage';
import AssessPage from './pages/path/AssessPage';
import RolesPage from './pages/path/RolesPage';
import ProjectsPage from './pages/path/ProjectsPage';
import CredentialsPage from './pages/path/CredentialsPage';
import JobsPage from './pages/path/JobsPage';
import InterviewsPage from './pages/path/InterviewsPage';
import BreakInPage from './pages/path/BreakInPage';
import type { SearchDocument } from './types/roadmap';

/** Titles, scrolling and focus after a route change. */
const readingPositions = new Map<string, number>();
function useRouteEffects() {
  const { pathname, hash, search, key, state } = useLocation();
  const navigationType = useNavigationType();
  const restorePosition = readingPositions.get(key);
  const firstPath = useRef(true);
  const lastPath = useRef(pathname);

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    return () => { window.history.scrollRestoration = previous; };
  }, []);

  useEffect(() => {
    let leaving = false;
    const remember = () => {
      if (!leaving && window.location.pathname === pathname) readingPositions.set(key, window.scrollY);
    };
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
      const anchor = event.target.closest('a[href]');
      if (!anchor) return;
      if ((anchor as HTMLAnchorElement).target === '_blank') return;
      const target = new URL((anchor as HTMLAnchorElement).href);
      if (target.origin === window.location.origin && target.pathname !== pathname) {
        remember();
        leaving = true;
      }
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('click', onClick, true);
    return () => {
      remember();
      window.removeEventListener('scroll', remember);
      window.removeEventListener('click', onClick, true);
    };
  }, [key, pathname]);

  useEffect(() => {
    const page = metaFor(pathname);
    document.title = documentTitle(page);
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', `${SITE_URL}${page.path}`);
  }, [pathname]);

  useEffect(() => {
    const changedPage = lastPath.current !== pathname;
    const initial = firstPath.current;
    firstPath.current = false;
    lastPath.current = pathname;
    // The Examples toggle rewrites the address and must not move the page.
    if (!changedPage && state?.keepScroll) return;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) {
      target.scrollIntoView();
      target.focus({ preventScroll: true });
    } else if (navigationType === 'POP' && restorePosition !== undefined) {
      window.requestAnimationFrame(() => window.scrollTo(0, restorePosition));
      if (changedPage && !initial) document.getElementById('main-content')?.focus({ preventScroll: true });
    } else if (changedPage && !initial) {
      window.scrollTo(0, 0);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key, state, navigationType, restorePosition]);

  return search;
}

export function AppShell() {
  const app = useAppState();
  const { state, setStackLens } = app;
  const navigate = useNavigate();
  const [overlay, setOverlay] = useState<'search' | 'selfCheck' | 'checklist' | null>(null);
  const search = useRouteEffects();

  // A shared link decides which examples are shown.
  useEffect(() => {
    const examples = new URLSearchParams(search).get('examples');
    const chosen = LENSES.find((l) => l.param === examples);
    if (chosen) setStackLens(chosen.lens);
  }, [search, setStackLens]);

  // An old "#/…" address typed or clicked while the site is open.
  useEffect(() => {
    const redirect = () => {
      const target = legacyTarget(window.location.hash);
      if (target) navigate(target, { replace: true });
    };
    window.addEventListener('hashchange', redirect);
    return () => window.removeEventListener('hashchange', redirect);
  }, [navigate]);

  useCommandPaletteShortcut(() => {
    // Opening search would close the self-check halfway through.
    if (overlay !== 'selfCheck') setOverlay('search');
  });

  const openSelfCheck = useCallback(() => setOverlay('selfCheck'), []);
  const openChecklist = useCallback(() => setOverlay('checklist'), []);
  const close = () => setOverlay(null);

  const handleSearchSelect = (doc: SearchDocument) => {
    close();
    const params = new URLSearchParams();
    if (doc.lens) {
      setStackLens(doc.lens);
      params.set('examples', LENSES.find((l) => l.lens === doc.lens)!.param);
    }
    if (['tool', 'template', 'case-study', 'owasp', 'path'].includes(doc.kind) || doc.id.startsWith('azure-') || doc.kind === 'cloud') params.set('item', doc.id);
    navigate({ pathname: doc.route, search: params.size ? `?${params}` : '', hash: doc.hash ?? '' });
  };

  return (
    <AppContext.Provider value={{ ...app, openSelfCheck, openChecklist }}>
      <div className="flex min-h-screen flex-col">
        <a href="#main-content" onClick={(e) => { e.preventDefault(); document.getElementById('main-content')?.focus(); }} className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-[var(--text-on-accent)]">
          Skip to main content
        </a>
        <div aria-live="polite" aria-atomic="true" className="sr-only">{app.announcement}</div>

        <Header onOpenSearch={() => setOverlay('search')} onOpenChecklist={() => setOverlay('checklist')} />

        {app.storageFailed && (
          <div role="status" className="mx-auto w-full max-w-5xl px-4 pt-3 text-sm sm:px-6">
            <div className="rounded-lg border border-[var(--status-warn)] p-3">
              Progress works in this tab, but this browser could not save it. <button type="button" className="link" onClick={() => setOverlay('checklist')}>Open My progress to save a backup</button>.
            </div>
          </div>
        )}

        <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            {STAGES.map((stage) => (
              <Route key={stage.id} path={stagePath(stage.id)} element={<StagePage key={stage.id} stage={stage} />} />
            ))}
            <Route path="/example" element={<ExamplePage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/resources/exercise" element={<ExercisePage />} />
            <Route path="/resources/templates" element={<TemplatesPage />} />
            <Route path="/resources/presales" element={<PresalesPage />} />
            <Route path="/resources/tools" element={<ToolsPage />} />
            <Route path="/resources/governance" element={<GovernancePage />} />
            <Route path="/resources/lessons" element={<LessonsPage />} />
            <Route path="/resources/calculator" element={<CalculatorPage />} />
            <Route path="/resources/career" element={<CareerPage />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/path" element={<PathPage />} />
            <Route path="/path/assess" element={<AssessPage />} />
            <Route path="/path/roles" element={<RolesPage />} />
            <Route path="/path/projects" element={<ProjectsPage />} />
            <Route path="/path/credentials" element={<CredentialsPage />} />
            <Route path="/path/jobs" element={<JobsPage />} />
            <Route path="/path/interviews" element={<InterviewsPage />} />
            <Route path="/path/break-in" element={<BreakInPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        <CommandPalette isOpen={overlay === 'search'} onClose={close} onSelect={handleSearchSelect} />
        {/* Mounted only while open, so it always starts from the saved scores. */}
        {overlay === 'selfCheck' && (
          <DiagnosticModal result={state.diagnosticScores} answers={state.selfCheckAnswers ?? {}} onAnswer={app.saveSelfCheckAnswer} onClose={close} onSave={app.saveDiagnosticScores} stackLens={state.stackLens} onOpenStage={(id) => navigate(stagePath(id))} />
        )}
        {overlay === 'checklist' && (
          <ProgressModal completedProofIds={state.completedProofIds} completedLabIds={state.completedLabIds} hasSelfCheck={state.diagnosticScores !== null || state.selfCheckAnswers !== undefined} scores={state.diagnosticScores} onOpenSelfCheck={openSelfCheck} qualityCount={state.qualityChecks?.length ?? 0} exportJson={app.exportStateJson()} onClose={close} onImportJson={app.importStateJson} onReset={app.resetProgress} />
        )}
      </div>
    </AppContext.Provider>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <AppShell />
    </BrowserRouter>
  );
}
