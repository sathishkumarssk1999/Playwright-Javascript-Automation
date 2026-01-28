const { test, expect } = require('@playwright/test');

test.use({ Viewport: null })

test("Error Message", async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator('//input[@name="username"]').fill("Admin");
    await page.locator('//input[@name="password"]').fill("Admin123");
    await page.locator('//button[@type="submit"]').click();
    const textContent = await page.locator('//*[text()="Invalid credentials"]').textContent();
    console.log(textContent);
    const msg = page.locator('//*[text()="Invalid credentials"]');
    await expect(msg).toHaveText("Invalid credentials");

});

test.only("Error Message with builtin locators", async ({ page }) => {

    // Navigate to the login page
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Fill in username and password using getByPlaceholder
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("Admin123");

    // Click the login button using getByRole
    await page.getByRole("button", { name: "Login" }).click();

    await page.waitForTimeout(5000);

    // Assert the error message using getByText
    const errorMsg = await page.getByText("Invalid credentials");
    await expect(errorMsg).toHaveText("Invalid credentials");

    console.log(await errorMsg.textContent());

  
});