# Deep Goldfish review

Explicit deep `egm`/`egm-review` only. Read [artifacts](./ARTIFACTS.md), [reviewers](./REVIEWERS.md), [resolution](./RESOLUTION.md). OMP: active `/plan`, allowed `local://` scratch, exposed adapter only.

## Freeze and scope

Standalone: leave target unchanged. Integrated: finish canonical plan with self-contained `## Resume execution`; reserve first unused proposal-report locator there before each freeze needing a report. Preserve reports, match run prefix, stop on foreign/ambiguous ownership.

[Verify full snapshot; limit every input to allowed scope](./ARTIFACTS.md#immutable-snapshot-and-scope). Overall = prefix. Standalone: entry selectors/body rules; no plan → design as spec, `readiness` not applicable. Integrated: bodies of `## Scope and decisions` (spec), `## Implementation and verification` (plan). Log headings/ranges. Missing/ambiguous integrated sections or handoff → stop; empty scopes `not applicable`.

## Prepare evidence per claim

[Inspect local sources per claim](./REVIEWERS.md#inspect-local-sources-per-claim). `codebase`: design + implementation. `alternatives`: constraints/reuse only. Evidence gaps count against coverage.

## Prepare a targeted revision check

Offer on material contract/constraint/verification change or finding correction; explicit request only. Exact prior report, no filename inference; across sessions human supplies target/report/IDs.

- Verify unique metadata, same target locator, old full snapshot digest, original IDs and blocks via recorded scopes/provenance. Missing/mismatch → stop, offer fresh deep without history. Same digest → no dispatch; cosmetic change invalidates reuse but doesn't trigger recheck.
- Send current overall + selected [finding blocks](./REVIEWERS.md#prepare-the-batch) only, plus needed freshly approved sources. Present IDs/sources; log old report/digest, inclusive lines, copy/digest. No whole report, metadata, decisions, unselected findings, transcripts or handoff. Disclose/drop out-of-scope blocks whole; none shareable → stop.
- Check old claims against current text; uncheckable ≠ fixed. No ID closure or prior coverage.

Targeted-only: one job, first unused unreserved suffix, `Resolution: review only`, selected coverage only. Explicit full + check: add to B only (≤5 jobs), `Resolution: document`, current anchors.

## Dispatch on this revision

| Batch | Lens | Snapshot scope |
| --- | --- | --- |
| A | `zoom-out`, `alternatives`, `comprehension` | Overall |
| B | `design`, `structure-style` | Spec |
| B | `readiness` | Implementation |
| B | `codebase` | Overall |

Separate A/B; explicit OMP deep authorizes both on this revision, targeted only if selected. Portable consent per batch. B blind to A; no edits between. Verify full target/snapshot hashes before/after each batch. B needs matching hashes and usable uninterrupted A (OMP `finished`, no `Reviewer request aborted`).

- Finished A+B or targeted-only → [report](./ARTIFACTS.md#report-contract) on frozen bytes only. Integrated document uses reserved locator; else first unused unreserved `review-report.md` suffix.
- Interruption/decline/dismissal/timeout → [pause](./REVIEWERS.md#dispatch), keep same-revision prep/results. No undispatched verdict, B or auto-retry; abandonment → partial coverage.
- Drift → incomplete stale report on original bytes; undispatched `not run`, no later batch; offer explicit new run.
- Unavailable/insufficient → `not run` with reason, incomplete; follow shared retry limits.

## Hand back or bind for proposal

Standalone: return report/snapshot locators and coverage, stop. Integrated: resolve objections with human, agreed edits only. Any edit (even private) requires fresh freeze and review or digest waiver, plus new native approval. Ask on scope/source changes.

### Proposal coverage predicate

Before integrated proposal/sign-off **and** first approved writable effect, verify the report reserved in the private handoff: unique `Resolution: document`, `Target` and `Proposal` equal to canonical plan locator, immutable `Reviewed snapshot`, full SHA-256 `Revision` matching plan/snapshot/report and host approval at execution. No unresolved material objection, plus either:

- **Complete A+B:** Every applicable required lens completed on these bytes at required scope; explain `not applicable`. Missing/declined/unverified claim evidence is a gap even for completed lenses.
- **Explicit waiver:** Separate explicit human waiver of each gap (lens/scope/claim) for full digest. Record coverage/omissions/choice/digest, `Overall: incomplete`. Changed candidate: freeze first, confirm exact digest, no old findings.

Complete label, targeted report, digest, dispatch choice or waiver on other bytes ≠ proof. Waive coverage only, never objections/approval/writes. Missing/ambiguous proof → stop, no chat reconstruction. Bind only in reserved report, no digest/results in plan. OMP `propose` exact canonical slug then native gate; elsewhere verified transition/sign-off.
