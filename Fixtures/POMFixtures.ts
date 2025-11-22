import {test as baseTest} from "@playwright/test";
import { Loginpage } from "../pages/Loginpage";
import { Homepage } from "../pages/Homepage";
import { Cartpage } from "../pages/Cartpage";
type MyPomFixtures = {
    loginPage:Loginpage;
    homePage:Homepage;
    cartPage:Cartpage;
}
export const test = baseTest.extend< MyPomFixtures>({
    loginPage:async({page},use)=>{
        const loginPage= new Loginpage(page)
        await use(loginPage)
    },
    homePage:async({page},use)=>{
        const homePage= new Homepage(page)
        await use(homePage)
    },
    cartPage:async({page},use)=>{
        const cartPage= new Cartpage(page)
        await use(cartPage)
    },
})
