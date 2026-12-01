# 14. Scheduled regression, flakes, and useful metrics

Estimated study and lab time: 3–4 hours. Complete the preceding module first.


A PR run checks a proposed change. A scheduled run can reveal environment drift or an issue missed during active work. `nightly.yml` runs daily at 11:17 UTC (06:17 Eastern Standard Time, 07:17 Eastern Daylight Time) and can be dispatched manually. GitHub schedules can be delayed and run only after the workflow is on the default branch.

The reference scheduled job tests the local application on Ubuntu in all three engines. It does not monitor the deployed Pages URL. To add hosted monitoring, introduce a separate job running the smoke script with a configured deployment URL and document the new responsibility.

Metrics should support a decision. A raw test count can rise without reducing risk. Record run duration, unexpected failures, retry-only passes, skips, and recurring root causes. Track the time from first signal to diagnosis and verified repair using actual run timestamps.

**Lab:** Collect at least five real run results in `portfolio/metrics.csv`. Compute pass rate and median duration, explain the small sample, and identify one improvement. If a test is flaky, reproduce and fix it; do not raise retries simply to turn the check green. If temporary quarantine is needed, document the risk, owner, and removal condition in the PR.

**Done when:** Every row references a real run and commit, denominators are explicit, and a metric led to a concrete test or pipeline improvement.

**Portfolio evidence:** Metrics table and a short reliability review with measured findings, not invented percentages.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
