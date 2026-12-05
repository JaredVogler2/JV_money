import { expect, test, type APIRequestContext } from '@playwright/test';

const appIcons = [
  { src: '/pwa/icon-192.png', size: 192, purpose: 'any' },
  { src: '/pwa/icon-512.png', size: 512, purpose: 'any' },
  { src: '/pwa/icon-maskable-512.png', size: 512, purpose: 'maskable' },
];

async function expectSquarePng(
  request: APIRequestContext,
  src: string,
  size: number,
) {
  const response = await request.get(src);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toMatch(/^image\/png\b/);

  const bytes = await response.body();
  expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
  expect(bytes.toString('ascii', 12, 16)).toBe('IHDR');
  expect(bytes.readUInt32BE(16)).toBe(size);
  expect(bytes.readUInt32BE(20)).toBe(size);
}

test('navigates all demo tabs and reaches the signed-out screen', async ({
  page,
}) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { level: 1, name: 'Today' }),
  ).toBeVisible();
  await expect(page.getByText('Demo', { exact: true })).toBeVisible();

  const navigation = page.getByRole('navigation', { name: 'Main navigation' });

  for (const [label, path] of [
    ['Ask', '/ask'],
    ['Activity', '/activity'],
    ['Plan', '/plan'],
    ['Today', '/'],
    ['Settings', '/settings'],
  ]) {
    await navigation.getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(path);
    await expect(
      page.getByRole('heading', { level: 1, name: label }),
    ).toBeVisible();
    await expect(
      navigation.getByRole('link', { name: label, exact: true }),
    ).toHaveAttribute('aria-current', 'page');
  }

  await page.getByRole('link', { name: 'Sign out' }).click();
  await expect(page).toHaveURL('/sign-in');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Sign in to JV Money' }),
  ).toBeVisible();
  await expect(
    page.getByText(/Personal accounts will be invitation-only/),
  ).toBeVisible();
  await expect(page.locator('form')).toHaveCount(0);
});

test('toggles balance privacy in the demo shell', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'Safe to spend' }),
  ).toBeVisible();
  await page.getByRole('button', { name: 'Hide balances' }).click();
  await expect(
    page.getByRole('button', { name: 'Show balances' }),
  ).toBeVisible();
  const hiddenAmounts = page.getByText('Amount hidden', { exact: true });
  await expect(hiddenAmounts.first()).toBeAttached();
  await page.getByRole('button', { name: 'Show balances' }).click();
  await expect(
    page.getByRole('button', { name: 'Hide balances' }),
  ).toBeVisible();
  await expect(hiddenAmounts).toHaveCount(0);
});

test('leaves AI off and key entry unavailable in demo settings', async ({
  page,
}) => {
  await page.goto('/settings');

  const environment = page.getByRole('region', { name: 'Environment' });
  await expect(
    environment.getByText('AI settings', { exact: true }),
  ).toBeVisible();
  await expect(environment.getByText('Off', { exact: true })).toBeVisible();
  await expect(
    environment.getByText(
      /Each invited user will manage separate OpenAI and Anthropic API keys/,
    ),
  ).toBeVisible();
  await expect(
    environment.getByText(/Key entry is unavailable in this demo/),
  ).toBeVisible();
  await expect(page.getByRole('textbox', { includeHidden: true })).toHaveCount(
    0,
  );
  await expect(page.locator('input[type="password"]')).toHaveCount(0);
});

test('serves a private no-store synthetic summary', async ({ request }) => {
  const response = await request.get('/api/demo/summary');

  expect(response.ok()).toBe(true);
  const cacheControl = response.headers()['cache-control'] ?? '';
  const cacheDirectives = cacheControl
    .split(',')
    .map((directive) => directive.trim());
  expect(cacheDirectives).toEqual(
    expect.arrayContaining(['private', 'no-store']),
  );

  const summary = await response.json();
  expect(summary.mode).toBe('demo');
  expect(summary.accounts.length).toBeGreaterThan(0);
});

test('opens the public setup guide and keeps the GitHub source separate', async ({
  page,
  isMobile,
}) => {
  if (isMobile) await page.setViewportSize({ width: 320, height: 780 });
  await page.goto('/');

  const appLink = page
    .getByRole('banner')
    .getByRole('link', { name: /^Get (the )?app$/ });
  await expect(appLink).toBeInViewport();
  await appLink.click();

  await expect(page).toHaveURL('/get-the-app');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Get the app' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Add this demo to your phone' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Run your own copy' }),
  ).toBeVisible();

  const sourceRepository =
    process.env.APP_SOURCE_REPOSITORY?.replace(/\/$/, '') ??
    'https://github.com/JaredVogler2/JV_money';
  await expect(
    page.getByRole('link', { name: 'View source on GitHub' }),
  ).toHaveAttribute('href', sourceRepository);
  await expect(page.getByText(/GitHub invitation/i)).toBeVisible();

  const horizontalOverflow = () =>
    page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
  expect(await horizontalOverflow()).toBeLessThanOrEqual(0);

  const guideLink = page.getByRole('link', { name: 'Read the setup guide' });
  await expect(guideLink).toHaveAttribute('href', '/get-the-app/setup');
  await guideLink.click();

  await expect(page).toHaveURL('/get-the-app/setup');
  await expect(
    page.getByRole('heading', { level: 1, name: 'Setup guide' }),
  ).toBeVisible();

  const localSetup = page.getByRole('region', {
    name: 'Run your own copy on a computer',
  });
  await expect(localSetup.getByText(/GitHub invitation/i)).toBeVisible();
  const commands = localSetup.locator('pre code');
  await expect(commands).toBeVisible();
  await expect(commands).toHaveText(
    `git clone ${sourceRepository} jv-money\ncd jv-money\nnpm ci\nnpm run dev`,
  );
  await expect(localSetup.getByText('http://localhost:3000')).toBeVisible();
  await expect(
    localSetup.getByRole('link', { name: 'View source on GitHub' }),
  ).toHaveAttribute('href', sourceRepository);
  expect(await horizontalOverflow()).toBeLessThanOrEqual(0);
});

test('serves the standalone manifest and PNG install icons', async ({
  page,
  request,
}) => {
  await page.goto('/');
  const manifestHref = '/manifest.webmanifest';
  await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
    'href',
    manifestHref,
  );

  const response = await request.get(manifestHref);
  expect(response.ok()).toBe(true);
  expect(response.headers()['content-type']).toMatch(
    /^application\/manifest\+json\b/,
  );
  expect(await response.json()).toMatchObject({
    name: 'JV Money Demo',
    short_name: 'JV Money',
    id: '/',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    icons: expect.arrayContaining(
      appIcons.map(({ src, size, purpose }) => ({
        src,
        sizes: `${size}x${size}`,
        type: 'image/png',
        purpose,
      })),
    ),
  });

  for (const { src, size } of appIcons) {
    await expectSquarePng(request, src, size);
  }

  const appleIcon = page.locator('link[rel="apple-touch-icon"]');
  await expect(appleIcon).toHaveAttribute('sizes', '180x180');
  const appleIconHref = await appleIcon.getAttribute('href');
  if (!appleIconHref) throw new Error('Missing Apple touch icon URL.');
  await expectSquarePng(request, appleIconHref, 180);
});

test('keeps financial demo data out of service worker and Cache API storage', async ({
  page,
}) => {
  await page.goto('/activity');

  const storage = await page.evaluate(async () => {
    const response = await fetch('/api/demo/summary');
    if (!response.ok) throw new Error('Expected a readable demo summary.');
    await response.json();

    return {
      controlledByServiceWorker: navigator.serviceWorker.controller !== null,
      registrations: (await navigator.serviceWorker.getRegistrations()).length,
      cacheNames: await caches.keys(),
    };
  });

  expect(storage).toEqual({
    controlledByServiceWorker: false,
    registrations: 0,
    cacheNames: [],
  });
});
