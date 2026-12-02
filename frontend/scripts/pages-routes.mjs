import { registerHooks } from 'node:module';
import { readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const data = new URL('../src/data/', import.meta.url);

async function collectRoutes() {
  // Load the same JS/JSON graph as the app after the deployment data refresh.
  // Handle Vite's extensionless/JSON imports only inside that graph.
  const hooks = registerHooks({
    resolve(specifier, context, next) {
      if (context.parentURL?.startsWith(data.href) && specifier.startsWith('./')) {
        if (/^\.\/[\w-]+$/.test(specifier)) return next(specifier + '.js', context);
      }
      return next(specifier, context);
    },
    load(url, context, next) {
      if (url.startsWith(data.href) && url.endsWith('.json')) {
        const json = readFileSync(new URL(url), 'utf8');
        return { format: 'module', source: 'export default JSON.parse(' + JSON.stringify(json) + ');', shortCircuit: true };
      }
      return next(url, context);
    },
  });
  try {
    const { entries, trophyResearchReport } = await import('../src/data/portal.js');
    const { sections } = await import('../src/data/sections.js');
    const { canonicalPaths } = await import('../src/data/canonicalNavigation.mjs');
    const { radioPath, radioRows } = await import('../src/components/portal/radioDirectory.mjs');
    const { trophySectionAliases } = await import('../src/data/trophyResearch.mjs');
    return new Set([
      ...sections.map(({ path }) => path),
      ...entries.map(({ path }) => path),
      ...canonicalPaths,
      ...radioRows.map(radioPath),
      ...trophySectionAliases,
      ...Object.keys(trophyResearchReport.aliases).filter(path => path.startsWith('/')),
      '/directory',
    ]);
  } finally {
    hooks.deregister();
  }
}

export async function writeRouteShells(build, html) {
  const routes = await collectRoutes();
  routes.delete('/');
  for (const route of routes) {
    // Do not write to reserved asset paths or accept traversal/encoded separators.
    if (!/^(?:\/[a-z0-9][a-z0-9_-]*)+$/.test(route) ||
        /^\/(?:static|images|fonts|assets|videos-static|media-static|open-data)(?:\/|$)/.test(route)) {
      throw new Error('Invalid application route: ' + route);
    }
    const folder = join(build, route.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, 'index.html'), html, { flag: 'wx' });
  }
  return routes.size;
}
