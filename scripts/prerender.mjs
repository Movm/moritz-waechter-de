// Schreibt nach `vite build` für jede Seite fertiges HTML samt eigener Meta-Tags,
// dazu 404.html und sitemap.xml. Suchmaschinen und Link-Vorschauen brauchen so kein JavaScript.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const BUILD_DIR = 'build';
const SERVER_DIR = '.prerender';
const { render, seiten, nichtGefunden, jsonLd, pageSources, SITE_URL } = await import(
  pathToFileURL(join(SERVER_DIR, 'entry-server.js')).href
);

const template = readFileSync(join(BUILD_DIR, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(join(BUILD_DIR, '.vite/manifest.json'), 'utf8'));

const missing = Object.keys(pageSources).filter((path) => !seiten[path]);
if (missing.length > 0) throw new Error(`In src/data/seo.ts fehlen: ${missing.join(', ')}`);

const escapeHtml = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Funktion als Ersatz, damit `$` im Inhalt nicht als Platzhalter gilt
const replaceOnce = (html, marker, value) => {
  if (html.split(marker).length !== 2) throw new Error(`Genau einmal erwartet: ${marker}`);
  return html.replace(marker, () => value);
};

const metaTags = (path, { title, description, noindex }) => {
  const t = escapeHtml(title);
  const d = escapeHtml(description);
  const url = `${SITE_URL}${path}`;
  const image = `${SITE_URL}/img/og-image.jpg`;
  return [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<meta name="robots" content="${noindex ? 'noindex' : 'index, follow, max-image-preview:large'}" />`,
    path && `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    path && `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Porträt von Moritz Wächter" />`,
    `<meta property="og:locale" content="de_DE" />`,
    `<meta property="og:site_name" content="Moritz Wächter" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@MoritzWaech" />`,
    `<meta name="twitter:creator" content="@MoritzWaech" />`,
    path === '/' &&
      `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');
};

// Styles und Skripte des Seiten-Chunks direkt laden, sonst erscheint die Seite kurz ungestylt
const assetTags = (source, html) => {
  if (!source) return '';
  const css = new Set();
  const js = new Set();
  const collect = (key) => {
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Nicht im Vite-Manifest: ${key}`);
    if (js.has(chunk.file)) return;
    js.add(chunk.file);
    chunk.imports?.forEach(collect);
    chunk.css?.forEach((file) => css.add(file));
  };
  collect(source);
  const isNew = (file) => !html.includes(`"/${file}"`);
  return [
    ...[...css].filter(isNew).map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    ...[...js].filter(isNew).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
  ].join('\n    ');
};

const writePage = async (file, path, meta) => {
  let html = replaceOnce(template, '<title>Moritz Wächter</title>', metaTags(path, meta));
  html = replaceOnce(html, '</head>', `  ${assetTags(pageSources[path], template)}\n  </head>`);
  html = replaceOnce(html, '<div id="root"></div>', `<div id="root">${await render(path ?? '/404')}</div>`);
  const target = join(BUILD_DIR, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, html);
};

for (const [path, meta] of Object.entries(seiten)) {
  await writePage(path === '/' ? 'index.html' : `${path.slice(1)}.html`, path, meta);
}
await writePage('404.html', null, nichtGefunden);

const urls = Object.keys(seiten).filter((path) => !seiten[path].noindex);
writeFileSync(
  join(BUILD_DIR, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join('\n')}
</urlset>
`,
);

rmSync(SERVER_DIR, { recursive: true });
rmSync(join(BUILD_DIR, '.vite'), { recursive: true });
console.log(`${Object.keys(seiten).length} Seiten, 404.html und sitemap.xml vorgerendert`);
