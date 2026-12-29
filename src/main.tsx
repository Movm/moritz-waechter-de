import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { ScrollToTop } from './components/ScrollToTop';
import App, { loadPage } from './App';

// Import self-hosted fonts (GDPR compliant)
import '@fontsource/raleway/latin-400.css';
import '@fontsource/raleway/latin-600.css';
import '@fontsource/raleway/latin-700.css';
import '@fontsource/open-sans/latin-400.css';
import '@fontsource/open-sans/latin-600.css';

import './styles/index.css';

// Nach einem Deployment fehlen offenen Tabs die alten Chunks: einmal neu laden
window.addEventListener('vite:preloadError', (event) => {
  const lastReload = Number(sessionStorage.getItem('chunk-reload') ?? 0);
  if (Date.now() - lastReload > 60_000) {
    event.preventDefault();
    sessionStorage.setItem('chunk-reload', String(Date.now()));
    window.location.reload();
  }
});

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
);

if (root.firstElementChild) {
  // Vorgerendertes HTML übernehmen. Erst den Seiten-Chunk laden, sonst erscheint kurz der Ladekreis.
  loadPage(window.location.pathname)
    .catch(() => undefined)
    .then(() => ReactDOM.hydrateRoot(root, app));
} else {
  // `npm run dev` liefert eine leere Seite
  ReactDOM.createRoot(root).render(app);
}
