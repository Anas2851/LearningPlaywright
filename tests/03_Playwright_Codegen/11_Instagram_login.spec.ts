import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.instagram.com/accounts/login/?hl=en');
  await page.getByRole('textbox', { name: 'Mobile number, username or' }).click();
  await page.locator('div').filter({ hasText: /^The login information you entered is incorrect\. Find your account and log in\.$/ }).nth(5).click();
  await page.getByRole('textbox', { name: 'Mobile number, username or' }).dblclick();
  await page.getByRole('textbox', { name: 'Mobile number, username or' }).fill('anasshai');
  await page.getByRole('textbox', { name: 'Mobile number, username or' }).press('Tab');
  await page.getByRole('textbox', { name: 'Password' }).fill('1596582');
  await page.getByRole('button', { name: 'Log In', exact: true }).click();
  await page.getByRole('button', { name: 'Log In', exact: true }).click();
  await expect(page.locator('#login_form')).toContainText('The login information you entered is incorrect. Find your account and log in.');
});

