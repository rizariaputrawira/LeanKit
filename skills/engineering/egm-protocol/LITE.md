> Modified for myKit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Small-change checklist



## Critique and checklist

Ask if change is missing; inspect targets/callers/tests/contracts and settle scope, assumptions, risk and alternatives. Too large → recommend a design request. No production edits.

Select proof read-only for targets and affected callers from relevant project instructions, tasks or manifests, toolchain pins or lockfiles, and CI working directories. Distinguish package-local commands from root commands with selectors; don't infer the package manager from one filename or default to npm. Reuse covering supplied checks and keep required checks. Resolve differences from repository evidence; ask one concrete question if a required check remains ambiguous. No installs, external service starts or configuration changes to discover checks.
Create one canonical checklist: in OMP `/plan`, `local://egm-<topic>-plan.md` using the [first free run prefix](./ARTIFACTS.md#intake-and-storage); otherwise `lite-checklist.md`. Use it for drafting, review, `proceed` and native submission. Include scope, acceptance, proof, assumptions/unknowns and exact creates/edits/deletions. For each check record checkout-relative directory, exact invocation/selectors, prerequisites (no secrets) and expected evidence. If automation is absent, explain and give repeatable inspection with expected observation where feasible; never substitute for mandatory automation. Surface unresolved decisions. Apply [the review gate](./ARTIFACTS.md#review-gate) before offering `proceed`. Present exact path and full SHA-256 with `review checklist`, `revise`, `proceed`; explicit choice via native `ask` or chat, cancel/timeout stays here.

## Optional checklist review

Only on `review checklist`: freeze full checklist; send `readiness` on its allowed prefix per `ARTIFACTS.md` and `REVIEWERS.md`. Pre-dispatch interruption pauses; explicitly resume after revision check or choose another action. Otherwise report actual status, findings and exact paths; wait. Revise only on request.

## Execution

Require explicit `proceed` and settled scope. Before native submission match exact candidate bytes to full checklist digest presented for `proceed`; missing/mismatch → stop and present current checklist for new decision. OMP `/plan`: use `ARTIFACTS.md` Plan Review bridge, native `propose <slug>` and successful approval. Else require writable mode or verified native transition; without it return checklist locator and stop.

Once writable, freeze before edits; repeat digest gate on candidate and copy before baselines. Record starting Git revision if available; store exact initial bytes or absence for every target (staged/unstaged/untracked; distinguish empty/absent) in allowed run storage without staging. Stop if coverage incomplete.

Execute only approved targets/scoped checks; for requested test-first work load `tdd` under the entry's external dependency contract. A needed change to a check stops execution pending a revised checklist and renewed decision. Preserve unrelated work including staged/untracked.
Report actual directory, command, result and evidence of selected coverage, or expected and actual inspection results. A nonzero final result fails; wrong target, zero matching tests, skipped required cases and unavailable prerequisites remain unverified even on exit zero. Silent static checks can pass with scope established by invocation; intentional TDD red is not final proof. Name the exact blocker and next action for gaps; don't claim verified completion without proof. No commit, push or ticket closure. Offer `review changes` and stop.

## Optional change review

Only on `review changes`: require frozen checklist and complete, permitted before/after pairs. Any missing or unsafe/inexact state, or OMP >8 targets (16 evidence items) → incomplete, no subset or dispatch. Copy both sides at review time; send `change-acceptance` per `REVIEWERS.md` with only checklist allowed prefix and two items per target: `before <relative-path> [present|empty|absent]` and `after <relative-path> [present|empty|absent]` with actual state. Nonempty: exact safe text; empty: `File present (0 bytes)`; absent: `File absent`. Baseline edits aren't task changes.

Pre-dispatch interruption pauses without verdict; resume explicitly after rechecking revision and evidence. Otherwise write `Resolution: review only`, even if incomplete; no follow-up edits authorized.

Diff bug hunt → native OMP `/review` or host equivalent; fixed-point Standards/Spec audit → human-started `code-review` via host command. Neither is automatic.
