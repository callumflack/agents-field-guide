---
title: "All prompts on one page"
description: "Every prompt in the guide, with its source and individual page link."
---

<!-- Generated from the group index, prompt-overview.json and exact source selections. See docs/writing-guide.md#prompts. -->

[Browse the prompts index](/prompts/).

## Working with agents

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Make text more legible and scannable](/prompts/make-text-more-legible-and-scannable/)

Change the formatting without changing the words. <span class="prompt-source">[Nate Berkopec](https://x.com/nateberkopec/status/2133731523572736326)</span>

</header>

```text
make this more legible and scannable, according to nielsen norman guidelines. Format only, do not add remove or paraphrase.
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Five checks before non-trivial work](/prompts/five-checks-before-non-trivial-work/)

Run them in your head in 5 seconds. <span class="prompt-source">[Field Guide](https://afg.callum.website/prompts/five-checks-before-non-trivial-work/)</span>

</header>

```text
1. **Real pain?** Does live data show users hit this — or am I guessing?
2. **Clean seam?** Can a 100-line test drive this directly — or is the code too tangled?
3. **Cheapest oracle?** Run the smallest check that can fail first (before TLA+ or prose).
4. **State my hunch.** Name what I doubt; demand a falsifiable test, not a summary.
5. **One job, earned.** Close delivery on merge; wait for a second real case before writing new docs.
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Say the right words](/prompts/say-the-right-words/)

Prompt examples from “Effective Swarm Riding for Engineers”. <span class="prompt-source">[Georgios Konstantopoulos](https://www.paradigm.xyz/writing/swarms)</span>

</header>

<ul class="prompt-variants">
<li>

Hillclimbing:

```text
Make this 10x faster
```

```text
Measure and redesign for optimal IO, Mem and CPU utilization based on all our historical data
```

```text
Differentially test this with and close all gaps
```

```text
Using TigerStyle reimplement in
```

</li>
<li>

Superpowered-Find And Replace prompts:

```text
find all implicit state machines in my code, encode all correct states in the typesystem, and eliminate bug categories at compile time
```

```text
find shared state patterns in my code and replace them with lock-free alternatives using the tokio actor pattern
```

```text
find all sequential async calls and replace with tokio::join
```

```text
add otel observability and measure all my bottlenecks e2e by component
```

</li>
<li>

```text
I am stepping away for 8hrs, believe in yourself
```

</li>
</ul>

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Ask for proof of work instead of a summary](/prompts/ask-for-proof-of-work/)

Ask a worker for evidence you can inspect. <span class="prompt-source">[Dax (@thdxr)](https://x.com/thdxr/status/2118755687274532893)</span>

</header>

```text
ask for proof of work instead of a summary
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Find implicit state machines with Pstack](/prompts/find-implicit-state-machines/)

Model each subsystem and chart its key flows. <span class="prompt-source">[Lauren (@poteto)](https://x.com/poteto/status/2119521036660314339)</span>

</header>

```text
find all of the implicit state machines in my app

use /create-formal-verification-skill to model these state machines, one skill per subsystem. and use /statechart to visualize my most important user flows

both skills are in pstack
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Review untested branches](/prompts/review-untested-branches/)

Decide which checks need tests and which states the types can rule out. <span class="prompt-source">[Callum Flack](https://afg.callum.website/prompts/review-untested-branches/)</span>

</header>

```text
For each branch no test runs, is it guarding untrusted input, or can the types make it impossible?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Separate decisions from effects](/prompts/separate-decisions-from-effects/)

Review logic that is difficult to test without external dependencies. <span class="prompt-source">[Adapted from Jussi (@jussisaur)](https://x.com/jussisaur/status/2124089969413349738)</span>

</header>

```text
Find a function where business decisions are interleaved with database, network, or filesystem calls. Show how to separate the decisions from the I/O while preserving behavior. Explain what becomes easier to test, and whether the separation adds more complexity than it removes.
```

</section>

## Reconsider the task

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Could a human working for free do it?](/prompts/outsource-to-a-human/)

Test what it would take to hand off the work. <span class="prompt-source">[Gwern Branwen](https://gwern.net/blog/2024/outsourcing)</span>

</header>

```text
could you out­source it to a human being who worked for free?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Restate the goal](/prompts/restate-the-goal/)

Check that the agent understood your goal before it starts. <span class="prompt-source">[lauren (@poteto)](https://x.com/poteto/status/2110602749289377802)</span>

</header>

```text
restate in your own words what you think my goal is
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Find a better method](/prompts/find-a-better-method/)

Reconsider the method you assumed the work required. <span class="prompt-source">[Adapted from Felix Rieseberg](https://felixrieseberg.com/how-to-be-more-ambitious-a-tutorial-for-humans-with-models/)</span>

</header>

```text
For this outcome, what better method am I failing to request because I'm assuming the limits of how I previously worked?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Read for inspiration](/prompts/read-for-inspiration/)

Read books and essays before settling on an approach. <span class="prompt-source">[Fabian Stelzer (@fabianstelzer)](https://x.com/fabianstelzer/status/2121876478304415929)</span>

</header>

```text
Before deciding on a direction, go read some books and essays to inspire yourself
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Do exhaustive research on web](/prompts/research-widely-think-independently/)

A prompt for a really hard open ended task. <span class="prompt-source">[@gabriel1](https://x.com/gabriel1/status/2129992836871557471)</span>

</header>

```text
do exhaustive research on web, and assume everything is false. don't be biased from the results, but use it as inspiration to really deeply think through the problem and get to your own conclusions
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Design a system to do the work](/prompts/design-a-system-to-do-the-work/)

Reframe a task as a system to build. <span class="prompt-source">[@komorama](https://x.com/komorama/status/2120217991271084180)</span>

</header>

```text
design a system to win Factorio
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [What is worth building now?](/prompts/what-is-worth-building-now/)

Look for work that became practical as the cost changed. <span class="prompt-source">[Adapted from Dan Luu](https://danluu.com/ambitious/)</span>

</header>

```text
What are we not even considering building here because it used to be too much work—and would it be worth building now?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Deeper without bigger](/prompts/deeper-without-bigger/)

Ask what better practice would add to the same task. <span class="prompt-source">[Reworded from Shardul (@shardiban)](https://x.com/shardiban/status/2111186105496482014)</span>

</header>

```text
I want a deeper version of this task, not a bigger one. Establish what top practitioners actually do. Identify the raw material, methods and tools they would use, and what outside our own judgement would show the result is right. Rewrite my prompt around that.
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [The best next question](/prompts/best-next-question/)

Get the question that would move the work forward. <span class="prompt-source">[Callum Flack](https://x.com/callumflack/status/2110698520990912754)</span>

</header>

```text
What is my best next question here?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [The same with half the code](/prompts/half-the-code/)

Ask for a smaller implementation of the same thing. <span class="prompt-source">[Julik Tarkhanov](https://x.com/juliknl/status/2110671230688752041)</span>

</header>

```text
Great! Now the same but with half the code
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Stay at the frontier](/prompts/stay-at-the-frontier/)

Resolve the decisions you can see now. <span class="prompt-source">[Matt Pocock](https://x.com/mattpocockuk/status/2067965196618895564)</span>

</header>

```text
Don't plan past the fog of war. Let's resolve just the decisions at the frontier first.
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Brittle and durable fixes](/prompts/brittle-and-durable/)

Compare a fragile fix with one that will hold up. <span class="prompt-source">[Alex Hillman](https://x.com/alexhillman/status/2099685884593348634)</span>

</header>

```text
come up with two fixes, the most brittle and the most durable. then implement the most durable
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Audit the bottlenecks](/prompts/audit-the-bottlenecks/)

Use the last day of work to identify what slowed you down. <span class="prompt-source">[Kun Chen (@kunchenguid)](https://x.com/kunchenguid/status/2112245086725841047)</span>

</header>

```text
audit my development work in the last 24h, identify bottlenecks that slowed down my velocity, and propose improvements
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Abundant bounded labour](/prompts/abundant-bounded-labour/)

Look for work you can split into simple tasks. <span class="prompt-source">[Zack Korman](https://x.com/ZackKorman/status/1599317547509108736)</span>

</header>

```text
what would I do if I had unlimited dumb people
```

</section>

## Reconsider what feels necessary

<section class="prompt-entry">

<header class="prompt-entry-header">

### [The trusted clone](/prompts/the-trusted-clone/)

Imagine handing off today’s work to see what you would choose next. <span class="prompt-source">[Visakan Veerasamy](https://x.com/visakanv/status/2032311934989819984)</span>

</header>

```text
If you could hand off your entire operation to a clone of yourself, trusting them to manage it skillfully and enthusiastically, what would you like to do next?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Ten times the agency](/prompts/ten-times-the-agency/)

Surface requests you are holding back. <span class="prompt-source">[Jonny Miller](https://x.com/jonnym1ller/status/2096786649149825058)</span>

</header>

```text
based on everything you know about me, if I had 10x the agency, what would I ask you
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Aversion as a pointer](/prompts/aversion-as-a-pointer/)

Identify what you would have to let go of to solve the problem differently. <span class="prompt-source">[Callum Flack](https://www.callum.website/prompt-framing)</span>

</header>

```text
what version of myself would stop being true if I solved this differently?
```

</section>

## Reconsider how to meet the world

<section class="prompt-entry">

<header class="prompt-entry-header">

### [The smallest real thing](/prompts/smallest-real-thing/)

Find the smallest thing another person can actually try. <span class="prompt-source">[Callum Flack, after Ronan Berder](https://ronanberder.com/)</span>

</header>

```text
What is the smallest real thing that must exist, and who has touched it besides me?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Prevent the error type](/prompts/prevent-the-error-type/)

Change the system so the same class of mistake is hard to make. <span class="prompt-source">[Nate Berkopec](https://x.com/nateberkopec/status/2110596035236200917)</span>

</header>

```text
How can we pokayoke this error type so it never is introduced again
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Rethink the architecture through bugfixes](/prompts/rethink-architecture-through-bugfixes/)

Use recent bugfixes to reconsider architecture and features. <span class="prompt-source">[Steve Ruiz](https://x.com/steveruizok/status/2124233664326467953)</span>

</header>

```text
Look at the last week of bugfixes. If we were to start this project over from scratch, what architecture decisions or feature adjustments would totally obviate those problems?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Make stronger testing concrete through history](/prompts/make-testing-concrete-through-history/)

Use past bugs to find better tests. <span class="prompt-source">[Eric Clemmons](https://x.com/ericclemmons/status/2117833089472684131)</span>

</header>

```text
look at the commit history for this repo and give me concrete examples of how PBT/MBT/Oracles would've made a huge impact. I'm looking for a holy crap reaction.
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Find performance improvements from real patches](/prompts/learn-from-performance-patches/)

Use real JavaScript and CSS fixes to find performance improvements for your repo. <span class="prompt-source">[@kurtextrem](https://x.com/kurtextrem/status/2124908333505139054)</span>

</header>

```text
Check out https://github.com/kurtextrem/awesome-performance-patches And investigate what fixes improve performance in our repo
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [What would have to be true?](/prompts/what-would-have-to-be-true/)

Name the conditions a proposal depends on. <span class="prompt-source">[Roger Martin](https://www.callum.website/prompt-framing)</span>

</header>

```text
What would have to be true?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [What would make this wrong?](/prompts/what-would-make-this-wrong/)

Name the evidence that would overturn your conclusion. <span class="prompt-source">[Josh Defilippi](https://x.com/JoshDefilippi/status/2110601718815981570)</span>

</header>

```text
What would have to be true for this to be wrong?
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Similar cases, different decisions](/prompts/similar-cases-different-decisions/)

Find the distinction behind two different decisions. <span class="prompt-source">[Callum Flack](https://www.callum.website/prompt-framing)</span>

</header>

```text
Show me two apparently similar cases that you handled differently.
```

</section>

<section class="prompt-entry">

<header class="prompt-entry-header">

### [Make the miss visible](/prompts/make-the-miss-visible/)

Ask what evidence would change the decision on its own. <span class="prompt-source">[Callum Flack](https://www.callum.website/prompt-framing)</span>

</header>

```text
What proof would make the team change the decision without needing to grant me special status?
```

</section>
