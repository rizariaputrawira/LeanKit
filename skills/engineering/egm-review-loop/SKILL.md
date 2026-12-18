---
name: egm-review-loop
description: Run a bounded draft review loop.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Review loop

Human start only: otherwise recommend `egm-review-loop` and stop.

Load `egm-protocol` via host loader/installed path (OMP: `skill://egm-protocol`, collision alias from `omp skill list --json`); use a human-supplied exact installed `SKILL.md` path only if neither is exposed. Verify leankit origin, name, model-invoked metadata and host exclusions; resolve assets relative to that file. If missing/inaccessible/ambiguous, name it and request installation or intended locator; stop the dependent step. Follow its artifact, reviewer, resolution, report and consent contracts.

## Configure

- **New:** readable nonempty target; whole allowed prefix (default), exact heading outside fences or inclusive range. Default document lenses: `design`, `structure-style`, `style`; plan: `readiness`, `codebase`, `style`. Other built-ins, custom criteria and baselines per `REVIEWERS.md`. Resolve ambiguity before prep.
- **Resume:** exact loop report; recover target, selectors, lenses and sources, never rediscover/substitute. Recorded `full file` means whole allowed prefix. Invalid/missing/ambiguous config stops; changed scope/lenses require new run.
- **Reserved on intake/resume:** stop before prep for `change-acceptance` (recommend `egm-lite` for paired evidence), `alternatives`, `revision-check` or `revision-zoom-out`. Recommend human-started staged `egm-review` with exact target for preset alternatives/stage-1 comparison; `deep` for deep alternatives or selected-finding recheck (also exact prior report and IDs for recheck; OMP `/plan` first). Never switch workflows.

## Rounds

1. Opening/explicit continuation: freeze fresh immutable full snapshot, resolve scope within allowed prefix under `ARTIFACTS.md` and refresh permitted evidence. Missing/ambiguous/empty scope stops. Dispatch per `REVIEWERS.md`. Pre-dispatch interruption pauses without appending/consuming a round; preserve earlier reports, resume explicitly after full revision check.
2. First attempted/completed pass creates `review-loop.md` with exact selectors, lenses, criteria, evidence sources. Append only there, next unique `## Round N`, with protocol revision metadata and per-lens statuses. Failed/unavailable batch is incomplete, never clean; record actual dispatch status. Present report locator/findings.
3. Link recurring IDs without rewriting entries. Recurring `applied` issue is open. Carry `contested`/`accepted risk` only on unchanged claim, scope and basis; else open new ID. Earlier open Blockers/Majors require explicit settlement with evidence; omission isn't resolution.
4. This phase uses `RESOLUTION.md`, not `egm-resolve`. Check churn before offering/applying replacements; append decisions to current round. Clean = complete coverage and no open Blocker/Major across loop. Edits never clean an earlier round or certify new bytes. Incomplete/nonclean resets streak; Nits alone don't.
5. Stop after two consecutive complete clean rounds or on human request; otherwise require continuation choice.

## Continuation and churn

Compare exact proposals against earlier `applied` fixes on same text/claim. Withhold any undo from all choices (including apply-all and overlaps); show both IDs and exact edits, record conflict `open` with its exact edit, and carry it open.

| Condition | Choice |
| --- | --- |
| Neither cap nor churn | **Run another round** / **Finish with current results** |
| Round 5+ or outstanding undo | **Finish with current results** / **Run one more round** / **Return to drafting** (one checkpoint; show both reasons if applicable) |

Use one native `ask` or explicit chat; cancel, timeout or automatic default pauses. Finish retains open IDs, not accepted risk. One more authorizes only next scoped batch, not withheld edits; repeat checkpoint at next cap or persistent churn. Drafting stops dispatch and names exact draft/open IDs without starting a skill.

Resume recovers last attempted round, clean streak and open IDs; derive cap and compare outstanding exact proposals against `applied` entries before offering choice. Cancelled dispatch consumes no round; resume itself is not a choice. Report exact loop/target paths; never commit, publish or implement from review.
