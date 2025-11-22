import {test, expect} from "@playwright/test";

test("Visual Testing Verification",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/tables");
    // await expect(page).toHaveScreenshot();
    // await expect(page).toHaveScreenshot("VisualTesting.png");
    // await expect(page).toHaveScreenshot(["ChildFolder1/ChildFolder2","VisualTestingWithChildFolder1.png"]);
    // await expect(page).toHaveScreenshot(["ChildFolder3","abc","VisualTestingWithChildFolder2.png"]);
    // await expect(page).toHaveScreenshot("FullNamePractice.png",{fullPage:true});
    // await expect(page).toHaveScreenshot("MaxDiffPixelPractice.png",{maxDiffPixels:800})
    // await expect(page).toHaveScreenshot("MaxDiffPixelRatioPractice.png",{maxDiffPixelRatio:0.60})
    //await expect(page).toHaveScreenshot("MaskPage1.png",{mask:[page.locator("//table[@id='table1']//tbody//tr//td[4]")]});
    //await expect(page).toHaveScreenshot("MultiMask.png",{mask:[page.locator("//table[@id='table1']//tbody//tr//td[4]"), page.locator("#table2")]})
    //await expect(page.locator("#table1")).toHaveScreenshot("TableVerification.png")
    //await expect(page.locator("#table1")).toHaveScreenshot("TableVerification2.png",{mask:[page.locator("//table[@id='table1']//tbody//tr//td[4]")]});
    //await expect(page).toHaveScreenshot("IphoneTesting.png");
    await expect(page).toHaveScreenshot("UpdatePractice.png");
});