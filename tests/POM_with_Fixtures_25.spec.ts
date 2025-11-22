import { expect } from "@playwright/test";
import { test } from "../Fixtures/POMFixtures"
test("Varfication of cart",async({page,loginPage,homePage,cartPage})=>{
    await loginPage.openapplication()
    await loginPage.login('standard_user','secret_sauce')
    await expect(homePage.homePageHeading).toHaveText('Swag Labs')
    await homePage.backPackAddToCart()
    await expect(homePage.cartIcon).toHaveText("1")
    await expect(homePage.backPackRemoveFromCartButton).toBeVisible()
    await homePage.gotocart()
    await expect(cartPage.verifyBackPack).toHaveText('Sauce Labs Backpack')
})