import { test, expect } from '@playwright/test';

test('should load the application', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Example Domain');
});
