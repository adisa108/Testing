# 10. Cross-browser, mobile, accessibility, and visual checks

Estimated study and lab time: 5–6 hours. Complete the preceding module first.


Chromium, Firefox, and WebKit execute the same requirements through different engines. Browser emulation and real-device testing answer different questions. The reference suite configures three desktop projects; it does not claim device certification or accessibility compliance.

Add a mobile project using `devices['iPhone 13']` on a supported WebKit host or Ubuntu CI. Check the actual device list for your pinned Playwright version. Use a project name that makes the report understandable.

Accessibility checks combine semantics, keyboard behavior, and user review. An accessible-name assertion catches a missing label; it does not cover all WCAG requirements. A keyboard test should verify focus order and submission without relying on coordinates.

For a focused visual check, use `await expect(locator).toHaveScreenshot('checkout.png')`. Baselines depend on OS, browser, fonts, and viewport. Generate and review them in the same environment that will compare them. Treat baseline changes like code review, not an automatic way to silence a diff.

**Lab:** Add one mobile checkout project, one keyboard-only signup test, and a scoped visual assertion. Commit reviewed baselines with environment documentation. Keep screenshot tests in a separate config if macOS baselines would break Ubuntu CI. An optional extension may add an accessibility scanner; document which findings still require manual review.

**Done when:** You can explain engine vs device emulation, your keyboard test checks focus and completion, and a deliberate visual change produces a diff you inspect.

**Portfolio evidence:** Browser coverage table, known platform limits, and one reviewed visual or accessibility finding.


Return to [course map](../COURSE.md). Record your work in [progress](../portfolio/PROGRESS.md).
