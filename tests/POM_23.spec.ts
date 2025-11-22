import { expect, test } from "@playwright/test";
import { Loginpage } from "../pages/Loginpage";
import { Homepage } from "../pages/Homepage";
import { Cartpage } from "../pages/Cartpage";
test("Varfication of cart",async({page})=>{
    const loginpage=new Loginpage(page)
    await loginpage.openapplication()
    await loginpage.login('standard_user','secret_sauce')
    const homePage=new Homepage(page)
    await expect(homePage.homePageHeading).toHaveText('Swag Labs')
    await homePage.backPackAddToCart()
    await expect(homePage.cartIcon).toHaveText("1")
    await expect(homePage.backPackRemoveFromCartButton).toBeVisible()
    await homePage.gotocart()
    const cartpage = new Cartpage(page)
    await expect(cartpage.verifyBackPack).toHaveText('Sauce Labs Backpack')
})