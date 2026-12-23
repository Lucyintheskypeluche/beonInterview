import { Page } from "@playwright/test"

export default{
    inventoryItem :(page: Page, title: string) => page.locator('//div[text()="'+ title +'"]/ancestor::div[@class="inventory_item"]//button'),
    
}