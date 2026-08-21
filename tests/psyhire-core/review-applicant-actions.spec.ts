import { test, expect } from '@playwright/test';
import { signIn } from '../pages/Auth';
import { ApplicantsPage } from '../pages/ApplicantsPage';
test('Review applicant actions and stage movement', async ({ page }) => {
  await signIn(page);
  const applicants = new ApplicantsPage(page);
  await applicants.open();
  await expect(applicants.moveButton).toBeDisabled();
  await expect(applicants.actionsButton).toBeDisabled();
  await expect(
    page.getByRole('heading', { name: /No applicants yet|Applicants/ }).last(),
  ).toBeVisible();
});
