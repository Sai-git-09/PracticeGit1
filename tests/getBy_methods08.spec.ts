import{test} from "@playwright/test";
test("Practice of getBy Methodes",async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login?returnUrl=%2F")
    await page.getByLabel("Email:",{exact:true}).fill("testcodeautomate@gmail.com")
    
    console.log(await page.getByText("New Customer").textContent())
    await page.getByAltText("nopCommerce demo store").click()
    await page.getByTitle("Show products in category Electronics").first().click()
    await page.getByPlaceholder("Search store").fill("Mobile")
    await page.getByRole('button', { name: 'Search' }).click()

    await page.goto("https://www.saucedemo.com/")
    await page.getByTestId("username").fill("Welcome")
})
