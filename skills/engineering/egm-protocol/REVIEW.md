> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Review

Review-only: leave the target unchanged even in writable mode.


For explicit deep review in writable OMP, ask the human to enter `/plan` and repeat the request with the exact target and any recheck selectors. Stop before preparation.


## Intake and scope

Require one explicit readable nonempty draft path (ask if missing/ambiguous; no previous-draft discovery) and one mode: `staged` (default), `consolidated`, `spec`, `plan`, `deep`.

- **Presets:** freeze full bytes and digest for lineage/staleness. Resolve the allowed prefix under **Immutable snapshot and scope** in `ARTIFACTS.md`; stop on empty/whitespace prefix. Never send the private suffix (snapshot, evidence, criteria, linked/baseline copies) or follow its links.
- **Deep:** require native `/plan` in OMP and readable installed `DEEP-REVIEW.md` (no fallback). Apply the heading rules below within its allowed prefix; run only its standalone route, then the terminal action.

Within the prefix find H2 `Implementation Plan`, `Detailed Implementation Plan`, `Work Breakdown`, `Implementation Steps`, or `Implementation and verification` outside fences. One match: plan ends before next H2 or prefix end; spec precedes plan. Multiple: ask for exact heading or inclusive range before dispatch; reject ranges crossing the prefix. None: plan-only stops, spec uses full prefix. Absent/empty plan makes all three preset stage-5 lenses `not applicable`; likewise mark any selected empty-body scope without dispatch.

## Preset jobs

| Stage | Scope | Fresh lenses |
| --- | --- | --- |
| 1 | Allowed prefix | `zoom-out`, `alternatives` |
| 2 | Allowed prefix | `comprehension` |
| 3 | Spec | `design`, `structure-style`, `style` |
| 4 | Allowed prefix, compared with stage 1 | `revision-zoom-out` |
| 5 | Implementation plan | `readiness`, `codebase`, `style` |

The Elephant dispatches directly per `REVIEWERS.md`; synthesize per protocol with `s<N>-<lens>` job IDs, exact scope/status and protocol finding IDs. Stage 2 gets the exact whole prefix as `snapshot`, no evidence; preserve its paraphrase even if clean. Use **Inspect local sources per claim** for stage-1 repository constraints/reuse and stage-5 current repository claims (stage 5 evidence goes only to `codebase`). Follow its no-claim, missing-evidence and partial-coverage rules. `style` is text only; stage 4 takes only its baseline.

## Staged

1. One batch per applicable stage in order; check full target and immutable snapshot digest before/after. Write/present `review-report-stage-<n>.md` per attempted/skipped stage (first unused suffix on repeats, preserve prior artifacts). Explicit continuation after completion starts next-stage preparation on current draft; reread full bytes, re-resolve scope, refresh evidence, reuse snapshot only on full match. Between-stage edits are expected. Pre-dispatch interruption pauses without consuming stage/verdict; resume only explicitly after checking revision.
2. Gate stage 1 on any Blocker, stage 2 on any Blocker or Major gap in following stated behavior/steps (design or verification objection alone isn't a comprehension gate; preserve severity). Show exact findings/report; offer drafting or closure with the objection open. After revision and explicit continuation, rerun gated stage; only changed allowed bytes count. Each raising lens must complete a recheck without its objection to clear it; otherwise carry it open. Failed coverage is separate, never clean. Retain the last stage-1 attempt allowing progression, its scope and both lens statuses.
3. Stage 4: verify that attempt's full snapshot digest and re-resolve recorded prefix/range. Equal allowed bytes → `skipped`, cite stage-1 report and both statuses, retaining gaps. Different → current exact prefix as snapshot, verified exact prior slice as sole `stage-1-baseline` evidence with provenance. Limit applies to both slices together. Missing/mismatched baseline or oversized payload → `not run`, incomplete, no fallback.
4. Stages 3/5: return the exact report for separate resolution. A required recheck after approved edits is not consent for the next stage. Mid-batch changes leave results stale/incomplete; restart only explicitly on newly verified bytes.

## Single-report modes

| Mode | Batch A | Batch B |
| --- | --- | --- |
| `consolidated` | Stages 1 + 2 | Stages 3 + 5 (max six jobs) |
| `spec` | Stages 1 + 2 | Stage 3 |
| `plan` | Stage 5 | None |

One frozen revision and report; no stage 4 or cross-batch findings/paraphrases. In interactive main OMP announce each batch, then dispatch without another prompt. Share wire snapshot for consolidated/spec Batch A. Elsewhere require isolated dispatch and exact-batch consent. Only the human may narrow input.

Verify full target and snapshot digest before/after each batch; advance only with match and usable uninterrupted results. Keep successful results and record other gaps. Validation failure, unavailable dispatch or unusable results → stop; affected/unstarted jobs `not run`. Interruption (including OMP `finished` with `Reviewer request aborted`) or decline → pause, retain prep/results, continue only explicitly on the same verified revision. Changed bytes → stop, report originals stale/incomplete and undispatched jobs `not run`; new revision requires explicit request.

Give exact report/snapshot paths; separate gaps from not-applicable work. A separate resolution request may name the exact report. Review authorizes neither edits nor implementation.

## Standalone terminal action

At end (including closure while incomplete), give one final response: actual state, exact written artifact locators, or say no report was written. No close/retain prompt, `propose`, dummy proposal or further tool call. A later explicit request is a new turn. Obey native plan rules; distinguish any required host modal from a review prompt.
