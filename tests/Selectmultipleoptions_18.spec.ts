import { expect, test } from "@playwright/test";
test("Handle select dropdown with values and visible text", async ({ page }) => {
    await page.goto("https://artoftesting.com/samplesiteforselenium");
    //await page.locator('#testingDropdown').selectOption('Performance Testing')
    //await page.locator('#testingDropdown').selectOption({value:'Performance'})
    //await page.locator('#testingDropdown').selectOption({label:'Database Testing'})
    await page.locator('#testingDropdown').selectOption({index:2})
})

test("Handle select dropdown with lable", async ({ page }) => {
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label");
    await page.locator('iframe[name="iframeResult"]').contentFrame().getByLabel('Choose a car:').selectOption('Mercedes') 
})