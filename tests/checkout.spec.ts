import { test, expect } from './fixtures/shop.js';
test('two products receive the SAVE10 discount', async ({shop, page}) => {
  await shop.add('Testing Notebook'); await shop.add('Bug Hunter Mug');
  await expect(page.getByTestId('subtotal')).toHaveText('$30.00');
  await shop.checkout('SAVE10');
  await expect(page.getByRole('status', {name:'Order result'})).toContainText('Total: $27.00');
});
test('invalid coupons preserve the cart', async ({shop, page}) => {
  await shop.add('Bug Hunter Mug'); await shop.checkout('NOPE');
  await expect(page.getByRole('status', {name:'Order result'})).toHaveText('Invalid coupon');
  await expect(page.getByTestId('cart-count')).toHaveText('1');
});
test('an empty cart cannot create an order', async ({shop, page}) => {
  await shop.checkout();
  await expect(page.getByRole('status', {name:'Order result'})).toHaveText('Cart is empty');
});
test('empty-cart action resets totals', async ({shop, page}) => {
  await shop.add('Locator Cheat Sheet');
  await page.getByRole('button', {name:'Empty cart', exact:true}).click();
  await expect(page.getByTestId('subtotal')).toHaveText('$0.00');
  await expect(page.getByTestId('cart-count')).toHaveText('0');
});
