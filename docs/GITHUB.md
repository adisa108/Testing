# GitHub publication and workflow setup

**Publication verified December 1, 2026:** the course is on `master`, and [the first hosted quality run passed](https://github.com/adisa108/Testing/actions/runs/46715839983). Pages was subsequently enabled and [the full delivery run passed](https://github.com/adisa108/Testing/actions/runs/46719084984), including public checkout verification. Merge protection remains an account setup step below. The publication commands also apply when setting up another local clone.

Destination: https://github.com/adisa108/Testing . Its existing default branch is `master`; the supplied workflows target that branch and preserve its history. If you change the default branch, update workflow triggers, the deployment condition, and documentation together.

## Publish this prepared repository

The delivered local repository retains the existing remote history and has an added course commit. Verify before pushing:

```bash
git status
git remote -v
git log --oneline -3
```

Authenticate to GitHub through your normal credential manager or GitHub CLI (`gh auth login` if installed). Do not paste an access token into a tracked file or a command containing a remote URL. Then:

```bash
git push -u origin master
```

Use a normal push. If rejected because someone else updated the remote, fetch and review the changes; do not force-push. The initial publication adds the course to the previously empty tree. For all subsequent lesson changes, use branches and PRs:

```bash
git switch -c lesson/01-environment
# Make your changes, then inspect them.
git diff
git add portfolio/evidence/01-environment.md
git commit -m "docs: record baseline environment"
git push -u origin lesson/01-environment
```

Open a PR targeting `master` on GitHub. Fill in the supplied PR template and link real test results.

## Enable CI and merge protection

1. Open **Actions** and verify **Quality and delivery** ran for the published commit. Resolve any repository Actions restrictions if GitHub displays them.
2. Open the run and inspect **Quality gate**, the summary, and uploaded evidence.
3. Under repository **Settings → Rules → Rulesets** (or branch protection), protect `master`, require a PR and the `Quality gate` status check. Select the actual emitted check after the first run. Set bypass permissions deliberately.
4. Open a test PR to verify a failing check actually blocks merging. A workflow alone does not enforce merge protection.

## Enable continuous deployment

1. In **Settings → Pages**, select **GitHub Actions** as the publishing source.
2. In **Settings → Secrets and variables → Actions → Variables**, add repository variable `ENABLE_PAGES` with the literal value `true` (lowercase).
3. Review the `github-pages` environment and allow deployments from `master`. Optional required reviewers turn the release step into an approval gate.
4. Dispatch **Quality and delivery** on `master`, or push a passing change. Build, deploy, and public smoke jobs should follow the quality gate.
5. Use the deployment job's actual URL, and inspect **Verify deployed checkout**. Record the source SHA and run URL in your release note.

The default `GITHUB_TOKEN` is sufficient for the configured workflow permissions; no personal token is required in Actions. Pages hosts a simulated shop, not the Node API. Deployment remains disabled until the variable is enabled. This setup is required account configuration; the local package does not claim it has been performed.

## Scheduled regression

The scheduled workflow runs after it is present on the default branch and Actions is enabled. Its cron is 11:17 UTC daily. It tests the checked-out code locally on Ubuntu; it does not probe Pages. GitHub may delay scheduled runs and may disable inactive schedules; check the actual Actions history.

## Recruiter-facing links

After real successful runs exist, add links to your README for the relevant workflow, best PR, final case study, and deployed shop. Use the actual URLs. Generated test artifacts expire after 14 days; commit sanitized narrative evidence and durable run URLs so your learning story remains understandable afterward.

Official references: [Playwright CI](https://playwright.dev/docs/ci), [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), and [protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches).
