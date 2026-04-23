import { Page } from '@playwright/test';

export class LoginPage {
  page: Page;

  // Locators
  Username_textbox;
  Password_textbox;
  login_Button;

  constructor(page: Page) {
    this.page = page;

    this.Username_textbox = page.getByRole('textbox', { name: 'Email' });
    this.Password_textbox = page.getByRole('textbox', { name: 'Password' });
    this.login_Button = page.getByRole('button', { name: 'Sign in' });
  }

  // Navigate to login page
  async gotoLoginPage() {
    await this.page.goto('https://portal-test.qonely.xyz/');
  }

  // Perform login
  async login(username: string, password: string) {
    await this.Username_textbox.fill(username);
    await this.Password_textbox.fill(password);
    await this.login_Button.click();
  }
}

