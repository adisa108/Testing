import { test as base, expect, type Page } from '@playwright/test';
export class Shop {
  constructor(readonly page: Page) {}
  async open() { await this.page.goto('./'); }
  async add(name: string) { await this.page.getByRole('button', {name:`Add ${name} to cart`, exact:true}).click(); }
  async checkout(coupon = '') {
    await this.page.getByLabel('Customer name', {exact:true}).fill('Portfolio Tester');
    await this.page.getByLabel('Order email').fill('tester@example.com');
    await this.page.getByLabel('Coupon', {exact:true}).fill(coupon);
    await this.page.getByRole('button', {name:'Place practice order'}).click();
  }
}
export const test = base.extend<{shop: Shop}>({
  shop: async ({page}, use) => {const shop = new Shop(page); await shop.open(); await use(shop);}
});
export { expect };
