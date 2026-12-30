/* eslint-disable react-refresh/only-export-components */
// Build-time only: renders each page to static HTML (see scripts/prerender.mjs).
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';

export { PAGES, SITE_URL, documentTitle, jsonLdFor } from './routes/meta';
export { chunkName, preloadPage } from './routes/pages';

export function render(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return renderToString(
    <StaticRouter basename={base} location={base + path}>
      <AppShell />
    </StaticRouter>
  );
}
