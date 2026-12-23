import { Page } from "@playwright/test";

export default {
    cartLink: (page: Page) => page.locator('//a[@data-test="shopping-cart-link"]'),
    

}