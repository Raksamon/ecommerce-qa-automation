import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { standardUser } from '../../data/users';

type Fixtures = {
  authenticated: void;
};

export const test = base.extend<Fixtures>({
  authenticated: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(
      standardUser.username,
      standardUser.password
    );
    await loginPage.assertLoginSuccess();
    await use();
  }
});

export { expect } from '@playwright/test';
