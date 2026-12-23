import { Page } from "@playwright/test";

export default {
    confirmationMessage: (page: Page) => page.locator('//*[@data-test="complete-header"]'),
};
