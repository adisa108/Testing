import { test, expect } from '@playwright/test';
test.beforeEach(async ({page}) => { await page.goto('./'); });
test('club form accepts a valid member', async ({page}) => {
  await page.getByLabel('Name', {exact:true}).fill('Ada');
  await page.getByLabel('Email', {exact:true}).fill('ada@example.com');
  await page.getByLabel('Testing experience').selectOption('some');
  await page.getByRole('checkbox', {name:'Send me testing tips'}).check();
  await page.getByRole('button', {name:'Join club'}).click();
  await expect(page.locator('#signup-message')).toHaveText('Welcome, Ada!');
});
test('invalid checkout email is blocked by browser validation', async ({page}) => {
  await page.getByLabel('Customer name', {exact:true}).fill('Ada');
  const email = page.getByLabel('Order email'); await email.fill('invalid');
  await page.getByRole('button', {name:'Place practice order'}).click();
  await expect.poll(() => email.evaluate(el => (el as HTMLInputElement).validity.valid)).toBe(false);
  await expect(page.getByRole('status', {name:'Order result'})).toBeEmpty();
});
