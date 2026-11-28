import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { LoginPage } from '../../src/pages/LoginPage';
import { RegistrationPage } from '../../src/pages/RegistrationPage';
import { createTestUser } from '../../src/data/users';

test.describe('Login', () => {
  test('should reject invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();

    await loginPage.login({
      email: `${randomUUID()}@example.com`,
      password: 'InvalidPassword123!',
    });

    await expect(loginPage.loginError).toBeVisible();
    await expect(page).toHaveURL(/\/login/i);
  });

  test('should log in with valid credentials', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    const loginPage = new LoginPage(page);
    const user = createTestUser();

    await test.step('Create a test user', async () => {
      await registrationPage.goto();
      await registrationPage.register(user);
      await expect(registrationPage.registrationSuccess).toBeVisible();
      await page.getByRole('link', { name: 'Log out', exact: true }).click();
    });

    await test.step('Log in with valid credentials', async () => {
      await loginPage.goto();
      await loginPage.login(user);

      await expect(page.getByRole('link', { name: user.email, exact: true })).toBeVisible();

      await expect(page.getByRole('link', { name: 'Log out', exact: true })).toBeVisible();
    });
  });
});
