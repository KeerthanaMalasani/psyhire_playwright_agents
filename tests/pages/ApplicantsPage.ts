import { Page } from '@playwright/test';
export class ApplicantsPage {
  readonly heading = this.page.getByRole('heading', {
    name: 'Applicants',
    exact: true,
  });
  readonly searchInput = this.page.getByRole('textbox', {
    name: 'Search by applicant name, ID, email, tag',
  });
  readonly moveButton = this.page.getByRole('button', {
    name: 'Move to stage',
  });
  readonly actionsButton = this.page.getByRole('button', {
    name: 'Applicant actions',
  });
  readonly table = this.page.getByRole('table');
  constructor(private readonly page: Page) {}
  async open() {
    await this.page.goto(
      'https://lightwave.qa.psyhire.aptagrim.co.uk/applicants',
    );
  }
  stage(name: string) {
    return this.page.getByRole('button', { name: new RegExp(`^${name}`) });
  }
  column(name: string) {
    return this.page.getByRole('columnheader', { name: new RegExp(name) });
  }
}
