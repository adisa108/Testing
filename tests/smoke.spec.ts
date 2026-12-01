import { test, expect } from './fixtures/shop.js';
test('catalog and checkout work @smoke', async ({shop, page}) => {
  await expect(page.getByRole('heading', {name:'Quality Corner', exact:true})).toBeVisible();
  await expect(page.locator('#products').getByRole('heading', {level:3})).toHaveCount(3);
  await shop.add('Testing Notebook');
  await shop.checkout();
  await expect(page.getByRole('status', {name:'Order result'})).toContainText('Total: $12.00');
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});
