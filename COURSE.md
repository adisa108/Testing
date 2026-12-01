# Course map

Work through the modules in order. Budget approximately **60–80 hours**, spread over 8–12 weeks if studying part time; the optional authentication extension adds implementation work. Adjust the pace to your experience. No paid service or external test site is required for local learning.

Before starting: basic browser use, a terminal, Git, Node 24, and a GitHub account for hosted CI/CD. Module 2 teaches the TypeScript needed for the early tests; use its compiler exercises to check understanding.

For every module: read the reference code, run its behavior, complete the lab on a new branch, verify the change, and commit an evidence note. A green reference suite is your starting point, not course completion.

| Module | Topic | Main deliverable |
|---|---|---|
| [01](lessons/01-setup-and-git.md) | Environment, Git, and your first evidence trail | Module lab and evidence note |
| [02](lessons/02-typescript-and-test-anatomy.md) | TypeScript and the shape of a test | Module lab and evidence note |
| [03](lessons/03-locators-and-assertions.md) | Locators, accessibility roles, and useful assertions | Module lab and evidence note |
| [04](lessons/04-forms-and-boundaries.md) | Forms, negative tests, and boundary analysis | Module lab and evidence note |
| [05](lessons/05-waiting-and-isolation.md) | Async behavior and independent tests | Module lab and evidence note |
| [06](lessons/06-fixtures-and-page-objects.md) | Fixtures, reusable behavior, and readable tests | Module lab and evidence note |
| [07](lessons/07-api-testing.md) | API contracts, validation, and UI/API boundaries | Module lab and evidence note |
| [08](lessons/08-network-and-resilience.md) | Network simulation and recovery behavior | Module lab and evidence note |
| [09](lessons/09-debugging-and-feedback.md) | Debugging, traces, and a complete feedback loop | Module lab and evidence note |
| [10](lessons/10-cross-browser-and-quality.md) | Cross-browser, mobile, accessibility, and visual checks | Module lab and evidence note |
| [11](lessons/11-pull-request-ci.md) | Continuous integration and merge feedback | Module lab and evidence note |
| [12](lessons/12-delivery-and-deployment.md) | Continuous delivery, Pages deployment, and release gates | Module lab and evidence note |
| [13](lessons/13-post-deploy-and-rollback.md) | Post-deployment feedback and recovery | Module lab and evidence note |
| [14](lessons/14-regression-and-metrics.md) | Scheduled regression, flakes, and useful metrics | Module lab and evidence note |
| [15](lessons/15-authentication-and-maintenance.md) | Advanced extension: authentication, state, and test architecture | Module lab and evidence note |
| [16](lessons/16-capstone-and-portfolio.md) | Capstone: a feature, a regression, and a release story | Module lab and evidence note |

## Suggested pacing

Weeks 1–2: modules 1–4. Weeks 3–4: modules 5–8. Weeks 5–6: modules 9–11. Weeks 7–8: modules 12–14. Weeks 9–12: advanced extension and capstone. Use the time for investigation and explanation, not just copying code.

## Assessment

Use [the rubric](portfolio/RUBRIC.md). For each lab, ask: what user risk is covered, what assertion would fail if that behavior broke, and can another person reproduce the result? Complete evidence with actual observations. Keep unfinished assignments marked pending.

## Scope

Core reference: browser and API testing, fixtures, fault injection, cross-browser configuration, PR CI, gated static deployment, post-deploy smoke, scheduled regression, and reports. Learner extensions: keyboard/mobile/visual checks, authentication, and an original capstone feature. Load testing, payment processing, full accessibility certification, backend hosting, and continuous production telemetry are outside the supplied implementation.
