# Deep Goldfish review

Run only from the explicit deep branch of `egm` or `egm-review`. Read the installed [ARTIFACTS.md](./ARTIFACTS.md), [REVIEWERS.md](./REVIEWERS.md), and [RESOLUTION.md](./RESOLUTION.md). Their storage, approval, exact-byte, and isolation rules apply. In OMP require active native `/plan` and permitted `local://` scratch; use only the exposed adapter for dispatch. On another host retain the shared fresh-reviewer and approval requirements.

## Freeze and scope

1. Standalone: use the supplied target without editing it. Integrated: finish the canonical plan, including its self-contained `## Resume execution`, before taking the snapshot. As you write the handoff, reserve the first unused proposal-report locator for this candidate and record it there. Use the matching run prefix for all planning artifacts. Stop if the recorded locator belongs to another run or ownership is ambiguous. Preserve earlier reports: if a changed candidate needs a new locator, select and record it before freezing the new bytes.
2. Freeze a byte-exact full snapshot and verify its SHA-256 against the original. For reviewer input, end the allowed text immediately before the first actual level-two `## Resume execution` heading outside code fences, if present. Exclude that heading through EOF from every lens and every evidence item. Preserve the full snapshot and digest; select exact contiguous slices, never rewrite the copy. Do not follow links from the excluded text or use it as evidence.
3. Standalone: apply the entry's heading, selector, and empty-body rules to that allowed prefix; without a plan use the allowed design as spec and mark `readiness` not applicable. Reject a selector outside the allowed prefix. Integrated: use the bodies of the named `## Scope and decisions` and `## Implementation and verification` sections as the spec and plan scopes, with their heading locators and ranges. Stop on missing or ambiguous integrated sections or handoff. Mark empty scopes not applicable. Overall scope is the exact allowed prefix, including both sections when present.

## Prepare evidence per claim

Use [Inspect local sources per claim](./REVIEWERS.md#inspect-local-sources-per-claim) on the allowed text. Give `codebase` evidence for the claims it can check across both design and implementation, and give `alternatives` only relevant constraints or reuse evidence. Share other directly supporting sources according to the lens scopes below. Apply the shared unverified-claim and coverage rules before checking the proposal predicate.

## Prepare a targeted revision check

After a material revision (changed contract, constraint, verification, or correction of a finding), offer a targeted recheck; dispatch only on explicit request. Within a run use its exact previous report. Across sessions require the human to supply the exact target, prior report, and selected finding IDs. Never infer a report from its filename.

1. Verify unique metadata, the same target locator, the old report's full revision digest against its immutable old snapshot, and each selected ID against that report's original findings. Use the report's recorded scopes and provenance to identify the exact finding blocks. A missing or mismatched snapshot, target, or selection stops the targeted check; offer a fresh deep review without history. The current target is expected to differ; an identical full digest means unchanged, no dispatch. Cosmetic changes invalidate reuse but do not trigger a special lens.
2. Give `revision-check` the current allowed overall snapshot. As ordinary evidence, copy only the human-selected contiguous original finding blocks. Label each by its prior ID and record the source report, old snapshot digest, inclusive source lines, exact copy locator and copy digest. Share freshly approved source evidence only where needed. Present the selected IDs and sources with the batch. Exclude reports as a whole, report metadata, resolution notes, nonselected findings, transcripts, and private handoffs. If a selected block contains text outside the permitted scope, disclose the omission and exclude the entire block, not a redacted substitute. With no shareable block, do not dispatch this lens.
3. Treat the old assertions as hypotheses and ground every new finding in the current snapshot. When a selected claim cannot be checked, report the limitation instead of calling it fixed. Never resolve or append decisions to the old report, close its IDs, or inherit its coverage from this exercise.

An explicit targeted-only request sends one batch with only `revision-check`, using the shared host dispatch policy. Write its report at the first unused report suffix that is not reserved for proposal. Keep `Resolution: review only` and report the selected coverage only, even if a later full review or waiver covers the same bytes. For an explicitly requested full review plus recheck, run A and B on the current revision and add `revision-check` to B only (at most five jobs); use `Resolution: document` and anchor findings to the current bytes.

## Dispatch on this revision

| Batch | Lens | Snapshot scope |
| --- | --- | --- |
| A | `zoom-out`, `alternatives`, `comprehension` | Overall |
| B | `design`, `structure-style` | Spec |
| B | `readiness` | Implementation |
| B | `codebase` | Overall, to cover design and implementation claims |

Use the shared dispatch policy separately for A and B. One explicit OMP deep request covers both on the selected revision, and the targeted lens only if explicitly selected. On other hosts obtain confirmation for each exact batch. `comprehension` receives only `{label: "snapshot", text: <exact allowed slice>}`. Batch B receives no findings, paraphrases or other output from A. Do not change the draft between batches. Verify the full target and frozen snapshot against the recorded digest before and after each batch. Advance from A only after an uninterrupted review with usable batch results (in OMP, a valid `finished` result with no `Reviewer request aborted` lenses) and a matching digest. Retain per-lens failures as coverage gaps.

- **Finished:** Keep completed results tied to this snapshot. After both batches (or the single targeted-only batch), write a standard `review-report.md` with per-lens scope, status, evidence and attribution. Use the reserved locator for the integrated document report and the first unused, unreserved suffix for other reports. Include findings only from completed jobs on that revision.
- **Interrupted OMP dispatch or portable decline, dismissal or timeout:** Retain the prepared inputs and any completed output with its original revision; pause. Do not generate a verdict for undispatched lenses, advance to B, or automatically retry. On explicit instruction to resume, recheck the prepared revision and follow the shared host dispatch policy; on explicit abandonment report partial coverage.
- **Changed target:** Preserve completed results in an incomplete report for their original snapshot, mark undispatched jobs `not run`, and label the report stale relative to the target. Do not dispatch a later batch or silently start a new revision; offer a new review on explicit instruction.
- **Unavailable reviewer or insufficient inputs:** Record affected lenses `not run` and `Overall: incomplete` with the reason. Do not substitute a reviewer or treat missing coverage as clean. Follow the shared retry rules for actual failed jobs. Never write `No findings` for work that did not run.

## Hand back or bind for proposal

Standalone: give the exact report and snapshot locators and coverage, then stop without editing or proposing anything. Integrated: resolve material findings with the human under the standard resolution rules. Apply only expressly agreed draft changes. After an agreed same-scope revision or native Refine, freeze a fresh snapshot and use the same host dispatch policy. Ask before changing scope or granting new source access. Refine or an edit limited to the private handoff invalidates review just as an edit to public sections does; changed bytes require new proposal coverage or an exact-revision waiver and new native approval.

### Proposal coverage predicate

Check this predicate immediately before integrated proposal or sign-off and again before the approved executor's first writable side effect. Use only the document report at the exact proposal-report locator recorded in the private handoff. Verify unique metadata: `Resolution: document`, the canonical `Target` and `Proposal` locators, the immutable `Reviewed snapshot` locator, and the same full SHA-256 `Revision` for the canonical candidate, frozen bytes, and report. At execution this digest must also match the host-approved revision. The reserved report must establish that no known material objection remains unresolved, and one of:

- **Complete A+B:** Review on these bytes completed every applicable required lens in both batches at its required scope. Every allowed `not applicable` has its reason recorded under the scope and evidence rules above. A missing, declined, or unverified source needed to check a claim leaves a coverage gap even if the lens completed on other evidence.
- **Explicit waiver:** The human separately and explicitly waived review of every missing lens, scope, or claim for this exact full candidate digest. Record the actual coverage, omissions and the human's choice with that digest in the reserved document report; keep `Overall: incomplete`. If waiving a changed revision, freeze it first, obtain explicit confirmation for its digest, and never attribute old findings to the replacement.

`Overall: complete` alone, a targeted-only report, a matching digest without proof of coverage, dispatch authorization or decline, and a waiver for other bytes do not satisfy the predicate. A waiver excuses only missing review, not unresolved material objections, execution approval, or new writes. If proof is missing or ambiguous, stop at the failed boundary; do not reconstruct authorization from chat history.

Record the binding in the separate reserved report, never by inserting the digest or review results into the plan. In OMP pass only the exact canonical slug to `propose` and return to the integrated entry's native approval gate. On another host use that entry's verified transition or sign-off without relaxing the binding.
