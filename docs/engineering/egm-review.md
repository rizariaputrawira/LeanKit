## What it does

`egm-review` challenges a design draft through fresh Goldfish reviewers before implementation. The comprehension reviewer reads only the reviewed snapshot, so missing context cannot be filled in from the author's conversation.

## When to reach for it

You invoke `/egm-review` yourself with a draft path. In Oh My Pi use `/skill:egm-review`; native `/review` is a different command for introduced diff bugs. See the [top-level README](../../README.md) for installation. Use [egm-review-loop](./egm-review-loop.md) for a custom, repeatable review of a document or section; use [code-review](./code-review.md) to assess implemented changes against standards and a spec.

## Prerequisites

Install `egm-protocol` alongside this skill and provide a readable, nonempty draft. The [Goldfish boundary](./egm-protocol.md#the-goldfish-boundary) describes supported review routes and consent.

## Review modes

| Mode | What happens |
| --- | --- |
| `staged` | Default. Review progresses through checkpoints only when you say so. |
| `consolidated` | Independent design and implementation lenses run together for one report. |
| `spec` | Review the design without implementation checks. |
| `plan` | Review only the implementation plan, including an EGM `Implementation and verification` section. The execution handoff is not sent. |
| `deep` | Explicit opt-in. Two independent batches compare alternatives and test design, implementation readiness, and repository claims on one frozen revision. In OMP the request covers both batches. The private execution handoff is not sent. |

Each report names a byte-exact full draft snapshot and the exact slice seen by each lens. Local linked evidence is shared only under the protocol's workspace rules. External links need permission and an explicit local copy.

In OMP, enter native `/plan` and start `/skill:egm-review design.md deep`. The reviewer leaves `design.md` unchanged, writes a report in session scratch, and does not submit a plan for approval.

When the standalone review ends, it reports coverage and the exact locations of any artifacts it wrote. If you close an incomplete review, the skill does not prompt you to keep it closed. A modal required by native plan mode is separate from the review.

After a material revision, for example: `/skill:egm-review design.md deep` followed by “Recheck only `codebase-1-1` from `<exact prior report>`.” Supply the exact target, prior report and selected IDs across sessions. A targeted recheck tests those claims against the changed draft; it does not repeat A and B or settle old findings.

## Common questions

**Does a clean report approve implementation?**

No. You decide what to change and whether to hand off the plan. [egm-resolve](./egm-resolve.md) can evaluate findings and propose edits for your approval.

**What if the draft has no implementation plan?**

Plan-only review stops. Other applicable modes review the design and mark implementation readiness not applicable.

## It's working if

- A staged review waits for you to continue, then checks for a changed draft before asking for the next review.
- The comprehension report paraphrases the draft and identifies gaps without relying on your private discussion.
- A failed reviewer appears as not run, not as a finding-free pass.

## Where it fits

This optional chain step follows [egm-draft](./egm-draft.md) and can precede [egm-resolve](./egm-resolve.md). [ask-leankit](./ask-leankit.md) maps the broader workflow.
