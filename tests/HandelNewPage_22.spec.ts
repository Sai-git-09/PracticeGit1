import { expect, test } from "@playwright/test";
test("Handle New Pages",async({context})=>{
    const page01=await context.newPage()
    await page01.goto("https://testpages.eviltester.com/styled/index.html")
    await expect(page01).toHaveTitle('Web Testing and Automation Practice Application Pages')
    const Respage=context.waitForEvent('page')
    await page01.locator('#basicpagetest').click()
    const newpage01=await Respage
    await newpage01.getByText("Indux").click()
})