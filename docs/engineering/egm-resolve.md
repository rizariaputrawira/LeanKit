> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask to resolve findings from the exact report through [engineering planning and review](./egm-protocol.md#what-to-ask-for), adding a round number only for a multi-round report. The commands and rules below are historical.

## What it does

`egm-resolve` turns a Goldfish report into concrete proposed document edits and decisions. It applies only edits you explicitly approve, and only while the target still matches the reviewed snapshot.

## When to reach for it

Run `/egm-resolve <report>` yourself after [egm-review](./egm-review.md) or [egm-review-loop](./egm-review-loop.md). For a report with more than one round, add `round N`. The [top-level README](../../README.md) covers installation and Oh My Pi command syntax. Install `egm-protocol` alongside this skill when selecting skills individually.

## Finding decisions

A finding can be proposed for a fix, contested with evidence available to its reviewer, escalated for your decision, or declined if it is a Nit. A demonstrated comprehension gap cannot be contested. Decisions append to the selected report revision without changing its original findings or their severity.

- **Apply all proposed fixes** approves the exact replacements shown, not contests or escalations.
- **Walk through findings** lets you decide one ID at a time.
- **Comment by finding ID** lets you correct or question a proposal before approving an exact edit. A comment is not permission to write.
- **Leave unchanged** leaves pending edits unapplied.

## Common questions

**What if I changed the document after review?**

Any byte change makes that revision stale, even outside the section a reviewer saw. A modified snapshot also stops resolution. Review the current document again before proposing or applying fixes.

**Does applying a fix count as another review?**

No. You can request a separate review of the new revision or keep the document as it stands.

## It's working if

- You see the proposed replacement text and choose which findings to apply.
- A stale target produces a request for a fresh review and no edits.
- The result distinguishes applied changes from findings still requiring your decision.

## Where it fits

This is an optional resolution step after a design review, not an implementation gate. [egm-review](./egm-review.md) challenges the draft; [egm-review-loop](./egm-review-loop.md) supports repeated, explicitly requested rounds. [ask-leankit](./ask-leankit.md) maps the wider workflow.
