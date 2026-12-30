import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { legacyTarget } from './routes/legacy';
import { preloadPage } from './routes/pages';

// Old bookmarks used "#/…" addresses. Move them to the new page before the router reads the URL.
const target = legacyTarget(window.location.hash);
if (target) window.history.replaceState(null, '', import.meta.env.BASE_URL.replace(/\/$/, '') + target);

// If the page's code cannot be downloaded, the pre-built text stays on screen.
void preloadPage(window.location.pathname).then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
});
