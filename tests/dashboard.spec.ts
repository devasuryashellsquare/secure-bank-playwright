import { test, expect } from '../fixtures/baseFixtures';

test.describe('Dashboard', () => {
  test.beforeEach(async ({ dashboardPage }) => {
    await dashboardPage.goto();
  });

  test('TC_DASH_01: Verify Dashboard Load', async ({ dashboardPage }) => {
    await expect(dashboardPage.secureBankLogoText).toBeVisible();
    await expect(dashboardPage.welcomeMessage).toBeVisible();
  });

  test('TC_DASH_002: Verify Total Balance Display', async ({ dashboardPage }) => {
    await expect(dashboardPage.welcomeMessage).toBeVisible();

    const accountBalanceSum = await dashboardPage.getAccountBalanceSum();
    const displayedTotal = await dashboardPage.getDashboardTotalBalance();

    expect(displayedTotal).toBe(accountBalanceSum);
  });
});