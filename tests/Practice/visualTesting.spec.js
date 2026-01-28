const { test, expect } = require('@playwright/test');

test("To Capture a screenshot", async ({ page }) => {

    await page.goto("https://saucelabs.com/");
    await page.screenshot({ path: "screenshots/ss.png" });
    await page.close();

});

test.only('Visual Testing', async ({ page }) => {

    await page.goto('https://saucelabs.com/');
    const ss = await page.screenshot();
    expect(ss).toMatchSnapshot('ss'); 
    
});

