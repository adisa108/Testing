# 09. Debugging, traces, and a complete feedback loop

Estimated study and lab time: 4–5 hours. Complete the preceding module first.


A failing test is a signal to investigate, not an instruction to weaken the assertion. First establish what changed and whether the failure is reproducible. Classify it as product, test, data, or environment. A locator timeout can come from a missing product, wrong locator, unavailable server, or blocked request.

The config retains traces, screenshots, and video for failed tests. Open `npm run report`, inspect the failed assertion and call log, and open its trace. A trace provides actions, DOM snapshots, and network context. Never claim you examined an artifact you did not open.

```bash
npx playwright test tests/checkout.spec.ts --project=chromium --debug
npm run feedback
```

The feedback script summarizes expected passes, unexpected failures, flaky tests, and skips. It does not decide whether an application is safe to release; the test exit code and CI dependencies enforce that gate. Retrying may reveal a flake; `failOnFlakyTests` prevents the retry from masking an unstable test in CI.

**Lab:** On a lesson branch, change the discount multiplier in `app/pricing.js` from `0.1` to `0.2`. Run checkout and API tests, preserve the failure summary, diagnose the wrong discount, and restore the correct logic. Add a new regression case for a different product combination.

**Done when:** Your record includes failing command, assertion, root cause, fix commit, passing command, and prevention. Keep intentional failure work off the default branch until fixed.

**Portfolio evidence:** A completed defect report using `portfolio/templates/defect.md`, with real results and sanitized evidence.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
