# 02. TypeScript and the shape of a test

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


A Playwright test receives fixtures such as `page` and `request`. An `async` test returns a promise; `await` pauses that test until an operation completes. Forgetting `await` can let a test finish before its assertion. TypeScript catches type mismatches but does not prove runtime behavior, which is why the pipeline runs both `tsc` and tests.

Read `tests/smoke.spec.ts` and `tests/fixtures/shop.ts`. The fixture constructs a `Shop` with the current test's page. The class stores shared actions; assertions remain visible in the test so a reviewer can understand the requirement.

Start a new file under `tests/learner/`:

```ts
import { test, expect } from '@playwright/test';
test('shop identifies itself', async ({ page }) => {
  await page.goto('./');
  await expect(page.getByRole('heading', {
    name: 'Quality Corner', exact: true
  })).toBeVisible();
});
```

Run `npx playwright test tests/learner --project=chromium` and `npm run typecheck`. Deliberately pass a number to `fill`, observe the type error, then restore a string before committing.

**Lab:** Define a typed array of product names and expected prices. Write one generated test per product that checks the displayed price in its product card. Use descriptive test names; a loop with three names should produce three separately reported tests.

**Done when:** Each test awaits navigation and assertions, TypeScript passes, and you can distinguish a type error from an assertion failure.

**Portfolio evidence:** Three price tests and a short explanation of one type error you corrected.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
