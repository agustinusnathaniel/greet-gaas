import { expect } from 'e2e';

import { describe, phone, test } from './support/test';

const GREETING_URL = /\/greetings\?g=[\w-]+$/;
const NAME = 'who do you want to send it to?';
const MESSAGE = 'any custom message?';
const FROM = 'wanna include your name as a sender?';

describe('creating a greeting', () => {
  test('starts from the home page', async ({ app, browser, screen }) => {
    await app.open('/');

    await screen.getByRole('link', 'Create One').tap();

    await expect(browser).toHaveURL('/create');
    await expect(
      screen.getByRole('heading', 'Create a Greeting'),
    ).toBeVisible();
  });

  test('gives a link that opens what was typed', async ({
    browser,
    chooseOccasion,
    openCreate,
    screen,
  }) => {
    await openCreate();
    await chooseOccasion('Christmas');
    await screen.getByPlaceholder(NAME).fill('Zoë');
    await screen
      .getByPlaceholder(MESSAGE)
      .fill('Joy & luck 🎄 新年\nSee you soon');
    await screen.getByPlaceholder(FROM).fill('Bo');
    await screen.getByRole('button', 'Generate!').tap();

    await browser.waitForPopup(() =>
      screen.getByRole('button', 'Preview').tap(),
    );

    await expect(browser).toHaveURL(GREETING_URL);
    await expect(screen.getByRole('main')).toContainText('Hello Zoë,');
    await expect(screen.getByRole('heading', 'Merry Christmas!')).toBeVisible();
    await expect(
      screen.getByText('Joy & luck 🎄 新年 See you soon'),
    ).toBeVisible();
    await expect(screen.getByText('Bo')).toBeVisible();
  });

  test('groups the occasions', async ({ openCreate, screen }) => {
    await openCreate();

    await screen.getByRole('combobox').tap();

    await expect(
      screen.getByRole('group', 'Worldwide').getByRole('option'),
    ).toHaveCount(14);
    await expect(
      screen.getByRole('group', 'Indonesia').getByRole('option'),
    ).toHaveCount(11);
  });

  test('copies the full link', async ({
    browser,
    chooseOccasion,
    openCreate,
    screen,
  }) => {
    // Headless browsers disagree on clipboard permission, so record the write.
    await browser.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', {
        value: {
          writeText: (text: string) => {
            document.documentElement.dataset.copied = text;
            return Promise.resolve();
          },
        },
      });
    });
    await openCreate();
    await chooseOccasion('Christmas');
    await screen.getByPlaceholder(NAME).fill('Ana');
    await screen.getByRole('button', 'Generate!').tap();

    await screen.getByRole('button', 'Copy Link').tap();

    await expect(
      screen.getByText('Link Copied! Now you just have to share it!'),
    ).toBeVisible();
    await expect
      .poll(() =>
        browser.evaluate(() => {
          const { copied = '' } = document.documentElement.dataset;
          return copied.startsWith(`${location.origin}/greetings?g=`);
        }),
      )
      .toBe(true);
  });

  test('sends one request when Enter is pressed twice', async ({
    browser,
    chooseOccasion,
    openCreate,
    screen,
  }) => {
    let requests = 0;
    const bothPressed = Promise.withResolvers<void>();
    await browser.route('**/api/encrypt', async (route) => {
      requests += 1;
      await bothPressed.promise;
      await route.continue();
    });
    await openCreate();
    await chooseOccasion('Christmas');
    await screen.getByPlaceholder(NAME).fill('Ana');

    await browser.keyboard.press('Enter');
    await browser.keyboard.press('Enter');
    bothPressed.resolve();

    await screen.getByRole('button', 'Copy Link').waitFor();
    expect(requests).toBe(1);
  });

  test('keeps every dialog button in reach on a phone held sideways', async ({
    browser,
    chooseOccasion,
    openCreate,
    screen,
  }) => {
    await browser.setViewport({ width: phone.height, height: phone.width });
    await openCreate();
    await chooseOccasion('Christmas');
    await screen.getByPlaceholder(NAME).fill('Ana');
    await screen.getByRole('button', 'Generate!').tap();

    const dialog = screen.getByRole('dialog');

    await expect(dialog.getByRole('button', 'Copy Link')).toBeInViewport({
      ratio: 1,
    });
    await expect(dialog.getByRole('button', 'Back')).toBeInViewport({
      ratio: 1,
    });
    await expect(dialog.getByRole('button').first()).toBeInViewport({
      ratio: 1,
    });
  });

  test('asks for an occasion and a name', async ({ openCreate, screen }) => {
    await openCreate();

    await screen.getByRole('button', 'Generate!').tap();

    await expect(screen.getByText('Please select occasion')).toBeVisible();
    await expect(screen.getByText('Name must be filled')).toBeVisible();
  });

  test('says when a name is too long', async ({ openCreate, screen }) => {
    await openCreate();

    await screen.getByPlaceholder(NAME).fill('a'.repeat(101));

    await expect(
      screen.getByText('Name must be 100 characters or fewer'),
    ).toBeVisible();
  });

  test('keeps what was typed when the request fails', async ({
    browser,
    chooseOccasion,
    openCreate,
    screen,
  }) => {
    await browser.route('**/api/encrypt', (route) => route.abort());
    await openCreate();
    await chooseOccasion('Christmas');
    await screen.getByPlaceholder(NAME).fill('Ana');

    await screen.getByRole('button', 'Generate!').tap();

    await expect(
      screen.getByText('Failed to generate greeting link. Please try again.'),
    ).toBeVisible();
    await expect(screen.getByRole('dialog')).toBeHidden();
    await expect(screen.getByPlaceholder(NAME)).toHaveValue('Ana');
  });
});
