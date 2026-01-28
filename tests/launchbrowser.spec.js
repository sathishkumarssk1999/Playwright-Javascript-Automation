const { test, chromium } = require('@playwright/test');

test("launch browser", async({}) => {

    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://www.amazon.in/");

    await page.hover('#nav-link-accountList-nav-line-1');
    await page.locator("//*[text()='Start here.']").click()

    await page.getByLabel("Enter your mobile number or email").fill("962236784599");
    await page.waitForTimeout(2000);
    await page.getByLabel("Enter your mobile number or email").fill("96222336784599");
    await page.getByRole("button", { name: "Continue" }).click();


});
