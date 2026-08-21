import { expect, Page } from '@playwright/test';
import { LoginPage } from './LoginPage';
export async function signIn(page: Page) { const login = new LoginPage(page); await login.goto(); await login.enterEmail(process.env.PSYHIRE_EMAIL ?? 'brightwave@web-library.net'); await login.continueButton.click(); await login.enterOtp(process.env.PSYHIRE_OTP ?? '000000'); await login.verifyButton.click(); await expect(page).toHaveURL(/\/jobs$/); }
