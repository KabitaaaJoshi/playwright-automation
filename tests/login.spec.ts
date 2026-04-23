import { test, expect } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test('Navigating to Login Page', async ({ page }) => {
  
  const login = new LoginPage(page);

  await login.gotoLoginPage();
  
  await login.login('shreedhar.ghimire+004@quickfoxtechnologies.com','1234!@#$');

 
});