import { test as base, type Page} from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { InventoryPage } from '../pages/inventory.page';

type Fixtures = {
    page: Page,
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
}

export const test = base.extend<Fixtures>({
    loginPage: async({ page }, use) => {
        await page.goto(process.env.UI_BASE_URL!);
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
    inventoryPage: async ({ loginPage }, use) => {
        //1. Login
        await loginPage.writeUsername(process.env.USERNAME!);
        await loginPage.writePassword(process.env.PASSWORD!);
        const inventoryPage = await loginPage.clickLogin();
        await use(inventoryPage);
    },



})

export { expect } from '@playwright/test';
