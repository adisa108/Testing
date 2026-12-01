# 11. Continuous integration and merge feedback

Estimated study and lab time: 4–5 hours. Complete the preceding module first.


CI runs the same repeatable checks on a shared runner when code changes. It reduces the gap between introducing a defect and seeing its signal. `.github/workflows/quality.yml` runs on PRs targeting `master`, pushes to `master`, and manual dispatch. Read it from top to bottom: checkout, Node, lockfile install, typecheck, browser installation, tests, summary, artifacts.

The `quality` job must succeed before `build` starts. The pipeline does not use `continue-on-error` for tests. Summary and evidence steps use `always()` so a test failure still produces diagnostic material. A typecheck failure may prevent tests from running; the summary explicitly reports missing test evidence.

Use `docs/GITHUB.md` to publish. Require the `Quality gate` check through repository rules if you want GitHub to block merges. Workflow YAML alone does not prevent a person from merging a red PR.

**Lab:** Open a PR with a deliberate failing price assertion on a lesson branch. Observe the red check, download the artifact, and record the run URL. Correct it in another commit on the same branch. Confirm the latest run is green before merging. Do not manufacture a passing run URL in your evidence.

**Done when:** Both commits are visible, the failed run has readable evidence, the corrected run passes, and the PR description explains the failure and fix.

**Portfolio evidence:** Red and green run links, fix diff, and a short description of the merge rule you configured.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
