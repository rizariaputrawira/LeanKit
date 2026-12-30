## What it does

`implement-spec` lands and proves a spec with its tickets on one local **integration branch**. Each ticket runs in its own Git worktree. Only proved commits land; publication and tracker closure require separate authorization.

It reads the tickets as a **task graph**, not a list. The **frontier** is the set of tickets whose internal blockers have landed and whose external blockers are verified complete. Independent tickets can run concurrently when the harness supports it, or serially otherwise. The graph's shape sets the pace, not the tickets' order on the tracker.

## When to reach for it

You invoke this by typing `/implement-spec`, and the agent won't reach for it on its own. Syntax depends on the harness; see the [top-level README](../../README.md) for installation and the Oh My Pi quickstart.

| Your situation | Reach for |
| --- | --- |
| A spec, split into tickets with blocking edges, that you want landed in one worktree-based run | `/implement-spec` |
| Serial whole-spec delivery without this worktree orchestration | Explicitly request [serial whole-spec delivery](./egm-protocol.md#what-to-ask-for) |
| One ticket at a time, in your own context window, clearing between tickets | [implement](./implement.md) |
| A spec that isn't split into tickets yet | [to-tickets](./to-tickets.md) first |
| A small piece of work with no real graph to it | [implement](./implement.md) directly |

## Prerequisites

- **A configured tracker.** Reuse existing configuration, including Local Markdown. Start [setup-mykit](./setup-mykit.md) only if required configuration is missing or unusable.
- **A verified graph**, as [to-tickets](./to-tickets.md) writes it. It must be nonempty and acyclic, with unique IDs and explicit blockers or confirmed absence of blockers. Unknown edges are not ready.
- **An authorized fresh non-default branch and exact base.** The integration checkout starts with a clean index and production tree. Identified uncommitted Local Markdown tracker files stay outside implementation commits.
- **Fresh write-capable subagents with checkout and Git access.** Each ticket needs a separate explicitly prepared Git worktree. Background execution and harness-managed worktrees are not required, and serial delegation works. If these capabilities are unavailable, the skill stops before creating the integration branch and recommends running [implement](./implement.md) one ticket at a time (in Oh My Pi, `/skill:implement`).
- **Compatible execution authority.** A native main-only checks contract conflicts with the child red/green loop. Start a normal execution turn without that keyword, or run [implement](./implement.md) on eligible tickets.

## The integration branch

Each implementer builds at the explicitly agreed public seam using [tdd](./tdd.md). If integration advances, the merger updates the ticket in its worktree and reruns affected checks on the exact result before fast-forwarding. Dependents start only after verified landing, not when the implementer finishes or a ticket closes.

Local Markdown spec and ticket files are read from the integration checkout, even when they are uncommitted and absent from the ticket worktrees. Each child targets its assigned checkout explicitly; a child starting in the parent directory is not evidence that it is working in the ticket worktree.

A conflict, failed landing or missing proof is not a decision pause. Report the failure and next action, preserve the affected checkout and hold its dependents. Remove a worktree only after verifying and recording its landing.

The main session tracks tickets as **pending**, **in flight** (including proof waiting to land), **paused**, or **landed**. Only pending tickets with verified blockers are dispatched. An assignment stays attached through landing; duplicate completed returns are ignored, conflicting evidence stops the run.

Unchanged approved tickets need no design round. A material contradiction pauses the affected ticket before it commits the change. Main retains its worktree, tip, pending changes and evidence, and owns the [proposal gate](./egm-protocol.md#review-is-not-approval). It dispatches, collects and serially lands eligible independent work before asking a blocking decision question. If required review or authorized private scratch outside the checkouts is unavailable, only the affected path is held. If nothing can advance, main reports paused tickets, blocked edges and recovery pointers.

For example, A and B can start while C is blocked by A. If A pauses for a decision, keep A's checkout, prove and land B, then ask about A. After required review and approval, main verifies A's assignment and resumes it once in the same worktree. Reconcile with the new integration tip, refresh affected proof and verify A's fast-forward before starting C.

After all tickets land, combined checks run in the integration checkout at the exact landed tip, before separate Standards and Spec reviews even for small diffs. Reviewers get the original base, exact spec and scoped before/after evidence from the landed range, not unrelated dirty tracker files. Corrections go through the same worktree, landing and proof gates. Incomplete proof or review preserves the branch and recovery evidence and blocks marking ready or closing tickets.

A separately authorized early draft may open after the first verified landing ahead of target. After final proof and conformance, an authorized refresh preserves your text and authorized closing references. Publication proceeds in order: body update, Standards/Spec comment, then ready, skipping unrequested actions. A stale body blocks comment or ready without update permission.

Each remote action needs its own permission and a verified destination. If publication stops midway, the agent reads back completed and pending actions before resuming; changed tip or body stops the retry. Local-only delivery ends with local proof.

Implementers talk to the orchestrator through [context pointers](./reference-terms.md#context-pointer) (the spec, the ticket, shared exploration notes, earlier commits) rather than pasted summaries. This keeps each subagent's prompt small and leaves room in the orchestrator's window for the graph.

## Common questions

**How is this different from running `/implement` on each ticket myself?**

This is the question the skill exists to answer. Before it shipped, people kept building their own versions, and one user described the need: they wanted "subagents implement the tickets" instead of having "to individually create new session and tell them to implement a ticket one by one, when a spec may contain over 5 tickets." With `implement` you are the dispatcher: one session per ticket, clearing in between, and keeping track yourself of which tickets are unblocked. `implement-spec` hands that job to one orchestrating session. The price is that you no longer read each ticket's work as it lands; you review the integration branch at the end. To start a run, clear the context and type `/implement-spec` with a pointer to the spec (an issue number or a file path). For a small change with no real graph, skip it and use `implement` directly.

**How do I recover a paused ticket?**

Keep its exact assignment, worktree, branch, tip, pending changes and evidence. After main gets required review and approval for the decision, it rechecks authority, the graph, retained checkout and agreed checks. Resume once in that same worktree with a fresh dispatch ID; don't recreate the checkout or replay work already done. Reconcile with integration and refresh affected proof before landing. A failed check or merge needs its own resolution and proof, not approval of a design decision.

**Does it need GitHub? I want it to stop at the branch.**

No. Local Markdown supports an offline run. Without publication authority, the result stays on the integration branch and pending actions are reported. Withholding a PR does not authorize closing tickets instead.

**Its review and fix loop ran for hours, or kept "fixing" tickets that hadn't been built yet.**

Whole-spec review starts after all tickets land and the combined checks pass; before then, unbuilt tickets read as failures. Confirmed corrections refresh proof and affected review axes against the new revision, not unrelated review. If the same blocking cause recurs, the run pauses.

**Does it drive tdd like implement does?**

Yes. Each implementer loads `tdd` and receives the agreed public seam and what it catches and misses. Prior explicit agreement carries over. A new or changed seam requires agreement before a test is written.

**Two implementers running in parallel collided on the same file, or picked different names for the same thing.**

Worktrees don't remove collisions; they postpone them to merge time. A blocking edge written from ticket text is a guess about which files each ticket will touch, and two tickets on "different parts of the codebase" still share a message catalogue, a config registry, or a type. Each implementer sees only its own ticket and the shared notes, never the other's work in progress, so one user's web and mobile tickets added the same string as `blockedSince` and `blockedOn`. When two frontier tickets touch one shared file, either add a blocking edge between them so they run one after the other, or have the exploration notes fix the exact names each ticket adds.

**Blocked tickets never start, even after their blocker has merged.**

Tracker edges still matter, but closure is not the criterion for an internal blocker. Its verified landed commit is. An external blocker must be verifiably complete in the tracker.

**Does this replace Sandcastle or an AFK script?**

No. `implement-spec` puts an agent in charge of orchestration inside one harness session, which needs no infrastructure and lets you watch and steer. For work that is truly AFK, a deterministic loop such as a shell script or CI job avoids agent-driven orchestration decisions.

**A ticket's key test was skipped inside its worktree, and it reported green.**

Tests that read gitignored fixtures, local databases, or credentials can silently skip in a fresh worktree. A skipped required case blocks landing even if the command exits zero. Make the required material available in the assigned worktree without committing secrets, or run [implement](./implement.md) one ticket at a time in a suitable checkout.

## It's working if

- Independent implementers run concurrently when supported, or one at a time in fresh subagents otherwise.
- Tickets start once their blockers are verified complete, without waiting for the whole run or internal ticket closure.
- Every ticket's trace shows `tdd` running, with a failing test before the code. Final proof names the assigned worktree's check directory, command, actual coverage and proved tip.
- Merges into the integration branch are fast-forwards, not conflict resolutions.
- The run reports one proved local tip and distinguishes authorized publication from pending actions.

## Where it fits

`implement-spec` is the worktree-based delivery route for an approved graph. [to-tickets](./to-tickets.md) can draft that graph and [code-review](./code-review.md) checks the landed scope after combined proof. See the [flow map](./ask-mykit.md#flows-not-skills) for single-task and serial whole-spec alternatives.
