import { test } from '../../framework/fixtures/auth.fixture';
import { InventoryPage } from '../../framework/pages/inventory.page';
import { CartPage } from '../../framework/pages/cart.page';

test.describe('Cart Flow', () => {

  test('Add item to cart and verify cart contents',
    async ({ page, authenticated }) => {

      const inventory = new InventoryPage(page);
      const cart = new CartPage(page);

      const { name, price } =
        await inventory.addFirstItemToCart();

      await inventory.assertCartBadge(1);
      await inventory.openCart();

      await cart.assertItemVisible(
        name || '',
        price || ''
      );
  });

});
