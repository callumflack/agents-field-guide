---
title: Executable behavioural oracles for disposable code
description: How to build and test software when agents can rewrite any module in sixty seconds.
lastUpdated: 2026-12-04
---

**In an AI codebase where implementation code is cheap and disposable, the ONLY durable asset is an executable behavioural oracle anchored to real user pain — not unit tests, not parallel models, not prose.**

Stop defending implementation code with mocked unit tests, translated parallel models, or layers of documentation. Build clean seams, point adversarial checks at real user pain, and let the executable oracle be what survives every rewrite.

## 1. Delete-and-regenerate reliability

Implementation code is disposable; mocked unit tests and parallel formal models lock in internal wiring and punish every rewrite.

**Fix:** Give every stateful flow one narrow, controllable dependency seam, one fault-injected seeded walk on the real code, and one real-browser CI journey — then delete mocked unit tests and redundant parallel models.

**Payoff:** Delete or regenerate any implementation freely while the user promise stays locked in.

- [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) — keep seams narrow enough for a 100-line test to drive directly.
- [Test audit](/skills/test-audit/) — keep only tests that earn their keep and delete implementation mocks.

## 2. Production telemetry → adversarial walk

Live drop-off counts and adversarial code walks usually live in separate worlds, leaving teams guessing which edge case to harden.

**Fix:** Start from the exact screen losing real users (*“22% of visits end on the progress screen after 60 seconds”*). Drive the real controller over held-promise ports with faults enabled on every request kind — including reads, refreshes, and status polls — plus a quiet-period end-state check, and print the seed and shortest failing event sequence that strands a user there.

**Payoff:** Telemetry aims the microscope, the codebase hands you the exact failing seeds in seconds, and that same walk becomes the permanent CI guard.

- [Test event orders on real code](/methods/test-event-orders-on-real-code/) — the seeded walk pattern.
- [`event-order-walk`](https://www.skills.sh/callumflack/skills/event-order-walk) — installable skill that enforces held-promise ports, faults on reads, and quiet-period end-state checks.

## 3. Separate engine from oracle

Asking one workflow to both write code and decide what failure sphere matters leaves agents building elaborate machinery for the wrong problem.

**Fix:** Use an execution engine for planning, architecture, building, and interrogation, and run a thin oracle gate *before* building anything to pick the failure sphere, size against live data, check the seam, and demand the cheapest falsifiable check.

**Payoff:** Execution stays fast while the oracle stops mocked unit-test bloat, unnecessary parallel models, and tests blind to browser or live-config failures.

- [Pstack](/skills/pstack-principles/) — execution engine for planning, architecture, building, and interrogation.
- [Choose the right verification layer](/methods/choose-the-right-verification-layer/) — match the five failure spheres to the cheapest check.
- [Prove the thing the user can actually do](/methods/prove-the-user-outcome/) — verify wire contracts and live outcomes at the real destination.
- [`choose-oracle`](https://www.skills.sh/callumflack/skills/choose-oracle) — installable pre-build gate to run alongside your execution engine.

## The loop

1. **Locate real pain** — check live telemetry or logs first so you fix real user drops before hardening edge cases.
2. **Check the seam** — if a 100-line test cannot drive the real logic through injected ports, simplify ownership first.
3. **Pick the oracle** — run [`choose-oracle`](https://www.skills.sh/callumflack/skills/choose-oracle) before building anything to match the failure sphere to the cheapest falsifiable check.
4. **Prove red and keep the guard** — reproduce the real drop pre-fix (using [`event-order-walk`](https://www.skills.sh/callumflack/skills/event-order-walk) for stateful async flows) and promote that oracle into CI.
5. **Treat the code as disposable** — refactor or regenerate the implementation freely, and delete mocked unit tests and parallel models the oracle makes redundant.
