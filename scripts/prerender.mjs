import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const rootDir = fileURLToPath(new URL('..', import.meta.url));
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

const template = readFileSync(path.join(distDir, 'index.html'), 'utf8');
const serverEntryUrl = pathToFileURL(path.join(ssrDir, 'entry-server.js')).href;
const { render, getPrerenderRoutes, renderHeadTags } = await import(serverEntryUrl);

const headPattern = /<!--head-meta-->[\s\S]*?<!--\/head-meta-->/;
if (!headPattern.test(template) || !template.includes('<!--app-html-->')) {
  throw new Error('Built dist/index.html is missing prerender placeholders');
}

const routes = getPrerenderRoutes();

for (const route of routes) {
  const appHtml = render(route);
  const headTags = renderHeadTags(route);
  const html = template
    .replace(headPattern, headTags)
    .replace('<!--app-html-->', appHtml);

  const outFile =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.slice(1), 'index.html');

  mkdirSync(path.dirname(outFile), { recursive: true });
  writeFileSync(outFile, html);

  // Also emit clean-url HTML sibling (e.g., dist/producer.html) for hosts without directory index rewriting.
  if (route !== '/') {
    writeFileSync(path.join(distDir, `${route.slice(1)}.html`), html);
  }
}

// Provide a pre-rendered 404 fallback that serves the home route cleanly on static hosts.
writeFileSync(path.join(distDir, '404.html'), readFileSync(path.join(distDir, 'index.html'), 'utf8'));

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes into dist/`);
