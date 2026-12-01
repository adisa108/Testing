# Local setup and troubleshooting

Install Git and Node 24 (use `.nvmrc` if you use nvm). Open a terminal at this repository's root. You should see `package.json` and `playwright.config.ts`.

```bash
npm ci
npx playwright install chromium firefox
npm run typecheck
npm run test:chromium
npx playwright test --project=firefox
```

On supported hosts, `npx playwright install --with-deps` installs all three browser engines and required system packages. Linux dependency installation can require administrator rights. macOS 13 cannot install this pinned release's WebKit; use supported macOS or Ubuntu CI for WebKit.

Use `npm start` to explore the shop at `http://127.0.0.1:4173`. Playwright starts the server automatically during local tests. A manually started stale server can be reused locally; stop it if your edits do not appear. CI disables reuse so a pre-existing server cannot silently hide a startup failure.

| Symptom | Check and correction |
|---|---|
| npm cannot find package.json | Change into the course repository root |
| Browser executable missing | Run browser installation using this repository's local Playwright |
| Port 4173 occupied | Stop the old practice server; inspect which application owns the port |
| A locator matches two elements | Scope it or use an exact accessible name |
| Timeout after navigation | Inspect server logs, request responses, and the trace before increasing timeout |
| API tests fail against Pages | Unset `BASE_URL`; Pages serves only the static app |
| Assets fail under /Testing/ | Use relative asset paths and a base URL ending with `/` |
| Report is from an earlier run | Check test-results/results.json timestamps and rerun |
| CI fails after a passing retry | Diagnose the flaky test; failOnFlakyTests intentionally rejects it |

Debug with `npm run test:ui`, `npm run test:debug`, or `npm run report`. Reporters overwrite local result output each run; preserve a curated note if comparing runs. Full reports and traces belong in Actions artifacts, not Git history.

## Preview the static artifact

```bash
npm run build
node scripts/preview.mjs
```

In another terminal, from the same directory:

```bash
BASE_URL=http://127.0.0.1:4174/Testing/ npm run test:smoke
```

The preview server intentionally serves under `/Testing/` to catch repository-path mistakes. Stop it with Ctrl-C when finished.
