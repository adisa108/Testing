export const catalog = [
  { id: 1, name: 'Testing Notebook', price: 12 },
  { id: 2, name: 'Bug Hunter Mug', price: 18 },
  { id: 3, name: 'Locator Cheat Sheet', price: 5 }
];
export function quote(items, coupon = '') {
  if (!Array.isArray(items) || !items.length) throw new Error('Cart is empty');
  if (coupon && coupon !== 'SAVE10') throw new Error('Invalid coupon');
  const subtotalCents = items.reduce((sum, item) => {
    const product = catalog.find(p => p.id === item.id);
    if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 99)
      throw new Error('Invalid item');
    return sum + product.price * 100 * item.quantity;
  }, 0);
  const discountCents = coupon === 'SAVE10' ? Math.round(subtotalCents * 0.1) : 0;
  return { subtotalCents, discountCents, totalCents: subtotalCents - discountCents };
}
