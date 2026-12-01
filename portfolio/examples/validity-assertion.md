# Worked example: browser validity assertion

This was observed while building the supplied scaffold, not learner work.

**Signal:** The first Chromium reference run had 16 passes and 1 failure. The invalid-email test expected a plain object containing `valid: false` from `toHaveJSProperty('validity', ...)`; the received serialized value was `{}`.

**Classification:** Test assertion problem. The browser blocked invalid email as designed. `ValidityState` exposes its flags through prototype-backed properties; serializing the object did not expose the expected plain-object field.

**Fix:** Evaluate `(el as HTMLInputElement).validity.valid` in the page, returning a boolean, and use `expect.poll(...).toBe(false)`. Keep the assertion that no order confirmation appears.

**Feedback loop:** Run → read assertion/call log → identify serialization boundary → change assertion → rerun. See `docs/VALIDATION.md` for final checked results. This example is deliberately small: the lesson is to investigate a red check before changing product behavior or weakening the requirement.
