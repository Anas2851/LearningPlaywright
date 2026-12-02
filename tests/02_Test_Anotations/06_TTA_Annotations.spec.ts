import {test, expect} from '@playwright/test';

test('verify', async ({ page }) => {

});

test.skip('checkout with paypal', async ({ page }) => {
    // never executes
});

test.only('login as Anas', async ({ page }) => {
    //only this test runs, everything else in the file is ignored
});

test.fail('cart total is wrong, BUG-451', async () =>{
    expect(90).toBe(100); // actually returns 90
});

test.fixme('upload 2GB file', async () => {
    // skipped, but flagged as "needs fixing"
});