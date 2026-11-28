import type { Locator, Page } from '@playwright/test';

export class ProductPage {
  private readonly quantityInput: Locator;
  private readonly addToCartButton: Locator;
  private readonly successNotification: Locator;

  constructor(private readonly page: Page) {
    const product = page.locator('.product-essential');

    this.quantityInput = product.getByLabel('Qty:');

    this.addToCartButton = product.getByRole('button', {
      name: 'Add to cart',
      exact: true,
    });

    this.successNotification = page.getByText('The product has been added to your');
  }

  async goto(productPath: string): Promise<void> {
    await this.page.goto(productPath);
  }

  async addToCart(quantity: number = 1): Promise<void> {
    await this.quantityInput.fill(String(quantity));
    await this.addToCartButton.click();
    await this.successNotification.waitFor({ state: 'visible' });
  }
}
