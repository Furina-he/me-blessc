/**
 * Prepare .cloudflare/output Build Output Specification from Astro's dist/
 * so `cf deploy --prebuilt` deploys static assets + binds me.blessc.com in one step.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const outV1 = path.join(root, '.cloudflare', 'output', 'v1');
const workerDir = path.join(outV1, 'workers', 'default');
const assetsDir = path.join(workerDir, 'assets');

if (!fs.existsSync(distDir)) {
  console.error('dist/ not found. Run `pnpm build` first.');
  process.exit(1);
}

fs.rmSync(assetsDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });
fs.cpSync(distDir, assetsDir, { recursive: true });

fs.writeFileSync(
  path.join(outV1, 'config.json'),
  JSON.stringify({ producer: { name: 'me-blessc', version: '1.0.0' }, buildContext: { isPreview: false } })
);

fs.writeFileSync(
  path.join(workerDir, 'worker.config.json'),
  JSON.stringify(
    {
      name: 'me-blessc',
      compatibilityDate: '2026-11-28',
      assets: { notFoundHandling: '404-page' },
      domains: ['me.blessc.com']
    },
    null,
    2
  ) + '\n'
);

console.log('Prepared .cloudflare/output for `cf deploy --prebuilt` (me.blessc.com)');
