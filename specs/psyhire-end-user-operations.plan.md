# psyHire End-User Operations Test Plan

## Application Overview

Authenticated end-user exploration of the psyHire QA demo. Although initially described as an e-commerce demo, the live application is an applicant-tracking system with Jobs, Assessments, Applicants, Notifications, Profile, and Organization Settings. Each test starts from a fresh browser context and requires the demo email plus a valid six-digit OTP (000000 was supplied for this environment). Use disposable values for any create or update workflow and restore shared data where the environment permits.

## Test Scenarios

### 1. Core End-User Operations

**Seed:** `tests/seed.spec.ts`

#### 1.1. Authenticate with email OTP

**File:** `tests/psyhire/authenticate-with-email-otp.spec.ts`

**Steps:**
  1. Open https://lightwave.qa.psyhire.aptagrim.co.uk/login.
    - expect: The psyHire login page is displayed with an email field and Continue action.
  2. Enter brightwave@web-library.net and select Continue.
    - expect: A Verify email screen appears for the submitted address.
    - expect: Six one-character OTP inputs, Verify, Resend, and Change email controls are available.
  3. Enter the provided six-digit OTP 0,0,0,0,0,0 and select Verify.
    - expect: Authentication succeeds.
    - expect: The user is redirected to the Jobs workspace.
    - expect: The authenticated navigation is visible.
  4. Repeat with one invalid or incomplete OTP in an isolated run.
    - expect: Verification is rejected or prevented until six digits are supplied.
    - expect: The user remains on the verification screen and receives a clear error or validation state.

#### 1.2. Search and switch job views

**File:** `tests/psyhire/search-and-switch-job-views.spec.ts`

**Steps:**
  1. From Jobs, note the Active, Paused, Draft, and Archived tabs and the current job cards or list.
    - expect: Jobs is the current workspace and the Active tab is selected by default.
  2. Enter an existing job title, ID, or location into Search by job title, ID, location.
    - expect: Results narrow to matching jobs.
    - expect: A search with no matching value shows an empty state without breaking the page.
  3. Select Paused, Draft, and Archived in separate fresh runs.
    - expect: Each tab becomes selected and displays only jobs in that status.
  4. Toggle between Grid and List views.
    - expect: The same result set is rendered in the selected layout without losing the search or status selection.

#### 1.3. Create and save a job draft

**File:** `tests/psyhire/create-and-save-job-draft.spec.ts`

**Steps:**
  1. Select Post a Job and remain on the Basics step.
    - expect: The job creation flow opens with Basics active and navigation for Competencies, Hiring Stages, and Review & Publish.
  2. Attempt Submit Details with required fields blank.
    - expect: Submission is blocked and required-field validation is shown.
  3. Enter disposable valid Basics data including job title, location, work style, employment type, openings, salary settings, and a closing date; add a custom input field.
    - expect: Values are accepted and the custom field appears in the form.
    - expect: Numeric and date fields reject invalid formats or out-of-range values.
  4. Leave the flow through the available back/navigation behavior before publishing, then return to Draft jobs.
    - expect: The unfinished job is not published as Active.
    - expect: A saved draft is either retained with entered values or the UI clearly indicates that the draft was not saved.

#### 1.4. Configure and publish a job

**File:** `tests/psyhire/configure-and-publish-job.spec.ts`

**Steps:**
  1. Open a disposable completed job draft and move from Basics to Competencies.
    - expect: Competencies can be reviewed or configured and the next step is available only when prerequisites are met.
  2. Configure or review locked competencies, then open Hiring Stages.
    - expect: The configured competency state persists when moving between steps.
    - expect: Hiring stages are displayed in the pipeline order.
  3. Open Review & Publish and inspect the summary.
    - expect: The review shows the entered job details, competencies, and hiring stages before publication.
  4. Publish or submit the completed job.
    - expect: A success confirmation is displayed.
    - expect: The job appears in the expected Active or published job view with the correct title and status.

#### 1.5. Find an assessment in the library

**File:** `tests/psyhire/find-assessment-in-library.spec.ts`

**Steps:**
  1. Open Assessments and verify the Library tab and Grid view.
    - expect: Assessment cards load with names, question counts, difficulty, type, and category or role metadata.
  2. Search for React in Search assessment by name, role.
    - expect: Matching React assessment results are displayed and unrelated cards are hidden.
  3. Clear the search and switch between Grid and List.
    - expect: All available assessments return.
    - expect: The same assessments are displayed in both layouts without errors.
  4. Select My Assessment.
    - expect: The view changes to organization-owned or assigned assessments, or a clear empty state is shown if none exist.

#### 1.6. Open and inspect an assessment

**File:** `tests/psyhire/open-assessment-details.spec.ts`

**Steps:**
  1. From the Library, open an assessment card such as React Skill Assessment.
    - expect: The assessment detail page opens with the selected assessment identity preserved in the URL and page content.
  2. Inspect the question count, difficulty, question type, role/category, and available actions.
    - expect: Metadata matches the card and actions are visible or correctly disabled according to permissions.
  3. Use the back navigation to return to the assessment library.
    - expect: The library is restored without unexpected loss of the prior tab or view state.

#### 1.7. Search, filter, sort, and stage applicants

**File:** `tests/psyhire/search-filter-sort-stage-applicants.spec.ts`

**Steps:**
  1. Open Applicants and note the default Resume Screening stage and applicant count.
    - expect: Applicants loads as a table with stage queues and counts.
    - expect: Search by applicant name, ID, email, tag and Filter controls are available.
  2. Search for an existing applicant name and then for a value that does not exist.
    - expect: Matching rows are shown for the valid search.
    - expect: The no-match state is clear and the table remains usable.
  3. Open the Filter control and apply an available filter, then clear it.
    - expect: The filtered result set reflects the selected criterion and clearing restores the prior results.
  4. Select sortable headers such as Applicant Name, Job, Availability, Job Fit Score, and Interview Score.
    - expect: Rows sort in the selected direction and the direction indicator changes predictably.
  5. Select another stage such as Technical Interview or Rejected.
    - expect: The selected stage is highlighted and its applicant set and count are loaded.

#### 1.8. Review an applicant and change workflow stage

**File:** `tests/psyhire/review-and-progress-applicant.spec.ts`

**Steps:**
  1. Select an applicant row from a populated stage.
    - expect: An applicant detail or review view opens with the applicant identity, job, scores, and available actions.
  2. Return to the table and select an applicant checkbox or row-selection control.
    - expect: Move to stage and Applicant actions become enabled only when an applicant is selected.
  3. Choose Move to stage and select a valid next stage.
    - expect: The target stage can be selected and the move can be confirmed.
    - expect: The applicant leaves the source stage and appears in the target stage with updated counts.
  4. Open Applicant actions and inspect available actions; cancel without applying a destructive action.
    - expect: Actions are presented with clear labels and cancellation leaves the applicant unchanged.

#### 1.9. Review and acknowledge notifications

**File:** `tests/psyhire/review-and-acknowledge-notifications.spec.ts`

**Steps:**
  1. Open Notifications and verify the All tab.
    - expect: Notifications displays the All tab with the current notification feed or a clear empty state.
  2. Select Alerts and then Mentions.
    - expect: Each tab becomes selected and displays only the corresponding notification category.
  3. Select Mark all as read.
    - expect: Unread indicators are cleared or a confirmation is shown.
    - expect: The action does not remove notification history.
  4. Reload Notifications and return to All.
    - expect: The read state persists after reload and the page remains free of duplicate or stale entries.

#### 1.10. Update organization profile and preferences

**File:** `tests/psyhire/update-organization-profile-and-settings.spec.ts`

**Steps:**
  1. Open Settings and select Organization Profile.
    - expect: The settings navigation shows Organization Profile and related areas such as Team & Users, Roles & Permissions, Labels & Tags, Email & Templates, Career Site, Integrations, and Preferences.
  2. Edit the organization name, website, phone, contact email, LinkedIn URL, and timezone using disposable valid values.
    - expect: Each field accepts valid data and rejects malformed email, URL, phone, or unsupported values with validation feedback.
  3. Attempt to upload an unsupported or oversized logo, then upload a valid SVG, PNG, or JPG within 512 x 512 pixels.
    - expect: Unsupported or oversized files are rejected with a clear message.
    - expect: A valid logo is accepted and previewed or attached.
  4. Select Save Changes and reload the page.
    - expect: A success confirmation is shown.
    - expect: Saved profile values and timezone persist after reload.
  5. Open the Profile menu and verify the account menu and sign-out behavior in an isolated run.
    - expect: The admin profile menu opens.
    - expect: Sign-out returns the user to the login flow and protected routes require authentication again.
