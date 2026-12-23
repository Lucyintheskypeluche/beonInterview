import { expect, type Page } from "@playwright/test";
import inventoryLocators from "../locators/inventory.locators";

export class InventoryPage {
    public page : Page;

    constructor(page: Page) {
        this.page = page;
    }

    inventoryItemByTitle(title: string) {
        return inventoryLocators.inventoryItem(this.page, title);
    }

    async addProductsToCartByTitle(title: string){
        const item = this.inventoryItemByTitle(title);
        await item.click();
        const text = await item.textContent();
        expect(text).toBe('Remove')
    }
}
