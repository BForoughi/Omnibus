import { test, expect } from '@playwright/test';

test('searching for a comic shows results', async ({ page }) => {
  await page.goto('http://localhost:5173/');

  await page.getByText('Search...').click();
  await page.getByRole('textbox', { name: 'Search' }).fill('Batman');
  await page.getByRole('textbox', { name: 'Search' }).press('Enter');

  await expect(page.getByText('Batman').first()).toBeVisible();
});