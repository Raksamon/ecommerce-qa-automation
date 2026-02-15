import { test, expect } from '@playwright/test';
import { LoginPage } from '../../framework/pages/login.page';
import { standardUser } from '../../data/users';

test.describe('Authentication Flow', () => {

  test('Login - Happy Path', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(
      standardUser.username,
      standardUser.password
    );

    await loginPage.assertLoginSuccess();
  });

  test('Login - Invalid Credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('invalid_user', 'wrong_pass');

    await loginPage.assertLoginError();
  });

});
