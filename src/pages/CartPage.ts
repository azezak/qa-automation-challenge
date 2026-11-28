import type { Locator, Page } from '@playwright/test';

export class CartPage {
  private readonly updateCartButton: Locator;
  readonly emptyCartMessage: Locator;

  constructor(private readonly page: Page) {
    this.updateCartButton = page.getByRole('button', {
      name: 'Update shopping cart',
      exact: true,
    });

    this.emptyCartMessage = page.getByText('Your Shopping Cart is empty!');
  }

  async goto(): Promise<void> {
    await this.page.goto('/cart');
  }

  productRow(productName: string): Locator {
    return this.page.getByRole('row').filter({
      has: this.page.getByRole('link', {
        name: productName,
        exact: true,
      }),
    });
  }

  quantityInput(productName: string): Locator {
    return this.productRow(productName).getByRole('textbox');
  }

  async updateQuantity(productName: string, quantity: number): Promise<void> {
    await this.quantityInput(productName).fill(String(quantity));
    await this.updateCartButton.click();
  }

  async removeProduct(productName: string): Promise<void> {
    await this.productRow(productName).getByRole('checkbox').check();
    await this.updateCartButton.click();
  }

  productSubtotal(productName: string): Locator {
    return this.productRow(productName).locator('.product-subtotal');
  }
}
