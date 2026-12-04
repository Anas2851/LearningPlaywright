import { test, expect } from '@playwright/test';

test.describe('Login Scenario of TTA cart', () => {

    test('valid credentials', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/')
    });

    test('Invalid password', async ({ page }) => {
        await page.goto('https://app.thetestingacademy.com/')
    });

});


