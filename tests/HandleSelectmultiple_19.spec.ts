import { expect, test } from "@playwright/test";
test("Handle Muti-select dropdown with values and visible text", async ({ page }) => {
    await page.goto("https://demoqa.com/select-menu");
   // await page.locator('#cars').selectOption('Opel');
    await page.locator('#cars').selectOption(['Opel','Audi']);

})