import type { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly signInButton: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.signInButton = page.getByRole('button', {
      name: 'Sign In',
    });

    this.usernameInput = page.getByRole('textbox', {
      name: 'Username',
    });

    this.passwordInput = page.getByRole('textbox', {
      name: 'Password',
    });

    this.submitButton = page.locator('#login-form')
      .getByRole('button', { name: 'Sign In' });

    this.errorMessage = page.getByText(
      'Username or password is incorrect.'
    );
  }

  // Navigate to the login form
  async goto(): Promise<void> {
    await this.page.goto('/');
    await this.signInButton.click();
  }

  // Submit login credentials
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}