import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { normalizeBasePath } from '../src/lib/config/base-path.js';

const base = normalizeBasePath(process.env.BASE_PATH || '/kai-chocolate');
const result = spawnSync(
  process.execPath,
  [fileURLToPath(new URL('../node_modules/vite/bin/vite.js', import.meta.url)), 'build'],
  {
    stdio: 'inherit',
    env: { ...process.env, BASE_PATH: base },
  },
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;
