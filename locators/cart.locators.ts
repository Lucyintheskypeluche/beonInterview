import { Page } from "@playwright/test";

export default {
    cartItems: (page: Page) => page.locator('//div[@class="cart_item"]'),
    checkoutButton: (page: Page) => page.locator('//button[@id="checkout"]')
}