import { expect } from 'e2e';

import { describe, test } from './support/test';

const PROJECTS = 'https://projects.example.test/list';

describe('on every page', () => {
  test.each([{ path: '/' }, { path: '/create' }, { path: '/nowhere' }])(
    'loads $path without errors',
    async ({ path }, { app, browser, screen }) => {
      // React reports a hydration mismatch as one of these.
      await browser.addInitScript(() => {
        const errors: Array<string> = [];
        Object.assign(window, { errors });
        window.addEventListener('error', (event) => {
          errors.push(event.message);
        });
        console.error = (...args) => {
          errors.push(args.join(' '));
        };
      });

      await app.open(path);
      // The menu opens only once React runs, so hydration is over by then.
      await browser.route(PROJECTS, (route) => route.fulfill({ json: [] }));
      await screen.getByRole('button', 'app-menu').tap();
      await screen.getByRole('dialog').waitFor();

      expect(
        await browser.evaluate(
          () => (window as unknown as { errors: Array<string> }).errors,
        ),
      ).toEqual([]);
    },
  );

  test('remembers dark mode on the next visit', async ({
    app,
    browser,
    screen,
  }) => {
    await app.open('/');
    await screen.getByRole('button', 'theme toggle').tap();
    await browser.locator('html.dark').waitFor();

    await browser.reload();

    await expect(browser.locator('html.dark')).toBeAttached();
  });
});

describe('the app menu', () => {
  test('lists the other projects', async ({ app, browser, screen }) => {
    await browser.route(PROJECTS, (route) =>
      route.fulfill({
        json: [
          { name: 'Greetings as a Service (GaaS)', url: 'https://gaas.test' },
          { name: 'Atlas', url: 'https://atlas.test', description: 'Maps' },
        ],
      }),
    );
    await app.open('/');

    await screen.getByRole('button', 'app-menu').tap();

    await expect(screen.getByRole('dialog').getByRole('link')).toHaveText([
      'Atlas Maps',
    ]);
  });

  test('says when there are no other apps', async ({
    app,
    browser,
    screen,
  }) => {
    await browser.route(PROJECTS, (route) => route.fulfill({ json: [] }));
    await app.open('/');

    await screen.getByRole('button', 'app-menu').tap();

    await expect(screen.getByText('No other apps yet.')).toBeVisible();
  });

  test('says when the list cannot load', async ({ app, browser, screen }) => {
    await browser.route(PROJECTS, (route) => route.abort());
    await app.open('/');

    await screen.getByRole('button', 'app-menu').tap();

    await expect(
      screen.getByText('Could not load the list right now.'),
    ).toBeVisible();
  });
});
