# Test strategy — learner draft

Status: template; complete during the course.

## Product scope
Quality Corner simulated shopping, signup, and quote API. No real payments or backend order persistence.

## Risks and coverage
| Risk | Layer | Reference coverage | My extension / remaining gap |
|---|---|---|---|
| Incorrect totals/discounts | API + browser | quote and checkout specs | |
| Invalid input accepted | API + browser | API boundary samples, email/coupon cases | |
| Catalog unavailable | browser with interception | network spec | |
| Hosting path broken | deployed browser smoke | smoke spec + workflow | |
| Cross-engine differences | browser projects | Chromium/Firefox/WebKit config | |

## Environment and data
Record browser/OS scope and synthetic data ownership:

## Release criteria
Define required checks, acceptable skips, handling of flaky tests, and post-deploy verification:

## Exclusions and follow-up
State limitations and the next risk to cover:
