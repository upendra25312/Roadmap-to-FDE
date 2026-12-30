// Every page except Home is downloaded when it is first opened.
import { createElement, lazy, type ComponentType } from 'react';
import { STAGES, stagePath } from '../data/stages';

const loaders = new Map<string, () => Promise<void>>();
const names = new Map<string, string>();
const key = (path: string) => path.replace(/\/+$/, '') || '/';

function page<P extends object>(name: string, paths: string[], load: () => Promise<{ default: ComponentType<P> }>) {
  let ready: ComponentType<P> | undefined;
  // A new release removes the old files, so a failed download reloads to get the new ones.
  const Lazy = lazy(() =>
    load().catch(() => {
      window.location.reload();
      return new Promise<never>(() => {});
    }),
  );
  const preload = async () => {
    ready = (await load()).default;
  };
  for (const path of paths) {
    loaders.set(key(path), preload);
    names.set(key(path), name);
  }
  return function Page(props: P) {
    return createElement((ready ?? Lazy) as ComponentType<P>, props);
  };
}

/** Name of the page's script file, so the pre-built HTML can ask for it early. */
export const chunkName = (path: string) => names.get(key(path));

/** Loads a page's code before the first draw, so its pre-built text is not replaced by a blank. */
export function preloadPage(path: string): Promise<void> {
  return loaders.get(key(path))?.() ?? Promise.resolve();
}

export const RoadmapPage = page('RoadmapPage', ['/roadmap'], () => import('../pages/RoadmapPage'));
export const StagePage = page('StagePage', STAGES.map((s) => stagePath(s.id)), () => import('../pages/StagePage'));
export const ExamplePage = page('ExamplePage', ['/example'], () => import('../pages/ExamplePage'));
export const ResourcesPage = page('ResourcesPage', ['/resources'], () => import('../pages/ResourcesPage'));
export const TemplatesPage = page('TemplatesPage', ['/resources/templates'], () => import('../pages/TemplatesPage'));
export const ToolsPage = page('ToolsPage', ['/resources/tools'], () => import('../pages/ToolsPage'));
export const GovernancePage = page('GovernancePage', ['/resources/governance'], () => import('../pages/GovernancePage'));
export const LessonsPage = page('LessonsPage', ['/resources/lessons'], () => import('../pages/LessonsPage'));
export const CalculatorPage = page('CalculatorPage', ['/resources/calculator'], () => import('../pages/CalculatorPage'));
export const CareerPage = page('CareerPage', ['/resources/career'], () => import('../pages/CareerPage'));
export const AboutPage = page('AboutPage', ['/about'], () => import('../pages/AboutPage'));
export const PresalesPage = page('PresalesPage', ['/resources/presales'], () => import('../pages/PresalesPage'));
export const ExercisePage = page('ExercisePage', ['/resources/exercise'], () => import('../pages/ExercisePage'));
export const PracticePage = page('PracticePage', ['/practice'], () => import('../pages/PracticePage'));
export const PathPage = page('PathPage', ['/path'], () => import('../pages/path/PathPage'));
export const AssessPage = page('AssessPage', ['/path/assess'], () => import('../pages/path/AssessPage'));
export const RolesPage = page('RolesPage', ['/path/roles'], () => import('../pages/path/RolesPage'));
export const ProjectsPage = page('ProjectsPage', ['/path/projects'], () => import('../pages/path/ProjectsPage'));
export const CredentialsPage = page('CredentialsPage', ['/path/credentials'], () => import('../pages/path/CredentialsPage'));
export const JobsPage = page('JobsPage', ['/path/jobs'], () => import('../pages/path/JobsPage'));
export const InterviewsPage = page('InterviewsPage', ['/path/interviews'], () => import('../pages/path/InterviewsPage'));
export const BreakInPage = page('BreakInPage', ['/path/break-in'], () => import('../pages/path/BreakInPage'));
