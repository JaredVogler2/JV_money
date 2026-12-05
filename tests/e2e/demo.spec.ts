import { expect, test } from '@playwright/test';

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
