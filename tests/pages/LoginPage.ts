import { Page } from '@playwright/test';
export class LoginPage {
  readonly emailInput = this.page.locator('input[name="email"]');
  readonly continueButton = this.page.getByRole('button', { name: 'Continue' });
  readonly verifyHeading = this.page.getByRole('heading', { name: 'Verify email' });
  readonly verifyButton = this.page.getByRole('button', { name: 'Verify' });
  readonly changeEmailButton = this.page.getByRole('button', { name: /Wrong email/ });
  constructor(private readonly page: Page) {}
  async goto() { await this.page.goto('https://lightwave.qa.psyhire.aptagrim.co.uk/login'); }
  async enterEmail(email: string) { await this.emailInput.fill(email); }
  async enterOtp(otp: string) { for (let index = 0; index < otp.length; index += 1) await this.page.locator(`input[data-otp-index="${index}"]`).fill(otp[index]); }
}
