# 06. Fixtures, reusable behavior, and readable tests

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


A fixture provides a dependency with a defined lifetime. A test-scoped fixture is recreated for every test; worker-scoped data is shared within a worker and needs careful ownership. The supplied `shop` fixture opens a new page for each test and exposes focused actions.

A page object should remove duplication without hiding intent. `shop.checkout('SAVE10')` names meaningful behavior. A helper named `doEverything()` that also asserts the whole page makes failures difficult to interpret and reuse.

Read `tests/fixtures/shop.ts`, then follow how the smoke test combines actions with explicit assertions. The relative `./` navigation preserves a GitHub Pages project path such as `/Testing/`. An absolute `/` would navigate to the account domain root.

**Lab:** Add `emptyCart()` to `Shop` and refactor only the tests that benefit. Add a typed `Customer` object so checkout can accept explicit synthetic customer data with a sensible fixture default. Keep the ability to submit invalid values for negative tests.

Run the affected tests and typecheck after the refactor. Compare the diff: assertions should continue to express the same requirements, and passing behavior should be preserved.

**Done when:** Two tests reuse the new helper, no test relies on another test's data, and the helper name tells a reviewer what user behavior it performs.

**Portfolio evidence:** A before/after snippet and a short architecture decision explaining what you kept out of the page object.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
