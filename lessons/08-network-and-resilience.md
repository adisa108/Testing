# 08. Network simulation and recovery behavior

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


Network interception lets you produce failure states predictably. A mock proves how the frontend handles a specific response; it does not prove the real backend returns that response. Keep at least one unmocked happy path and API contract test.

Read both cases in `tests/network.spec.ts`. One fulfills the catalog with a 503 status and checks the recovery message. The other fetches and forwards the actual response. Register interception before `goto`, since a late route can miss the request.

```ts
await page.route('**/api/products.json', route =>
  route.fulfill({ status: 200, contentType: 'application/json', body: '[]' })
);
```

An empty catalog currently displays no product cards. That differs from an outage, which displays a message. Decide what an empty catalog should communicate before changing the app.

**Lab:** Implement a meaningful empty-catalog message and test it. Add malformed JSON and aborted-request cases. For each, assert that the shopper can understand what happened and cannot place a successful empty order. Keep these tests distinct from the live catalog contract test.

**Done when:** Tests deterministically trigger all three response classes, no external service is required, and the normal catalog still loads unmocked.

**Portfolio evidence:** Fault-injection matrix: response, expected UI, coverage type, and limitation. Include one real improvement discovered through testing.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
