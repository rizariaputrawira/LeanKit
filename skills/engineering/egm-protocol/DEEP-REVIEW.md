# Deep Goldfish review

Explicit deep planning or draft review only. OMP: active `/plan`, permitted `local://` scratch, exposed adapter. Follow [artifacts](./ARTIFACTS.md), [dispatch](./REVIEWERS.md#dispatch) and [resolution](./RESOLUTION.md).

## Freeze and scope

Standalone leaves target unchanged. Integrated reserves the first unused canonical proposal report in the private handoff before freeze; preserve history, match run prefix, stop on ambiguous/foreign ownership.

Overall = allowed prefix per [snapshot rules](./ARTIFACTS.md#immutable-snapshot-and-scope). Standalone uses entry selectors; no plan → design as spec, `readiness` not applicable. Integrated uses bodies of `## Scope and decisions` and `## Implementation and verification`; log headings/ranges. Missing/ambiguous sections or handoff stop; absent/empty scope `not applicable`.

## Prepare evidence per claim

[Exact minimal evidence](./REVIEWERS.md#inspect-local-sources-per-claim): `codebase` covers design and implementation, `alternatives` constraints/reuse only. Evidence gaps block coverage.

## Prepare a targeted revision check

Explicit request only; useful for material contract/constraint/check changes or corrected findings. Require exact target, prior report and IDs. Verify unique metadata, same target, old full snapshot digest, original ID blocks and scope/provenance; mismatch → stop, offer fresh deep without history. Unchanged digest → no dispatch; cosmetic edits invalidate reuse but don't warrant targeted review.

Send current prefix, exact selected contiguous finding blocks and necessary approved sources only. Announce IDs/sources; log prior report/digest, ranges, copies/digests. Disclose/drop out-of-scope blocks whole; stop if none shareable. Uncheckable ≠ fixed; no ID closure or coverage. Targeted-only: one job, unused unreserved report, `Resolution: review only`; explicit full+targeted: add to B (≤5 jobs), `Resolution: document`, current anchors.

## Dispatch on this revision

| Batch | Lens | Scope |
| --- | --- | --- |
| A | `zoom-out`, `alternatives`, `comprehension` | Overall |
| B | `design`, `structure-style` | Spec |
| B | `readiness` | Implementation |
| B | `codebase` | Overall |

Separate batches, B blind to A, no edits between. Verify both full hashes before/after each batch. B requires matching hashes and usable uninterrupted A (OMP `finished` without `Reviewer request aborted`). OMP explicit deep covers both; portable consent per batch; targeted only if chosen.

Report frozen bytes only; use reserved locator for integrated document, otherwise first unused unreserved report. Interruption/decline/dismissal/timeout pauses with same-revision prep/results, no B, undispatched verdict or auto-retry. Abandonment → partial. Drift → stale/incomplete on original bytes, unstarted `not run`, explicit new run only. Unavailable/insufficient → `not run` with reason under shared retry rules.

## Hand back or bind for proposal

Standalone: return report/snapshot pointers and coverage, stop. Integrated: agreed edits only; every edit requires fresh freeze, full deep and new approval. Ask on scope/source changes.

### Proposal coverage predicate

At sign-off and first writable effect apply [Completion](./ARTIFACTS.md#completion) to reserved report: unique `Resolution: document`, `Target` = `Proposal` = canonical plan; complete A+B at required scopes, not targeted-only. Missing proof blocks, no chat reconstruction. Bind in report, not plan.
