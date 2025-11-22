import { expect, test } from "@playwright/test";
test("Handle Multiple Env", async ({ page }) => {
    console.log(process.env.URL)
})