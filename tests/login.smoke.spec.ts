import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';
import { SecureAreaPage } from '../pages/SecureAreaPage';

const USERNAME = process.env.APP_USERNAME;
const PASSWORD = process.env.APP_PASSWORD;

test.describe('the-internet — Form Authentication smoke', () => {
  test.beforeAll(() => {
    // Fail fast with a clear message if credentials are not configured.
    expect(
      USERNAME && PASSWORD,
      'APP_USERNAME and APP_PASSWORD must be set (see .env.example)',
    ).toBeTruthy();
  });

  test('TC1–TC8: user can log in and log out of the secure area', async ({ page }) => {
    const home = new HomePage(page);
    const login = new LoginPage(page);
    const secure = new SecureAreaPage(page);

    // TC1: Verify that the application loads successfully.
    await home.open();
    await home.assertLoaded();

    // TC2: Navigate to "Form Authentication" and verify the login page is displayed.
    await home.goToFormAuthentication();
    await login.assertDisplayed();

    // TC3: Login using the valid credentials.
    await login.login(USERNAME as string, PASSWORD as string);

    // TC4: Verify that the secure area is displayed after successful login.
    await secure.assertDisplayed();

    // TC5: Verify that the success message is displayed.
    await secure.assertLoginSuccessMessage();

    // TC6: Verify that the Logout button is available.
    await secure.assertLogoutAvailable();

    // TC7: Logout from the secure area.
    await secure.logout();

    // TC8: Verify that the login page is displayed again.
    await login.assertDisplayed();
    await login.assertLoggedOutMessage();
  });
});
