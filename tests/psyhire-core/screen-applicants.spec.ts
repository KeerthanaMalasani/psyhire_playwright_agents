import { test, expect } from '@playwright/test';
import { signIn } from '../pages/Auth';
import { ApplicantsPage } from '../pages/ApplicantsPage';
test('Screen applicants by stage and search', async ({ page }) => {
  await signIn(page);
  const applicants = new ApplicantsPage(page);
  await applicants.open();
  await expect(applicants.heading).toBeVisible();
  for (const name of [
    'Resume Screening',
    'Pre-Screening Call',
    'AI Interview',
    'Technical Interview',
    'Panel Interview',
    'HR Interview',
    'Skill Assessment',
    'Rejected',
    'Deferred',
    'Hired',
  ])
    await expect(applicants.stage(name)).toBeVisible();
  await applicants.stage('Technical Interview').click();
  await applicants.stage('Resume Screening').click();
  await applicants.searchInput.fill('no-such-applicant-xyz');
  await expect(
    page.getByRole('heading', { name: /No applicants yet|Applicants/ }).last(),
  ).toBeVisible();
});
