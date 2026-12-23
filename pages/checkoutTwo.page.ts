import { expect, Locator, Page } from "@playwright/test";
import checkoutTwoLocators from "../locators/checkoutTwo.locators";
import { CheckoutCompletePage } from "./checkoutComplete.page";

export class CheckoutTwoPage {
    private readonly productNames: Locator;
    private readonly totalPrice: Locator;
    private readonly finishButton: Locator;

    constructor(public readonly page: Page) {
        this.productNames = checkoutTwoLocators.productNames(page);
        this.totalPrice = checkoutTwoLocators.totalPrice(page);
        this.finishButton = checkoutTwoLocators.finishButton(page);
    }

    async validateProductNamesAre(expectedNames: string[]) {
        await expect(this.productNames).toHaveText(expectedNames);
    }

    async validateTotalPriceIs(expectedPrice: string) {
        await expect(this.totalPrice).toHaveText(`Total: ${expectedPrice}`);
    }

    async clickFinishButton() {
        await this.finishButton.click();
        return new CheckoutCompletePage(this.page);
    }
}
