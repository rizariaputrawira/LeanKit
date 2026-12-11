---
name: egm-review
description: Review a design draft through fresh, independent Goldfish lenses.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Review

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

For a requested `deep` run in writable OMP, give the human `/plan` and `/skill:egm-review <exact-draft> deep` with the actual pointer and any supplied recheck selectors. If the pointer is missing, ask for it. Stop before loading dependencies or preparing a review.

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol` and follow its instructions. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed path supplied by the human. Verify the file's `name` and model-invoked status from metadata, and honor known host disablement or exclusion. Resolve companions relative to that installed `SKILL.md`. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible, or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Follow its artifact, reviewer, report and consent contracts throughout.

## Intake and scope

Require an explicit readable, nonempty draft path. Ask if missing or ambiguous; never select a previous draft by existence. Accept exactly one mode: `staged` (default), `consolidated`, `spec`, `plan`, or `deep`.

For `deep` require active native `/plan` in OMP. Open `DEEP-REVIEW.md` relative to the selected installed `egm-protocol/SKILL.md`; stop if missing or unreadable, without downgrading.

For presets, freeze the full bytes and resolve the allowed prefix under **Immutable snapshot and scope** in the installed `ARTIFACTS.md`. Stop without dispatch if the prefix is empty or whitespace-only. Exclude the private suffix from all job snapshots and evidence, including linked or baseline copies. Do not follow links from the suffix. Keep the full immutable copy and digest for lineage and staleness. For `deep`, use the companion's allowed prefix and apply the following heading rules within it.

Find level-two `Implementation Plan`, `Detailed Implementation Plan`, `Work Breakdown`, `Implementation Steps`, or `Implementation and verification` headings outside code fences. A unique candidate starts the plan scope, ending before the next level-two heading or at the end of the prefix. The spec scope precedes that start. If multiple candidates exist, stop before dispatch and ask for an exact heading or explicit line range within the prefix. Without a plan heading, plan-only mode stops; otherwise use the allowed prefix for spec. For presets, an absent or empty plan makes all three stage-5 lenses `not applicable`. Mark any selected scope with an empty body `not applicable` without dispatching its jobs.

For `deep`, run only the companion's standalone route, then follow the terminal action below.

## Preset jobs

| Stage | Scope | Fresh lenses |
| --- | --- | --- |
| 1 | Allowed prefix | `zoom-out`, `alternatives` |
| 2 | Allowed prefix | `comprehension` |
| 3 | Spec | `design`, `structure-style`, `style` |
| 4 | Allowed prefix, compared with stage 1 | `revision-zoom-out` |
| 5 | Implementation plan | `readiness`, `codebase`, `style` |

Use job IDs `s<N>-<lens>`. The Elephant dispatches lenses directly under the installed `REVIEWERS.md` and synthesizes the report. Record exact scope and status per job under the existing report and finding ID contract.

- Stage 2 gets the exact whole allowed prefix under label `snapshot`, with no evidence. Preserve its paraphrase even without findings.
- Use **Inspect local sources per claim** in `REVIEWERS.md` for existing-repository constraints or reuse relevant to stage 1 and for current repository claims in the stage-5 plan. Give stage-5 evidence only to `codebase`. Follow the subsection's no-claim, missing-evidence and partial-coverage rules. `style` takes text only; stage 4 takes only the baseline described below.

## Staged

1. Run one batch per applicable stage in order. Verify the full target and snapshot against the digest before and after dispatch. Write and present `review-report-stage-<n>.md` for each attempted or skipped stage. Use the first unused report suffix for repeats, preserving prior reports and snapshots. Explicit continuation from a completed stage starts preparation for the next stage on the current draft. Reread the full target, re-resolve scopes and refresh evidence; reuse the last snapshot only if full bytes match. Between-stage edits are expected, not stale preparation. If interrupted before dispatch, pause without consuming a stage or writing a verdict. Resume that paused preparation only explicitly and after checking its revision.
2. Gate stage 1 on any Blocker and stage 2 on any Blocker or Major gap in following the stated behavior or steps. Keep all findings at their reported severity; a design or verification objection alone is not a comprehension gate. For a gated stage, show the exact findings and report and offer return to drafting or close with the objection open. If the human revises and explicitly continues this active run, rerun the gated stage before advancing. Compare the allowed bytes, not full hashes: identical allowed bytes cannot lift the gate. A prior objection cannot clear until every lens that raised it completes a recheck on the new allowed bytes without the objection; carry it open when that lens did not complete. Record failed coverage separately, never as a clean gate. For stage 4, retain the last stage-1 attempt that allowed progression, its allowed scope, and both actual lens statuses.
3. At stage 4, verify that attempt's immutable full snapshot against its recorded digest and re-resolve its recorded allowed prefix and range. Compare its exact allowed bytes with the current allowed bytes. If equal, record `skipped` and cite the stage-1 report and both actual statuses, retaining any coverage gap. If different, copy the verified stage-1 slice as the sole `stage-1-baseline` evidence under `REVIEWERS.md`, preserving original provenance. Send the current allowed prefix as the snapshot. Apply dispatch limits to the complete comparison payload with both exact slices. A missing or mismatched baseline or a comparison payload that does not fit means `not run` and incomplete coverage. Keep both slices exact and use no fallback lens.
4. For stages 3 and 5, offer optional human-started `egm-resolve` with the exact stage report. Standalone review does not edit the target, including in `/plan`. If a target moves during a batch, preserve its results as stale and incomplete for the original bytes; require explicit continuation on a freshly verified revision, and never use stale stage-1 output to clear a gate.

## Single-report modes

| Mode | Batch A | Batch B |
| --- | --- | --- |
| `consolidated` | Stages 1 + 2 | Stages 3 + 5 (at most six jobs) |
| `spec` | Stages 1 + 2 | Stage 3 |
| `plan` | Stage 5 | None |

Use one frozen revision and one `review-report.md`. There is no stage-4 comparison or transfer of findings or paraphrases between batches. In OMP, starting the mode authorizes its prepared batches: give a nonblocking notice per batch, without an intermediate dispatch prompt. For consolidated and spec Batch A, use the shared snapshot wire preparation in `REVIEWERS.md`. Other hosts require verified restricted dispatch and explicit consent for each exact batch. Respect the shared limits; only the human may choose to narrow an input.

Verify the full current target and immutable snapshot against the recorded digest before and after each batch. Advance only with a matching digest and usable, uninterrupted results; an OMP `finished` batch with a `Reviewer request aborted` lens is an interruption. Preserve successful results if other reviewers fail; record their gaps. On validation failure, unavailable dispatch, or unusable results, end progression and mark affected and unstarted jobs `not run`. On interruption or decline, pause, retain preparation and completed outputs, and wait for explicit continuation on the same verified revision. If bytes changed, stop later dispatch and write the original results as stale and incomplete, with undispatched jobs `not run`. Do not start a new revision without an explicit request.

Give the exact report and reviewed snapshot paths and distinguish gaps from not-applicable work. Offer optional `egm-resolve` for document reports with the exact path; in OMP give `/skill:egm-resolve <report-path>` when verified. The human starts that phase. A report does not authorize edits or approve implementation.

## Standalone terminal action

When the standalone review ends, including when the human closes an incomplete review, give one final response with the actual completion state and the exact locators of artifacts written. If no report was written, say so. Do not ask to retain, close, or keep the review closed. Do not call `propose` or initiate any further tool call. A later explicit user request is a new turn. Obey native plan-mode rules; if the host still requires a modal after the skill ends, distinguish that host requirement from a review prompt. Do not submit a dummy proposal.
