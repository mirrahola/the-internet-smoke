import { Page, Locator, expect } from '@playwright/test';

/**
 * Home page: https://the-internet.herokuapp.com/
 * Landing page listing all available examples.
 */
export class HomePage {
  readonly page: Page;
  readonly heading: Locator;
  readonly formAuthenticationLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Welcome to the-internet' });
    this.formAuthenticationLink = page.getByRole('link', { name: 'Form Authentication' });
  }

  /** Navigate to the application home page. */
  async open(): Promise<void> {
    await this.page.goto('/');
  }

  /** TC1: assert the application home page loaded successfully. */
  async assertLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.formAuthenticationLink).toBeVisible();
  }

  /** TC2: navigate to the Form Authentication (login) example. */
  async goToFormAuthentication(): Promise<void> {
    await this.formAuthenticationLink.click();
  }
}
