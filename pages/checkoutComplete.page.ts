import { expect, Locator, Page } from "@playwright/test";
import checkoutCompleteLocators from "../locators/checkoutComplete.locators";

export class CheckoutCompletePage {
    private readonly confirmationMessage: Locator;

    constructor(public readonly page: Page) {
        this.confirmationMessage = checkoutCompleteLocators.confirmationMessage(page);
    }

    async validateConfirmationMessageIs(expectedMessage: string) {
        await expect(this.confirmationMessage).toHaveText(expectedMessage);
    }
}
