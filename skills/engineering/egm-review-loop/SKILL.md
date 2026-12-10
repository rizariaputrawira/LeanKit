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

For a new loop, require a readable, nonempty target and choose `full file` (default), an exact heading outside code fences, or an explicit inclusive line range. Default to `design` and `structure-style` for document scope and `readiness` and `codebase` for plan scope. Accept other built-in lenses, custom Markdown criteria and explicit baseline files under `REVIEWERS.md`, except `alternatives` and `revision-check`, which are reserved for explicit deep review. Resolve ambiguity with the human before preparing a batch.

To resume, require the exact loop report locator. Recover the recorded target, scope selectors, configured lenses and evidence sources from that report; never rediscover a previous run or silently replace its configuration. Stop on ambiguous, invalid, or missing recorded configuration. Start a new run for a different scope or lens selection.

If a new or resumed selection includes either reserved lens, stop before preparing or dispatching the batch. For a deep review or selected-finding recheck, recommend that the human start `egm-review` in `deep` mode with the exact target and, for a recheck, the prior report and selected finding IDs. In OMP direct the human to native `/plan` first. Do not switch workflows automatically.

## Rounds

1. For the opening round and each explicitly continued round, resolve the selected scope anew against the current full target, freeze a new immutable snapshot, and refresh evidence. If scope is missing, ambiguous or empty, stop before dispatch. Use the `REVIEWERS.md` host dispatch policy. An interruption before dispatch pauses without appending or consuming a round; preserve earlier reports. Resume only on explicit instruction after rechecking the prepared revision.
2. For the first completed or attempted pass, create `review-loop.md`; append subsequent rounds only to the resumed loop report. Use the next unique `## Round N` and the revision metadata and per-lens statuses in `ARTIFACTS.md`. An unavailable or failed requested batch is recorded as incomplete with the actual dispatch status; it cannot add a clean round. Present the report locator and findings.
3. Link a repeated finding to its earlier ID without rewriting either entry. An `applied` issue that reappears is open. Carry `contested` or `accepted risk` as settled only if the claim, affected scope and supporting basis still apply unchanged; otherwise open the new ID. Keep earlier open Blockers and Majors open unless explicitly settled with evidence. Omission by a later reviewer is not evidence of resolution.
4. Resolve the current round using `RESOLUTION.md` in this phase, not the user-only `egm-resolve` skill. Append decisions under that round. A round is clean only if coverage is complete and no Blocker or Major remains open across the loop. An edit does not turn the earlier round clean or certify the new bytes. Incomplete and nonclean rounds reset the consecutive clean count; Nits alone do not.
5. Continue only on explicit instruction. Stop at two successive clean rounds, on human request, after five rounds, or when a fix would undo an earlier agreed fix. At the cap or on churn, list open issues and return the decision to the human.

Report the exact loop and target paths. Never commit, publish, or implement as a consequence of review.
