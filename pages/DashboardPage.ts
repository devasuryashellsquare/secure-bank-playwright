import { type Locator, type Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly secureBankLogoText: Locator;
  readonly darkmodeToggle: Locator;
  readonly notifications: Locator;
  readonly logoutButton: Locator;
  readonly transferMoneyAction: Locator;
  readonly welcomeMessage: Locator;
  readonly totalBalance: Locator;
  readonly accountBalances: Locator;


  constructor(page: Page) {
    this.page = page;
    // Replace these with the exact roles / testids from your DOM inspection
    this.secureBankLogoText = page.getByRole('link', { name: 'SecureBank' });
    this.darkmodeToggle = page.getByRole('button', { name: /dark mode|light mode/i });
    this.notifications = page.getByTestId('notifications');
    this.logoutButton = page.getByRole('button', { name: /logout|sign out/i });
    this.transferMoneyAction = page.getByRole('button', { name: /transfer money/i });
    this.welcomeMessage = page.getByRole('heading', { name: 'Welcome back, Alex' });
    this.totalBalance = page.getByText(/^\$[\d,]+\.\d{2}$/);
    this.accountBalances = page.locator('[data-testid="account-row-balance"]');
  }

  async goto() {
    // Remember: NO leading slash so /bank/ stays intact
    await this.page.goto('dashboard');
  }

  async openSection(linkName: string) {
    await this.page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', { name: linkName, exact: true })
      .click();
  }

  async getAccountBalanceSum() {
    await this.openSection('Accounts');
    await this.accountBalances.first().waitFor();

    const balanceTexts = await this.accountBalances.allTextContents();
    return balanceTexts
      .map((balance) => Number(balance.replace(/[$,]/g, '')))
      .reduce((sum, balance) => sum + balance, 0);
  }

  async getDashboardTotalBalance() {
    await this.goto();

    const balanceText = await this.totalBalance.textContent();
    return Number(balanceText?.replace(/[$,]/g, '') ?? 0);
  }

  async logout() {
    await this.logoutButton.click();
  }
}