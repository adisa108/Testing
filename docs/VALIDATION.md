# Validation of the supplied reference

Checked December 1, 2026, using Node 24.17.0, Playwright 1.61.1, and macOS 13. These are scaffold checks, not evidence of learner course completion. Structured results are tracked in `portfolio/baseline-results.json`.

| Check | Observed result |
|---|---|
| `npm ci` | Installed lockfile dependencies; npm reported no known vulnerabilities at that time |
| `npm run typecheck` | Passed |
| `npx playwright test --project=chromium --project=firefox` | 34 passed, 0 failed, 0 flaky, 0 skipped; 43.2 seconds |
| `npm run build` | Static artifact generated; Node server excluded |
| Static artifact served under `/Testing/`, remote-baseURL smoke with `CI=true` | 1 passed, 0 failed/flaky/skipped; 4.7 seconds |
| `npm run feedback` | PASS summary matched the smoke result |

The initial Chromium run exposed an invalid assertion against a browser ValidityState object. It was fixed and the full two-engine rerun passed; see the worked example in `portfolio/examples/validity-assertion.md`.

WebKit installation is unsupported on this host's macOS 13. GitHub-hosted execution has now been verified: [run 46715839983](https://github.com/adisa108/Testing/actions/runs/46715839983), source `e1d5f712383c88de1876747df9cc227d3908989e`, passed 51 checks across Chromium, Firefox, and WebKit in 17.9 seconds, with 0 unexpected failures, 0 flaky tests, and 0 skips. Dependency installation, typecheck, feedback summary, and evidence upload also succeeded. The first baseline run skipped deployment because Pages was not yet enabled. After account setup, [delivery run 46719084984](https://github.com/adisa108/Testing/actions/runs/46719084984) passed quality, build, Pages deployment, and the public checkout smoke test. The deployed URL is https://adisa108.github.io/Testing/; the Chromium public smoke passed 1 test in 1.4 seconds. See the release evidence in `portfolio/releases/2026-12-01.md`. Both workflow files passed actionlint v1.7.12 with no reported errors. This checks workflow syntax and expressions; it does not execute GitHub jobs.

Learner assignments (including mobile, visual, keyboard, authentication, and the capstone) remain pending. Full generated reports are intentionally ignored by Git; curated summaries and defect narratives are tracked, and Actions uploads detailed evidence with 14-day retention.
