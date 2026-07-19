import { Page } from '@playwright/test';

export class CuraAppointmentPage {
  constructor(private page: Page) {}

  makeAppointmentHeading = () => this.page.getByRole('heading', { name: 'Make Appointment' });
  facilitySelect = () => this.page.getByLabel('Facility');
  readmissionCheckbox = () => this.page.getByLabel('Apply for hospital readmission');
  healthcareProgramOption = (name: 'Medicare' | 'Medicaid' | 'None') => this.page.getByLabel(name);
  visitDateInput = () => this.page.getByLabel('Visit Date (Required)');
  commentInput = () => this.page.getByLabel('Comment');
  bookAppointmentButton = () => this.page.getByRole('button', { name: 'Book Appointment' });
  confirmationHeading = () => this.page.getByRole('heading', { name: 'Appointment Confirmation' });

  async selectFacility(value: string): Promise<void> {
    await this.facilitySelect().selectOption({ label: value });
  }

  async setReadmission(value: boolean): Promise<void> {
    const checkbox = this.readmissionCheckbox();
    if (value) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  async selectHealthcareProgram(value: 'Medicare' | 'Medicaid' | 'None'): Promise<void> {
    await this.healthcareProgramOption(value).check();
  }

  async fillVisitDate(value: string): Promise<void> {
    await this.visitDateInput().fill(value);
  }

  async fillComment(value: string): Promise<void> {
    await this.commentInput().fill(value);
  }

  async clickBookAppointment(): Promise<void> {
    await this.bookAppointmentButton().click();
  }
}
