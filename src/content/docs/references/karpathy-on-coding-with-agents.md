---
referenceForm: authored
title: Karpathy on coding with agents
description: Assumptions, complexity, scope and checkable outcomes when coding with agents.
lastUpdated: 2026-12-01
---

A summary of [Andrej Karpathy’s notes on coding with agents](https://x.com/karpathy/status/2015883857489522876), written in January 2026. The summary uses our own words; his closing questions are quoted verbatim.

## Working with agents

- **Make assumptions visible.** An agent can misunderstand a requirement and confidently build on it. Check its interpretation, unresolved choices and tradeoffs before the wrong premise spreads through the implementation.
- **Look for the simpler solution.** Agents can produce elaborate APIs and abstractions for a small problem. Review the design as well as the result, and challenge complexity that the task does not require.
- **Watch the scope of the changes.** An agent may alter comments or code it does not understand while working on something else. Read the diff for unrelated changes and check that it leaves its own work tidy.
- **Give it an outcome it can check.** Agents can persist through many attempts when success is concrete. Depending on the task, give them tests to pass, a browser flow to exercise, or a simple correct implementation whose behaviour an optimisation must preserve.

## What changes for the programmer

Karpathy’s experience was about being able to attempt more work as well as finishing existing work faster. Agents made unfamiliar code and previously uneconomic projects more approachable. Removing routine coding also left more room for the creative decisions, though he expected that to appeal differently to people who enjoy writing code and people who enjoy building things.

Keep reading the code. Being able to judge generated code and being able to write it yourself are separate abilities; he noticed his manual coding becoming less fluent even while he could still review the result.

## Questions

<blockquote>
<p><strong>Questions.</strong> A few of the questions on my mind:</p>
<ul>
<li>What happens to the "10X engineer" - the ratio of productivity between the mean and the max engineer? It's quite possible that this grows *a lot*.</li>
<li>Armed with LLMs, do generalists increasingly outperform specialists? LLMs are a lot better at fill in the blanks (the micro) than grand strategy (the macro).</li>
<li>What does LLM coding feel like in the future? Is it like playing StarCraft? Playing Factorio? Playing music?</li>
<li>How much of society is bottlenecked by digital knowledge work?</li>
</ul>
</blockquote>
