import { test, expect } from '@playwright/test';
test('health endpoint is ready', async ({request}) => {
  const response = await request.get('/api/health'); expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({status:'ok'});
});
test('catalog contract matches the published static catalog', async ({request}) => {
  const response = await request.get('/api/products'); expect(response.status()).toBe(200);
  const catalog = await response.json(); expect(catalog).toHaveLength(3);
  for (const product of catalog) expect(product).toEqual({id:expect.any(Number), name:expect.any(String), price:expect.any(Number)});
  const published = await request.get('/api/products.json'); expect(await published.json()).toEqual(catalog);
});
test('quote calculates a server-side discount', async ({request}) => {
  const response = await request.post('/api/quote', {data:{items:[{id:1,quantity:2}],coupon:'SAVE10'}});
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({subtotalCents:2400,discountCents:240,totalCents:2160});
});
for (const [label, items] of [ ['empty', []], ['unknown product', [{id:999,quantity:1}]],
  ['negative quantity', [{id:1,quantity:-1}]], ['fractional quantity', [{id:1,quantity:1.5}]] ] as const) {
  test(`quote rejects ${label}`, async ({request}) => {
    const response = await request.post('/api/quote', {data:{items}});
    expect(response.status()).toBe(400); expect(await response.json()).toHaveProperty('error');
  });
}
test('quote rejects unknown coupon', async ({request}) => {
  const response = await request.post('/api/quote', {data:{items:[{id:1,quantity:1}],coupon:'NOPE'}});
  expect(response.status()).toBe(400); expect(await response.json()).toEqual({error:'Invalid coupon'});
});
