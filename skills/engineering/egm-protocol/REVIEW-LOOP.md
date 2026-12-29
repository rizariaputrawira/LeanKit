> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Review loop



## Configure

With first attempted report creation persist `Round limit: N` once in settings outside numbered rounds. N is the explicitly chosen positive integer maximum attempted round number, not a renewal on resume. Ask if missing or ambiguous on new runs.

- **New:** readable nonempty target; whole allowed prefix (default), exact heading outside fences or inclusive range. Default document lenses: `design`, `structure-style`, `style`; plan: `readiness`, `codebase`, `style`. Other built-ins, custom criteria and baselines per `REVIEWERS.md`. Resolve ambiguity before prep.
- **Resume:** reopen only the exact loop report. Verify ordered unique rounds, last attempted number, selectors, lenses, criteria, sources, clean streak and open IDs against history; never rediscover/substitute. Recorded `full file` means whole allowed prefix. Invalid/missing/ambiguous settings stop except the legacy case below. Changed scope/lenses require a new run. Exact report suffices for resume; multi-round finding resolution needs a specific round.
- **Legacy:** If verified history lacks only the limit, ask once for nonnegative additional attempts. N = last attempted + allowance; zero finishes. Append the agreed limit in a separate settings section outside past round bodies; stop if unwritable. Cancel pauses. Never repair malformed, conflicting or exceeded limits.
- **Reserved on intake/resume:** stop before prep for `change-acceptance` (use the small-change route for paired evidence only when requested), `alternatives`, `revision-check` or `revision-zoom-out`. Recommend staged draft review with exact target for preset alternatives/stage-1 comparison; `deep` for deep alternatives or selected-finding recheck (also exact prior report and IDs for recheck; OMP `/plan` first). Never switch workflows.

## Rounds

1. Opening/explicit continuation: freeze fresh immutable full snapshot, resolve scope within allowed prefix under `ARTIFACTS.md` and refresh permitted evidence. Missing/ambiguous/empty scope stops. Dispatch per `REVIEWERS.md`. Pre-dispatch interruption pauses without appending/consuming a round; preserve earlier reports, resume explicitly after full revision check.
2. First attempted pass creates `review-loop.md` with the limit and exact selectors, lenses, criteria and evidence sources. Append there as `## Round <last+1>` (start at 1), with protocol revision and per-lens statuses. Failed/unavailable is incomplete; record actual status. Present report locator/findings.
3. Link recurring IDs without rewriting entries. Recurring `applied` issue is open. Carry `contested`/`accepted risk` only on unchanged claim, scope and basis; else open new ID. Earlier open Blockers/Majors require explicit settlement with evidence; omission isn't resolution.
4. Use `RESOLUTION.md` inline. Check churn before offering/applying replacements; append decisions to current round. Clean = complete coverage and no open Blocker/Major across loop. Edits never clean an earlier round or certify new bytes. Incomplete/nonclean resets streak; Nits alone don't.
5. Before dispatch enforce the persisted bound and churn/cap checkpoint, including for required rechecks. Stop at the bound (report any pending recheck), two consecutive complete clean rounds or request. Optional rounds need explicit continuation within the bound.

## Continuation and churn

Compare exact proposals against earlier `applied` fixes on same text/claim. Withhold any undo from all choices (including apply-all and overlaps); show both IDs and exact edits, record conflict `open` with its exact edit, and carry it open.

| Condition | Choice |
| --- | --- |
| Neither cap nor churn | **Run another round** / **Finish with current results** |
| Round 5+ or outstanding undo | **Finish with current results** / **Run one more round** / **Return to drafting** (one checkpoint; show both reasons if applicable) |

Use one native `ask` or explicit chat; cancel, timeout or automatic default pauses. Finish retains open IDs, not accepted risk. One more authorizes only next scoped batch, not withheld edits; repeat checkpoint at next cap or persistent churn. Drafting stops dispatch and names exact draft/open IDs without starting a skill.

On resume derive cap/churn from verified history before offering choice. Cancelled dispatch consumes no round; resume itself is not a choice. Report exact loop/target paths; no commits, publication or implementation.
