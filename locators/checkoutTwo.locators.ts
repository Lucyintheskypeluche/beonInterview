import { Page } from "@playwright/test";

export default {
    productNames: (page: Page) => page.locator('//div[@class="inventory_item_name"]'),
    totalPrice: (page: Page) => page.locator('//div[@data-test="total-label"]'),
    finishButton: (page: Page) => page.locator('//button[@id="finish"]'),
};
