import { readFile, appendFile } from 'node:fs/promises';
let summary;
try {
  const { stats } = JSON.parse(await readFile('test-results/results.json', 'utf8'));
  const passed = stats.unexpected === 0 && stats.flaky === 0 && stats.expected > 0;
  summary = `## Playwright feedback\n\nResult: ${passed ? 'PASS' : 'INVESTIGATE'}\n\n| Expected passes | Unexpected failures | Flaky | Skipped |\n|---:|---:|---:|---:|\n| ${stats.expected} | ${stats.unexpected} | ${stats.flaky} | ${stats.skipped} |\n\n` +
    'Next: open the HTML report and retained trace for failures; classify product, test, data, or environment; reproduce; fix; rerun. Retries are diagnostic and flaky tests fail CI.\n';
} catch {
  summary = '## Playwright feedback\n\nNo readable test report. Inspect install, typecheck, browser setup, or runner logs. Missing evidence is not a passing result.\n';
}
console.log(summary);
if (process.env.GITHUB_STEP_SUMMARY) await appendFile(process.env.GITHUB_STEP_SUMMARY, summary);
