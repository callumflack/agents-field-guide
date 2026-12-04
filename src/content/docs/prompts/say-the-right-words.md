---
title: "Say the right words — Georgios Konstantopoulos"
description: "“Say the right words” and “Do the simple thing” excerpts."
---

<blockquote>
<p><em><strong>Say the right words.</strong></em></p>
<p>There seem to be some magic words that make models do the job better:</p>
<ul>
<li>Hillclimbing:
<ul>
<li>Do not say "Optimize X", say "Make this 10x faster".</li>
<li>Say "Measure and redesign for optimal IO, Mem and CPU utilization based on all our historical data".</li>
<li>Do not say "Fix all bugs", say "Differentially test this with and close all gaps".</li>
<li>"Using TigerStyle reimplement in ". Examples: <a href="https://github.com/gakonst/tatami">Tatami</a> (tiling window manager) and <a href="https://github.com/gakonst/goempo">Goempo</a> (Tempo node in Go).</li>
</ul>
</li>
<li>Superpowered-Find And Replace prompts:
<ul>
<li>"find all implicit state machines in my code, encode all correct states in the typesystem, and eliminate bug categories at compile time" [<a href="https://x.com/steveruizok/status/2116552016218710389">original</a>]</li>
<li>"find shared state patterns in my code and replace them with lock-free alternatives using the tokio actor pattern"</li>
<li>"find all sequential async calls and replace with tokio::join " [<a href="https://x.com/_dylanga/status/2117099613022732412">original</a>]</li>
<li>"add otel observability and measure all my bottlenecks e2e by component"</li>
</ul>
</li>
<li>"I am stepping away for 8hrs, believe in yourself". [<a href="https://www.anthropic.com/research/riemann-zeta">original</a>]</li>
</ul>
<p>These are some examples of things that work well for me. I think there's general principles here around persistence, thinking in higher levels of abstraction, and encoding domain specific knowledge in a few words that make these prompts effective.</p>
<p><em><strong>Do the simple thing.</strong></em></p>
<p>People tend to overcomplicate their setup.</p>
<ul>
<li>Use frontier models, ideally with Cyber access.</li>
<li>Do not build plans, orchestration, memory, compaction, skills, or cross-review model outputs.</li>
<li>Do the simple prompt in a well-setup codebase, and then get out of the way.</li>
</ul>
<p>Each new model cycle obliterates customization over the last cycle, so less is more.</p>
</blockquote>

Source: [Georgios Konstantopoulos — Effective Swarm Riding for Engineers](https://www.paradigm.xyz/writing/swarms).
