import {test, expect, Locator} from '@playwright/test';

test('Verify the error message in wingify', async ({page}) => {
    await page.goto("https://app.wingify.com");
    
    let userName:Locator = page.locator("#login-username");
    await userName.fill("abc@gmail.com");
    // await page.pause();

    let userPassword:Locator = page.locator("#login-password");
    await userPassword.fill("123");

    let signIn:Locator = page.locator("#js-login-btn");
    await signIn.click();

    await page.waitForTimeout(3000);

    let error_element:Locator = page.locator("#js-notification-box-msg");
    // Assertion - Verify
    let error_msg_text = await error_element.innerText();
    console.log(error_msg_text);

});