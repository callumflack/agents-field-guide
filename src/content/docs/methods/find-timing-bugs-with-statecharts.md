---
title: Find timing bugs with statecharts
description: A method and prompt for checking event order, replaying failures and comparing independent models.
lastUpdated: 2026-12-10
---

A feature can work in every ordinary test and still fail when two operations finish in a different order. A statechart makes the states and events explicit. A model checker searches the orders you have allowed for a sequence that breaks a promise. You then have to make the unchanged implementation do it.

This playbook and its [copyable prompt](/methods/find-timing-bugs-with-statecharts/#copyable-investigation-procedure) are adaptations developed by Callum Flack for the Field Guide. The scheduling example below is illustrative.

For the surrounding phases of tracing code, examining ownership and verifying the app outcome, start with [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/). To confirm whether an async model is the right tool for the failure class before modelling, check [Choose the right verification layer](/methods/choose-the-right-verification-layer/).

## Start with the question

**Checking a known rule?** Find its existing proof owner first. Read the promise, bounds, permitted events and where its replay enters the implementation. Run that check when it covers your question. A fresh model is useful when the existing one leaves the relevant behaviour out; keep that gap explicit.

**Single module with controllable ports?** Start with [Test event orders on real code](/methods/test-event-orders-on-real-code/) — what finds stranded-state and timing bugs is choosing fresh promises, faulting every request kind (including reads) and checking where the screen ends up after a quiet period. Use a statechart model when the rule spans multiple actors one test cannot hold, holds only under a stated condition, or needs every order within bounds checked rather than sampled.

**Discovering what can break with a model?** Give [Stately](https://github.com/statelyai/skills/tree/main/skills/stately) the implementation entry points and a revision. Let it follow callers, product contracts and ordinary tests, then choose the promises a person relies on without steering toward a suspected failure.

For example, point it at the settings handler, scheduler and storage boundary for a scheduled job. Let it decide which rules matter. It might ask whether a saved interval agrees with the next due time, or whether a failed completion write leaves the job able to retry.

## Model the steps that can separate

Keep the model small, but preserve the boundaries where events can interleave or fail independently. Saving a setting and saving its derived due time may be two writes. Receiving a reply and applying it may be separate events. Point each model step to the implementation that permits it, including queues that constrain the order.

In the scheduling example, a model might allow “save weekly interval → due-time write fails → reopen settings → scheduler checks.” That is a candidate sequence to investigate, not a finding about your app. If the actual code makes those writes atomic, the model needs correcting.

Prefer **[Everystate](https://github.com/mattzcarey/everystate) on [TLA+](https://lamport.azurewebsites.net/tla/tla.html)** for every rule (or [TLC](https://github.com/tlaplus/tlaplus) when needed). For [XState](https://stately.ai/docs/xstate) input, use `stately-check export` with the model and rules, then `stately-check check` on the exported specification with its config and manifest. Always record which checker, version and bounds actually ran, and never substitute a checker silently. If export loses relevant behaviour, model it directly in TLA+ or report the affected rule as unverified. Use [Stately’s checker guide](https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md) for the current commands.

Record each rule’s result, assumptions and bounds. A checker stopping at one failure has not necessarily checked the remaining rules. A passing bounded search covers the model and scope it explored.

## Replay the sequence through unchanged code

Enter through the real handler or service, using disposable storage, clocks and dependency ports. Delay a reply or reject a write at the actual boundary; keep the implementation’s scheduling decisions intact. Repeat the operation with the fault removed as a **no-fault control**. Record what the caller observed and which dependencies were simulated.

Keep three claims separate:

| Evidence | What it establishes |
| --- | --- |
| Bounded counterexample | The model permits a sequence that breaks the stated rule. |
| Unchanged-code replay | That implementation exhibits the failure with the recorded disposable inputs and simulated dependencies. |
| Live app observation | The running app exhibits the recorded outcome in the named environment. |

A replay that reaches a simulated launch port proves a request was emitted. A claim that a real job ran needs evidence from the running app. If the model fails but the sequence will not replay, investigate the model-to-code mismatch and leave the product claim open.

## Choose an independent second pass

When missing another failure would matter, run a second blind pass in a fresh chat with the same revision, implementation entry points and question. A blind pass works because it chooses its own promises and faults — including failed reads or writes and “eventually” (liveness) rules that the first pass may have assumed away — rather than inheriting the first model’s framing. It works even when both passes use the same checker (Stately with Everystate again, or optionally [Pstack’s `/statechart`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md) with [TLC](https://github.com/tlaplus/tlaplus)); the value comes from independent framing and assumptions, not necessarily a different tool, and the same principle applies whether the blind pass drives a real-code walk or a formal model.

Withhold the first pass’s findings, models, reports and issue history until both reports are finished. Running a second checker on the first model retains its assumptions. Use the [same prompt](/methods/find-timing-bugs-with-statecharts/#copyable-investigation-procedure), compare both reports after they finish, and require the same unchanged-code replay and no-fault control for every claimed fault.

## Decide what to keep

Once a fault is reproduced, prefer the cheapest proof that stops the regression without turning every test edit into model maintenance:

1. **Give the rule one owner so the bug class disappears.** Before guarding around tangled state, check whether a single reducer, request identifier or clearer boundary makes the illegal order unrepresentable. See [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/).
2. **Write a seeded event-order walk on the real code.** For single-module timing rules where dependency ports can be controlled, use [Test event orders on real code](/methods/test-event-orders-on-real-code/). It carries zero model drift and no hash-manifest upkeep.
3. **Keep a maintained model only when the rule earns its upkeep.** Reserve a maintained TLA+ model and drift manifest — for example using Pstack’s [`create-formal-verification-skill`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/create-formal-verification-skill/SKILL.md) — for multi-actor protocols, conditional “eventually” rules (such as a guarantee that holds only while another service keeps sending updates), or exhaustive-within-bounds claims around irreversible risks such as auth, money or durable data loss. Hash only the narrow decision modules the model actually covers — never large shared test files, which trigger unrelated manifest churn. Keep the rule, model-to-code mapping, bounds, deliberately broken control and real-code replay together.

When real-world frequency is unknown or the flow is an active experiment, file the replay and stop until production logs or funnel counts size the problem; see [Choose the right verification layer](/methods/choose-the-right-verification-layer/).

The discovery prompt leaves the repo unchanged. Fixing the code, adding a walk or adding a verification skill is a separate implementation step after reviewing the evidence.

## Copyable investigation procedure

For a single module with controllable dependency ports, start with [Test event orders on real code](/methods/test-event-orders-on-real-code/) before pasting this prompt.

```text
Use Stately and prefer Everystate on TLA+ for every rule (or TLC when needed); record whichever checker actually ran.

Review this feature in the open repo:
Feature: [name the feature]
Revision: [commit SHA]
Implementation entry points: [repo-relative files or directories]

Read the repo's applicable instructions. Work blind in this fresh chat: skip earlier chats, memory, issue history, existing formal models and other investigators' outputs. Follow production callers, product contracts and ordinary tests from the supplied entry points. Choose the user-visible promises yourself, including both safety ("never happens") and recovery or completion ("eventually") rules; do not assume a bug exists.

Build and run your own bounded model. Map every step to the unchanged implementation. Keep independently fallible reads, writes and late replies separate, while preserving real queues, guards and atomic operations. Record assumptions, bounds and omitted behaviour. Do not weaken a promise to get a pass.

Use the selected tool's available instructions and public docs. Stately: https://github.com/statelyai/skills/tree/main/skills/stately and https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md . Everystate: https://github.com/mattzcarey/everystate . Pstack /statechart: https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md . Skip missing skills and read the linked docs. Never substitute a checker silently; if the preferred checker cannot run, name the fallback you used or report the gap.

For a Stately pass using XState input, use stately-check export with the model and rules, then stately-check check on the exported TLA+ with its config and manifest (preferring Everystate, or falling back explicitly to TLC when needed). If export loses relevant behaviour, model it directly in TLA+ or mark that rule unverified. For a Pstack pass, use /statechart with TLC on your independently built TLA+ model. Always record the actual checker, version, command, bounds and per-rule outcome; continue checking remaining rules after a counterexample, or mark them unverified.

Replay each failing sequence through the unchanged implementation's real entry point with disposable inputs. Simulate only the necessary dependency boundaries, retain production decision logic and record every simulated dependency. Repeat with the fault removed as a no-fault control. If a sequence cannot replay, investigate the model-to-code mismatch and leave the product claim open.

Keep artifacts in a new scratch directory. Leave source, real user data and external systems unchanged; do not fix, commit, upload or publish anything. Report each promise, event order, expected and observed behaviour, revision, evidence paths and rerun commands. Distinguish bounded counterexamples, implementation replay results and live app evidence. Name anything unverified and how to retain a recurring rule after review (a structural change, an event-order walk on the real code, or a maintained model).
```

Replace the three bracketed fields, then paste into a fresh chat with your repo open. Use this for discovery that needs a bounded model (rules across actors one test cannot hold, conditional guarantees, or exhaustive order checks); for a known rule, start with its existing proof as described in [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/).

For an independent second pass, open another fresh chat with the same repo and filled-in fields. You can keep the same opening sentence (the second pass gets its value from fresh rules, faults and assumptions, not necessarily a different checker) or replace it with `Use Pstack’s /statechart with TLC.` Keep the first pass’s findings and models out of that chat until both reports are finished.

Adapted by Callum Flack for the Field Guide from the Stately, Everystate and Pstack workflows linked in the prompt.

## Tools and skills

- **Start a discovery chat:** [Copyable timing-bug prompt](/methods/find-timing-bugs-with-statecharts/#copyable-investigation-procedure).
- **Model event order:** [Stately](https://github.com/statelyai/skills/tree/main/skills/stately) · [XState](https://stately.ai/docs/xstate).
- **Export and run checks:** [Stately’s checker commands](https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md).
- **Check every rule:** [Everystate](https://github.com/mattzcarey/everystate) · [TLA+](https://lamport.azurewebsites.net/tla/tla.html).
- **Optional second checker:** [Pstack `/statechart`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md) · [TLC](https://github.com/tlaplus/tlaplus).
- **Keep a recurring proof:** [Pstack `create-formal-verification-skill`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/create-formal-verification-skill/SKILL.md).
