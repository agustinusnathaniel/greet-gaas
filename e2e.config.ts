import { availableParallelism } from 'node:os';
import { web } from '@e2e-dev/web';
import type { E2EConfig } from 'e2e';

const PORT = '4173';

/** Every target declares the same command on a fixed port, so all browsers share one build. */
const app = {
  url: `http://127.0.0.1:${PORT}`,
  command: {
    executable: 'sh',
    args: [
      '-c',
      'pnpm exec next build && exec pnpm exec next start -H 127.0.0.1 -p "$1"',
      'sh',
      PORT,
    ],
    env: {
      NEXT_TELEMETRY_DISABLED: '1',
      // Never the real list: tests answer this address themselves.
      NEXT_PUBLIC_PROJECTS_LIST_URL: 'https://projects.example.test/list',
      SECRET_PASSPHRASE: 'only-for-e2e-tests',
    },
    startupTimeout: 180_000,
    log: '.e2e/logs/app.log',
  },
};

/**
 * End-to-end tests drive the production build. No model is configured, so
 * tests use locators only. `pnpm test:e2e` runs Chromium and
 * `pnpm test:e2e:all` also runs Firefox and WebKit (Safari).
 */
export default {
  tests: 'tests/**/*.e2e.ts',
  // Tests share no data, so they run side by side. At least two: CI has two cores.
  workers: Math.max(2, Math.floor(availableParallelism() / 2)),
  fullyParallel: true,
  targets: (['chromium', 'firefox', 'webkit'] as const).map((browser) => ({
    name: browser,
    engine: web({ browser, locale: 'en-US' }),
    app,
  })),
} satisfies E2EConfig;
