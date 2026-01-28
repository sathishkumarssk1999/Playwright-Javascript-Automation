const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

let page;

Given('I navigate to the OrangeHRM login page', async function () {
    page = this.page; // assumes you are initializing 'page' in your Cucumber World
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
});

When('I enter username {string} and password {string}', async function (username, password) {
    await page.locator('//input[@name="username"]').fill(username);
    await page.locator('//input[@name="password"]').fill(password);
});

When('I click the login button', async function () {
    await page.locator('//button[@type="submit"]').click();
});

Then('I should see an error message {string}', async function (expectedMessage) {
    const msg = page.locator(`//*[text()="${expectedMessage}"]`);
    await expect(msg).toHaveText(expectedMessage);
});
