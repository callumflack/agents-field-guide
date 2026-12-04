---
title: Choose the right verification layer
description: Match five classes of failure to what models miss and the cheapest check that catches them.
lastUpdated: 2026-12-04
---

A thorough check in the wrong layer creates false confidence. Pick the proof layer by the class of failure you need to rule out before reaching for a formal model or another browser script.

| Failure class | What statecharts miss | Cheapest proof that catches it |
| --- | --- | --- |
| Async interleavings | Model-to-code drift and omitted fault steps | Single owner by design, or a seeded event-order walk on real code |
| Browser, network and platform physics | Preflight aborts, CSP framing, storage partitioning, viewport resizes | Real-browser check over real origins with an injected delay and negative control |
| Wire contracts and live config | Deployed services diverging from docs; silent config drops | Readback against the real deployed boundary at the destination |
| Human behaviour and production frequency | Which timing windows users actually hit | Production funnel counts and logs before fixing |
| Structural complexity | Tangled ownership across retries, polling and teardown | Module simplification to delete states rather than proving around them |

## 1. Async interleavings

Route ordering work along a three-step preference ladder: first give the rule one owner so the bug class disappears ([Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/)); second, guard single-module timing rules with [Test event orders on real code](/methods/test-event-orders-on-real-code/); third, keep a maintained TLA+ model only when the rule earns its upkeep. For discovery on a single module with controllable ports, a blind [seeded event-order walk on real code](/methods/test-event-orders-on-real-code/) that faults every request kind and checks the end state after a quiet period can be the first instrument; use a [statechart model](/methods/find-timing-bugs-with-statecharts/) when a rule crosses actors one test cannot hold, depends on a stated condition, or requires checking every order within bounds rather than sampling.

## 2. Browser, network and platform physics

Models and unit tests cannot see an authenticated cancel request whose unique URL misses the CORS preflight cache and is aborted when an iframe unmounts (requiring `keepalive: true` and `pagehide`), CSP `frame-ancestors` blocking an embed, third-party storage partitioning, or mobile viewport and keyboard resizes hiding a focused input.

When the failure lives in the browser or transport, run a focused real-browser harness:

- **Keep the real browser and client boundaries.** Run real Chromium, real origins and TLS, the real frame hierarchy and real client code; mock only dependencies outside the claim.
- **Add a negative control with realistic network delay.** Localhost answers in milliseconds and can hide teardown aborts. Inject a realistic delay (for example delaying a CORS preflight by 800 ms), run the unfixed behaviour first to observe the failure, then run the fix and read back the server state.
- **Keep a real, mocked and not-verified ledger.** Record what ran for real, what was mocked, the measured outcomes and what remains unverified (such as deployed environments, real phone keyboards or other browser engines).
- **Move recurring checks into CI journeys.** Disposable harnesses and archived script copies prove a fix once, not across future changes; promote browser guarantees that must keep holding into committed CI browser checks.

When a repository lacks a repeatable way to launch and drive the real app, use Pstack’s [`create-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md) to give agents a reusable launch, readiness, driving, evidence and cleanup skill; still promote checks that must guard every pull request into CI.

## 3. Wire contracts and live environment config

Models and local mocks freeze external services to their documentation. Deployed endpoints diverge from docs, and missing runtime secrets can fail silently — for example an ingest or analytics endpoint returning `204` while dropping every event because a key is missing. Verify wire and config assumptions by reading back the persisted result at the real destination; see [Prove the thing the user can actually do](/methods/prove-the-user-outcome/).

## 4. Human behaviour and production frequency

Exhaustive model checking assigns no probability: it weights a one-in-100,000 race the same as a one-in-ten drop caused by latency or sign-in friction. Check production funnel counts and logs before spending days fixing or guarding a subtle timing window. When real-world frequency is unknown or an active experiment is affected, file the replay and stop until production data sizes it.

## 5. Structural complexity

Formal proofs verify *around* tangled state rather than removing it. When one sprawling controller juggles streaming, polling, retries, saves and teardown, stop adding guards and simplify ownership first with [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) and [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/).

When deciding which code-level tests earn their keep — and which implementation-mirroring mocks to skip or delete — see [Test audit](/skills/test-audit/).

To run this gate before writing tests or models, install [`choose-oracle`](https://www.skills.sh/callumflack/skills/choose-oracle).

For why behavioral oracles outlast implementation tests as code is rewritten, see [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/).

For the wider argument on what formal proofs actually establish and which assumptions bridge them to the live system, see [The Case Against Formal Verification, 50 Years Later](/references/case-against-formal-verification/).
