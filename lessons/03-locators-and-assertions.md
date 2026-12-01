# 03. Locators, accessibility roles, and useful assertions

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


A locator is a query that Playwright can resolve again as the page changes. Prefer the words and roles a user encounters over CSS structure. `getByRole('button', { name: 'Join club' })` survives a layout refactor; `section:nth-child(2) button` encodes incidental markup.

Scope queries when names repeat. The shop has separate signup and checkout inputs. `getByLabel('Name', { exact: true })` avoids accidentally matching `Customer name`. Web-first assertions such as `toHaveText` retry; an immediate `textContent()` comparison does not have the same waiting behavior.

```ts
const card = page.getByRole('article').filter({
  has: page.getByRole('heading', { name: 'Bug Hunter Mug', exact: true })
});
await expect(card).toContainText('$18.00');
```

A test should fail when the user-visible requirement is broken. Checking that the Add button exists does not verify it updates the cart. Click it and assert the count and subtotal.

**Lab:** Add one test that adds the same item twice and verifies count `2` and subtotal `$24.00`. Add a second that adds two different items. Use scoped product queries, exact names where needed, and one stable test ID for a value that has no natural role.

**Done when:** Renaming a CSS class does not break your tests, and changing a displayed price produces a useful failure message.

**Portfolio evidence:** Locator decision note with one robust and one fragile example. Revert the deliberate application mutation before committing.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
