# 05. Async behavior and independent tests

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


The catalog arrives over the network. A test that immediately clicks a DOM node may race the response. Playwright locator actions wait for actionability, and web-first assertions retry until the expected state or timeout. Fixed sleeps guess how long a machine takes and turn speed variation into intermittent failures.

Every default Playwright test receives an isolated browser context. The reference cart lives in page memory and starts empty on each navigation. A suite that depends on a previous test adding items will break when tests run in parallel or independently.

```bash
npx playwright test tests/checkout.spec.ts --project=chromium --repeat-each=5 --workers=2
```

Repeated passes increase confidence; they do not prove an absence of flakiness. Avoid inflating timeouts until you understand whether the locator, application, or environment caused the wait.

**Lab:** Create a network gate using `page.route`: hold the catalog request behind a promise, assert no product buttons are shown while it is held, release it, and assert the catalog appears. Register routes before navigation. Resolve the promise in a `finally` block so a failed assertion does not strand the request.

Then run your cart test alone, with the full suite, and with two workers. Remove any shared mutable module state.

**Done when:** The delayed-response test passes without `waitForTimeout`, tests are order-independent, and your evidence includes the repeat command and count.

**Portfolio evidence:** A flake-risk note identifying timing, state, and environment risks separately.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
