import { Locator, Page } from "@playwright/test";
import loginLocators from "../locators/login.locators";
import { InventoryPage } from "./inventory.page";

export class LoginPage {
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    public page: Page;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = loginLocators.usernameInput(page);
        this.passwordInput = loginLocators.passwordInput(page);
        this.loginButton = loginLocators.loginButton(page);
    }

    async writeUsername(username: string) {
        await this.usernameInput.fill(username);
    }

    async writePassword(password: string) {
        await this.passwordInput.fill(password);
    }

    async clickLogin() {
        await this.loginButton.click();
        return new InventoryPage(this.page);
    }
}
