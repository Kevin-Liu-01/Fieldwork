// Bundles the browser overlay into dist/overlay.js (single IIFE with React inlined).
import { build } from 'esbuild';
import { chmod, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

await build({
  entryPoints: [join(root, 'src/overlay/entry.tsx')],
  outfile: join(root, 'dist/overlay.js'),
  bundle: true,
  format: 'iife',
  platform: 'browser',
  loader: { '.svg': 'dataurl', '.woff2': 'dataurl' },
  banner: { js: '/*! Agent logos via Lobe Icons\n' + await readFile(join(root, 'scripts/lobe-icons.LICENSE'), 'utf8')
    + '\nKatagami Round\n' + await readFile(join(root,'node_modules/@katagami/fonts/LICENSE'),'utf8') + '*/' },
  target: 'es2020',
  jsx: 'automatic',
  minify: true,
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'info'
});

await chmod(join(root, 'dist/cli.js'), 0o755);
