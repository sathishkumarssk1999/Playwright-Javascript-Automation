import { test, expect } from '@playwright/test'
import { LoginPage } from '../PageObjects/LoginPage'
import { Dashboard } from '../PageObjects/Dashboard'

//const {test, expect} = require('@playwright/test');

test('Create Employee test', async ({ page }) => {
    const loginPage = new LoginPage(page)
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await loginPage.login("Admin", "admin123");
    
    const dashboard = new Dashboard(page);
    await dashboard.selectOption("Leave");
})