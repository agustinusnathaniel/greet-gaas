import { expect } from 'e2e';

import { describe, phone, test } from './support/test';

describe('opening a greeting', () => {
  test.each([
    { occasion: 'new-year', title: 'Happy New Year!' },
    { occasion: 'chinese-new-year', title: 'Happy Chinese New Year!' },
    { occasion: 'valentines-day', title: "Happy Valentine's Day!" },
    { occasion: 'ramadan', title: 'Ramadan Kareem!' },
    { occasion: 'eid-al-fitr', title: 'Eid Mubarak!' },
    { occasion: 'easter', title: 'Happy Easter!' },
    { occasion: 'mothers-day', title: "Happy Mother's Day!" },
    { occasion: 'eid-al-adha', title: 'Eid al-Adha Mubarak!' },
    { occasion: 'islamic-new-year', title: 'Happy Islamic New Year!' },
    { occasion: 'fathers-day', title: "Happy Father's Day!" },
    { occasion: 'halloween', title: 'Happy Halloween!' },
    { occasion: 'diwali', title: 'Happy Diwali!' },
    { occasion: 'thanksgiving', title: 'Happy Thanksgiving!' },
    { occasion: 'christmas', title: 'Merry Christmas!' },
    { occasion: 'tahun-baru', title: 'Selamat Tahun Baru!' },
    { occasion: 'imlek', title: 'Selamat Tahun Baru Imlek!' },
    { occasion: 'puasa-ramadan', title: 'Selamat Menunaikan Ibadah Puasa!' },
    { occasion: 'nyepi', title: 'Selamat Hari Raya Nyepi!' },
    { occasion: 'idul-fitri', title: 'Selamat Idul Fitri!' },
    { occasion: 'paskah', title: 'Selamat Paskah!' },
    { occasion: 'waisak', title: 'Selamat Hari Raya Waisak!' },
    { occasion: 'idul-adha', title: 'Selamat Idul Adha!' },
    { occasion: 'tahun-baru-islam', title: 'Selamat Tahun Baru Islam!' },
    { occasion: 'kemerdekaan', title: 'Dirgahayu Republik Indonesia!' },
    { occasion: 'natal', title: 'Selamat Natal!' },
  ])(
    'shows $title with an illustration',
    async ({ occasion, title }, { app, browser, createLink, screen }) => {
      await app.open(await createLink({ occasion, name: 'Ana' }));

      await expect(screen.getByRole('heading', title)).toBeVisible();
      await expect
        .poll(() =>
          browser.evaluate(() => {
            const image = document.querySelector<HTMLImageElement>('main img');
            return Boolean(image?.complete && image.naturalWidth > 0);
          }),
        )
        .toBe(true);
    },
  );

  test('is all in Indonesian for an Indonesian occasion', async ({
    app,
    createLink,
    screen,
  }) => {
    await app.open(
      await createLink({ occasion: 'idul-fitri', name: 'Ana', from: 'Bo' }),
    );

    await expect(screen.getByRole('main')).toHaveText(
      'Halo Ana, Selamat Idul Fitri! Mohon maaf lahir dan batin Illustration by Freepik Storyset dari: Bo',
    );
  });

  test('shows the name and message exactly as typed', async ({
    app,
    browser,
    createLink,
  }) => {
    await app.open(
      await createLink({
        occasion: 'christmas',
        name: 'dana de la Cruz',
        customMessage: 'Dear Dana,\n\nSee you soon!',
      }),
    );

    const card = await browser.evaluate(
      // biome-ignore lint/performance/useDomNodeTextContent: only innerText shows what the styles do to the text
      () => document.querySelector('main')?.innerText ?? '',
    );
    expect(card).toContain('Hello dana de la Cruz,');
    expect(card).toContain('Dear Dana,\n\nSee you soon!');
  });

  test('shows typed markup as plain text', async ({
    app,
    createLink,
    screen,
  }) => {
    const customMessage = '<b>bold</b> &amp; <script>alert(1)</script>';

    await app.open(
      await createLink({ occasion: 'christmas', name: 'Ana', customMessage }),
    );

    await expect(screen.getByText(customMessage)).toBeVisible();
  });

  test('fits a phone with the longest unbroken name and a long address', async ({
    app,
    browser,
    createLink,
  }) => {
    await browser.setViewport(phone);

    await app.open(
      await createLink({
        occasion: 'christmas',
        name: 'W'.repeat(100),
        customMessage: `https://example.com/${'photos-from-home/'.repeat(8)}`,
        from: 'W'.repeat(100),
      }),
    );

    await expect
      .poll(() =>
        browser.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      )
      .toBeLessThanOrEqual(0);
  });

  test('gives chat apps a preview and keeps search engines out', async ({
    createLink,
    request,
  }) => {
    const link = await createLink({ occasion: 'christmas', name: 'Ana' });

    const response = await request.get(link);
    const html = await response.text();
    const head = html.slice(0, html.indexOf('</head>'));

    expect(head).toContain(
      '<meta property="og:title" content="Hello Ana, Merry Christmas! | Greetings as a Service"/>',
    );
    expect(head).toContain('<meta property="og:image"');
    expect(response.headers['x-robots-tag']).toContain('noindex');
  });
});

describe('a link that is not valid', () => {
  test('is not found when a character changed', async ({
    createLink,
    request,
  }) => {
    const link = await createLink({ occasion: 'christmas', name: 'Ana' });
    const middle = Math.floor(link.length / 2);
    const swapped = link[middle] === 'A' ? 'B' : 'A';

    const response = await request.get(
      link.slice(0, middle) + swapped + link.slice(middle + 1),
    );

    expect(response.status).toBe(404);
  });

  test('is not found when it was cut short', async ({
    createLink,
    request,
  }) => {
    const link = await createLink({ occasion: 'christmas', name: 'Ana' });

    const response = await request.get(link.slice(0, -4));

    expect(response.status).toBe(404);
  });

  test('leads back to the home page', async ({ app, browser, screen }) => {
    await app.open('/greetings');

    await screen.getByRole('link', "Let's Head Back").tap();

    await expect(browser).toHaveURL('/');
    await expect(screen.getByRole('link', 'Create One')).toBeVisible();
  });
});
