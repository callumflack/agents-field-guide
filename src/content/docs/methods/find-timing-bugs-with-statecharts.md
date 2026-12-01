---
title: Find timing bugs with statecharts
description: A method and prompt for checking event order, replaying failures and comparing independent models.
lastUpdated: 2026-12-01
---

A feature can work in every ordinary test and still fail when two operations finish in a different order. A statechart makes the states and events explicit. A model checker searches the orders you have allowed for a sequence that breaks a promise. You then have to make the unchanged implementation do it.

This playbook and its [copyable prompt](/prompts/find-timing-bugs/) are adaptations developed by Callum Flack for the Field Guide. The scheduling example below is illustrative.

For the surrounding phases of tracing code, examining ownership and verifying the app outcome, start with [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/).

## Start with the question

**Checking a known rule?** Find its existing proof owner first. Read the promise, bounds, permitted events and where its replay enters the implementation. Run that check when it covers your question. A fresh model is useful when the existing one leaves the relevant behaviour out; keep that gap explicit.

**Discovering what can break?** Give [Stately](https://github.com/statelyai/skills/tree/main/skills/stately) the implementation entry points and a revision. Let it follow callers, product contracts and ordinary tests, then choose the promises a person relies on. Naming a suspected failure can steer the search past a different one.

For example, point it at the settings handler, scheduler and storage boundary for a scheduled job. Let it decide which rules matter. It might ask whether a saved interval agrees with the next due time, or whether a failed completion write leaves the job able to retry.

## Model the steps that can separate

Keep the model small, but preserve the boundaries where events can interleave or fail independently. Saving a setting and saving its derived due time may be two writes. Receiving a reply and applying it may be separate events. Point each model step to the implementation that permits it, including queues that constrain the order.

In the scheduling example, a model might allow “save weekly interval → due-time write fails → reopen settings → scheduler checks.” That is a candidate sequence to investigate, not a finding about your app. If the actual code makes those writes atomic, the model needs correcting.

Run **every rule with [Everystate](https://github.com/mattzcarey/everystate) on [TLA+](https://lamport.azurewebsites.net/tla/tla.html)**. For [XState](https://stately.ai/docs/xstate) input, use `stately-check export` with the model and rules, then `stately-check check` on the exported specification with its config and manifest. Confirm Everystate in the result’s checker metadata; a native check or fallback to TLC does not satisfy this pass. If export loses relevant behaviour, model it directly in TLA+ or report the affected rule as unverified. Use [Stately’s checker guide](https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md) for the current commands.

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

When missing another failure would matter, give [Pstack’s `/statechart`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md) plus [TLC](https://github.com/tlaplus/tlaplus) the same revision, implementation entry points and question in a fresh chat. Let it choose its own promises and build its own model. Withhold the first pass’s findings, models, reports and issue history until both reports are finished. Running a second checker on the first model retains its assumptions.

Use the [same prompt](/prompts/find-timing-bugs/), replacing only its opening tool-selection sentence as directed there. Compare the reports after both are in, and require the same replay and control evidence for each claimed fault.

## Keep a recurring rule at its owner

Once a fault is reproduced, keep the smallest regression with the owning implementation. When the promise also needs a maintained model, use Pstack’s [`create-formal-verification-skill`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/create-formal-verification-skill/SKILL.md). Keep the rule, model-to-code mapping, bounds, deliberately broken control and repeatable implementation check together. The broken control shows that the maintained check can detect a regression; it serves a different purpose from replaying the original operation without an injected fault.

The discovery prompt leaves the repo unchanged. Adding a regression or a verification skill is a separate implementation step after reviewing the evidence.

## Tools and skills

- **Start a discovery chat:** [Copyable timing-bug prompt](/prompts/find-timing-bugs/).
- **Model event order:** [Stately](https://github.com/statelyai/skills/tree/main/skills/stately) · [XState](https://stately.ai/docs/xstate).
- **Export and run checks:** [Stately’s checker commands](https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md).
- **Check every rule:** [Everystate](https://github.com/mattzcarey/everystate) · [TLA+](https://lamport.azurewebsites.net/tla/tla.html).
- **Run an independent pass:** [Pstack `/statechart`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md) · [TLC](https://github.com/tlaplus/tlaplus).
- **Keep a recurring proof:** [Pstack `create-formal-verification-skill`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/create-formal-verification-skill/SKILL.md).
