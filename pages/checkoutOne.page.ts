import { Locator, Page } from "@playwright/test";
import checkoutOneLocators from "../locators/checkoutOne.locators";
import { CheckoutTwoPage } from "./checkoutTwo.page";

export class CheckoutOnePage {
    private readonly firstNameInput: Locator;
    private readonly lastNameInput: Locator;
    private readonly zipCodeInput: Locator;
    private readonly continueButton: Locator;

    constructor(public readonly page: Page) {
        this.firstNameInput = checkoutOneLocators.firstNameInput(page);
        this.lastNameInput = checkoutOneLocators.lastNameInput(page);
        this.zipCodeInput = checkoutOneLocators.zipCodeInput(page);
        this.continueButton = checkoutOneLocators.continueButton(page);
    }

    async writeFirstName(firstName: string) {
        await this.firstNameInput.fill(firstName);
    }

    async writeLastName(lastName: string) {
        await this.lastNameInput.fill(lastName);
    }

    async writeZipCode(zipCode: string) {
        await this.zipCodeInput.fill(zipCode);
    }

    async clickContinueButton() {
        await this.continueButton.click();
        return new CheckoutTwoPage(this.page);
    }
}
