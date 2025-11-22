import { expect, test } from "@playwright/test";
test("Handle Iframe/frame01", async ({ page }) => {
await page.goto('https://www.w3schools.com/html/tryit.asp?filename=tryhtml5_input_form');
let cont=page.frame("iframeResult")
await cont.locator("fname").fill("Automation testing")
})
test("Handle Iframe/frame02", async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_iframe.asp', { timeout: 60000 });
    let cont=page.frame({url:'https://www.w3schools.com/html/default.asp'})
    await cont.getByLabel('Button to open search field').click()
    await cont?.getByPlaceholder('Search').fill('Automation')
})
test("Handle Iframe/frame03", async ({ page }) => {
    await page.goto('https://www.w3schools.com/html/html_iframe.asp', { timeout: 60000 });
    let cont=page.frameLocator("['title=W3Schools HTML Tutorial']")
    await cont.getByLabel('Button to open search field').click()
    await cont?.getByPlaceholder('Search').fill('Automation')
})