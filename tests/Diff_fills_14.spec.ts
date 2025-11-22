import { test } from "@playwright/test";
test("Fill Press and PressSeq Practice",async({page})=>{
    // await page.goto("https://ultimateqa.com/filling-out-forms/")
    // await page.locator('#et_pb_contact_name_0').fill("Test Automate")
    // aawait page.locator('#et_pb_contact_message_0').fill("Test Automate with message")
    // await page.locator('#et_pb_contact_name_0').pressSequentially("Test Automate")
    // await page.locator('#et_pb_contact_message_0').pressSequentially("Test Automate with m", {delay:1000})
     await page.goto("https://www.google.com/")
     await page.getByRole('combobox', { name: 'Search' }).pressSequentially("Test Automate")
     await page.getByRole('combobox', { name: 'Search' }).press("Backspace")
     //await page.getByRole('combobox', { name: 'Search' }).press("ArrowDown+ArrowDown+ArrowDown")
     await page.getByRole('combobox', { name: 'Search' }).press("Enter",{delay:1000})
    
})