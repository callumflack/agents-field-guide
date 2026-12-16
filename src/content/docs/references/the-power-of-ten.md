---
referenceForm: authored
title: The Power of Ten
description: Ten rules for making safety-critical C easier to verify.
lastUpdated: 2026-11-30
---

[Read Gerard J. Holzmann’s original paper (PDF)](https://spinroot.com/gerard/pdf/P10.pdf). A shorter version appeared in IEEE’s *Computer* in June 2006. [Holzmann’s publication record](https://spinroot.com/gerard/abs.html#:~:text=The%20Power%20of%20Ten).

> The rules will have to be specific enough that they can be checked mechanically.

— Gerard J. Holzmann, [page 1](https://spinroot.com/gerard/pdf/P10.pdf#page=1).

## Holzmann’s argument

Holzmann chooses rules that make properties of safety-critical C programs easier to establish. Take a loop that walks a linked list. If the list contains a cycle, the loop could keep going. An explicit upper bound gives a checker something to prove about the code and gives the program a point at which to report an error. For a scheduler designed to run indefinitely, Holzmann asks for the opposite proof: that its main loop cannot terminate. [Rules 1–2](https://spinroot.com/gerard/pdf/P10.pdf#page=2).

The restrictions work together. Eliminating recursion helps an analyser bound stack use, and allocating heap memory at startup gives the program a fixed memory budget. A runtime assertion checks a different kind of claim, such as a condition that should hold after a function runs. The check must leave program state alone, and the program needs a defined recovery action if it fails. [Rules 3 and 5](https://spinroot.com/gerard/pdf/P10.pdf#page=3).

## Building with agents

Suppose a background job may make at most three requests to a service. Ask the agent to show where the code enforces that limit and what happens when all three requests fail. If the queue can redeliver the job, the attempt count must survive redelivery for the limit to hold across workers.

Have the agent use a service that always fails, redeliver the job after its second attempt, and verify that it makes just one more request before recording the failure. The code shows how the limit is enforced. The run shows what actually happens at that boundary.
