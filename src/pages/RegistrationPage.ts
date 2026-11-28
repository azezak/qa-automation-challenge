import type { Locator, Page } from '@playwright/test';
import type { RegistrationData } from '../types/auth.types';

export class RegistrationPage {
  private readonly firstNameInput: Locator;
  private readonly lastNameInput: Locator;
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly confirmPasswordInput: Locator;
  private readonly registerButton: Locator;

  readonly registrationSuccess: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByLabel('First name:');
    this.lastNameInput = page.getByLabel('Last name:');
    this.emailInput = page.getByLabel('Email:');
    this.passwordInput = page.getByLabel('Password:', { exact: true });
    this.confirmPasswordInput = page.getByLabel('Confirm password:');
    this.registerButton = page.getByRole('button', {
      name: 'Register',
      exact: true,
    });

    this.registrationSuccess = page.getByText('Your registration completed', { exact: true });
  }

  async goto(): Promise<void> {
    await this.page.goto('/register');
  }

  async register(user: RegistrationData): Promise<void> {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.emailInput.fill(user.email);
    await this.passwordInput.fill(user.password);
    await this.confirmPasswordInput.fill(user.password);
    await this.registerButton.click();
  }
}
