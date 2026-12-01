# 15. Advanced extension: authentication, state, and test architecture

Estimated study and lab time: 5–7 hours. Complete the preceding module first.


The supplied practice shop has no login. This module is an implementation assignment, not a claim that authentication coverage already exists. A portfolio becomes stronger when it makes that boundary explicit and then demonstrates a tested extension.

Design a local-only login system with synthetic accounts before writing tests. Specify valid/invalid credentials, logout, expired state, and protected pages. Choose whether the system under test is a real local backend or a controlled mock; a mocked login cannot prove backend authorization.

Playwright can reuse authenticated browser state with `storageState`. State may contain session credentials and must be ignored by Git, excluded from public artifacts, and regenerated in setup. Use separate accounts or isolated resources for tests that mutate user data. A login shared across parallel tests can cause session invalidation and order-dependent failures.

**Lab:** Write an architecture decision first, then add login/logout and tests for valid login, invalid credentials, and an unauthenticated protected request. Add a setup project that produces fresh state under `playwright/.auth/`, exclude that folder, and document which projects depend on setup. Keep an unauthenticated project to test access denial.

For maintenance, review page objects, fixtures, and test data after the extension. Remove unused helpers and explain why each abstraction exists. Inspect trace contents before publishing authentication evidence.

**Done when:** Backend access control is tested directly if implemented, UI session behavior is tested, secret state is absent from `git ls-files`, and parallel runs do not share mutable user data.

**Portfolio evidence:** Architecture decision, threat/validation boundary note, login tests, and a sanitized state-handling explanation.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
