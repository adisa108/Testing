import { quote } from './pricing.js';
const products = document.querySelector('#products');
const count = document.querySelector('[data-testid="cart-count"]');
const subtotal = document.querySelector('[data-testid="subtotal"]');
const message = document.querySelector('#checkout-message');
const cart = new Map();
const money = cents => `$${(cents / 100).toFixed(2)}`;
function updateCart() {
  const items = [...cart].map(([id, quantity]) => ({ id, quantity }));
  count.textContent = String(items.reduce((sum, item) => sum + item.quantity, 0));
  subtotal.textContent = money(items.length ? quote(items).subtotalCents : 0);
}
async function loadProducts() {
  try {
    const response = await fetch('./api/products.json');
    if (!response.ok) throw new Error('Catalog unavailable');
    for (const product of await response.json()) {
      const article = document.createElement('article'); article.className = 'product';
      const title = document.createElement('h3'); title.textContent = product.name;
      const price = document.createElement('p'); price.textContent = money(product.price * 100);
      const button = document.createElement('button'); button.type = 'button';
      button.textContent = `Add ${product.name} to cart`;
      button.addEventListener('click', () => {
        const quantity = cart.get(product.id) || 0;
        if (quantity < 99) cart.set(product.id, quantity + 1);
        message.textContent = ''; updateCart();
      });
      article.append(title, price, button); products.append(article);
    }
  } catch { products.textContent = 'Catalog unavailable. Please reload.'; }
}
document.querySelector('#signup-form').addEventListener('submit', event => {
  event.preventDefault(); const form = event.currentTarget;
  document.querySelector('#signup-message').textContent = `Welcome, ${new FormData(form).get('name')}!`;
  form.reset();
});
document.querySelector('#checkout-form').addEventListener('submit', event => {
  event.preventDefault();
  try {
    const result = quote([...cart].map(([id, quantity]) => ({id, quantity})), document.querySelector('#coupon').value.trim());
    message.textContent = `Practice order confirmed. Total: ${money(result.totalCents)}. No payment collected.`;
    cart.clear(); updateCart();
  } catch (error) { message.textContent = error.message; }
});
document.querySelector('#reset-cart').addEventListener('click', () => {cart.clear(); updateCart(); message.textContent = 'Cart cleared';});
loadProducts();
