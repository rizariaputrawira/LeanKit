> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask for a small-change checklist or paired review through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm-lite` gives one small change a checklist, an explicit implementation decision and optional independent reviews. Nothing in the application changes until you choose to proceed.

## When to reach for it

Run `/egm-lite <change>` yourself when a small, bounded task needs a little more scrutiny than an immediate edit. For a larger unsettled design, use [egm-brainstorm](./egm-brainstorm.md) instead. The [top-level README](../../README.md) covers installation and Oh My Pi command syntax. Install `egm-protocol` alongside this skill when selecting skills individually.

The optional reviews use the [Goldfish boundary](./egm-protocol.md#the-goldfish-boundary). In OMP, choosing `review checklist` or `review changes` starts that scoped review without another Goldfish confirmation. Checklist authoring and execution do not require a reviewer.

## The checklist gate

The checklist names the intended targets, acceptance criteria, assumptions and scoped checks, including where they run and what result counts. If there is no automated check, look for a repeatable inspection rather than an invented test command. A change to an agreed check requires a new decision. You can revise the checklist, ask for a fresh readiness review, or proceed. Your decision to proceed does not grant host write permission:

- In OMP plan mode, proceeding submits a native plan for Plan Review. A successful return and approval are required before production edits.
- In another host's restricted mode, use its verified native transition and wait for write permission. If none is exposed, the agent gives you the exact accessible checklist pointer and asks you to return through the host's permitted execution route; it stops before production edits.
- In writable mode, your explicit proceed decision authorizes the task.

Execution stops if the checklist differs from the one you chose to proceed with. After execution you can request a review of the task-specific before and after evidence against that checklist. The baseline includes pre-existing staged and untracked content and distinguishes absence, zero bytes, and whitespace-only text. OMP reports incomplete without dispatch if more than eight targets must be paired or any pair cannot be shared exactly and safely. A change review never authorizes follow-up edits.

## Common questions

**Must I review the checklist before proceeding?**

No. The review is available on request; the explicit proceed decision remains yours either way.

**Is this a general diff bug review?**

No. For introduced bugs, use OMP's native `/review` or your host's equivalent. For a Standards and Spec audit since a fixed point, use [code-review](./code-review.md).

## It's working if

- A checklist appears before any application edit, and the agent waits for your decision.
- A requested checklist review reports its reviewer status rather than treating a failed reviewer as clean.
- The change review excludes unrelated pre-existing work and names any missing baseline.

## Where it fits

This is a reach-for-it-anytime short loop. [egm-review](./egm-review.md) is for a design draft before coding; [code-review](./code-review.md) audits implemented work against Standards and Spec. [ask-leankit](./ask-leankit.md) routes the wider set.
