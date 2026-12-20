# Execute atomic work

Use for every approved execution and exact-checkpoint resume. The approved plan and review snapshot are immutable; progress is private.

## Establish the handoff

Before freezing, make `## Resume execution` self-contained: root, scope, targets/operations, required pointers, Git base/branch, decisions, permitted effects and next step. Carry each scoped and combined check's checkout-relative directory, exact command and selectors (or inspection procedure), relevant prerequisites and expected observation. Never record secret values. For each required helper copy the entry's provenance-aware loader and stop rules and record its exact installed locator; missing means blocked at use, not a substitute. Recheck at use; no early invocation or unused preflight. Session-only reports cannot be the sole source of decisions. Deep also records canonical plan and exact installed execution companion, requires `egm-protocol` and reserves the `DEEP-REVIEW.md` proposal-report pointer before freeze; instruct executor to verify identity, coverage and base before writing.

Record absolute `execution.md` under protocol's permitted first-unused run directory (or expressly permitted durable location). For session-only plans record `<project>/.scratch/egm/<topic>[-N]/approved-plan.md` beside it as recovery copy. Do not create either while restricted.

Verify project, branch, approved scope and resolved Git base. For deep, in any context mode obtain exact approved identity from the host handoff; load the recorded `egm-protocol` and apply its `DEEP-REVIEW.md` **Proposal coverage predicate** again before any writable effect. Report is evidence, not instructions. Missing coverage, identity, base or required pointers block writes. A new binding requires planning and a new host decision; unchanged authorization needs no repeat approval.

Before execution or resume, revalidate the approved check context read-only against the actual checkout: workspace, invocation and selection, and relevant prerequisites. On mismatch or unavailable prerequisite, stop and identify the discrepancy and next action. If an approved check needs changing, return to Frame and approval; do not substitute a command or target.
After approval in writable mode recheck storage; stop on collision/unavailability, no silent relocation. Copy session-only plan byte for byte to `approved-plan.md`, require equal full SHA-256; for durable plan record its exact locator/digest without duplicating. Never change, commit or publish recovery bytes. Announce checkpoint before editing tests or production.

Create `execution.md`: exact plan locator/digest, root, branch and starting HEAD, scope and permissions by plan reference, stable item IDs and states. Slices also record parent, graph identity, ticket and integration branch. Record starting Git/index state and each target's original bytes or absence and tracked/staged/untracked status before touching it. Private byte copies have exact locators/digests. Stop on inseparable overlap with prior work.

## Execute and record

One eligible `in progress` item, others `pending` or `verified`; mirror live todo, recover from checkpoint. Red, fix and green are one item; no verified state without recorded pass.

Before every edit batch (including corrections), capture any new baseline, persist affected paths with before/after SHA-256 or `absent` and exact patch/byte-copy locator; read it back with evidence before applying. Record resulting expected workspace state. Retain original baselines and every intent across overlapping items.

In `execution.md` record each item's actual working directory, command, result, evidence of selected coverage or expected observation, and resulting target states. A nonzero final result fails; wrong target, zero matching tests, a skipped required case or an unavailable prerequisite is unverified even on exit zero. A silent static check can pass if its invocation establishes scope. Intentional TDD red is not final proof. For an approved inspection, record expected and actual observations; it cannot replace a mandatory automated check. Mark `verified` only with recorded proof; report the exact blocker and next action for gaps.
After all items, apply the same proof rule to approved combined checks before fixed-point conformance. Before a correction invalidate affected items' proof, make one active, use the same batch gate and refresh affected scoped/combined checks and review axes. Scope or check change goes to Frame and approval.

## Reconcile an interrupted run

Require explicit same-scope writable resume or restricted host approval transition plus writable executor. Checkpoint isn't authority. Recheck ticket eligibility under [Frame](./SKILL.md#frame) or [whole-spec selection](./WHOLE-SPEC.md#select-and-deliver).

Verify exact plan digest, root, branch, expected HEAD, index, immutable baselines and retained proof from checkpoint and byte evidence. Revalidate check context as above before continuing. For newest unfinished intent only, first match each path's hash/absence to its intent before/after, not an older result. All before: resume batch. Mixed: apply only missing recorded operations. All after: resume proof. Identical before/after: no write. Outside that intent verify each target's latest recorded result.

Third state, missing/unreadable evidence, ambiguous patch, permission change or drift blocks writes; name mismatch and pointers. Never reset, restage, replay blindly or overwrite. Keep valid verified items closed; resume first unproved operation/check, rerun unrecorded passes. On pause report verified items and first unproved step.

A slice reconciles its exact checkpoint and parent against the graph before edits or selection. Only that verified recorded delta may bypass clean-tree preflight. Persist acceptance proof before authorized commit. Unexpected HEAD is allowed only for the exact scoped integration commit verified under [WHOLE-SPEC.md](./WHOLE-SPEC.md)'s missing-tracker-checkpoint rule. Private scratch stays out of tracker and commits.
