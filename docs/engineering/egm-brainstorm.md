> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask for a concepts brief through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm-brainstorm` turns an idea into a concepts brief that records the problem, constraints, alternatives, decisions, open questions, and evidence. Fresh Goldfish reviewers challenge the written hypothesis only after you explicitly permit review; their suggestions do not become decisions without you.

## When to reach for it

You invoke `/egm-brainstorm` yourself when the problem or solution is still unsettled. See the [top-level README](../../README.md) for installation and Oh My Pi command syntax. If the design is already agreed, start with [egm-draft](./egm-draft.md) instead.

## Prerequisites

Install `egm-protocol` alongside this skill. The [Goldfish boundary](./egm-protocol.md#the-goldfish-boundary) describes supported review routes. Authoring remains available when a requested review is incomplete.

## Elephant and Goldfish

The Elephant retains the discussion and explores relevant repository evidence. Goldfish see the approved written hypothesis and the evidence permitted for their lenses, not the entire author conversation. You decide what to do with their objections. The brief normally lives under `.scratch/egm/`; active OMP plan mode uses session scratch instead. If workspace writes are forbidden, only host-approved writable scratch may be used. If no allowed destination exists, no artifact is written. If a reviewer cannot access the snapshot, that lens is not run and the agent asks for an allowed accessible copy.

## Common questions

**Does it write production code or publish the brief?**

No. It gives you the brief's exact path and can offer the next command; implementation and publication are separate decisions.

## It's working if

- The brief preserves the constraints you agreed, and labels unresolved questions instead of guessing.
- In OMP, starting the skill authorizes review of the frozen hypothesis under the [Goldfish boundary](./egm-protocol.md#the-goldfish-boundary). A re-review still needs your request.
- The report distinguishes an unavailable reviewer from one that found nothing.

## Where it fits

This is an optional early chain step before [egm-draft](./egm-draft.md). Confirm the resulting brief before starting draft. [ask-leankit](./ask-leankit.md) maps the broader workflow.
