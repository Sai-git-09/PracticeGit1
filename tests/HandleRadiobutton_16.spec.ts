import { expect, test } from "@playwright/test";
test("Handle Radio Button", async ({ page }) => {
    await page.goto("https://artoftesting.com/samplesiteforselenium");
    const MR=await page.locator('#male');
    await MR.check();
    await expect(MR).toBeChecked();
    await page.locator('#female').check();
    await expect(MR).not.toBeChecked();
})