## What it does

`egm-review-loop` runs repeated Goldfish reviews over a document or an exact heading. You choose whether to apply proposed fixes and explicitly request each additional round; the loop never keeps editing unattended.

## When to reach for it

You invoke `/egm-review-loop` yourself when you want a bounded review with selected lenses, custom Markdown criteria, or explicit baseline files. See the [top-level README](../../README.md) for installation and Oh My Pi command syntax. For a standard design review pipeline, use [egm-review](./egm-review.md).

## Prerequisites

Install `egm-protocol` alongside this skill and provide a readable, nonempty target. In OMP, starting the loop or explicitly continuing authorizes the scoped round. Other hosts still require separate confirmation of each batch under the [Goldfish boundary](./egm-protocol.md#the-goldfish-boundary).

## The sharpening loop

Each round records a new full snapshot, per-lens scope and append-only decisions in the selected run's `review-loop.md`. To resume, pass the exact run pointer. A clean round requires complete coverage and no open Blocker or Major, including earlier ones not repeated. The loop stops after two successive clean rounds, at your request, or after five rounds. If a fix would undo an earlier agreed fix, you decide what happens next.

## Common questions

**What happens if I edit the document after review?**

The old snapshot is stale. The agent requests a fresh review instead of applying fixes based on outdated text.

**Can I recheck a selected finding after a revision?**

Start [deep `egm-review`](./egm-review.md#review-modes) yourself with the target, prior report and finding IDs. The loop does not dispatch the deep `alternatives` or `revision-check` lenses or switch modes for you.

**Can I bring my own rubric?**

Yes. Give a Markdown rubric or brief path. It is treated as review criteria, not executable code, and is subject to the same evidence-sharing rules as other reviewer input.

## It's working if

- You see the selected scope and lenses before review starts.
- Each round links to its own snapshot and waits for your next instruction.
- Reappearing issues are reopened rather than hidden by a prior fix.

## Where it fits

This is a standalone document-review loop, complementary to the preset stages of [egm-review](./egm-review.md). [ask-leankit](./ask-leankit.md) maps the broader workflow.
