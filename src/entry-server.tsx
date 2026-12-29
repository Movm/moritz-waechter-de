import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import App, { loadPage } from './App';

export { pageSources } from './App';
export { jsonLd, nichtGefunden, seiten, SITE_URL } from './data/seo';

/** Rendert eine Seite zu HTML. Wird nur beim Build von scripts/prerender.mjs benutzt. */
export const render = async (path: string): Promise<string> => {
  await loadPage(path);
  return renderToString(
    <React.StrictMode>
      <StaticRouter location={path}>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </StaticRouter>
    </React.StrictMode>,
  );
};
