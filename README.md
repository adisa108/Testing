# Playwright + TypeScript: QA Automation Portfolio

[![Quality and delivery](https://github.com/adisa108/Testing/actions/workflows/quality.yml/badge.svg)](https://github.com/adisa108/Testing/actions/workflows/quality.yml)

A practical course from your first automated browser test to a GitHub Actions delivery pipeline. Build a portfolio that shows test judgment, maintainable code, and a documented failure → diagnosis → fix → verification loop.

**Verified hosted baseline:** [51 checks passed across Chromium, Firefox, and WebKit](https://github.com/adisa108/Testing/actions/runs/46715839983). [Live practice shop](https://adisa108.github.io/Testing/) · [Verified deployment and public checkout](https://github.com/adisa108/Testing/actions/runs/46719084984).

**Start:** [Course map](COURSE.md) · [Setup](docs/SETUP.md) · [Progress](portfolio/PROGRESS.md) · [Feedback runbook](docs/FEEDBACK-LOOPS.md)

This repository contains a working reference implementation and learner assignments. The reference tests are supplied examples, not evidence that you have completed the course. Your own branches, PRs, commits, and evidence entries demonstrate your work.

## Run locally

Use Node 24 and Git. Run these commands from the repository root:

```bash
npm ci
npx playwright install chromium firefox
npm run typecheck
npm run test:chromium
npm run report
```

On a supported machine, install all browsers with `npx playwright install --with-deps` and run `npm test`. WebKit is unsupported on this development host's macOS 13; Ubuntu CI installs all three engines. See [validation](docs/VALIDATION.md) for what was actually checked.

## What you will build

- A browser and API suite for Quality Corner, a deterministic practice shop with cart, forms, coupons, and checkout.
- Reusable fixtures and page behavior, negative cases, network simulations, and cross-browser checks.
- Pull-request quality checks, machine-readable results, retained traces, and actionable run summaries.
- A tested static build deployed to GitHub Pages, followed by a smoke test against its public URL.
- Your own test strategy, defect investigations, pull requests, release notes, and final case study.

## Delivery model

```mermaid
flowchart LR
  A[Branch and commit] --> B[Pull request]
  B --> C[Types and browser/API checks]
  C --> D{Pass?}
  D -->|No| E[Report and trace]
  E --> F[Classify and fix]
  F --> A
  D -->|Yes| G[Merge to master]
  G --> H[Recheck and build]
  H --> I[Deploy Pages]
  I --> J[Public checkout smoke]
  J --> K{Healthy?}
  K -->|No| L[Investigate and revert or fix]
  L --> A
  K -->|Yes| M[Record release evidence]
```

Checks run immediately after the workflow reaches the default branch. Deployment requires repository setup and `ENABLE_PAGES=true`; see [GitHub setup](docs/GITHUB.md). A failed post-deployment smoke check reports an unhealthy release; automatic rollback is not implemented.

## Repository guide

| Path | Purpose |
|---|---|
| `lessons/` | Sixteen ordered modules with explanations, labs, and acceptance criteria |
| `app/` | Practice application; no real orders or payments |
| `tests/` | Runnable reference suite |
| `exercises/` | Learner work instructions; completed tests go under `tests/learner/` |
| `.github/workflows/` | PR checks, gated delivery, and scheduled regression |
| `portfolio/` | Evidence, progress, strategy, defect, and case-study templates |
| `docs/` | Setup, troubleshooting, feedback, and validation |

The local server exposes API endpoints. Pages hosts the browser application and a static catalog only; it cannot run the Node API. The post-deployment suite deliberately uses only the browser smoke test.
