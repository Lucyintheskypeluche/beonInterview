import { Page } from "@playwright/test";

export default {

    usernameInput: (page: Page) => page.locator('//input[@id="user-name"]'),
    passwordInput: (page: Page) => page.locator('//input[@id="password"]'),

    loginButton: (page: Page) => page.locator('//input[@id="login-button"]'),

}