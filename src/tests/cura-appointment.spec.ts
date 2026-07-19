import { test, expect } from '@playwright/test';
import { CuraAppointmentModule } from '../modules/CuraAppointmentModule';
import { CuraAppointmentPage } from '../pages/CuraAppointmentPage';
import { CuraLoginPage } from '../pages/CuraLoginPage';
import { curaAppointmentData } from '../testdata/curaAppointmentData';

test.describe('@P0 @CURA Make Appointment', () => {
  test('TC01 - logs in with valid credentials and reaches the appointment form', async ({ page }) => {
    const loginPage = new CuraLoginPage(page);
    const appointmentPage = new CuraAppointmentPage(page);
    const appointmentModule = new CuraAppointmentModule(page, loginPage, appointmentPage);

    await appointmentModule.login(curaAppointmentData.username, curaAppointmentData.password);

    await expect(appointmentPage.makeAppointmentHeading()).toBeVisible();
    await expect(appointmentPage.bookAppointmentButton()).toBeVisible();
  });

  test('TC02 - submits a valid appointment and reaches the confirmation page', async ({ page }) => {
    const loginPage = new CuraLoginPage(page);
    const appointmentPage = new CuraAppointmentPage(page);
    const appointmentModule = new CuraAppointmentModule(page, loginPage, appointmentPage);

    await appointmentModule.login(curaAppointmentData.username, curaAppointmentData.password);
    await appointmentModule.bookAppointment(curaAppointmentData.appointment);

    await expect(appointmentPage.confirmationHeading()).toBeVisible();
  });

  test('TC03 - verifies the confirmation message content after successful booking', async ({ page }) => {
    const loginPage = new CuraLoginPage(page);
    const appointmentPage = new CuraAppointmentPage(page);
    const appointmentModule = new CuraAppointmentModule(page, loginPage, appointmentPage);

    await appointmentModule.login(curaAppointmentData.username, curaAppointmentData.password);
    await appointmentModule.bookAppointment(curaAppointmentData.appointment);

    await expect(page.locator('body')).toContainText('Appointment Confirmation', { timeout: 15000 });
    await expect(page.locator('body')).toContainText('Tokyo CURA Healthcare Center');
    await expect(page.locator('body')).toContainText('No');
    await expect(page.locator('body')).toContainText('Medicare');
    await expect(page.locator('body')).toContainText('28th september');
  });
});
