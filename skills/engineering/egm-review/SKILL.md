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

Find level-two `Implementation Plan`, `Detailed Implementation Plan`, `Work Breakdown`, `Implementation Steps`, or `Implementation and verification` headings outside code fences. A unique candidate starts the plan scope, ending before the next level-two heading or at EOF. The spec scope is `lines 1-M` before that start. If multiple candidates exist, stop before dispatch and ask for an exact heading or explicit line range; never pick one implicitly. Without a plan heading, plan-only mode stops, staged and consolidated mark both plan lenses not applicable, and spec checks use the full draft. When a selected section is empty, record its lenses as not applicable without sending them.

For `deep`, apply these heading and selector rules within the allowed prefix defined by `DEEP-REVIEW.md`. Then run only that companion's standalone route. It reports against the supplied bytes without editing the draft. Use the standalone terminal action below.

Prepare the immutable target snapshot and per-lens inputs, then dispatch each requested batch under `egm-protocol`'s `REVIEWERS.md` host policy. An interruption before dispatch pauses without consuming a stage or writing a verdict. Resume only on explicit instruction after rechecking the prepared revision.

## Pipeline

| Stage | Scope | Fresh lenses |
| --- | --- | --- |
| 1 | Full draft | `zoom-out` |
| 2 | Full draft | `comprehension` |
| 3 | Spec | `design` and `structure-style` in parallel |
| 4 | Full draft, only if changed since stage 1 | `zoom-out` |
| 5 | Implementation plan | `readiness` and `codebase` in parallel |

- `staged`: run stages in order. Write and present `review-report-stage-<n>.md` after each stage. Wait for explicit continuation, then reread the current full target, re-resolve the headings/scopes, and refresh evidence before presenting the exact next scopes and evidence for dispatch. Reuse the snapshot only if the preceding target bytes are unchanged. At stage 4 compare against the actual stage 1 snapshot, not the preceding stage. If unchanged, mark stage 4 `skipped` and point to stage 1's report and actual status, including any failure. Cancellation does not consume a stage. Preserve all earlier reports and snapshots.
- `consolidated`: run stages 1, 2, 3 and applicable stage 5 lenses as one independent batch. Write one `review-report.md` with `Scope: per lens` if scopes differ.
- `spec`: run stages 1, 2 and 3 without intermediate pauses and write `review-report.md`; do not run implementation checks.
- `plan`: run stage 5 only and write `review-report.md`. Exclude any `## Resume execution` section from both lens inputs, including evidence.

Follow the shared retry, report, and incomplete-coverage rules. Preserve comprehension's paraphrase even without findings. Give the exact report and reviewed snapshot paths and distinguish not-applicable from failed lenses. Do not edit the target. Offer the human the named next action: start `egm-resolve` with the exact report path. Give a command only if verified for the current host; in OMP, offer `/skill:egm-resolve <report-path>` when verified. Never invoke a user-only phase yourself. A report does not approve or execute a plan.

## Standalone terminal action

When the standalone review ends, including when the human closes an incomplete review, give one final response with the actual completion state and the exact locators of artifacts written. If no report was written, say so. Do not ask to retain, close, or keep the review closed. Do not call `propose` or initiate any further tool call. A later explicit user request is a new turn. Obey native plan-mode rules; if the host still requires a modal after the skill ends, distinguish that host requirement from a review prompt. Do not submit a dummy proposal.
