---
title: Test audit
tableOfContents: false
lastUpdated: 2026-12-04
---

I use Peter Steinberger’s [`test-audit`](https://github.com/openclaw/openclaw/tree/main/.agents/skills/test-audit) when writing a regression test or reviewing a suite for tests that duplicate stronger coverage or depend on implementation details.

Before adding a test, ask four questions.

1. What observable behavior, invariant, or independent contract does the test protect?
2. What credible regression would make it fail?
3. Why does the existing suite miss it, and where can you test the contract most directly?
4. Would the test require an export, flag, or hook that only the test uses? If so, test through a boundary the application already exposes.

For a regression, check that the test fails for the intended reason before the fix and passes afterward. Keep a second test at another layer when it covers a distinct risk, such as data getting lost in transit or state failing to survive a restart.

When auditing existing tests, check what still proves the contract before deleting a test. Remove any production hook that served only the deleted test.

## Only three kinds of code tests earn their keep

Skip or delete ordinary mocked unit tests that mirror implementation details. At the code level, only three kinds of tests earn ongoing upkeep:

- **Seeded event-order walks on real flows and controllers.** Use [Test event orders on real code](/methods/test-event-orders-on-real-code/) against held-promise ports with full-request faults and quiet-period end checks.
- **Pure high-stakes boundary logic.** Deterministic input-to-output rules with no browser or network physics — such as URL, origin or XSS rejection, signing and cryptography, SQL or error-diagnostic sanitisation, and protocol decoders.
- **Targeted repro regressions.** Real escaped bugs proven to fail on the pre-fix commit and asserting observable or boundary outcomes.
