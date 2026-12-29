> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask for independent draft review through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm-review` challenges a design draft through fresh Goldfish reviewers before implementation. The comprehension reviewer reads only the reviewed snapshot, so missing context cannot be filled in from the author's conversation.

## When to reach for it

You invoke `/egm-review` yourself with a draft path. In Oh My Pi use `/skill:egm-review`; native `/review` is a different command for introduced diff bugs. See the [top-level README](../../README.md) for installation. Use [egm-review-loop](./egm-review-loop.md) for a custom, repeatable review of a document or section; use [code-review](./code-review.md) to assess implemented changes against standards and a spec.

## Prerequisites

Install `egm-protocol` alongside this skill and provide a readable, nonempty draft. The [Goldfish boundary](./egm-protocol.md#the-goldfish-boundary) describes supported review routes and consent.

## Review modes

| Mode | What happens |
| --- | --- |
| `staged` | Default. Five stages: architecture and alternatives, comprehension, spec, revision comparison, and plan. A strategic Blocker or major comprehension gap pauses progression until a revised draft is rechecked. |
| `consolidated` | Two independent batches on one revision, with one report and no revision comparison. In OMP you get two dispatch notices, not two approval prompts. |
| `spec` | Review the design without implementation checks. |
| `plan` | Review plan readiness, repository fit and prose, including an EGM `Implementation and verification` section. |
| `deep` | Explicit opt-in. Two independent batches compare alternatives and test design, implementation readiness, and repository claims on one frozen revision. In OMP one request covers both batches. |

Each report names a byte-exact full draft snapshot and the exact slice seen by each lens. No mode shares the private handoff from the first `## Resume execution` heading outside code fences onward, even through evidence or links. External sources require permission and an approved local copy. A handoff-only edit still makes earlier reports stale, but staged revision comparison skips it because the allowed text is unchanged. If the current and baseline slices do not fit together, the comparison is `not run`, not shortened or replaced.

In OMP, enter native `/plan` and start `/skill:egm-review design.md deep`. The reviewer leaves `design.md` unchanged, writes a report in session scratch, and does not submit a plan for approval.

When the standalone review ends, it reports coverage and the exact locations of any artifacts it wrote. If you close an incomplete review, the skill does not prompt you to keep it closed. A modal required by native plan mode is separate from the review.

After a material revision, for example: `/skill:egm-review design.md deep` followed by “Recheck only `codebase-1-1` from `<exact prior report>`.” Supply the exact target, prior report and selected IDs across sessions. A targeted recheck tests those claims against the changed draft; it does not repeat A and B or settle old findings.

## Common questions

**Does a clean report approve implementation?**

No. You decide what to change and whether to hand off the plan. [egm-resolve](./egm-resolve.md) can evaluate findings and propose edits for your approval.

**What if the draft has no implementation plan?**

Plan-only review stops. Staged and consolidated review the design and mark all three plan checks not applicable.

## It's working if

- A staged review waits for you to continue, then checks for a changed draft before asking for the next review.
- The comprehension report paraphrases the draft and identifies gaps without relying on your private discussion.
- A failed reviewer appears as not run, not as a finding-free pass.

## Where it fits

This optional chain step follows [egm-draft](./egm-draft.md) and can precede [egm-resolve](./egm-resolve.md). [ask-leankit](./ask-leankit.md) maps the broader workflow.
