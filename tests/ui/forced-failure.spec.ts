import { test, expect } from '@playwright/test';
import { ProductPage } from '../../src/pages/ProductPage';
import { CartPage } from '../../src/pages/CartPage';

test('should demonstrate screenshot capture on forced failure', async ({ page }) => {
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  const productName = 'Black & White Diamond Heart';

  await productPage.goto('/black-white-diamond-heart');
  await productPage.addToCart(2);
  await cartPage.goto();

  //Intentionally incorrect subtotal to show the failure on the report
  await expect(cartPage.productSubtotal(productName)).toHaveText('999.00');
});
