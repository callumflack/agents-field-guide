---
title: Find timing bugs in a repo
description: A fresh-chat prompt for modeling event order and replaying failures through unchanged code.
lastUpdated: 2026-12-04
---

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
