# 01. Environment, Git, and your first evidence trail

Estimated study and lab time: 2–3 hours. Complete the preceding module first.


Git stores snapshots and history on your machine. GitHub hosts a remote copy and adds pull requests and workflow runs. A commit identifies exactly which code produced a result; a screenshot without its commit and command is difficult to reproduce.

Read `package.json`: `npm ci` installs the committed lockfile, while `npm install` may update dependency resolution. Use the lockfile in CI so your laptop and runner use the same versions. Browser downloads are a separate Playwright installation step.

Run the quick start in the README, then inspect `git status` and `git log --oneline -5`. The starting reference commit does not count as your own course work. Make a feature branch:

```bash
git switch -c lesson/01-environment
npm run typecheck
npm run test:smoke
git status
```

Create `portfolio/evidence/01-environment.md` recording Node version, operating system, command, observed result, and commit SHA. Commit only source and curated evidence. Large reports and traces are workflow artifacts, excluded by `.gitignore`.

**Lab:** Configure your own Git name and email locally, add your learning goals, and push your first lesson branch using `docs/GITHUB.md`. Open a focused PR and explain the verification command. Never include tokens in a remote URL.

**Done when:** A fresh `npm ci` works, the smoke test passes, and another person can follow your evidence entry. Explain the difference between commit, push, branch, and PR without reading definitions.

**Portfolio evidence:** Environment note and first PR URL. Suggested commit: `docs: record baseline environment and learning goals`.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
