# 12. Continuous delivery, Pages deployment, and release gates

Estimated study and lab time: 4–5 hours. Complete the preceding module first.


Continuous delivery keeps a tested artifact ready to release; continuous deployment automatically releases passing changes. This course can automatically deploy passing default-branch changes when Pages is enabled. An environment approval rule can add a manual release gate.

The workflow builds `site/` from browser-safe application files after quality succeeds. It uploads that directory as a Pages artifact, then deploys the artifact in a job with scoped Pages and identity-token permissions. The Node server is excluded because Pages is static hosting.

Deployment is opt-in through `ENABLE_PAGES=true`, preventing a missing Pages setup from making ordinary course checks fail. Configure Pages to use GitHub Actions and protect the `github-pages` environment as appropriate. See the exact steps in `docs/GITHUB.md`.

**Lab:** Run `npm run build`, serve `site/` locally under `/Testing/`, and execute the smoke test using its full base URL. Then enable Pages, merge a green PR, and follow the build and deploy jobs. Copy the actual deployment URL from the workflow rather than guessing it.

A common deployment-only defect is a leading slash in an asset or navigation path. `/styles.css` targets the account root; `./styles.css` preserves the project directory.

**Done when:** The tested artifact deploys, assets load under the repository path, and no deployment starts for a failing quality gate or a PR event.

**Portfolio evidence:** Release SHA, deployment URL, CI run URL, and a note explaining CI vs delivery vs deployment.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
