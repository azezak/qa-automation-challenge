import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../../src/pages/RegistrationPage';
import { createTestUser } from '../../src/data/users';

test.describe('Registration', () => {
  test('should register a new user successfully', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    const user = createTestUser();

    await registrationPage.goto();
    await registrationPage.register(user);

    await expect(registrationPage.registrationSuccess).toBeVisible();
    await expect(page.getByRole('link', { name: user.email, exact: true })).toBeVisible();
  });
});
