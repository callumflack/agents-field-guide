---
title: Glossary
description: Concepts taught in the guide, where each term comes from and which pages teach it.
lastUpdated: 2026-12-09
tableOfContents: false
---

## Adapter

In Matt Pocock’s `codebase-design` vocabulary, a concrete implementation that satisfies an interface at a seam—such as a production HTTP client or an in-memory test stand-in. It names the role a piece fills at that boundary, not how much code sits inside it.

- Related: [Deep module](#deep-module) · [Held-promise port](#held-promise-port) · [Interface](#interface) · [Seam](#seam)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Skills](/skills/)

## Agent loop

In Philip Zeyliger’s decomposition, the three-part setup of an agent: the model, the loop that calls it, and the tools it can use. Where each part runs governs cost, responsiveness, what data reaches the model, and what the tools can affect.

- Related: [Verification layer](#verification-layer) · [Worklog](#worklog)
- In the guide: [The Topology of an LLM Agent Loop With Tool Use](/references/topology-of-an-llm-agent-loop/) · [Lauren Tan’s twelve rules for agentic coding](/methods/twelve-rules-for-agentic-coding/) · [Skills](/skills/)

## Assurance case

A structured argument that a system does what is claimed of it—in ISO/IEC 15026’s definition, “a reasoned, auditable artifact” supporting a top-level claim through “systematic argumentation and its underlying evidence and explicit assumptions.” Stating what each piece of evidence establishes, and what remains unverified, stops a passing check from being read as more than it proves.

- Related: [Domain knowledge](#domain-knowledge) · [Oracle](#oracle) · [Proof of work](#proof-of-work) · [Verification layer](#verification-layer)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [The Case Against Formal Verification, 50 Years Later](/references/case-against-formal-verification/)

## Behavioral oracle

See [Oracle](#oracle).

## Blast radius

The set of implementation files, callers and behaviour that a change or replacement would disturb. Tracing it before editing—and reading the diff afterward—keeps a change contained behind its owning boundary instead of spilling into unrelated code.

- Related: [Hidden decision](#hidden-decision) · [Locality](#locality) · [Seam](#seam)
- In the guide: [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Karpathy on coding with agents](/references/karpathy-on-coding-with-agents/) · [Skills](/skills/)

## Blind pass

An independent investigation run in a fresh chat against the same revision and entry points, with earlier findings, models, faults and issue history withheld. Its value comes from choosing fresh promises, faults and assumptions rather than inheriting the first pass’s framing.

- Related: [Seeded event-order walk](#seeded-event-order-walk) · [Statechart](#statechart) · [Unchanged-code replay](#unchanged-code-replay)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/)

## Bounded counterexample

A finite sequence of events a model checker finds within its search bounds that breaks a stated rule. It establishes what the model permits—a candidate to investigate by replaying through unchanged code, not yet proof that the running app fails.

- Related: [Formal verification](#formal-verification) · [Model-to-code drift](#model-to-code-drift) · [Statechart](#statechart) · [Unchanged-code replay](#unchanged-code-replay)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/)

## Breadboard

Ryan Singer’s plain-word map of a user workflow—the places a person can navigate to, the actions they can use, and where those actions lead—without locking in visual layout. Used as the source of truth for a flow, it ties shaping prose directly to implementation and observable checks.

- Related: [Owner](#owner) · [Product description](#product-description) · [Promise](#promise) · [Statechart](#statechart)
- In the guide: [Take a breadboard from sketch to proof](/methods/breadboard-to-proof/)

## Buffer

Stock or queued work held between processes—in Taiichi Ohno’s account, large buffers let one process conceal another’s difficulties, while reducing them makes difficulties affect the line. At a chosen boundary, a small buffer can absorb genuine demand fluctuations; elsewhere it only hides problems or lets queued results go stale.

- Related: [Jidoka](#jidoka) · [Just-in-time](#just-in-time) · [Production leveling](#production-leveling)
- In the guide: [What Toyota reveals about organising agents](/references/what-toyota-reveals-about-organising-agents/) · [Production leveling](/references/production-leveling/)

## Cognitive load

The working-memory burden placed on a reader by complex conditionals, shallow abstractions and needless indirection, highlighted in Artem Zakirullin’s code-review framing. Reviewing for it challenges complexity a task does not require before it hardens into the codebase.

- Related: [Deep module](#deep-module) · [Depth](#depth) · [Essential and accidental complexity](#essential-and-accidental-complexity)
- In the guide: [Skills](/skills/) · [Pstack principles](/skills/pstack-principles/) · [Karpathy on coding with agents](/references/karpathy-on-coding-with-agents/)

## Deep module

In Matt Pocock’s `codebase-design` vocabulary, a module that hides substantial behaviour and complexity behind a small, simple interface placed at a clean seam. It contrasts with a shallow module, whose interface is nearly as complex as its thin pass-through implementation.

- Related: [Depth](#depth) · [Hidden decision](#hidden-decision) · [Leverage](#leverage) · [Locality](#locality) · [Module](#module) · [Seam](#seam)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [On the Criteria To Be Used in Decomposing Systems into Modules](/references/decomposing-systems-into-modules/) · [Skills](/skills/)

## Delegation test

Gwern Branwen’s threshold for whether a task is worth handing off: “could you outsource it to a human being who worked for free?” If briefing, supervision, correction and integration still cost more than the result earns, cheaper inference alone will not make delegation pay.

- Related: [Proof of work](#proof-of-work) · [Worklog](#worklog)
- In the guide: [Could a human working for free do it?](/prompts/outsource-to-a-human/) · [Find agent opportunities in real cases](/methods/find-agent-opportunities-in-real-cases/) · [Learn a field by helping with real cases](/references/learn-a-field-by-helping-with-real-cases/)

## Deliberately broken control

See [Negative control](#negative-control).

## Demand-side thinking

An approach Ryan Singer describes learning from Bob Moesta and Chris Spiek that starts from the **demand side**—the circumstances someone is in and the progress they seek—before deciding the **supply side**, what to make to help them get there. Understanding the actual difficulty lets the problem reshape the solution instead of building an assumed feature.

- Related: [Requirement](#requirement) · [Specification](#specification)
- In the guide: [Demand-side thinking](/references/demand-side-thinking/)

## Depth

In Matt Pocock’s `codebase-design` vocabulary, leverage at the interface: the amount of behaviour a caller or test can exercise per unit of interface they have to learn. Depth is a property of the interface, not a ratio of implementation lines to interface lines.

- Related: [Deep module](#deep-module) · [Interface](#interface) · [Leverage](#leverage) · [Locality](#locality)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Skills](/skills/)

## Design rationale

The recorded explanation of why a design choice was made, which user need it serves, and which alternatives were considered and rejected, kept where the next session can find and revise it. Enforceable rules belong in tests or types; rationale stays in documentation and worklogs.

- Related: [Poka-yoke](#poka-yoke) · [Theory building](#theory-building) · [Worklog](#worklog)
- In the guide: [A Rational Design Process: How and Why to Fake It](/references/rational-design-process/) · [Programming as Theory Building](/references/programming-as-theory-building/) · [Give a long task a worklog](/methods/give-a-long-task-a-worklog/)

## Differential test

William M. McKeeman’s technique of giving the same mechanically generated inputs to two or more comparable implementations: when the results differ, “the tester has a candidate for a bug-exposing test.” With agents, a simple correct implementation serves as the reference that an optimised or rewritten version must match.

- Related: [Golden test](#golden-test) · [Oracle](#oracle) · [Property-based test](#property-based-test)
- In the guide: [Say the right words — Georgios Konstantopoulos](/prompts/say-the-right-words/) · [Karpathy on coding with agents](/references/karpathy-on-coding-with-agents/)

## Domain knowledge

In Pamela Zave and Michael Jackson’s distinction, facts about the world that hold whatever the software does—such as a locked turnstile preventing a push—whose role is “to bridge the gap between requirements and specifications.” Each one is an assumption to validate: when it fails, software can meet its specification and still miss the requirement.

- Also called: Domain assumption
- Related: [Assurance case](#assurance-case) · [Formal verification](#formal-verification) · [Readback](#readback) · [Requirement](#requirement) · [Specification](#specification)
- In the guide: [Four Dark Corners of Requirements Engineering](/references/four-dark-corners-of-requirements-engineering/) · [The World and the Machine](/references/the-world-and-the-machine/) · [The Case Against Formal Verification, 50 Years Later](/references/case-against-formal-verification/)

## End-to-end argument

Jerome H. Saltzer, David P. Reed and David D. Clark’s design principle to place a guarantee where the system has enough information to deliver it. Lower-layer checks can reduce retries, but only the endpoint that knows what was approved and can inspect what arrived can declare the job done.

- Related: [Oracle](#oracle) · [Readback](#readback) · [Verification layer](#verification-layer)
- In the guide: [End-to-End Arguments in System Design](/references/end-to-end-arguments-in-system-design/) · [Prove the thing the user can actually do](/methods/prove-the-user-outcome/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/)

## Essential and accidental complexity

Frederick P. Brooks, Jr.’s distinction between the *essential* difficulty of specifying, designing and testing a system’s conceptual structure and the *accidental* difficulty imposed by how we represent it. Speeding up accidental tasks saves only their share of the work while the conceptual problem remains.

- Also called: Essential and accidental difficulties
- Related: [Cognitive load](#cognitive-load) · [Requirement](#requirement) · [Tracer bullet](#tracer-bullet)
- In the guide: [No Silver Bullet](/references/no-silver-bullet/)

## Event order

The sequence in which user actions, clock ticks, storage writes and async replies interleave across waits and callbacks. A feature can pass every ordinary test and still fail when two operations finish in a different order or one fails mid-flight.

- Related: [Fault injection](#fault-injection) · [Held-promise port](#held-promise-port) · [Seeded event-order walk](#seeded-event-order-walk) · [Statechart](#statechart)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Find implicit state machines with Pstack](/prompts/find-implicit-state-machines/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/)

## Fault injection

Giving every pending external request kind—including reads, refreshes and background status calls, not only writes—controlled failure outcomes such as network errors, timeouts, delays or stale-version conflicts alongside happy-path replies. Injecting faults at the boundary exposes stranded states that optimistic mocks hide.

- Related: [Held-promise port](#held-promise-port) · [No-fault control](#no-fault-control) · [Quiet period](#quiet-period) · [Seeded event-order walk](#seeded-event-order-walk) · [Stranded state](#stranded-state)
- In the guide: [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Test audit](/skills/test-audit/)

## Fitness function

Neal Ford, Rebecca Parsons and Patrick Kua’s term for a check on the architecture itself: “An architectural fitness function provides an objective integrity assessment of some architectural characteristic(s).” A lint rule that points to SQL written outside the agreed query layer is one—a boundary the team has named, enforced by a check an agent can run, repair against and rerun.

- Also called: Architectural fitness function
- Related: [Invariant](#invariant) · [Owner](#owner) · [Poka-yoke](#poka-yoke)
- In the guide: [Automate agreed rules and surface open decisions](/methods/automate-agreed-rules/) · [Lauren Tan’s twelve rules for agentic coding](/methods/twelve-rules-for-agentic-coding/)

## Formal verification

Checking stated properties mechanically against a formal model or specification—such as a TLA+ spec checked with Everystate or TLC—to search allowed behaviours within explicit bounds. As Ivan Gavran notes, a proof establishes what holds in the model, leaving open which assumptions connect that model to the live system.

- Related: [Bounded counterexample](#bounded-counterexample) · [Domain knowledge](#domain-knowledge) · [Model-to-code drift](#model-to-code-drift) · [Statechart](#statechart) · [Verification layer](#verification-layer)
- In the guide: [Find implicit state machines with Pstack](/prompts/find-implicit-state-machines/) · [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [The Case Against Formal Verification, 50 Years Later](/references/case-against-formal-verification/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/)

## Functional core, imperative shell

Separating business decisions from database, network and filesystem calls so deterministic logic can be tested directly without external dependencies. As Jussi (`@jussisaur`) frames it, the trade-off is worth keeping only when the separation removes more complexity than it adds.

- Also called: Push I/O to the edges
- Related: [Adapter](#adapter) · [Deep module](#deep-module) · [Seam](#seam)
- In the guide: [Separate decisions from effects](/prompts/separate-decisions-from-effects/) · [Test audit](/skills/test-audit/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/)

## Golden test

An oracle that checks output against a known-good reference—either a fixture’s expected content or a simple correct implementation whose behaviour an optimisation must preserve.

- Related: [Differential test](#differential-test) · [Oracle](#oracle) · [Readback](#readback)
- In the guide: [Karpathy on coding with agents](/references/karpathy-on-coding-with-agents/) · [Take a breadboard from sketch to proof](/methods/breadboard-to-proof/)

## Heijunka

See [Production leveling](#production-leveling).

## Held-out set

Cases kept separate from prompt, model or configuration iteration so you can test whether an improvement carries over to inputs the search has never seen.

- Related: [Oracle](#oracle) · [Proof of work](#proof-of-work)
- In the guide: [An eval with held-out support tickets](/eval-with-held-out-support-tickets/) · [Prove the thing the user can actually do](/methods/prove-the-user-outcome/)

## Held-promise port

A scripted dependency port at a module seam where every async request stays pending until the test explicitly resolves or rejects it in any order. Wiring real production logic to held-promise ports lets a deterministic test explore out-of-order replies and mid-flight failures directly.

- Related: [Adapter](#adapter) · [Event order](#event-order) · [Fault injection](#fault-injection) · [Seam](#seam) · [Seeded event-order walk](#seeded-event-order-walk)
- In the guide: [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Test audit](/skills/test-audit/)

## Hidden decision

A difficult or changeable design decision—such as storage format, provider payload, caching policy or computation timing—given one module owner so callers work without knowing it. In D. L. Parnas’s criterion, “Every module in the second decomposition is characterized by its knowledge of a design decision which it hides from all others.”

- Also called: Information hiding
- Related: [Blast radius](#blast-radius) · [Deep module](#deep-module) · [Module](#module) · [Owner](#owner) · [Promise](#promise)
- In the guide: [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [On the Criteria To Be Used in Decomposing Systems into Modules](/references/decomposing-systems-into-modules/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/)

## Idempotent

An operation that leaves the same single usable outcome even if interrupted, retried or overlapped by an earlier attempt. Checking idempotency requires testing that duplicate or overlapping executions still leave exactly one valid result.

- Related: [Event order](#event-order) · [Invariant](#invariant) · [Promise](#promise)
- In the guide: [Take a breadboard from sketch to proof](/methods/breadboard-to-proof/) · [Pstack principles](/skills/pstack-principles/)

## Implicit state machine

The states, transitions and ordering rules already implied by booleans, flags, callbacks and async branches in existing code, without being written down in one place. Making it explicit—as a statechart or in the type system—exposes invalid states and races before code changes land.

- Related: [Event order](#event-order) · [Owner](#owner) · [Statechart](#statechart) · [Stranded state](#stranded-state)
- In the guide: [Find implicit state machines with Pstack](/prompts/find-implicit-state-machines/) · [Say the right words — Georgios Konstantopoulos](/prompts/say-the-right-words/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Intent specialists](/methods/give-a-job-to-a-specialist/)

## Information hiding

See [Hidden decision](#hidden-decision).

## Interface

In Matt Pocock’s `codebase-design` vocabulary, everything a caller must know to use a module correctly: not only its type signature, but also its invariants, ordering promises, failure behaviour, required configuration and performance characteristics. Callers and tests cross the same interface.

- Related: [Adapter](#adapter) · [Deep module](#deep-module) · [Depth](#depth) · [Module](#module) · [Promise](#promise) · [Seam](#seam)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Skills](/skills/)

## Invariant

A user-visible rule or independent contract that must hold across inputs and after every state transition—such as allowing at most one submission in flight or matching every sent payload to what the screen showed.

- Related: [Oracle](#oracle) · [Promise](#promise) · [Property-based test](#property-based-test) · [Safety](#safety) · [Seeded event-order walk](#seeded-event-order-walk)
- In the guide: [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Give the agent a way to verify its work](/methods/give-the-agent-a-way-to-verify/) · [Test audit](/skills/test-audit/)

## Jidoka

The Toyota Production System principle where a problem can stop production before defective work passes onward, making difficulties visible to people who can fix the underlying condition. For agents, it means pausing affected work when a shared assumption breaks and routing unresolved decisions to their owner.

- Related: [Buffer](#buffer) · [Just-in-time](#just-in-time) · [Poka-yoke](#poka-yoke)
- In the guide: [What Toyota reveals about organising agents](/references/what-toyota-reveals-about-organising-agents/)

## Just-in-time

The Toyota Production System principle where actual downstream need governs what starts upstream, in the required quantity and timing. For agents, starting more tasks when review capacity or unresolved decisions already block existing results only enlarges the queue.

- Related: [Buffer](#buffer) · [Jidoka](#jidoka) · [Production leveling](#production-leveling)
- In the guide: [What Toyota reveals about organising agents](/references/what-toyota-reveals-about-organising-agents/)

## Leverage

In Matt Pocock’s `codebase-design` vocabulary, what callers get from module depth: more capability per unit of interface they have to learn, so one implementation pays back across many call sites and tests.

- Related: [Deep module](#deep-module) · [Depth](#depth) · [Locality](#locality)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Skills](/skills/)

## Liveness

An “eventually” rule asserting that a flow recovers or reaches its intended terminal state—such as a completed job saving its result instead of staying stuck on a progress screen. Checking liveness requires letting the system settle after faults rather than only checking per-step rules mid-walk.

- Related: [Quiet period](#quiet-period) · [Safety](#safety) · [Seeded event-order walk](#seeded-event-order-walk) · [Stranded state](#stranded-state)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/)

## Locality

In Matt Pocock’s `codebase-design` vocabulary, what maintainers get from module depth: change, bugs, knowledge and verification concentrate in one place rather than spreading across callers.

- Related: [Blast radius](#blast-radius) · [Deep module](#deep-module) · [Depth](#depth) · [Owner](#owner)
- In the guide: [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Skills](/skills/)

## Model-based test

A test derived from an explicit model of how the system should behave—Mark Utting, Alexander Pretschner and Bruno Legeard describe an approach that “relies on models of a system under test and/or its environment to derive test cases for the system.” Replaying a model checker’s failing sequence through the unchanged implementation is one such test; if it will not replay, the model and the code disagree.

- Also called: MBT
- Related: [Bounded counterexample](#bounded-counterexample) · [Model-to-code drift](#model-to-code-drift) · [Property-based test](#property-based-test) · [Seeded event-order walk](#seeded-event-order-walk) · [Statechart](#statechart) · [Unchanged-code replay](#unchanged-code-replay)
- In the guide: [Make stronger testing concrete through history](/prompts/make-testing-concrete-through-history/) · [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/)

## Model-to-code drift

Divergence between a formal model and the implementation it claims to verify, whether from omitted fault steps or later code edits. When a model fails to replay on real code, the mismatch must be investigated; maintained models track drift by hashing only the narrow decision modules they cover.

- Related: [Bounded counterexample](#bounded-counterexample) · [Formal verification](#formal-verification) · [Seeded event-order walk](#seeded-event-order-walk) · [Unchanged-code replay](#unchanged-code-replay)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/)

## Module

In Matt Pocock’s `codebase-design` vocabulary, anything with an interface and an implementation—a function, class, package or tier-spanning slice. Following David Parnas, its boundary is determined by the design decision it owns and hides, not by file layout or processing steps.

- Related: [Deep module](#deep-module) · [Hidden decision](#hidden-decision) · [Interface](#interface) · [Owner](#owner) · [Seam](#seam)
- In the guide: [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [On the Criteria To Be Used in Decomposing Systems into Modules](/references/decomposing-systems-into-modules/) · [Skills](/skills/)

## Negative control

Running a check against the unfixed code or a deliberately broken variant to confirm it fails for the intended reason before trusting it to pass after the fix. Without observing that pre-fix failure, a green check cannot prove it would catch a regression.

- Also called: Deliberately broken control
- Related: [No-fault control](#no-fault-control) · [Oracle](#oracle) · [Unchanged-code replay](#unchanged-code-replay)
- In the guide: [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Test audit](/skills/test-audit/)

## No-fault control

Repeating an event-order walk or replay with injected faults disabled to establish that the flow succeeds without the fault and to separate ordinary ordering races from fault-handling failures.

- Related: [Fault injection](#fault-injection) · [Negative control](#negative-control) · [Seeded event-order walk](#seeded-event-order-walk) · [Unchanged-code replay](#unchanged-code-replay)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/)

## Oracle

An observable, falsifiable check chosen before editing that judges whether a user promise holds across a clean boundary, rather than mirroring internal implementation calls. Keeping the verification oracle independent of the code-generation loop lets implementation code be deleted and rewritten safely.

- Also called: Behavioral oracle
- Related: [Assurance case](#assurance-case) · [Differential test](#differential-test) · [Golden test](#golden-test) · [Invariant](#invariant) · [Negative control](#negative-control) · [Promise](#promise) · [Proof of work](#proof-of-work) · [Verification layer](#verification-layer)
- In the guide: [Five checks before non-trivial work](/prompts/five-checks-before-non-trivial-work/) · [Make stronger testing concrete through history](/prompts/make-testing-concrete-through-history/) · [Prove the thing the user can actually do](/methods/prove-the-user-outcome/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/)

## Owner

The single module, record, check or person responsible for a design decision, rule, shared fact or user outcome, so callers and later changes work through one authority instead of duplicating it. Giving a timing rule one owner is the first rung of the verification ladder because it can eliminate a bug class altogether.

- Also called: Single owner · Single source of truth
- Related: [Breadboard](#breadboard) · [Hidden decision](#hidden-decision) · [Locality](#locality) · [Promise](#promise)
- In the guide: [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Prove the thing the user can actually do](/methods/prove-the-user-outcome/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Automate agreed rules and surface open decisions](/methods/automate-agreed-rules/)

## Poka-yoke

Changing the system—through types, lint rules, structure or executable checks—so an entire class of mistake becomes impossible or hard to reintroduce, rather than relying on prose reminders or comments.

- Related: [Design rationale](#design-rationale) · [Fitness function](#fitness-function) · [Jidoka](#jidoka) · [Owner](#owner)
- In the guide: [Prevent the error type](/prompts/prevent-the-error-type/) · [Review untested branches](/prompts/review-untested-branches/) · [Lauren Tan’s twelve rules for agentic coding](/methods/twelve-rules-for-agentic-coding/) · [Automate agreed rules and surface open decisions](/methods/automate-agreed-rules/) · [A Rational Design Process: How and Why to Fake It](/references/rational-design-process/)

## Product description

Steve Ruiz’s method for an outside-in, event-by-event account of an existing product: what people see, what they can do, and what happens when they cancel or get interrupted, verified against the running product.

- Related: [Breadboard](#breadboard) · [Promise](#promise) · [Requirement](#requirement)
- In the guide: [Describe how an existing product behaves — Steve Ruiz](/methods/understand-an-existing-product/)

## Production leveling

Spreading the quantity and mix of work over time to meet demand while reducing the peaks and troughs passed between processes. For agents, it asks how batching and changeover costs create downstream review surges before adding more workers.

- Also called: Heijunka
- Related: [Buffer](#buffer) · [Just-in-time](#just-in-time)
- In the guide: [Production leveling](/references/production-leveling/) · [What Toyota reveals about organising agents](/references/what-toyota-reveals-about-organising-agents/)

## Promise

A concrete guarantee a caller or user relies on—stating the starting state, action and observable outcome, or what a boundary contract commits to. Questioning every promise separates guarantees callers actually need from incidental details of one implementation.

- Related: [Interface](#interface) · [Invariant](#invariant) · [Oracle](#oracle) · [Owner](#owner) · [Requirement](#requirement)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Prove the thing the user can actually do](/methods/prove-the-user-outcome/) · [Design modules around hidden decisions — after David Parnas](/methods/design-modules-around-hidden-decisions/) · [Automate agreed rules and surface open decisions](/methods/automate-agreed-rules/) · [Take a breadboard from sketch to proof](/methods/breadboard-to-proof/)

## Proof of work

Inspectable evidence returned by a worker instead of a prose summary—the exact command, relevant assertions, observed result, environment and any paths not exercised—so a reviewer can verify the claim directly. Popularised in agent workflows by Dax (`@thdxr`).

- Related: [Assurance case](#assurance-case) · [Delegation test](#delegation-test) · [Oracle](#oracle) · [Readback](#readback)
- In the guide: [Ask for proof of work instead of a summary](/prompts/ask-for-proof-of-work/) · [Five checks before non-trivial work](/prompts/five-checks-before-non-trivial-work/) · [Prove the thing the user can actually do](/methods/prove-the-user-outcome/) · [Take a breadboard from sketch to proof](/methods/breadboard-to-proof/) · [T3 Code with Opus and DeepSeek](/field-reports/t3-code-experiment/)

## Property-based test

A test that checks a stated invariant across many generated inputs rather than a handful of hand-written examples.

- Also called: Property test
- Related: [Differential test](#differential-test) · [Invariant](#invariant) · [Model-based test](#model-based-test) · [Oracle](#oracle) · [Seeded event-order walk](#seeded-event-order-walk)
- In the guide: [Make stronger testing concrete through history](/prompts/make-testing-concrete-through-history/) · [Give the agent a way to verify its work](/methods/give-the-agent-a-way-to-verify/)

## Push I/O to the edges

See [Functional core, imperative shell](#functional-core-imperative-shell).

## Quiet period

A settling window run after random walk steps finish—advancing simulated time with expected background updates continuing and no new faults—before asserting where the screen or state ended up. Paired with faults on every request kind, it catches stranded states that pass every per-step safety rule.

- Related: [Fault injection](#fault-injection) · [Liveness](#liveness) · [Seeded event-order walk](#seeded-event-order-walk) · [Stranded state](#stranded-state)
- In the guide: [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Test audit](/skills/test-audit/)

## Readback

Fetching and inspecting the persisted or published result from the real destination through the reader’s path, rather than trusting a write’s success response or push receipt. Readback catches silent config drops, stale caches and incomplete handoffs between producer and consumer.

- Related: [Domain knowledge](#domain-knowledge) · [End-to-end argument](#end-to-end-argument) · [Golden test](#golden-test) · [Oracle](#oracle) · [Proof of work](#proof-of-work) · [Verification layer](#verification-layer)
- In the guide: [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [End-to-End Arguments in System Design](/references/end-to-end-arguments-in-system-design/) · [Four Dark Corners of Requirements Engineering](/references/four-dark-corners-of-requirements-engineering/) · [The World and the Machine](/references/the-world-and-the-machine/) · [Automate agreed rules and surface open decisions](/methods/automate-agreed-rules/)

## Requirement

In Pamela Zave and Michael Jackson’s distinction, what we want to happen in the world—as Jackson puts it, “The requirement — that is, the problem — is in the *world*; the *machine* is the solution we construct.” In Elon Musk’s build process, every requirement must also carry a named person so it can be questioned and deleted before being optimised.

- Related: [Demand-side thinking](#demand-side-thinking) · [Domain knowledge](#domain-knowledge) · [Promise](#promise) · [Specification](#specification)
- In the guide: [Four Dark Corners of Requirements Engineering](/references/four-dark-corners-of-requirements-engineering/) · [The World and the Machine](/references/the-world-and-the-machine/) · [SpaceX five-step build process](/methods/spacex-five-step-build-process/)

## Safety

A “never happens” rule asserting that an invalid state or forbidden action does not occur at any step of an execution. Per-step safety checks alone can still pass when a flow stalls in a stranded state, so they pair with liveness checks.

- Related: [Invariant](#invariant) · [Liveness](#liveness) · [Seeded event-order walk](#seeded-event-order-walk) · [Statechart](#statechart)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/)

## Seam

Michael Feathers’s term, used in Matt Pocock’s `codebase-design` vocabulary, for a place where you can alter behaviour without editing in that place—the location where a module’s interface lives. Keeping seams narrow and real (avoiding exports or hooks created only for tests) lets behavioral oracles drive production code directly.

- Related: [Adapter](#adapter) · [Deep module](#deep-module) · [Functional core, imperative shell](#functional-core-imperative-shell) · [Held-promise port](#held-promise-port) · [Interface](#interface)
- In the guide: [Five checks before non-trivial work](/prompts/five-checks-before-non-trivial-work/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Test audit](/skills/test-audit/)

## Seeded event-order walk

A deterministic test that drives real production logic against held-promise ports by enumerating enabled events at each step, choosing transitions with a seeded PRNG, injecting faults on every request kind and checking invariants plus a quiet-period end state. It catches single-module interleaving bugs in an ordinary test runner with zero model drift.

- Also called: Event-order walk
- Related: [Event order](#event-order) · [Fault injection](#fault-injection) · [Held-promise port](#held-promise-port) · [No-fault control](#no-fault-control) · [Property-based test](#property-based-test) · [Quiet period](#quiet-period) · [Statechart](#statechart)
- In the guide: [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Test audit](/skills/test-audit/)

## Single source of truth

See [Owner](#owner).

## Specification

In Pamela Zave and Michael Jackson’s distinction, what the software must do at its boundary with the world—a specification *S* delivers a requirement *R* only together with validated domain knowledge *K* (`S, K ⊢ R`). Meeting a specification does not guarantee the user outcome if assumptions about the world fail.

- Related: [Domain knowledge](#domain-knowledge) · [Formal verification](#formal-verification) · [Promise](#promise) · [Requirement](#requirement)
- In the guide: [Four Dark Corners of Requirements Engineering](/references/four-dark-corners-of-requirements-engineering/) · [The World and the Machine](/references/the-world-and-the-machine/) · [The Case Against Formal Verification, 50 Years Later](/references/case-against-formal-verification/)

## Statechart

An explicit model of a flow’s states, events and transitions that makes event orders visible and checkable by a model checker. Use one when a timing rule spans multiple actors one test cannot hold, holds only under a stated condition, or requires checking every order within bounds rather than sampling.

- Related: [Blind pass](#blind-pass) · [Bounded counterexample](#bounded-counterexample) · [Event order](#event-order) · [Formal verification](#formal-verification) · [Implicit state machine](#implicit-state-machine) · [Model-based test](#model-based-test) · [Seeded event-order walk](#seeded-event-order-walk)
- In the guide: [Find implicit state machines with Pstack](/prompts/find-implicit-state-machines/) · [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/) · [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Skills](/skills/)

## Stranded state

A broken resting state where an interrupted or failed async operation—such as a failed read that is never retried—leaves the screen or flow stuck instead of recovering. Stranded states pass every per-step safety rule unless tests fault reads and assert end-state liveness after a quiet period.

- Related: [Fault injection](#fault-injection) · [Liveness](#liveness) · [Quiet period](#quiet-period) · [Seeded event-order walk](#seeded-event-order-walk)
- In the guide: [Test event orders on real code](/methods/test-event-orders-on-real-code/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/)

## Theory building

Peter Naur’s view that “the primary result of the programming activity is the theory held by the programmers”—the understanding needed to explain how a program serves people’s work, justify why it was built that way, and adapt it as needs change.

- Related: [Design rationale](#design-rationale) · [Worklog](#worklog)
- In the guide: [Programming as Theory Building](/references/programming-as-theory-building/)

## Tracer bullet

One complete working path grown and demonstrated end to end before adding more behaviour, or the smallest independently valuable deliverable another person can actually try and learn from. Building one real slice at a time avoids committing to an ideal end state that is hard to unwind.

- Related: [Essential and accidental complexity](#essential-and-accidental-complexity) · [Proof of work](#proof-of-work)
- In the guide: [The smallest real thing](/prompts/smallest-real-thing/) · [Work in independently valuable steps](/methods/independently-valuable-steps/) · [No Silver Bullet](/references/no-silver-bullet/)

## Unchanged-code replay

Running a candidate failing event sequence through the unchanged implementation’s real entry point with disposable inputs and simulated dependency ports, paired with a no-fault control. It sits between a bounded counterexample in a model and a live app observation.

- Related: [Bounded counterexample](#bounded-counterexample) · [Model-based test](#model-based-test) · [Model-to-code drift](#model-to-code-drift) · [Negative control](#negative-control) · [No-fault control](#no-fault-control)
- In the guide: [Find timing bugs in a repo](/prompts/find-timing-bugs/) · [Find timing bugs with statecharts](/methods/find-timing-bugs-with-statecharts/) · [Investigate a system before changing it](/methods/investigate-a-system-before-changing-it/)

## Verification layer

The level of proof matched to the class of failure you need to rule out—choosing among structural simplification, seeded event-order walks, real-browser checks with network delays, deployed readback, production telemetry and formal models so a thorough check in the wrong layer does not create false confidence.

- Related: [Assurance case](#assurance-case) · [End-to-end argument](#end-to-end-argument) · [Formal verification](#formal-verification) · [Oracle](#oracle) · [Readback](#readback) · [Seeded event-order walk](#seeded-event-order-walk)
- In the guide: [Choose the right verification layer](/methods/choose-the-right-verification-layer/) · [Executable behavioural oracles for disposable code](/methods/behavioral-oracles-for-disposable-code/) · [Lauren Tan’s twelve rules for agentic coding](/methods/twelve-rules-for-agentic-coding/)

## Worklog

A short `LOG.md` kept in a project when work may outlast a chat, recording the goal, current instructions, owners, decisions made in conversation, open questions and unfinished work. Adopted from Eric Provencher’s practice, it is updated when decisions change and read back after compaction or handoff.

- Related: [Design rationale](#design-rationale) · [Owner](#owner) · [Theory building](#theory-building)
- In the guide: [Give a long task a worklog](/methods/give-a-long-task-a-worklog/) · [Coordinate work in Codex (Sol/Astra 6.2) — Eric Provencher](/methods/coordinate-work-in-codex/) · [A Rational Design Process: How and Why to Fake It](/references/rational-design-process/)
