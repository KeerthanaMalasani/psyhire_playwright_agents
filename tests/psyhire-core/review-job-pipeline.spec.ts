import { test, expect } from '@playwright/test';
import { signIn } from '../pages/Auth';
import { JobsPage, JobDetailsPage } from '../pages/JobsPage';
test('Review job pipeline and job sections', async ({ page }) => {
  await signIn(page);
  const jobs = new JobsPage(page);
  await jobs.openJob('QA Engineer');
  const details = new JobDetailsPage(page);
  for (const section of [
    details.overview,
    details.hiringTeam,
    details.applicantPipeline,
  ]) {
    await section.click();
    await expect(section).toBeVisible();
  }
  await details.overview.click();
  for (const tab of [
    details.jobDescription,
    details.competencies,
    details.skills,
  ]) {
    await tab.click();
    await expect(tab).toBeVisible();
  }
  await expect(
    page.getByRole('heading', { name: 'Hiring Stages' }),
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Hiring team' }),
  ).toBeVisible();
});
