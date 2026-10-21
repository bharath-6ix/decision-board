// Bundles the real page and a read-only data snapshot into preview/bundle.js for local screenshots.
const path = require('node:path');
const root = path.join(__dirname, '..');
require(path.join(root, 'node_modules', 'esbuild')).build({
  entryPoints: [path.join(__dirname, 'entry.tsx')],
  bundle: true,
  outfile: path.join(__dirname, 'bundle.js'),
  format: 'iife',
  jsx: 'automatic',
  loader: { '.json': 'json' },
  define: { 'process.env.NODE_ENV': '"production"' },
  logLevel: 'warning',
}).then(() => console.log('Built preview/bundle.js; run "npm run preview" and open http://127.0.0.1:5199/'))
  .catch(() => process.exit(1));
