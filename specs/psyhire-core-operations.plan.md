# psyHire Demo Core User Operations Test Plan

## Application Overview

The psyHire demo is an authenticated applicant-tracking and assessment workspace. Users sign in with an email and six-digit OTP, manage jobs and hiring pipelines, browse assessments, screen applicants, review notifications, and maintain account and organization settings. Each test starts from a fresh browser context and uses the supplied demo account brightwave@web-library.net; where the OTP is required, use the current demo OTP provided by the environment (the explored demo accepted 000000). Tests should clean up any records they create or use clearly unique names.

## Test Scenarios

### 1. Core End-User Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Sign in with email OTP

**File:** `tests/psyhire-core/sign-in-with-email-otp.spec.ts`

**Steps:**
  1. Open https://lightwave.qa.psyhire.aptagrim.co.uk/login.
    - expect: The psyHire login screen shows an email field and Continue control.
  2. Enter an invalid value such as not-an-email and select Continue.
    - expect: The user remains on the login screen and a valid-email validation message is displayed.
  3. Enter brightwave@web-library.net and select Continue.
    - expect: A Verify email screen appears with six one-character OTP fields, a Verify control, a resend countdown, and a Wrong email? Change email action.
  4. Enter the current six-digit demo OTP and select Verify.
    - expect: The user is authenticated and lands on the Jobs workspace.
  5. Enter an incorrect six-digit OTP in a fresh verification attempt.
    - expect: Verification is rejected with an error and the user is not granted access.

#### 1.2. Browse and filter jobs

**File:** `tests/psyhire-core/browse-and-filter-jobs.spec.ts`

**Steps:**
  1. From the Jobs workspace, inspect the Active, Paused, Draft, and Archived tabs.
    - expect: Each tab can be selected and shows the corresponding job state without losing the Jobs context.
  2. Use the search field with QA Engineer, then with a value that matches no job title, ID, or location.
    - expect: Matching jobs are shown for QA Engineer; a no-match state is shown for the unmatched query.
  3. Switch between Grid and List view.
    - expect: The same job records remain available and the presentation changes without data loss.
  4. Open an existing job card such as QA Engineer.
    - expect: The job detail page shows status, job ID, location, work style, Overview, Hiring Team, Applicant Pipeline, and job-detail tabs.

#### 1.3. Create a job and validate required fields

**File:** `tests/psyhire-core/create-job.spec.ts`

**Steps:**
  1. Select Post a Job from Jobs.
    - expect: The Create job flow opens on Basics and shows locked Competencies, Hiring Stages, and Review & Publish steps.
  2. Select Submit Details without entering any values.
    - expect: Required messages identify missing location, work style, employment type, currency, salary range, duration, and deadline; the flow does not advance.
  3. Enter a unique job title and choose valid industry, location, work style, employment type, experience, openings, currency, salary range, duration, and deadline.
    - expect: The selected values remain visible and the form accepts the completed Basics step.
  4. Toggle Archive job when positions are closed, Make video-introductions mandatory, and Hide salary information; add a custom input field.
    - expect: Each toggle changes state independently and the custom field is added without shifting or clearing existing values.
  5. Submit the completed Basics step.
    - expect: The next job-configuration step unlocks and the entered job details are retained.

#### 1.4. Review job pipeline and job sections

**File:** `tests/psyhire-core/review-job-pipeline.spec.ts`

**Steps:**
  1. Open an active job and select Overview, Hiring Team, and Applicant Pipeline.
    - expect: Each section loads its corresponding content and the selected section is identifiable.
  2. Within Overview, switch between Job Description, Competencies, and Skills.
    - expect: Each subsection displays its content or a clear empty state such as no media provided.
  3. Inspect the Hiring Stages and Hiring team areas.
    - expect: Configured stages and team members are visible, or an explicit empty state is shown.

#### 1.5. Search and browse the assessment library

**File:** `tests/psyhire-core/search-assessment-library.spec.ts`

**Steps:**
  1. Open Assessments with Library selected.
    - expect: The Assessment page shows Library/My Assessment controls, search, Grid/List controls, and assessment cards after loading.
  2. Search for React.
    - expect: React-related assessment results are shown and unrelated results are filtered out.
  3. Open a library assessment card.
    - expect: The assessment details page opens and preserves the selected assessment identity and metadata such as question count, difficulty, type, and role.
  4. Switch from Grid to List and back to Grid.
    - expect: The assessment results remain available in both layouts.

#### 1.6. Manage personal assessments

**File:** `tests/psyhire-core/manage-my-assessments.spec.ts`

**Steps:**
  1. Open Assessments and select My Assessment.
    - expect: The My Assessment view becomes active and shows the user's assessment collection or a clear empty state.
  2. Search for a value that cannot match an assessment.
    - expect: A no-results state is displayed without an application error.
  3. Return to Library and clear the search.
    - expect: The library results return and the search control is reset.

#### 1.7. Screen applicants by stage and search

**File:** `tests/psyhire-core/screen-applicants.spec.ts`

**Steps:**
  1. Open Applicants and inspect the stage controls.
    - expect: Resume Screening, Pre-Screening Call, AI Interview, Technical Interview, Panel Interview, HR Interview, Skill Assessment, Rejected, Deferred, and Hired are visible with counts.
  2. Select Technical Interview, then Resume Screening.
    - expect: The applicant table updates to each selected stage and the selected stage is identifiable.
  3. Search by an applicant name, ID, email, or tag, then search for an unmatched value.
    - expect: Matching applicants are shown for the valid query and a no-results state is shown for the unmatched query.
  4. Inspect table sorting controls for applicant name, job, availability, job-fit score, and interview score.
    - expect: Sortable columns expose their sort state and reorder rows consistently when selected.

#### 1.8. Review applicant actions and stage movement

**File:** `tests/psyhire-core/review-applicant-actions.spec.ts`

**Steps:**
  1. Select an applicant row from a stage containing applicants.
    - expect: The applicant record or detail view opens with the applicant and associated job context.
  2. Use the available applicant action controls and inspect Move to stage before and after selecting an applicant.
    - expect: Bulk/action controls are disabled when no applicant is selected and become available only when selection is made.
  3. Move a selected applicant to another valid hiring stage and confirm the action.
    - expect: The applicant leaves the original stage, appears in the destination stage, and the stage counts update.
  4. Attempt the action with no selected applicant or cancel the confirmation.
    - expect: No applicant is moved and the interface remains stable.

#### 1.9. Review and manage notifications

**File:** `tests/psyhire-core/manage-notifications.spec.ts`

**Steps:**
  1. Open Notifications.
    - expect: The page shows All, Alerts, and Mentions tabs, Mark all as read, and a Date range control.
  2. Switch between All, Alerts, and Mentions and choose a different date range.
    - expect: The selected tab and date range are reflected in the notification panel.
  3. Select Mark all as read when notifications are present.
    - expect: Unread indicators are cleared or a success confirmation is shown; no notification content is lost.
  4. Open Notifications when the selected range has no results.
    - expect: A clear empty state is displayed without a rendering error.

#### 1.10. Maintain profile and organization settings

**File:** `tests/psyhire-core/manage-profile-and-settings.spec.ts`

**Steps:**
  1. Open the admin profile menu and select Profile.
    - expect: The profile page shows account identity, role, email, phone, Edit, In-App Notifications, Email Notifications, and Delete account.
  2. Toggle In-App Notifications and Email Notifications off and back on.
    - expect: Each preference changes independently and its final state is persisted after refresh or navigation.
  3. Select Edit, change an allowed profile field, save, and reload the profile.
    - expect: The updated profile value is saved and displayed after reload; invalid values are rejected with field-level feedback.
  4. Open Settings and review Organization Profile.
    - expect: Organization name, website, phone, email, LinkedIn, timezone, logo upload, and Save Changes are available.
  5. Change a non-destructive organization field, select a timezone, save, and reload.
    - expect: The change persists and the selected timezone remains visible.
  6. Open Team & Users, Roles & Permissions, Labels & Tags, Email & Templates, Career Site, Integrations, and Preferences.
    - expect: Each available settings area opens its corresponding page or clearly indicates unavailable functionality.
  7. Select Delete account but cancel before confirmation.
    - expect: A destructive-action confirmation is shown and cancelling leaves the account and data unchanged.
