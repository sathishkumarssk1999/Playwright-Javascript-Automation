import { test, expect } from '@playwright/test'
import { LoginPage } from '../PageObjects/LoginPage'
const dataset = JSON.parse(JSON.stringify(require('../TestData/LoginTestData.json')))


test(`Login Test ${dataset[0].useCase}`, async ({ page }) => {
    const loginPage = new LoginPage(page)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await loginPage.login(dataset[0].username, dataset[0].password)
    expect(await page.locator("span h6").textContent()).toContain("Dashboard")
})


test(`Login Test ${dataset[1].useCase}`, async ({ page }) => {
    const loginPage = new LoginPage(page)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await loginPage.login(dataset[1].username, dataset[1].password)
    expect(await page.locator("div[role='alert'] p").textContent()).toEqual("Invalid credentials")
})

