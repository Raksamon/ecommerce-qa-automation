import { Page, expect } from '@playwright/test';

export class CartPage {
  constructor(private page: Page) {}

  async assertItemVisible(name: string, price: string) {
    const item = this.page.locator('.cart_item');

    await expect(item.locator('.inventory_item_name'))
      .toHaveText(name);

    await expect(item.locator('.inventory_item_price'))
      .toHaveText(price);
  }

  async assertCartNotEmpty() {
    await expect(this.page.locator('.cart_item')).toBeVisible();
  }
}
