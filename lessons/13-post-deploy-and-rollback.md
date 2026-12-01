# 13. Post-deployment feedback and recovery

Estimated study and lab time: 4–5 hours. Complete the preceding module first.


Pre-deployment tests cannot catch every hosting problem. The `smoke` job takes the actual Pages URL from `deploy`, sets `BASE_URL`, and runs only `tests/smoke.spec.ts` in Chromium. Setting a remote URL disables the local server. The test verifies catalog loading and a complete practice checkout, not merely an HTTP 200.

If the smoke job fails, the deployment may already be public. The workflow becomes red and retains diagnostics; it does not automatically roll back. Treat this as a release incident and use `docs/FEEDBACK-LOOPS.md` to choose a fix or revert.

A browser smoke test is a point-in-time observation. This course has no continuous production telemetry, alert service, or uptime guarantee. Scheduled regression tests the checked-out local application; it is a separate signal from the deployed smoke.

**Lab:** Reproduce a path-related hosting failure locally first. Record failing URL, browser console/network evidence, and expected asset path. Fix the paths and rerun the same smoke command. For a real release, record the public smoke result and commit. Practice a local `git revert` on a temporary branch, inspect the patch, and explain why reverting preserves history.

**Done when:** You can trace a release to the exact source SHA, distinguish a pre-deploy failure from a post-deploy failure, and document how recovery will be verified.

**Portfolio evidence:** A release incident or clearly labeled local simulation with detection, diagnosis, recovery command, and verification. Never label a simulation as a production outage.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
