// Prüft nach `npm run build`, dass Startskripte und Bilder klein bleiben.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const BUILD_DIR = 'build';
const MAX_KB = { js: 110, css: 15, image: 500 };
// Nirgends eingebunden, wird also nicht geladen
const IGNORED_IMAGES = ['build/img/portrait-outdoor.jpg'];

const problems = [];
const check = (label, bytes, max) => {
  const kb = Math.round(bytes / 1024);
  console.log(`${label}: ${kb} KB (max. ${max} KB)`);
  if (bytes > max * 1024) problems.push(`${label}: ${kb} KB statt höchstens ${max} KB`);
};

const html = readFileSync(join(BUILD_DIR, 'index.html'), 'utf8');
for (const type of ['js', 'css']) {
  const files = [...html.matchAll(new RegExp(`(?:src|href)="(/assets/[^"]+\\.${type})"`, 'g'))].map((m) => m[1]);
  if (files.length === 0) problems.push(`Keine ${type}-Dateien in index.html gefunden`);
  const size = files.reduce((sum, file) => sum + gzipSync(readFileSync(join(BUILD_DIR, file))).length, 0);
  check(`${type.toUpperCase()} beim Start (gzip)`, size, MAX_KB[type]);
}

const images = readdirSync(BUILD_DIR, { recursive: true })
  .map((file) => join(BUILD_DIR, file))
  .filter((file) => /\.(png|jpe?g|webp|avif|gif|svg)$/i.test(file) && !IGNORED_IMAGES.includes(file))
  .map((file) => ({ file, size: statSync(file).size }))
  .sort((a, b) => b.size - a.size);
for (const { file, size } of images.filter((image, i) => i === 0 || image.size > MAX_KB.image * 1024)) {
  check(file, size, MAX_KB.image);
}

if (problems.length > 0) {
  console.error(`\nBudget überschritten:\n- ${problems.join('\n- ')}`);
  console.error('Bilder nach src/assets/img legen und über <Picture> einbinden (siehe src/pages/index.tsx).');
  process.exit(1);
}
