const { test, expect } = require('@playwright/test');

test('searches Wikipedia and opens the Playwright article', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(/Wikipedia/);
  await expect(page.getByRole('heading', { name: 'Welcome to Wikipedia' })).toBeVisible();

  const search = page.getByRole('searchbox', { name: 'Search Wikipedia' });
  await search.fill('Playwright');
  await search.press('Enter');

  await expect(page).toHaveURL(/\/wiki\/Playwright(?:$|[?#])/);
  await expect(page.getByRole('heading', { level: 1, name: 'Playwright' })).toBeVisible();
});
