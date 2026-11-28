import { test, expect } from '@playwright/test';
import { ProductPage } from '../../src/pages/ProductPage';
import { CartPage } from '../../src/pages/CartPage';

test.describe('Shopping Cart', () => {
  const productName = 'Black & White Diamond Heart';
  const productPath = '/black-white-diamond-heart';

  let productPage: ProductPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    productPage = new ProductPage(page);
    cartPage = new CartPage(page);
  });

  test('should add multiple units and calculate subtotal correctly', async () => {
    await productPage.goto(productPath);
    await productPage.addToCart(2);
    await cartPage.goto();

    await expect(cartPage.productRow(productName)).toBeVisible();
    await expect(cartPage.quantityInput(productName)).toHaveValue('2');
    await expect(cartPage.productSubtotal(productName)).toHaveText('260.00');
  });

  test('should consolidate duplicate products into a single cart row', async () => {
    await productPage.goto(productPath);
    await productPage.addToCart();

    await productPage.goto(productPath);
    await productPage.addToCart();

    await cartPage.goto();

    await expect(cartPage.productRow(productName)).toHaveCount(1);
    await expect(cartPage.quantityInput(productName)).toHaveValue('2');
    await expect(cartPage.productSubtotal(productName)).toHaveText('260.00');
  });

  test('should recalculate subtotal after updating quantity', async () => {
    await productPage.goto(productPath);
    await productPage.addToCart();
    await cartPage.goto();

    await cartPage.updateQuantity(productName, 3);
    await cartPage.goto();

    await expect(cartPage.quantityInput(productName)).toHaveValue('3');
    await expect(cartPage.productSubtotal(productName)).toHaveText('390.00');
  });

  test('should empty the cart after removing its only product', async () => {
    await productPage.goto(productPath);
    await productPage.addToCart();
    await cartPage.goto();

    await cartPage.removeProduct(productName);

    await expect(cartPage.productRow(productName)).toHaveCount(0);
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
