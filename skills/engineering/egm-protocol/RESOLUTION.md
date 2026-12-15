# Finding resolution

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

Elephant resolves in parent context (also in loops); only human starts standalone `egm-resolve`.

## Select and verify

1. Require exact report and `Resolution: document`; ambiguous/multiple rounds require explicit unique `round N`. Missing or conflicting revision/round → selector or fresh review, no guesses.
2. Resolve target/snapshot and [exact scopes](./ARTIFACTS.md#immutable-snapshot-and-scope); both full hashes must match `Revision`. Unreadable/inexact/stale → stop; no private/out-of-slice edit. Missing or mismatched contest evidence → escalate, don't contest or edit on that basis.

## Classify and propose

| Class | Action |
| --- | --- |
| `PROPOSE FIX` | Valid: show exact replacement/deletion and location. |
| `CONTEST` | Cite and explain contradiction in reviewer-visible evidence. Neither author intent nor demonstrated comprehension gap qualifies. Append, don't alter finding/severity. |
| `ESCALATE` | Need decision, human input or reviewer-unavailable evidence: state question/effect. |
| `DECLINE` | Human may leave Nit unchanged; preserve finding/reason. |

### Offer resolution controls

Show IDs, exact edits, contest evidence and questions. Overlap → exact merged replacement with all IDs, separate explicit approval; no unapproved merge in apply-all. Loop churn check before any approval offer, incl. new proposals.

One OMP single-choice `ask` or chat; default **Leave unchanged**. Timeout/cancel isn't approval.

| Choice | Action |
| --- | --- |
| **Apply all proposed fixes** | Offer only for ready exact nonoverlapping `PROPOSE FIX` replacements; approves those shown only. |
| **Walk through findings** | One ID, exact edit, explicit approval at a time. |
| **Comment by finding ID** | `ask` textarea/chat; reject unknown/ambiguous IDs, one ID per comment. Feedback, not approval/metadata. Reclassify/revise as needed; show revised exact edits for affirmative approval. |
| **Leave unchanged** | No edit, unsettled IDs stay open. |

Questions pause triage; answer within permissions then resume same IDs. Questions/comments/continuation authorize no edits/dispatch. Collect approvals against same reviewed bytes before writes.

## Apply and record

1. Either file unwritable → show proposals, no edit/`applied`; writable report can log non-edit decisions only.
2. Immediately before edit reopen same revision/round, check approved IDs/scope, rehash/re-resolve. Stale → stop/request fresh review. Approved replacements only via OMP hash-anchored `edit` or verified compare-before-write. No force/tool switch on stale anchor; `applied` only after tool success.
3. Append `### Resolution decisions` within revision/round. One ID per entry: class, `open`/`contested`/`accepted risk`/`declined`/`applied`, evidence/edit, approval. Keep history. Contest cites scope/evidence; acceptance explicit, unselected/unresolved open. Report unwritten entries.
4. New bytes uncertified. Standalone offer fresh `egm-review` with exact target and verified syntax; loop gives exact report/next round, continues only explicitly.

## Worked failure

An introduction edit outside `## Implementation Plan`, `lines 20-35`, leaves slice intact but breaks full digest: require fresh review. Tampered snapshot fails even if target matches.
