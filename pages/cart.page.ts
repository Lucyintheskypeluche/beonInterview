import { expect, Locator, Page } from "@playwright/test";
import cartLocators from "../locators/cart.locators";
import { CheckoutOnePage } from "./checkoutOne.page";

export class CartPage {

    private readonly cartItems: Locator;
    private readonly checkoutButton: Locator;
    public page: Page;

    constructor(page: Page){
        this.page = page;
        this.cartItems = cartLocators.cartItems(page);
        this.checkoutButton = cartLocators.checkoutButton(page);
    }

    async validateCartItemsCountIs(expectedCount: number) {
        await expect(this.cartItems).toHaveCount(expectedCount);
    }

    async clickCheckoutButton() {
        await this.checkoutButton.click();
        return new CheckoutOnePage(this.page);
    }

}
