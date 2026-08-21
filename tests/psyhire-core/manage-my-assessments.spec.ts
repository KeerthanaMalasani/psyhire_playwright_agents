import { test, expect } from '@playwright/test';
import { signIn } from '../pages/Auth';
import { AssessmentsPage } from '../pages/AssessmentsPage';
test('Manage personal assessments', async ({ page }) => {
  await signIn(page);
  const assessments = new AssessmentsPage(page);
  await assessments.open();
  await assessments.myAssessmentButton.click();
  await expect(assessments.myAssessmentButton).toBeVisible();
  await assessments.search('no-such-assessment-xyz');
  await expect(assessments.myAssessmentButton).toBeVisible();
  await assessments.open();
  await assessments.libraryButton.click();
  await expect(assessments.libraryButton).toBeVisible();
});
