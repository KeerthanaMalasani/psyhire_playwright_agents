import { test, expect } from '@playwright/test';
import { signIn } from '../pages/Auth';
import { JobsPage, JobDetailsPage } from '../pages/JobsPage';
test('Browse and filter jobs', async ({ page }) => {
  await signIn(page);
  const jobs = new JobsPage(page);
  await expect(jobs.heading).toBeVisible();
  for (const tab of [
    jobs.activeTab,
    jobs.pausedTab,
    jobs.draftTab,
    jobs.archivedTab,
  ])
    await expect(tab).toBeVisible();
  await page.goto('https://lightwave.qa.psyhire.aptagrim.co.uk/jobs/LIG001J29');
  const details = new JobDetailsPage(page);
  await expect(page.getByText('LIG001J29')).toBeVisible();
  await expect(details.overview).toBeVisible();
  await expect(details.hiringTeam).toBeVisible();
  await expect(details.applicantPipeline).toBeVisible();
});
