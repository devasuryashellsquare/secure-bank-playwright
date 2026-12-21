import {test as setup, expect} from '@playwright/test';
import path from 'path';
import {LoginPage} from '../pages/LoginPage';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate as standard user', async ({ page }) => {
  const username = process.env.FULL_ACCESS_USERNAME;
  const password = process.env.FULL_ACCESS_PASSWORD;

  if (!username || !password) {
    throw new Error('Missing FULL_ACCESS_USERNAME or FULL_ACCESS_PASSWORD in .env');
  }

  const loginPage = new LoginPage(page);
  await loginPage.goto();
  await loginPage.login(username, password);

  // CRITICAL: Wait until the app finishes logging in before saving state
  await expect(page).toHaveURL(/dashboard/);
  // Or wait for a post-login element, e.g.:
  // await expect(page.getByRole('button', { name: 'Profile' })).toBeVisible();

  await page.context().storageState({ path: authFile });
});