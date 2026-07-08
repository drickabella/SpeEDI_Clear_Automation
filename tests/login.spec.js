import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

// Login is tested against a fresh, unauthenticated context rather than the
// shared storageState used by the rest of the suite.
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Login', () => {
  test('shows the login form on first visit', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.logOnButton).toBeVisible();
  });

  test('rejects invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('invalid.user@example.com', 'wrong-password');

    // The app gives no inline error text on failure — it simply stays on the login form.
    await page.waitForTimeout(2000);
    await expect(page).not.toHaveURL(/\/message/);
    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
  });

  // A real successful login with the UAT account is intentionally not repeated here:
  // this backend allows only one active session per user, so a second concurrent
  // login would invalidate the session tests\auth.setup.js already established and
  // that every other spec in this suite depends on. auth.setup.js's own assertions
  // (redirect to /message, Messages link visible) already cover this path.
});
