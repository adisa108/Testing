import { test, expect } from '@playwright/test';
test('catalog outage presents a recovery message', async ({page}) => {
  await page.route('**/api/products.json', route => route.fulfill({status:503, body:'Unavailable'}));
  await page.goto('./');
  await expect(page.locator('#products')).toHaveText('Catalog unavailable. Please reload.');
});
test('intercepting the real catalog preserves usable products', async ({page}) => {
  // Await the real response before fulfilling: route.fetch is the network boundary.
  await page.route('**/api/products.json', async route => {
    const response = await route.fetch(); await route.fulfill({response});
  });
  await page.goto('./');
  await expect(page.getByRole('button', {name:'Add Testing Notebook to cart', exact:true})).toBeEnabled();
});
