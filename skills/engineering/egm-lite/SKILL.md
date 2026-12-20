---
name: egm-lite
description: Deliver one small change with explicit gates.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Small-change checklist

Human start only: otherwise recommend `egm-lite` and stop.

Load `egm-protocol` via host loader/installed path (OMP: `skill://egm-protocol`, collision alias from `omp skill list --json`); use human-supplied exact installed `SKILL.md` only if neither is exposed. Verify leankit origin, name, model-invoked metadata and host exclusions; resolve assets beside the file. If missing/inaccessible/ambiguous, name it and request installation or locator; stop the dependent step. Follow its artifact, review and resolution rules; use the same loader contract for `tdd`.

## Critique and checklist

Ask for the change if missing; inspect targets/callers/tests/contracts, challenge assumptions, scope, risks and alternatives. Ask only scope-settling questions. Too large for one checklist → explain and offer a human-started design workflow. No production edits.

Select proof read-only for targets and affected callers from relevant project instructions, tasks or manifests, toolchain pins or lockfiles, and CI working directories. Distinguish package-local commands from root commands with selectors; don't infer the package manager from one filename or default to npm. Reuse covering supplied checks and keep required checks. Resolve differences from repository evidence; ask one concrete question if a required check remains ambiguous. No installs, external service starts or configuration changes to discover checks.
Write `lite-checklist.md` under artifact rules: settled scope, acceptance criteria, scoped proof, assumptions/unknowns, exact creates/edits/deletions. For each check include checkout-relative directory, exact command with selectors, relevant prerequisites (no secret values) and expected evidence. If no automated check exists, give the reason and, where feasible, a repeatable alternative inspection and expected observation; it can't replace a mandatory automated check. Surface unresolved decisions. Record/present exact path and full SHA-256 with `review checklist`, `revise`, `proceed`; use native `ask` or chat. Explicit reply or non-timed-out submission counts; cancellation/timeout stays here.

## Optional checklist review

Only on `review checklist`: freeze full checklist; send `readiness` on its allowed prefix per `ARTIFACTS.md` and `REVIEWERS.md`. Pre-dispatch interruption pauses; explicitly resume after revision check or choose another action. Otherwise report actual status, findings and exact paths; wait. Revise only on request.

## Execution

Require explicit `proceed` and settled scope. Before native submission match exact candidate bytes to full checklist digest presented for `proceed`; missing/mismatch → stop and present current checklist for new decision. OMP `/plan`: use `ARTIFACTS.md` Plan Review bridge, native `propose <slug>` and successful approval. Else require writable mode or verified native transition; without it return checklist locator and stop.

Once writable, freeze before edits; repeat digest gate on candidate and copy before baselines. Record starting Git revision if available; store exact initial bytes or absence for every target (staged/unstaged/untracked; distinguish empty/absent) in allowed run storage without staging. Stop if coverage incomplete.

Execute only approved targets/scoped checks; for requested test-first work load `tdd` as above (OMP: `skill://tdd`). A needed change to a check stops execution pending a revised checklist and renewed decision; don't run an unapproved command instead. Preserve unrelated work including staged/untracked.
Report actual directory, command, result and evidence of selected coverage, or expected and actual inspection results. A nonzero final result fails; wrong target, zero matching tests, skipped required cases and unavailable prerequisites remain unverified even on exit zero. Silent static checks can pass with scope established by invocation; intentional TDD red is not final proof. Name the exact blocker and next action for gaps; don't claim verified completion without proof. No commit, push or ticket closure. Offer `review changes` and stop.

## Optional change review

Only on `review changes`: require frozen checklist and complete, permitted before/after pairs. Any missing or unsafe/inexact state, or OMP >8 targets (16 evidence items) → incomplete, no subset or dispatch. Copy both sides at review time; send `change-acceptance` per `REVIEWERS.md` with only checklist allowed prefix and two items per target: `before <relative-path> [present|empty|absent]` and `after <relative-path> [present|empty|absent]` with actual state. Nonempty: exact safe text; empty: `File present (0 bytes)`; absent: `File absent`. Baseline edits aren't task changes.

Pre-dispatch interruption pauses without verdict; resume explicitly after rechecking revision and evidence. Otherwise write `Resolution: review only`, even if incomplete; no follow-up edits authorized.

Diff bug hunt → native OMP `/review` or host equivalent; fixed-point Standards/Spec audit → human-started `code-review` via host command. Neither is automatic.
