# Portfolio review rubric

Score each category 0 (missing), 1 (partial), 2 (reproducible and explained), or 3 (complete with tradeoffs and strong evidence). Maximum 24. A useful target is 18+, with no zero in CI/CD, correctness, or evidence.

| Category | Evidence of strong work |
|---|---|
| Correctness | User-visible assertions, exact totals, rejection cases, meaningful failures |
| Test design | Risk table, boundaries, isolated data, appropriate API/browser layers |
| Maintainability | Focused fixtures, clear names, readable diffs, TypeScript checks |
| CI/CD | Real PR checks, enforced merge gate, tested deployment or explicit unexercised status |
| Feedback loops | Real failure diagnosis, trace/log evidence, fix and verified rerun |
| Reliability | Repeat runs, no unexplained sleeps, flake treatment and platform limits |
| Git practice | Focused commits and PRs, preserved history, no secrets or generated clutter |
| Communication | Honest case study, actual measurements, limitations and next steps |

Record reviewer, date, score per category, and a specific improvement. Scores are learning aids, not a certification or hiring guarantee.
