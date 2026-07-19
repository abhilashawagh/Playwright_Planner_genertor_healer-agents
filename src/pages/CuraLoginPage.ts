import { Page } from '@playwright/test';

export class CuraLoginPage {
  constructor(private page: Page) {}

  navigateToLogin = async (): Promise<void> => {
    await this.page.goto('https://katalon-demo-cura.herokuapp.com/');
    await this.page.getByRole('link', { name: 'Make Appointment' }).click();
  };

  usernameInput = () => this.page.getByLabel('Username');
  passwordInput = () => this.page.getByLabel('Password');
  loginButton = () => this.page.getByRole('button', { name: 'Login' });

  async fillUsername(value: string): Promise<void> {
    await this.usernameInput().fill(value);
  }

  async fillPassword(value: string): Promise<void> {
    await this.passwordInput().fill(value);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton().click();
  }
}
