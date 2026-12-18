## What it does

`egm-protocol` defines the shared artifact, reviewer and resolution contract for Elephant-Goldfish workflows. It is a reference loaded by an active workflow, not a review that runs by itself.

## When to reach for it

The agent loads this model-invoked reference when an active Elephant-Goldfish workflow needs it. Start with [egm-review](./egm-review.md) for a design review or [egm-review-loop](./egm-review-loop.md) for repeated review. The [top-level README](../../README.md) covers installation and Oh My Pi invocation.

## The Goldfish boundary

The Elephant keeps the authoring context and the full snapshot. Every lens sees only its approved scope before the first real `## Resume execution` heading outside code fences. Links, criteria and evidence cannot bring private text back into a batch. Comprehension and style receive only selected text; no Goldfish receives the author conversation. A private-only edit still makes the full revision stale.

| Host | Dispatch gate |
| --- | --- |
| Interactive OMP with the marketplace adapter | Starting a leankit review or choosing a review step authorizes its scoped batches. The agent announces the scopes, lenses, evidence labels and separate use of the active first-party OpenAI or Codex provider's quota, then dispatches without a second confirmation. Host tool permission still applies. |
| Other hosts | Explicit confirmation of each exact batch, including repeats, then a proven fresh reviewer restricted to the supplied inputs, with no shell, write, history, or nested task access. |
| OMP rejects the batch before dispatch | Affected lenses are `not run` with the validation reason. The batch ends without a retry or a later batch. Start a new run explicitly if needed. |
| OMP dispatch is interrupted before any lens starts | The review pauses without a verdict. Resume explicitly; the target revision must still match. |
| Missing, hidden or incompatible adapter, unavailable reviewer credentials, unsupported model, or no proven restricted route on another host | Requested lenses are `not run`; coverage is `incomplete`. No reviewer is sent the inputs. |

In OMP, the 128 KiB serialized limit covers the whole batch, including evidence. Lenses can share identical snapshot text within that limit without sharing each other's evidence or results. Separately, each reviewer request must fit the model's context window by an estimate that includes the rubric and response space. If either limit blocks dispatch, choose a narrower scope or fewer evidence files for a new run.

The OMP smoke check verifies installed adapter bytes, not live provider behavior.

Integrated [egm](./egm.md) can use one fresh reviewer for standard plans when Design and Readiness can see the same exact scope and evidence. The report contains two separately attributed sections from **one** independent reviewer, not two independent opinions. If that job cannot complete, neither axis ran to completion. Other EGM entries retain their own lens choices.

Explicit [deep review](./egm-review.md#review-modes) uses two independent batches against the same frozen revision. After a revision, a targeted recheck shares only the selected exact prior findings and approved supporting sources with the revision reviewer. It reports against the new revision, without closing old IDs or certifying unreviewed areas. Only fresh batches A and B can provide full deep coverage of the new bytes.

For integrated `egm`, the [proposal gate](./egm.md#one-plan-one-loop) requires a reserved report that names the exact plan and records coverage or an explicit same-revision waiver before proposal and before execution. The targeted report stays separate.

## Common questions

**Can a report approve implementation?**

No. A report records findings and reviewer coverage. Approval and implementation are separate human decisions. The handoff carries the exact reviewed artifact path or URI; if the receiving context cannot access it, request an allowed accessible copy.

Task consent and host write permission are separate:

- In active OMP plan mode, native Plan Review must return successfully and be approved before production edits; a chat reply is not approval. Outside plan mode, OMP users can enter native `/plan` with the pointer when they want native planning. The [egm guide](./egm.md) explains its one-plan approval and context choices.
- In another host's restricted mode, use a verified native transition and wait for write permission. If none is exposed, the agent provides the exact accessible artifact pointer, asks you to return through the host's permitted execution route, and stops before production edits.
- In writable mode, an explicitly authorized ticket or human-started implementation route remains an option.

**What if a reviewer cannot run?**

The report records that lens as not run and marks coverage incomplete. A same-context critique is not substituted for a fresh review.

Artifacts normally use the project scratch directory; active OMP plan mode uses session scratch. When workspace writes are forbidden, only host-approved writable scratch is permitted. If no allowed destination exists, no artifact is written. If a reviewer cannot read an approved snapshot, the snapshot is preserved, that lens is `not run`, and the agent asks for an allowed accessible copy.

## It's working if

- The report names the exact snapshot, scope and status of each requested lens.
- A stale report leads to a fresh review rather than edits against changed text.
- You are asked before findings are applied or another review round begins.

## Where it fits

This is the shared reference beneath the Elephant-Goldfish chain. [egm-review](./egm-review.md) challenges a draft, and [egm-resolve](./egm-resolve.md) helps the human decide what to change. [ask-leankit](./ask-leankit.md) maps the wider set of skills.
