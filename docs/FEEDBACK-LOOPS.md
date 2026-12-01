# CI/CD feedback loops and recovery runbook

A loop is complete when a signal results in an investigated change and verified outcome. A test report alone is only one part of it.

| Loop | Trigger and signal | Investigation | Action and closing evidence |
|---|---|---|---|
| Local | Save/run → assertion or compiler error | Reproduce the smallest failing case | Fix → rerun → record command and SHA |
| PR CI | PR update → failed quality check | Read failing step, summary, report, and trace | Correct on same branch → green latest check → reviewed PR |
| Deployment | Passing default branch → published artifact | Inspect deployment job and actual URL | Public smoke pass → record release SHA and run |
| Post-deploy | Public smoke failure | Compare hosting path, catalog, assets, browser console | Fix or revert → redeploy → repeat public smoke |
| Scheduled | Daily local regression failure | Compare with last green commit and environment | Repair regression or environment → verify and record root cause |

## Triage sequence

1. Record the failing source SHA, run URL, job, browser, and exact command. Do not assume the latest default-branch code is the failing version.
2. Identify the first failing step. Install, typecheck, browser startup, assertion, deployment, and remote smoke failures have different owners and evidence.
3. Download the retained artifact. Open its HTML report and relevant trace. Inspect the actual expected/received value, DOM state, and network response.
4. Classify the cause: product behavior, test design, data, or environment. Write a falsifiable explanation and reproduce it with the smallest useful command.
5. Fix the cause and add a regression assertion if coverage was missing. Do not replace exact assertions with existence checks merely to obtain a pass.
6. Rerun affected checks, then the release gate. Link the fix commit and passing run. If the release was already public, verify the actual deployed URL again.

## Retries and missing evidence

CI retries once to provide a diagnostic comparison. Retry-only success is recorded as flaky and fails this course's gate. A missing JSON report produces an explicit investigation summary, not a passing result. The summary step does not override the original test exit status. Upload steps run after failures when the runner remains available; a canceled or terminated job may still lose artifacts.

## Revert a broken release

The workflow reports post-deployment failure but does not roll back automatically. Decide whether a focused repair or reverting is safer. Preserve the current failure evidence. From an up-to-date local repository:

```bash
git switch master
git pull --ff-only
git switch -c fix/revert-broken-release
git revert <bad-commit-sha>
npm run typecheck
npm run test:chromium
git push -u origin fix/revert-broken-release
```

Replace the placeholder SHA with the reviewed bad commit. Reverting a merge requires selecting a mainline parent; inspect the history before choosing it. Open a PR, pass quality checks, and merge through the normal gate. Confirm the new deployment and its public smoke result. A red smoke job does not automatically restore the previous Pages artifact.

## Release record

Source SHA; PR URL; quality result; artifact/build run; deployment URL; smoke result; time observed; known limitations; recovery decision if needed. Keep actual reports as Actions artifacts and sanitized evidence notes in Git. Never invent latency, uptime, coverage, or incident metrics.
