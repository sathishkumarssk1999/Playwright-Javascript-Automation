const { test, expect } = require('@playwright/test')

test("Check and uncheck option and text Content", async ( { page } )  => {

    await page.goto("https://seleniumpractise.blogspot.com/")

    await page.locator("//*[text()='Selenium']/preceding-sibling::td//input").check()

    const loc = await page.locator("//td[text()='Selenium']").textContent()

    await page.locator("//*[text()='Selenium']/preceding-sibling::td//input").uncheck()

    console.log(loc)

    await page.locator("(//a[text()='Spinner Demo For Playwright'])[1]").click()

    await page.waitForTimeout(5000)

});

test(" Print the all drop down values into console ", async ( { page } )  => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const drop = await page.locator("#country").allTextContents()

    for ( let char of drop){
        console.log(char)
    }

});

test(" Select and print the one option form the drop down" , async ( { page } )  => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const drop = page.locator("#country")

    await drop.selectOption('United Kingdom')

    const v =  await drop.inputValue()

    console.log(v)

    const text = await page.locator('#country option:checked').textContent();

    console.log(text);

});

test(" Multi select the drop down values ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  const drop = page.locator("#colors")

// await drop.selectOption(['Red', 'Blue'])

  await drop.selectOption([
    { index: 1 },
    { index: 3 }
  ])

  await page.waitForTimeout(3000)

});

test(" Handle Dynamic Button ", async ( { page } )  => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const button = page.locator('button.start, button.stop');

    await expect(button).toHaveText("START")

    await button.click()

    await expect(button).toHaveText("STOP");

    await button.click()

    await expect(button).toHaveText("START");

});

test(" Handle Alerts and Popups ", async ( { page } )  => {

    await page.goto("https://testautomationpractice.blogspot.com/")

    const b1 = page.locator('//*[text()="Simple Alert"]');

    await b1.click()

    page.on('click the alert popup', (dialog) => {
      dialog.accept()
    })

    await page.waitForTimeout(3000)

    const b2 = page.locator('//*[text()="Confirmation Alert"]');

    await b2.click()

    page.on(' click the confimation popup', (dialog) => {
      dialog.dismiss()
    })

    await page.waitForTimeout(3000)

    const b3 = page.locator('//*[text()="Prompt Alert"]');

    await b3.click()

    page.on(' click the prompt alert', (dialog) => {
      dialog.accept("Playwright")
    })

    await page.waitForTimeout(3000)


});

test(" Handle calender icons ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  const dateInput = page.locator("#datepicker")
  
  await dateInput.fill("02/02/2000");

  await page.waitForTimeout(2000)

  await dateInput.press('Enter');

  await page.waitForTimeout(2000)

  await page.locator("//*[text()='Copy Text']").dblclick();

  await page.waitForTimeout(2000)

});

test(" Handle Drag and Drop ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  const drag = page.locator("#draggable")
  
  const drop = page.locator("#droppable")

  await drag.dragTo(drop)

  await page.waitForTimeout(2000)

});

test(" Handle Upload files ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  const files = page.locator("#singleFileInput")

  await files.setInputFiles('TestData/TestData.xlsx')

  await page.waitForTimeout(2000)

});

test(" Handle Hover option ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  await page.hover("//*[text()='Point Me']")

  await page.click('//*[text()="Mobiles"]')

  await page.waitForTimeout(2000)

});

test(" Multi select combo box ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  const drop = page.locator("#comboBox")

  await drop.fill('Item 1')

  await page.keyboard.press('Enter')

  await page.waitForTimeout(3000)

});

test(" Practice File download ", async ( { page } )  => {

  await page.goto("https://commitquality.com/practice-file-download")

  const [ download ] =  await Promise.all([
    page.waitForEvent('download'),
    page.click('//*[text()="Download File"]')
  ])

  const fileName = download.suggestedFilename();
  console.log('Downloaded file:', fileName);

});

test.only(" Handle Multiple Tab ", async ( { page } )  => {

  await page.goto("https://testautomationpractice.blogspot.com/")

  const drop = page.locator("#PopUp")

  await page.waitForTimeout(3000)

});