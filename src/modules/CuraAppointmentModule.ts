import { Page } from '@playwright/test';
import { CuraAppointmentPage } from '../pages/CuraAppointmentPage';
import { CuraLoginPage } from '../pages/CuraLoginPage';

export interface AppointmentData {
  facility: string;
  readmission: boolean;
  program: 'Medicare' | 'Medicaid' | 'None';
  visitDate: string;
  comment: string;
}

export class CuraAppointmentModule {
  constructor(
    private readonly page: Page,
    private readonly loginPage: CuraLoginPage,
    private readonly appointmentPage: CuraAppointmentPage,
  ) {}

  async login(username: string, password: string): Promise<void> {
    await this.loginPage.navigateToLogin();
    await this.loginPage.fillUsername(username);
    await this.loginPage.fillPassword(password);
    await this.loginPage.clickLogin();
  }

  async bookAppointment(data: AppointmentData): Promise<void> {
    await this.appointmentPage.selectFacility(data.facility);
    await this.appointmentPage.setReadmission(data.readmission);
    await this.appointmentPage.selectHealthcareProgram(data.program);
    await this.appointmentPage.fillVisitDate(data.visitDate);
    await this.appointmentPage.fillComment(data.comment);
    await this.appointmentPage.clickBookAppointment();
  }
}
