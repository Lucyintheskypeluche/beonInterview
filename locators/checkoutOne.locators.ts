import { Page } from "@playwright/test";

export default {
    // TODO: Add the XPath for each shipping input.
    firstNameInput: (page: Page) => page.locator('xpath=//input[@data-test="firstName"]'),
    lastNameInput: (page: Page) => page.locator('xpath=//input[@data-test="lastName"]'),
    zipCodeInput: (page: Page) => page.locator('xpath=//input[@data-test="postalCode"]'),
    continueButton: (page: Page) => page.locator('//input[@id="continue"]'),
};
