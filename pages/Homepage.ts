import { Locator,Page } from "@playwright/test";
export class Homepage{
    readonly page: Page
    readonly homePageHeading:Locator
    readonly backPackAddToCartButton: Locator
    readonly backPackRemoveFromCartButton: Locator
    readonly cartIcon: Locator
    constructor(page:Page){
        this.page=page
        this.homePageHeading=page.getByText('Swag Labs')
        this.backPackAddToCartButton=page.getByTestId('add-to-cart-sauce-labs-backpack')
        this.backPackRemoveFromCartButton=page.getByTestId('remove-sauce-labs-backpack')
        this.cartIcon=page.locator("id=shopping_cart_container")
    }
    async backPackAddToCart(){
        await this.backPackAddToCartButton.click()
    }
    async gotocart(){
        await this.cartIcon.click()
    }
    async backPackTRemoveFromCart(){
        await this.backPackRemoveFromCartButton.click()
    }
}

