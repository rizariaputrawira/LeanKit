> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask for integrated planning, an exact execution resume or serial whole-spec delivery through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm` carries a change from framing through independent challenge, human approval, implementation, and proof. The Elephant maintains one evolving plan; a Goldfish reviews only the approved snapshot, not the Elephant's conversation.

## When to reach for it

Start `/egm` yourself when you want integrated design-through-proof work. Give it your goal or the exact accessible plan, design, ticket, or spec. The [top-level README](../../README.md#quickstart) covers installation and harness-specific invocation. For only a design review, use [egm-review](./egm-review.md); for a fixed-point implementation review, use [code-review](./code-review.md).

## Prerequisites

Local work needs no tracker configuration. Ticket or whole-spec delivery requires the configured tracker and verifiable blockers. Implementation also requires a resolvable Git starting commit. A whole-spec run needs explicit authorization for its graph, integration branch, scoped commits, and tracker progress.

## One plan, one loop

The Elephant frames the scope and decisions in one plan, then seeks independent Goldfish challenge for material decisions or when requested. You decide how to resolve findings and whether to approve execution. The executor builds and verifies the approved scope; confirmed findings return to the appropriate stage rather than being declared done. A report is not execution approval. If an independent reviewer is unavailable, coverage remains incomplete and continuing requires your explicit choice.

In OMP, starting `egm` authorizes the permitted standard review. A material standard plan normally gets **one independent Goldfish with two sections**, Design and Readiness, not two independent opinions. Risk, public contracts, migrations, cross-ticket dependencies, explicit independence or unequal inputs require separate reviewers. A routine plan can skip review unless requested.

For explicit **deep review**, enter native `/plan` and start `/skill:egm Plan the change in design.md with deep review and submit the final plan for native approval.` The request covers separate A and B batches. The Elephant still submits the exact candidate for your native decision.

Refine invalidates prior review and approval on any byte change. A wording-only or supporting-detail edit inside one unchanged public section of a previously reviewed standard plan can get one new scoped Goldfish. It is not a new full pass and does not close old findings. Contract, acceptance, structure, dependency, risk, evidence or private-only changes require fresh full applicable review.

For deep review, you can explicitly ask in the same planning session: “Recheck only `design-1-1` from `<exact prior report>`.” This tests only that finding on new bytes. Deep proposal and execution still need full current coverage or an explicit exact-revision waiver. Waiving gaps does not resolve material objections or grant native approval.

Before approval, domain edits stay proposals in the plan and research stays in allowed scratch, with key citations in the plan itself. If the plan names the public seam and what the test catches and misses, approving it also approves that seam. A diagnosis without a faithful automated test uses the repeatable original reproduction and reports the test gap.

The plan divides work into numbered, independently proved outcomes. Its private execution handoff is finished before the candidate is frozen but is never sent to reviewers. A durable checkpoint lets execution reconcile an interrupted batch without replaying edits that already landed or repeating verified work.

The `/plan` challenge tests the proposed decision. After implementation and scoped checks, [code-review](./code-review.md) gets the fixed point and approved targets with before/after evidence. A complete text change of at most 300 added-plus-deleted lines in 5 files normally uses one fresh child with two sections; larger or uncertain changes and explicit independent review use separate children. Approval does not trigger a second design batch.

A whole-spec request uses the same loop for one eligible slice at a time. A blocker inside the approved graph can still be open if its acceptance checkpoint and landed integration commit are both verified. An external blocker requires tracker completion, as does any blocker of a standalone ticket. Whole-spec delivery leaves tickets open for the normal repository process. For concurrent delivery instead, explicitly request [implement-spec](./implement-spec.md).

## Common questions

**What does OMP Plan Review change?**

In active OMP plan mode, the runnable plan is the single candidate submitted for native approval. You choose the execution context:

| Choice | Context supplied to execution |
| --- | --- |
| Approve and execute | A fresh executor starts from the self-contained plan |
| Approve and compact context | Execution continues with distilled history |
| Approve and keep context | Execution continues with full history |

These choices do not change the approved scope or Goldfish isolation. Native Plan Review authorizes execution; it does not provide independent Goldfish review. Rejecting, dismissing, or saving without execution does not authorize production edits.

**How do I resume an interrupted run?**

Start `egm` with the exact `execution.md` checkpoint path and explicitly authorize resuming the same scope. The executor checks the approved plan and workspace against the record before continuing. If evidence is missing or files have drifted, it stops rather than overwriting changes. For a whole-spec slice, also provide the parent spec pointer; the next slice still requires the current slice's commit and tracker checkpoint.

**Does a green result publish anything?**

No. Local and standalone ticket work stays uncommitted by default. Even in an authorized whole-spec run, a green result does not authorize a push, PR publication, merge, or ticket closure. A requested PR body is drafted separately.

## It's working if

- You can point to one plan containing the agreed scope, check directories, commands and expected evidence, and next execution step.
- Review coverage and unresolved findings are visible, and approval is distinct from review consent.
- The result shows what the scoped and combined checks actually covered and reports review status separately. A check that missed or skipped a required case leaves proof incomplete.
- Whole-spec progress identifies accepted slices and the blockers preventing further work.

## Where it fits

`egm` is the default **integrated engineering loop**. It reaches clarification, research, test-first work, and conformance review when the work calls for them; the individual skills remain available independently. [egm-protocol](./egm-protocol.md) defines the shared review boundary, and [ask-leankit](./ask-leankit.md) maps the wider set of routes.
