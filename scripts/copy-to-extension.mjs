import { cpSync, rmSync, existsSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'out');
const extDir = join(root, 'chrome-extension');

if (!existsSync(outDir)) {
  console.error('❌  out/ not found — run `next build` first');
  process.exit(1);
}

// Remove previously copied build artefacts (keep manifest.json)
rmSync(join(extDir, '_next'), { recursive: true, force: true });
for (const f of ['index.html', '404.html', '_not-found.html', 'favicon.ico']) {
  rmSync(join(extDir, f), { force: true });
}

// Copy everything from out/ into chrome-extension/
// Files already in chrome-extension/ (manifest.json) are NOT deleted first
cpSync(outDir, extDir, {
  recursive: true,
  filter: (src) => !src.endsWith('manifest.json'), // keep our own manifest
});

console.log('✅  chrome-extension/ is ready — load it as an unpacked extension in Chrome.');
