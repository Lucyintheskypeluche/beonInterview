import { test, expect } from '../../fixtures/saucedemo.fixture';
import { TopbarPage } from '../../pages/topbar.page';

test('UI example', async ({ inventoryPage }) => {
  await expect(inventoryPage.page).toHaveURL('https://www.saucedemo.com/inventory.html');
  //2.Inventory Page
  const items = ['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt'];
  for (const item of items) {
    await inventoryPage.addProductsToCartByTitle(item);
  }

  //3. Cart Verification
  const topbarPage = new TopbarPage(inventoryPage.page);
  const cartPage = await topbarPage.goToCartPage();
  await cartPage.validateCartItemsCountIs(items.length);

  //4. Complete Purchase
  const checkoutOnePage = await cartPage.clickCheckoutButton();
  await checkoutOnePage.writeFirstName('Demo');
  await checkoutOnePage.writeLastName('Shopper');
  await checkoutOnePage.writeZipCode('01234');

  const checkoutTwoPage = await checkoutOnePage.clickContinueButton();
  await checkoutTwoPage.validateProductNamesAre(items);
  await checkoutTwoPage.validateTotalPriceIs('$49.66');

  const checkoutCompletePage = await checkoutTwoPage.clickFinishButton();
  await checkoutCompletePage.validateConfirmationMessageIs('Thank you for your order!');
});

