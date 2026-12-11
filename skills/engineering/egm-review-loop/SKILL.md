---
name: egm-review-loop
description: Run a bounded, human-directed review loop over a document or section.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Review loop

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Follow its artifact, reviewer, resolution, report and consent contracts throughout.

## Configure

For a new loop, require a readable, nonempty target and choose `full file` (default), an exact heading outside code fences, or an explicit inclusive line range. Default to `design`, `structure-style`, and `style` for document scope and `readiness`, `codebase`, and `style` for plan scope. Accept other built-in lenses, custom Markdown criteria and explicit baseline files under `REVIEWERS.md`, subject to the reserved-lens guard below. Resolve ambiguity with the human before preparing a batch.

To resume, require the exact loop report locator. Recover the recorded target, scope selectors, configured lenses and evidence sources from that report; never rediscover a previous run or silently replace its configuration. Stop on ambiguous, invalid, or missing recorded configuration. Start a new run for a different scope or lens selection.

If a new or resumed selection includes `alternatives`, `revision-check`, or `revision-zoom-out`, stop before preparing or dispatching the batch. For preset `alternatives` or stage-1 baseline comparison, recommend that the human start staged `egm-review` with the exact target. For deep alternatives or a selected-finding recheck, recommend `egm-review` in `deep` mode with the exact target and, for a recheck, the prior report and selected finding IDs. For deep in OMP, direct the human to native `/plan` first. Do not switch workflows automatically.

## Rounds

1. For the opening round and each explicitly continued round, resolve the selected scope anew against the current full target, freeze a new immutable snapshot, and refresh evidence. If scope is missing, ambiguous or empty, stop before dispatch. Use the `REVIEWERS.md` host dispatch policy. An interruption before dispatch pauses without appending or consuming a round; preserve earlier reports. Resume only on explicit instruction after rechecking the prepared revision.
2. For the first completed or attempted pass, create `review-loop.md` and record the exact configured selectors, lenses, criteria and evidence sources. Append subsequent rounds only to that loop report. Use the next unique `## Round N` and the revision metadata and per-lens statuses in `ARTIFACTS.md`. An unavailable or failed requested batch is recorded as incomplete with the actual dispatch status; it cannot add a clean round. Present the report locator and findings.
3. Link a repeated finding to its earlier ID without rewriting either entry. An `applied` issue that reappears is open. Carry `contested` or `accepted risk` as settled only if the claim, affected scope and supporting basis still apply unchanged; otherwise open the new ID. Keep earlier open Blockers and Majors open unless explicitly settled with evidence. Omission by a later reviewer is not evidence of resolution.
4. Resolve the current round using `RESOLUTION.md` in this phase, not the user-only `egm-resolve` skill. Check for churn before offering or applying replacements. Append decisions under the current round. A round is clean only if coverage is complete and no Blocker or Major remains open across the loop. An edit does not turn the earlier round clean or certify the new bytes. Incomplete and nonclean rounds reset the consecutive clean count; Nits alone do not.
5. Stop after two consecutive complete clean rounds or on human request. Otherwise use the continuation decision below before preparing or dispatching a new round.

## Continuation and churn

Compare each proposed exact replacement against earlier `applied` decisions on the same text or claim. When it would undo an agreed fix, withhold it from all edit choices, including apply-all and overlapping replacements. Show both finding IDs and exact edits, and record the conflicting proposal as `open` with its exact edit. It stays open if the loop continues.

| Condition | Decision to offer |
| --- | --- |
| Neither cap nor churn | **Run another round** or **Finish with current results** |
| Round 5 or later, or an outstanding undo of an agreed fix | One checkpoint: **Finish with current results**, **Run one more round**, or **Return to drafting**. If both reasons apply, show both in the same checkpoint. |

Use one interactive `ask` choice when available, otherwise explicit chat. Never default to dispatch. Cancellation, timeout or an automatic default leaves the loop paused. **Finish with current results** leaves open IDs open, not accepted risk. **Run one more round** authorizes only the next scoped batch and does not authorize a withheld replacement. Apply the checkpoint again at the next cap or if churn remains. **Return to drafting** stops dispatch and names the exact draft and open IDs without starting another skill.

On resume from an exact report, recover the last recorded attempted round, clean streak and open IDs. Derive the cap from that round and check outstanding exact proposals against earlier `applied` entries for churn before offering continuation. A cancelled dispatch consumes no round. Starting a resume is not a continuation or checkpoint choice.

Report the exact loop and target paths. Never commit, publish, or implement as a consequence of review.
