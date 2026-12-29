import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const ssrEntry = path.join(rootDir, 'dist-ssr', 'entry-server.js');
const distDir = path.join(rootDir, 'dist');
const indexPath = path.join(distDir, 'index.html');

const ROUTES = ['/', '/quickstart', '/integrations', '/compare', '/security', '/architecture', '/roadmap', '/modules'];

const { render } = await import(pathToFileURL(ssrEntry).href);
const template = readFileSync(indexPath, 'utf8');

if (!template.includes('<div id="root"></div>')) {
  throw new Error('Could not find <div id="root"></div> placeholder in dist/index.html');
}

for (const route of ROUTES) {
  const appHtml = render(route);
  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (route === '/') {
    writeFileSync(indexPath, html, 'utf8');
  } else {
    const outDir = path.join(distDir, route.replace(/^\//, ''));
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }
}

rmSync(path.join(rootDir, 'dist-ssr'), { recursive: true, force: true });
console.log(`Prerendered ${ROUTES.length} routes: ${ROUTES.join(', ')}`);
