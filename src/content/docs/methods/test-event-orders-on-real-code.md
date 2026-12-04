---
title: Test event orders on real code
description: Drive real logic against held-promise ports with seeded walks, fault injection and end-state checks.
lastUpdated: 2026-12-04
---

Async flows often pass every ordinary test and still fail when replies arrive out of order or fail mid-flight. Driving real production logic through deterministic event-order walks catches those interleaving bugs in an ordinary test runner, with zero model drift and no hash-manifest upkeep.

Use [Choose the right verification layer](/methods/choose-the-right-verification-layer/) to check whether the problem belongs in an interleaving test, and compare with [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) when a claim crosses multiple independent actors.

## Run a seeded walk

1. **Drive the real logic against held-promise ports.** Render the real component flow (under React `StrictMode` for React UIs) or instantiate the real stateful controller against scripted dependency ports where every async request stays pending until the test resolves or rejects it in any order.
2. **Enumerate enabled events and run a seeded walk.** At each step, list every event currently available from the user, simulated clock or pending requests — such as editing an option, submitting, cancelling, changing context, advancing time or settling any in-flight call. Pick the next event using a deterministic seeded PRNG (for example 250 seeds of 10 to 15 steps) and record the event log so every failure prints its seed and exact sequence.
3. **Include a fault outcome for every request kind.** Do not inject faults only on writes or submissions while letting reads, refreshes and status calls always succeed. Give every pending request kind failure outcomes (such as a network error, timeout or stale-version conflict) alongside happy-path replies; otherwise the walk misses stranded states where a failed read is never retried.
4. **Assert named invariants after every step.** Check user-visible rules after every transition — for example that decision controls remain disabled while a submission is in flight, at most one submission runs at once, and each sent payload matches what the screen showed when pressed. Pair the walk with a no-fault control (fault outcomes disabled) to separate ordinary ordering bugs from fault-handling failures.
5. **Assert an end-state check after a quiet period.** Stopping mid-walk checks only safety (“this bad thing never happened”). After the random steps finish, advance time through a quiet settling window (with expected background updates continuing and no new faults), then assert where the screen or state ended up (liveness) — for example that a completed job saved its result instead of staying on a progress screen, or that the screen agrees with an open or closed prompt. Without both a fault outcome on every request kind and a quiet-period end check, a stranded screen passes every per-step rule.
6. **Prove the test fails on the bug.** Run the walk against the pre-fix commit (or a deliberately broken control) to confirm it catches the failure before relying on it as a regression guard.

## What it catches and what it misses

- **Catches:** late or out-of-order replies, double submissions, stale choices sent after edits or context changes, and stranded screens after failed reads — on the real production code, with ordinary test maintenance.
- **Misses:** events, faults or dependency ports the harness omitted (including non-blind selection bias when an author already knows the bug and writes only the events they expect); uncommon paths outside the sample (sampling hundreds of seeds can still miss a fault that an exhaustive search finds); behaviour hidden behind simulated dependency clients (proving behaviour against a fake client does not establish the real remote service); and browser, network or platform physics outside the test runner — see [Choose the right verification layer](/methods/choose-the-right-verification-layer/).

## When to reach for statecharts instead

Finding stranded-state and timing bugs does not require a formal model: what finds them is choosing fresh promises, letting every request kind fail (including reads) and checking where the screen ends up after a quiet period. On a single module with controllable ports, a blind walk on the real code can be the discovery pass’s first instrument.

Reach for [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) when one of three limits applies: rules spanning multiple independent actors that one unit test cannot hold, results that hold only under a stated condition (such as another service’s updates continuing), or claims where every order within bounds must be checked and a sample will not do.

To enforce this walk pattern in agent sessions, install [`event-order-walk`](https://www.skills.sh/callumflack/skills/event-order-walk).

For why these walks anchor reliability while implementation code stays disposable, see [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/).
