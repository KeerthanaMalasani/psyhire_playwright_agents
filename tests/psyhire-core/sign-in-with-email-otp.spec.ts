import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
test.describe('Core End-User Operations', () => {
  test('Sign in with email OTP', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await expect(login.emailInput).toBeVisible();
    await login.enterEmail('not-an-email');
    await expect(login.continueButton).toBeDisabled();
    await expect(
      page.getByText('Please enter a valid email address.'),
    ).toBeVisible();
    await login.enterEmail('brightwave@web-library.net');
    await login.continueButton.click();
    await expect(login.verifyHeading).toBeVisible();
    await login.enterOtp(process.env.PSYHIRE_OTP ?? '000000');
    await login.verifyButton.click();
    await expect(page).toHaveURL(/\/jobs$/);
  });
});
