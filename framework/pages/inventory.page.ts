import { Page, expect } from '@playwright/test';

export class InventoryPage {
  constructor(private page: Page) {}

  async addFirstItemToCart() {
    const firstItem = this.page.locator('.inventory_item').first();

    const name = await firstItem
      .locator('.inventory_item_name')
      .textContent();

    const price = await firstItem
      .locator('.inventory_item_price')
      .textContent();

    await firstItem.locator('button').click();

    return { name, price };
  }

  async assertCartBadge(count: number) {
    await expect(this.page.locator('.shopping_cart_badge'))
      .toHaveText(count.toString());
  }

  async openCart() {
    await this.page.locator('.shopping_cart_link').click();
  }
}
