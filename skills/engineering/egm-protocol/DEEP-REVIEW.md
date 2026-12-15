# Deep Goldfish review

Explicit deep `egm`/`egm-review` only. Read installed [ARTIFACTS.md](./ARTIFACTS.md), [REVIEWERS.md](./REVIEWERS.md), [RESOLUTION.md](./RESOLUTION.md). OMP requires active `/plan` and permitted `local://` scratch; dispatch only through exposed adapter.

## Freeze and scope

Standalone target unchanged. Integrated: finish canonical plan with self-contained `## Resume execution`. In handoff reserve first unused proposal-report locator before freezing, including replacements. Keep old reports; match run prefix, stop on foreign/ambiguous ownership.

Verify full SHA-256 snapshot. Overall = [allowed prefix](./ARTIFACTS.md#immutable-snapshot-and-scope); never send handoff bytes or follow handoff links. Standalone: entry selectors/body rules within prefix; no plan → design as spec, `readiness` not applicable. Integrated: spec body `## Scope and decisions`, plan body `## Implementation and verification`. Log headings/ranges. Missing/ambiguous sections/handoff → stop; empty scopes not applicable.

## Prepare evidence per claim

[Inspect local sources per claim](./REVIEWERS.md#inspect-local-sources-per-claim). `codebase`: design + implementation. `alternatives`: constraints/reuse only. Evidence gaps count against coverage.

## Prepare a targeted revision check

Offer after material contract/constraint/verification change or finding correction; explicit request only. Use exact prior report, never infer from filename. Across sessions human supplies target/report/IDs.

- Verify unique metadata, same target locator, old full digest vs immutable snapshot, IDs vs original findings; locate exact blocks via recorded scopes/provenance. Missing/mismatch → stop, offer fresh deep without history. Same digest → no dispatch; cosmetic edit invalidates reuse, no special lens trigger.
- Send current overall text and selected [finding blocks](./REVIEWERS.md#prepare-the-batch). Log old report/digest, inclusive lines, copy/digest. Present IDs/sources; new evidence only as needed and freshly approved. No whole report, metadata, decisions, unselected findings, transcripts or handoff. Disclose/drop whole out-of-scope blocks, no redaction; none shareable → stop.
- Test old claims as hypotheses against current text; uncheckable ≠ fixed. No old decisions, ID closure or coverage reuse.

Targeted-only: one job, first unused unreserved suffix, `Resolution: review only` with selected coverage even after full review/waiver. Explicit full + check: add to B only (≤5 jobs), `Resolution: document`, current anchors.

## Dispatch on this revision

| Batch | Lens | Snapshot scope |
| --- | --- | --- |
| A | `zoom-out`, `alternatives`, `comprehension` | Overall |
| B | `design`, `structure-style` | Spec |
| B | `readiness` | Implementation |
| B | `codebase` | Overall |

Separate A/B; one explicit OMP deep request authorizes both on selected revision, not targeted unless selected. Portable consent per batch. Blind B: no A output, no inter-batch edits. Verify full target/snapshot digests before/after each batch. B requires match and uninterrupted usable A (OMP `finished`, no `Reviewer request aborted`).

- Finished A+B or targeted-only → [standard report](./ARTIFACTS.md#report-contract), completed findings on frozen bytes only. Integrated document: reserved locator; others first unused unreserved `review-report.md` suffix.
- OMP interruption or portable decline/dismissal/timeout → pause, keep prep/results on same revision, no undispatched verdict/B/auto-retry. Shared resume gate; explicit abandonment → partial coverage.
- Changed target → incomplete stale report on original bytes, undispatched `not run`; no later batch, offer explicit new run.
- Unavailable/insufficient input → `not run` with reason, `Overall: incomplete`; only failed jobs eligible for shared retry.

## Hand back or bind for proposal

Standalone: return report/snapshot locators and coverage, stop. Integrated: resolve objections with human, agreed edits only. Any edit (even private) requires fresh freeze and review or digest waiver, plus new native approval. Ask on scope/source changes.

### Proposal coverage predicate

Immediately before integrated proposal/sign-off **and** approved executor's first writable effect, verify exact report reserved in private handoff. Unique `Resolution: document`, canonical `Target`/`Proposal`, immutable `Reviewed snapshot`, full SHA-256 `Revision` matching candidate/snapshot/report and host approval at execution. No known unresolved material objection, plus either:

- **Complete A+B:** Every applicable required lens completed on these bytes at required scope; explain `not applicable`. Missing/declined/unverified claim evidence is a gap even for completed lenses.
- **Explicit waiver:** Separate explicit human waiver of each gap (lens/scope/claim) for full digest. Record coverage/omissions/choice/digest, `Overall: incomplete`. Changed candidate: freeze first, confirm exact digest, no old findings.

Complete label, targeted report, digest alone, dispatch consent/decline or other-byte waiver fails. Waiver covers missing review only, not objections/approval/writes. Missing/ambiguous proof → stop, no chat reconstruction. Bind in reserved report only, never digest/results in plan. OMP `propose` exact canonical slug only, then native gate; elsewhere verified transition/sign-off with binding.
