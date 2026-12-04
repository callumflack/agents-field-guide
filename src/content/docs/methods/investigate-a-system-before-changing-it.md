---
title: Investigate a system before changing it
description: Six phases for tracing code, examining ownership, checking event order and verifying app outcomes.
lastUpdated: 2026-12-04
---

Start with a claim you could be wrong about. Follow it through the implementation, test the explanations that fit, and keep the evidence where someone can rerun it. These phases connect architectural investigation, model checking and app verification. Return to an earlier phase when the evidence changes your understanding; use the tools that can settle the question.

## 1. Establish the claim and inspect existing proof

Name the caller, the action and the observation that would settle the claim. For a scheduled job: “After I save a weekly interval and reopen settings, the scheduler waits until the next weekly due time.” A saved setting alone does not establish what the scheduler will do.

Find the existing test, app verification recipe or formal proof for that promise. Read what it actually asserts, its bounds and which implementation revision it covers. Run it when it answers the question. Record the missing observation when it does not, and use [Choose the right verification layer](/methods/choose-the-right-verification-layer/) to match the failure class to the cheapest check that can settle it.

**Leave with:** one concrete claim, its existing proof owner and the gap to investigate.

## 2. Trace the relevant code

Start at the real entry point or failed observation. Follow the setting to its storage, the scheduler that reads it and the caller that consumes the result. Read the implementation and ordinary tests along that path.

When the search is wide, use [Deslop](https://github.com/deterministic-machines/deslop-please) or its [TypeScript port](https://github.com/cmd8/deslop-please-ts) to identify dependencies and callers worth tracing. Record the tool, revision, languages and packages scanned. A flagged dependency is a lead to inspect. Explain which caller is affected before treating it as an architectural problem.

**Leave with:** the relevant entry points, owners and consumers, with the search’s coverage stated.

## 3. Examine who has to know the rule

Use [Matt Pocock’s `codebase-design`](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md) to reason about modules, interfaces and seams. It supplies design vocabulary and criteria; this investigation supplies the question and stopping point.

Follow a call to the owner and back to its consumer. If settings and the scheduler both calculate the next due time, name a change that would force edits to both. Ask what each caller would still need to know if one module owned that decision. Keep decisions separate when callers need different outcomes. The interface includes ordering promises and failure behaviour as well as TypeScript types.

Use [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) for the fuller ownership method. Explain whether a change would remove knowledge from callers, and what evidence supports keeping the existing design.

**Leave with:** a specific ownership question or design decision, grounded in real callers.

## 4. Investigate event order

Follow work across a wait, callback or storage write. What can another caller do before the first one finishes? Preserve independently fallible reads, writes and replies alongside the queues or atomic operations that constrain them.

For a single module with controllable dependency ports, [Test event orders on real code](/methods/test-event-orders-on-real-code/) is often the fastest first instrument — including for a blind discovery pass that faults every request kind and checks the end state after a quiet period. Use [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) for rules across actors one test cannot hold, results that hold only under a stated condition, or claims that need every order within bounds checked rather than sampled:

- **Model.** Give [Stately](https://github.com/statelyai/skills/tree/main/skills/stately) the implementation entry points and let it choose the promises.
- **Check.** Prefer [Everystate](https://github.com/mattzcarey/everystate) on [TLA+](https://lamport.azurewebsites.net/tla/tla.html) (or [TLC](https://github.com/tlaplus/tlaplus) when needed). Record whichever checker, version and bounds actually ran, and never substitute silently.
- **For XState input.** Export the [XState](https://stately.ai/docs/xstate) model and rules to TLA+, then check the exported specification, config and manifest. [Stately’s checker instructions](https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md) give the commands.
- **If export loses behaviour.** Model it directly in TLA+ or leave the affected rule unverified.

When a missed failure would matter, run a second blind pass in a fresh chat with the same revision and entry points, withholding earlier findings, faults and models so it chooses its own promises and assumptions. That independent framing works even with the same checker, or optionally with [Pstack’s `/statechart`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md) and [TLC](https://github.com/tlaplus/tlaplus).

**Replay the failure.** Run each failing sequence through unchanged implementation code with disposable inputs and a no-fault control.

**Leave with:** per-rule results and bounds, counterexamples, replay observations and unresolved model-to-code mismatches.

## 5. Observe the actual app outcome

Return to the original claim. Run the existing app verifier through the real user path. Give the input an identity and observe it where the next caller uses it. For the scheduling example, save the interval, reopen settings and observe the scheduler’s resulting decision in a controlled runtime.

Keep a bounded model result, an implementation replay with simulated dependencies and a running-app observation distinct. A replay reaching a simulated launch port establishes that a request was emitted. Establishing that a real job ran requires its runtime evidence. If a prerequisite is missing, name the claim that remains open.

When the app lacks a repeatable driver, Pstack’s [`create-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md) provides a procedure for documenting launch, readiness, driving, evidence and cleanup.

**Leave with:** expected and observed outcomes, the environment, revision, identified inputs and evidence limits.

## 6. Keep the check at its owner

After reviewing the finding and making any authorised repair, retain the smallest regression with the implementation or existing verification recipe. Rerun the original claim after the change.

For a recurring ordering rule, default to [Test event orders on real code](/methods/test-event-orders-on-real-code/) once structural simplification cannot delete the bug class. Reserve Pstack’s [`create-formal-verification-skill`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/create-formal-verification-skill/SKILL.md) for maintained models that earn their upkeep, hashing only narrow decision modules. Keep its rule, code mapping, bounds, deliberately broken control and real-code replay together. A no-fault replay controls the injected failure; a deliberately broken variant checks that the retained verifier can catch a regression.

Use [`maintain-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md) for app coverage drift and [`maintain-formal-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-formal-verification-skill/SKILL.md) for drift between code and its proof. Refresh the mapping after confirming that the check still describes the implementation. Keep revision, commands, evidence and open claims with that owner.

**Leave with:** a check the next investigator can rerun and challenge, plus the actual decision about changing or keeping the design.

## Tools and skills

- **Find code to inspect:** [Deslop](https://github.com/deterministic-machines/deslop-please) · [TypeScript port](https://github.com/cmd8/deslop-please-ts).
- **Examine module design:** [Matt Pocock’s `codebase-design`](https://github.com/mattpocock/skills/blob/main/skills/engineering/codebase-design/SKILL.md).
- **Model event order:** [Stately](https://github.com/statelyai/skills/tree/main/skills/stately) · [checker commands](https://github.com/statelyai/skills/blob/main/skills/stately/references/formal-checking.md) · [XState](https://stately.ai/docs/xstate).
- **Check the model:** [Everystate](https://github.com/mattzcarey/everystate) · [TLA+](https://lamport.azurewebsites.net/tla/tla.html) · [TLC](https://github.com/tlaplus/tlaplus).
- **Run an independent pass:** [Pstack `/statechart`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/statechart/SKILL.md).
- **Create an app verifier:** [Pstack `create-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md).
- **Keep a formal proof:** [Pstack `create-formal-verification-skill`](https://github.com/cursor/plugins/blob/4d5593ed7f5d978ab643800443aad3d8c131d289/pstack/skills/create-formal-verification-skill/SKILL.md).
- **Maintain app coverage:** [Pstack `maintain-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md).
- **Maintain code-to-model coverage:** [Pstack `maintain-formal-verification-skill`](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-formal-verification-skill/SKILL.md).
