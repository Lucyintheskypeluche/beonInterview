import { Locator, Page } from "@playwright/test";
import topbarLocators from "../locators/topbar.locators";
import { CartPage } from "./cart.page";

export class TopbarPage {

    private readonly cartLink: Locator;
    public page : Page;

    constructor(page: Page){
        this.page = page;
        this.cartLink = topbarLocators.cartLink(page);
    }

    async goToCartPage() {
        await this.cartLink.click();
        return new CartPage(this.page);
    }

}
