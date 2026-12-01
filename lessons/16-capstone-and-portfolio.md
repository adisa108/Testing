# 16. Capstone: a feature, a regression, and a release story

Estimated study and lab time: 6–8 hours. Complete the preceding module first.


Choose a feature with enough behavior to justify test design: quantity editing with a 1–99 limit, removal of individual cart items, or a free-shipping threshold. Write acceptance criteria before implementation. Define the normal flow, invalid input, one boundary, and a recovery path.

Deliver the work through at least three focused PRs: requirements and tests, implementation and regression coverage, then reliability/documentation improvements. A feature branch may contain a red intermediate run; the default branch should receive a verified result. Do not create empty commits just to increase contribution counts.

Your case study should let a reviewer assess your judgment quickly. Explain the user risk, why you chose particular test layers, one real failure you investigated, how CI blocked or exposed it, and how you verified release health. Link directly to relevant code, PRs, workflow runs, and curated evidence.

**Lab:** Complete `portfolio/templates/case-study.md`, your test strategy, and the progress tracker. Review the rubric in `portfolio/RUBRIC.md`. Record a short walkthrough if useful, but make the written evidence sufficient on its own. Identify supplied scaffolding and distinguish your contributions from it.

**Done when:** Your feature has browser and API coverage where appropriate, rejection and boundary cases, reproducible Git history, a green CI run, and an honest statement about deployment status. If Pages is enabled, include the post-deployment smoke result. If it is not enabled, state that CD has been implemented but not exercised remotely.

**Portfolio evidence:** Final case study, release notes, risk-based test strategy, real CI links, and an explanation of what you would improve next. A defensible limitation is better than an unsupported coverage claim.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
