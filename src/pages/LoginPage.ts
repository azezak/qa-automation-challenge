import type { Locator, Page } from '@playwright/test';
import type { LoginCredentials } from '../types/auth.types';
// import { RegistrationPage } from '../../src/pages/RegistrationPage';
// import { createTestUser } from '../../src/data/users';

export class LoginPage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  readonly loginError: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.getByLabel('Email:');
    this.passwordInput = page.getByLabel('Password:');
    this.loginButton = page.getByRole('button', {
      name: 'Log in',
      exact: true,
    });

    this.loginError = page.getByText('Login was unsuccessful', {
      exact: false,
    });
  }

  async goto(): Promise<void> {
    await this.page.goto('/login');
  }

  async login(credentials: LoginCredentials): Promise<void> {
    await this.emailInput.fill(credentials.email);
    await this.passwordInput.fill(credentials.password);
    await this.loginButton.click();
  }
}
