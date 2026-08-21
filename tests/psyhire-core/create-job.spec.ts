import { test, expect } from '@playwright/test';
import { signIn } from '../pages/Auth';
import { JobsPage, CreateJobPage } from '../pages/JobsPage';
test('Create a job and validate required fields', async ({ page }) => {
  await signIn(page);
  await new JobsPage(page).postJobButton.click();
  const form = new CreateJobPage(page);
  await expect(page.getByText('Create job')).toBeVisible();
  await expect(
    page.getByRole('button', { name: /Locked Competencies/ }),
  ).toBeVisible();
  await form.submitButton.click();
  for (const message of [
    'Location is required',
    'Work style is required',
    'Employment type is required',
    'Currency is required',
    'Salary range is required',
    'Duration is required',
    'Deadline is required',
  ])
    await expect(page.getByText(message)).toBeVisible();
  await expect(page).toHaveURL(/\/jobs\/create-job/);
});
