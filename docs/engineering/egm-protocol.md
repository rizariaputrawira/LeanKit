## What it does

Elephant-Goldfish separates engineering authorship from independent challenge. The Elephant keeps the project context and owns the proposal; fresh Goldfish reviewers see only the frozen text and evidence they need. The agent selects this workflow by intent, not simply because you entered plan mode.

## When to reach for it

Ask in chat or your host's planning mode for a concepts brief, design draft or review, plan, or execution of an approved task. To resume a build, give the exact `execution.md` pointer. The model loads `egm-protocol` by intent; a host may also show it in its picker. The nine former commands are removed in the unreleased cutover; use the requests below, not aliases.

For introduced bugs in a diff, use native OMP `/review`; for Standards and Spec conformance after implementation, use [code-review](./code-review.md). Neither is Goldfish proposal review.

## Prerequisites

See the [top-level README](../../README.md#quickstart) for installation.

- **Live OMP Goldfish review:** Use the full plugin with matching skill and adapter, visible and permitted in an interactive main session, and an authorized supported first-party OpenAI or Codex model. A skills-only install has no adapter.
- **Live review on another host:** Require proven reviewer isolation and explicit consent to each batch. If required review is unavailable, stop at that gate.
- **Tracker-backed work:** Use the [configured tracker](./setup-mykit.md). Local plans and reviews don't need one.
- **Routine plans and unchanged approved work:** No live review prerequisite unless review is selected. Execution still needs consent and write permission.

## What to ask for

| Former command | Example request | Result and boundary |
| --- | --- | --- |
| `egm` | “Plan a backwards-incompatible API migration with rollback and verification.” | An integrated plan, challenged before approval when warranted. Build and proof follow only when authorized. To resume, give the exact `execution.md` pointer. For serial whole-spec delivery, explicitly ask to deliver the named spec and tickets one eligible slice at a time. |
| `egm-brainstorm` | “Explore approaches to bulk import and write a concepts brief. Stop there.” | A `concepts-brief.md` with a direction to decide on, not an implementation ask. Use [grill-with-docs](./grill-with-docs.md) or [grill-me](../productivity/grill-me.md) for an interview without this artifact. |
| `egm-draft` | “Write a design draft from the settled decisions in `concepts-brief.md`. Don't implement it.” | A `design-draft.md`; a material proposal is assessed before it goes forward. |
| `egm-review` | “Independently review `design.md` using only its local linked sources. Don't edit it.” | Staged, report-only review by default; explicitly continue after each stage. Ask for consolidated, spec, plan or deep review explicitly. In OMP, request deep review from native `/plan`. |
| `egm-review-loop` | “Review the API section of `design.md` for up to two rounds with the design lens and `criteria.md`; ask before the next round.” | A bounded `review-loop.md` with numbered rounds. Resume with the exact report alone; the recorded maximum does not reset. |
| `egm-resolve` | “Help me resolve findings from round 2 of `review-loop.md`; show proposed changes first.” | Exact edits, contests or questions for you to decide. Nothing is edited by implication. |
| `egm-lite` | “Make a small-change checklist for renaming this local setting; wait before implementing.” | One checklist, `lite-checklist.md` outside OMP `/plan`. Proceed is a separate choice; ask for a paired change review if wanted. |
| `egm-bootstrap` | “Generate `EGM.md` contracts for `src/billing/`. Preview the destinations before writing.” | A preview of source-backed contracts and destinations, then only approved writes. Not independent review or project setup. |
| `egm-drift-report` | “Compare `src/billing/EGM.md` and its code in both directions, and write a dated drift report.” | A report on stale claims and undocumented behavior. No code or contract edits. |

Give an exact accessible file path or URI for existing work. The agent asks if the target or resume pointer is ambiguous; it does not choose an old artifact for you. Keep exact report and checkpoint pointers rather than relying on chat history.

## The Goldfish boundary

The standard proposal gate assesses actual risk, scope and readiness content before approval, publication or execution. Questions, mode entry, recommendations and unchanged approved work don't select review. A direct draft review instead selects the requested preset, staged by default, without authorizing edits or the next stage.

| Proposal or request | Lens selection |
| --- | --- |
| Concepts brief | `zoom-out` and `design`. |
| High risk, changed acceptance, public contract, migration or cross-ticket dependency with rollout, ordering, rollback, verification or implementation detail | Separate `design` and `readiness`, even if the details are in prose. |
| Material design with no readiness scope | `design` only; record why readiness is not applicable. Missing required evidence blocks instead. |
| Medium proposal with identical scope and evidence | One `combined` reviewer with separate design and readiness findings. |
| Specific repository claims in material review | Add `codebase`. |
| Routine proposal, no review request | Record a skip reason; no report required. |
| Explicit draft preset, custom, paired change or deep review | Use the requested route's lenses, not the standard proposal defaults. |

The Elephant freezes the full artifact and records its SHA-256 revision. Reviewers receive only approved text before the first real `## Resume execution` heading outside code fences, and only evidence permitted for each lens. No reviewer gets the author conversation; a private-only edit still makes the full revision stale. Explicit deep review uses two independent batches on the same frozen revision. A targeted deep recheck of named findings cannot replace required full deep coverage.

| Host or outcome | Dispatch boundary |
| --- | --- |
| Interactive main OMP with the matching, permitted adapter | The agent announces the scopes, lenses, evidence labels and separate use of your active authorized provider's quota, then dispatches without a second Goldfish confirmation. Host tool permissions still apply. |
| Headless or nested OMP | Affected jobs are `not run` and coverage is incomplete. No portable fallback. Return to an interactive main OMP session with the exact review target. |
| Non-OMP hosts | The agent asks for consent to every exact batch, including rechecks, and needs a proven fresh reviewer with no shell, write, history or nested task access. |
| Refusal, interruption or unavailability | The required gate stays blocked. The agent reports what completed, why it stopped and the exact recovery pointer. No same-context critique, alternate provider, shell or general subagent takes its place. |

## Review is not approval

- **Reuse:** A selected review must match the exact target and frozen revision, required scopes, evidence and completed lenses. Reuse only matching coverage. Incomplete, invalid, stale or unavailable proof blocks the affected step. A routine integrated skip instead verifies the recorded reason and full frozen bytes.
- **Edit and recheck:** Approve exact edits, even nits. Changed bytes trigger one required recheck before proceeding (both lenses for a concepts brief). Interruption leaves that gate pending. Optional extra stages or rounds require a separate choice; review-only work leaves the target unchanged.
- **Write approval:** Implementation and publication are separate approvals. In a writable execution turn, sign-off binds exact bytes to the project, branch, base, scope, operations, permissions and checks. Integrated plans revalidate the binding and review evidence before the first write. Changed scope or checks need new approval.
- **Restricted transitions:** OMP `/plan` writes the plan or checklist at its final submission path from the start. If the `egm-sync` prefix is occupied and `egm-sync-2` is free, the file is `local://egm-sync-2-plan.md` and submission uses `propose egm-sync-2`. Approval of the exact bytes and a writable executor are required; Save does not count. Other restricted hosts need a verified native transition or the exact pointer carried into a permitted route.

## Common questions

**Why did “Review my draft” and “Plan my migration” get different reviews?**

A direct draft review uses preset scopes and stops for explicit continuation between stages. For example, the preset implementation stage uses a recognized plan heading or selected range. The standard proposal gate does not use a heading test: rollout, rollback, verification or implementation detail in prose counts. On a high-risk API migration with rollback, expect separate design and readiness challenge. A routine proposal with no review request records a skip instead.

**Why did the agent stop even though it has a draft?**

The draft is still available at the reported pointer. Review needs exact readable input and allowed writable scratch. A missing adapter, inaccessible evidence or incomplete coverage does not authorize the next step. Installing the full plugin with a matching skill and adapter is different from installing the skill alone.

**What do I need to resume?**

| To resume or resolve… | Give the agent… | What happens next |
| --- | --- | --- |
| Bounded review | The exact `review-loop.md` path alone | Verify history and ask before optional continuation within the original attempted-round limit. Cancellation before dispatch consumes no round. Required rechecks count and stay pending if the limit is reached. Two consecutive complete clean rounds stop the loop early. |
| Findings | The exact report, plus the round number for a multi-round report | Select that round's findings and show resolutions. Authorize exact edits separately. |
| Interrupted integrated build | The exact private `execution.md` plus same-scope writable authorization or a verified native transition | Verify the signed-off plan or byte-identical recovery copy, binding, permissions, workspace, proof and ticket eligibility. Apply only missing operations; if changes are already applied, resume proof. Drift or missing evidence stops writes. |
| Interrupted serial spec | The exact parent checkpoint, plus the private `execution.md` for an interrupted slice | Verify the graph, branch, landings and acceptance records as well as the slice's private checkpoint. A landed commit with a missing verified acceptance record is reconciled, not recommitted. |
| Paused worktree ticket | The [retained assignment and worktree](./implement-spec.md#common-questions) | Verify authorization and resume the retained checkout rather than replaying it. |

A verified legacy loop report missing only its limit gets one choice of additional attempts; zero finishes. Malformed or conflicting history stops. An older standard execution checkpoint missing only the newer report pointer needs matching historical coverage or verified prior approval where review was not required. Absence is not a waiver. A checkpoint is evidence, not authority.

## It's working if

- The report identifies the exact revision and shows each reviewer's scope and status.
- You choose which findings to act on, and the next required review points to the revised bytes.
- Unchanged approved tickets can build and run their usual checks without another design round.

## Where it fits

This is the standalone entry for planning, proposal review and the related artifact workflows. [to-spec](./to-spec.md) and [to-tickets](./to-tickets.md) use only the proposal gate before publication when it applies, and [implement](./implement.md) uses it for native OMP Plan Review or material decisions outside the approved scope. [implement-spec](./implement-spec.md) is the separate worktree-based delivery route; a request for serial whole-spec delivery does not start it. [ask-mykit](./ask-mykit.md) maps the wider set without starting any of these routes.
