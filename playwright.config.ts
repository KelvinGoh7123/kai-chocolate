import { defineConfig, devices } from '@playwright/test';
import { normalizeBasePath } from './src/lib/config/base-path.js';

const base = normalizeBasePath(process.env.BASE_PATH);
export default defineConfig({
  testDir: './tests',
  testMatch: 'smoke.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: `http://127.0.0.1:4173${base}/`,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
  webServer: {
    command: 'pnpm preview --host 127.0.0.1 --port 4173 --strictPort',
    url: `http://127.0.0.1:4173${base}/`,
    reuseExistingServer: false,
    timeout: 30000,
  },
});
