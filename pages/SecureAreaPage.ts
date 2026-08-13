import { Page, Locator, expect } from '@playwright/test';

/**
 * Secure area page: https://the-internet.herokuapp.com/secure
 * Shown after a successful login.
 */
export class SecureAreaPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly flashMessage: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Secure Area', exact: true });
    this.flashMessage = page.locator('#flash');
    this.logoutButton = page.getByRole('link', { name: 'Logout' });
  }

  /** TC4: assert the secure area is displayed after login. */
  async assertDisplayed(): Promise<void> {
    await expect(this.page).toHaveURL(/\/secure$/);
    await expect(this.heading).toBeVisible();
  }

  /** TC5: assert the login success flash message is shown. */
  async assertLoginSuccessMessage(): Promise<void> {
    await expect(this.flashMessage).toContainText('You logged into a secure area!');
  }

  /** TC6: assert the logout button is available. */
  async assertLogoutAvailable(): Promise<void> {
    await expect(this.logoutButton).toBeVisible();
  }

  /** TC7: log out of the secure area. */
  async logout(): Promise<void> {
    await this.logoutButton.click();
  }
}
