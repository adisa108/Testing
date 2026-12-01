# 07. API contracts, validation, and UI/API boundaries

Estimated study and lab time: 4–5 hours. Complete the preceding module first.


API tests call the server through the `request` fixture without a browser. They can cover many validation branches quickly. Status alone is insufficient: a 200 response may contain the wrong total. Assert both the HTTP contract and business result.

The local practice server exposes `GET /api/health`, `GET /api/products`, and `POST /api/quote`. Prices are computed from server-known IDs, not from client-supplied prices. The quote response uses integer cents to avoid repeated floating-point currency operations. The browser checkout is a simulation using the same pricing module; it does not create a backend order.

```ts
const response = await request.post('/api/quote', {
  data: { items: [{ id: 2, quantity: 2 }], coupon: 'SAVE10' }
});
expect(response.status()).toBe(200);
expect(await response.json()).toEqual({
  subtotalCents: 3600, discountCents: 360, totalCents: 3240
});
```

**Lab:** Add tests for quantities `0`, `1`, `99`, and `100`; a malformed JSON body; and `GET /api/quote` returning 405. Document the maximum quantity per line and test its accepted boundary. Compare the catalog JSON used by the static site with the server catalog.

**Done when:** Invalid inputs return 400, wrong method returns 405, and totals have exact expected values. Do not point this full suite at Pages: static hosting has no Node API.

**Portfolio evidence:** API contract table and data-driven boundary tests, including the rationale for integer cents.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
