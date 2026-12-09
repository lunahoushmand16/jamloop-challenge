import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Authentication', () => {
  let loginPage: LoginPage;

  // Initialize the Page Object before each test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // TC-01: Valid login
  test('TC-01 - Login with valid credentials', async ({ page }) => {
    await loginPage.login('1@test.com', 'Test123');

    await expect(page).toHaveURL('/customer/campaigns');
  });

  // TC-02: Invalid login
  test('TC-02 - Login with invalid password', async ({ page }) => {
    await loginPage.login('1@test.com', 'WrongPassword');

    await expect(loginPage.errorMessage).toBeVisible();
    await expect(page).not.toHaveURL('/customer/campaigns');
  });

  // TC-03: Unauthorized access
 test('TC-03 - Prevent unauthorized campaign access', async ({ page }) => {
    await page.goto('/customer/campaigns');

    await expect(page).not.toHaveURL('/customer/campaigns');
    await expect(loginPage.usernameInput).toBeVisible();
  });

  // TC-04: Logout
test('TC-04 - Logout successfully', async ({ page }) => {
    await loginPage.login('1@test.com', 'Test123');
    await expect(page).toHaveURL('/customer/campaigns');

    await page.getByRole('button', { name: 'Log Out' }).click();

    await expect(loginPage.signInButton).toBeVisible();

    // Verify protected routes remain inaccessible after logout
    await page.goto('/customer/campaigns');
    await expect(loginPage.usernameInput).toBeVisible();
  });
});