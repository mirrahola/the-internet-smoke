import { Page, Locator, expect } from '@playwright/test';

/**
 * Login page: https://the-internet.herokuapp.com/login
 * Form Authentication example.
 */
export class LoginPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly flashMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Login Page' });
    // #username / #password are stable, semantic IDs on this app.
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.flashMessage = page.locator('#flash');
  }

  /** TC2 / TC8: assert the login page is displayed. */
  async assertDisplayed(): Promise<void> {
    await expect(this.page).toHaveURL(/\/login$/);
    await expect(this.heading).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  /** TC3: log in with the provided credentials. */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** TC8: assert the logout success flash message is shown on the login page. */
  async assertLoggedOutMessage(): Promise<void> {
    await expect(this.flashMessage).toContainText('You logged out of the secure area!');
  }
}
