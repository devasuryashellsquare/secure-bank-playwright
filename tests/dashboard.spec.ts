// tests/dashboard.spec.ts
import { test, expect } from '@playwright/test';

test('shows dashboard widgets', async ({ page }) => {
  await page.goto('dashboard');
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});