---
title: Five checks before non-trivial work
description: Run them in your head in 5 seconds.
tableOfContents: false
lastUpdated: 2026-12-04
---

1. **Real pain?** Does live data show users hit this — or am I guessing?
2. **Clean seam?** Can a 100-line test drive this directly — or is the code too tangled?
3. **Cheapest oracle?** Run the smallest check that can fail first (before TLA+ or prose).
4. **State my hunch.** Name what I doubt; demand a falsifiable test, not a summary.
5. **One job, earned.** Close delivery on merge; wait for a second real case before writing new docs.

Line 1 is the **product question**. Line 2 is the **architecture question**. Lines 3–5 kill yak shaving and thread sprawl.
