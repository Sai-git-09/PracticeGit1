import { Locator,Page } from "@playwright/test";
export class Cartpage{
    readonly page:Page
    readonly verifyBackPack:Locator
    
    constructor(page:Page){
        this.page=page
        this.verifyBackPack=page.locator('[data-test="inventory-item-name"]')
    }
}