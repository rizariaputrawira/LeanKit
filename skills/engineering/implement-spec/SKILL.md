---
name: implement-spec
description: Deliver a spec through its ticket graph.
disable-model-invocation: true
---

Human start by name only; otherwise recommend and stop. Prove the whole spec on one local **integration branch**, working from the ready **frontier** of its blocking **task graph**.

Use the configured tracker pointer or `<project>/docs/agents/issue-tracker.md`, never the remote. Missing/unreadable/conflicting config: name it and stop before tracker access or branching; offer human-started `setup-leankit` (`/skill:setup-leankit` in OMP).

Delegate hands-on work, including debugging, to fresh children with inherited chat off where supported, assigned-worktree write access and Git. Require explicit worktrees, not native isolation or backgrounding. Before branching, stop on missing capability or native main-only checks (incompatible with child red/green and serial landings). Recommend normal execution if the contract conflicts, or human-started `implement` per eligible ticket (`/skill:implement` in OMP), not edit-only workers. Verify host syntax.

Pass spec, ticket, notes and commit pointers. Prefer independent batches. OMP live `task`: shared `context` + `tasks[]` or flat calls; `solutionSpace` per task, one-element `steps` instead of `task` only when offered. Omit agent/model overrides and `isolated`. Use inline/automatic delivery; `wait` only when blocked and offered, else end turn. Never poll; `agent://<id>` for artifacts/truncation only. Elsewhere use host delivery.

**Dependencies:** Use host loader (OMP `skill://<name>`; aliases via `omp skill list --json`) or exposed installed entry, else exact human-supplied `SKILL.md` path. Verify LeanKit origin, name/model invocation and host exclusions; resolve assets beside entry. Never guess. Missing/inaccessible/ambiguous: name it, request install/locator and stop dependent step. Pass guard and locator to implementers.

## Steps

1. Read exact spec, ticket bodies and tracker edges. Require a nonempty acyclic graph, unique IDs and explicit resolved edges (or confirmed none). Unknown/conflicting edges stop; external blockers need verified tracker completion before dependent dispatch.
2. Optional exploration child: research code/docs and save shared Markdown notes outside the repo.
3. Verify delegation, checkout, Git, worktrees, tracker and check authority before branching. Load `tdd`; require explicit agreement on each public seam and what it catches/misses; exact prior approval counts.

   Agree mandatory ticket and combined checks before branching. Select proof read-only for targets and affected callers using relevant project instructions, tasks or manifests, toolchain pins or lockfiles, and CI working directories. Distinguish root orchestration with package selectors from package-local commands; don't infer a package manager from one filename or default to npm. Reuse supplied checks that cover the change and keep all required checks. Record checkout-relative directory, exact command with selectors, relevant runtime/service prerequisites (no secret values) and expected evidence. Resolve differences from repository evidence; ask one concrete question if a required check remains ambiguous. Don't install dependencies, start external services or change configuration to discover checks. Manual observation cannot substitute for mandatory automated proof or `tdd`.

   Require a clean index and tree; only identified Local Markdown tracker artifacts may remain unstaged and must stay out of commits. Require authorization for scoped commits and a fresh non-default branch at an exact base. Run `git switch -c <integration-branch> <base-commit>` in integration; verify root/branch/HEAD. Never reuse/reset branches.
4. Before dispatch, reread ticket scope/blockers and verify eligibility, integration root/branch/expected tip and cleanliness. Stop on drift. Use a fresh temp worktree parent outside integration, unique Git-safe run/ticket IDs and that tip:

   ```sh
   git worktree add -b leankit/implement/<run-id>/<ticket-id> <worktree-path> <integration-tip>
   ```

   Brief implementers with absolute worktree/root, branch/start commit, spec/ticket pointers, agreed check context (including checkout-relative directories and selectors), agreed seam and catches/misses, and loading guard. Resolve Local Markdown in integration; pass absolute read-only paths, including uncommitted files. Share graph/integration pointers in OMP `context` or dispatch serially.

   Before edits, verify assigned root/branch/HEAD (`rev-parse --show-toplevel`, `branch --show-current`, `rev-parse HEAD`) and check prerequisites in that worktree; stop on mismatch or unavailable prerequisite. OMP children start in parent cwd; use absolute file-tool paths, `cd <absolute-directory> && ...` for shell (resolve each check directory under the assigned worktree), and `git -C <worktree>` for Git. Load `tdd`; missing/changed seams need agreement before tests. Run final checks from those absolute directories at the exact ticket tip, with no uncommitted task changes. Return worktree, commits, proved tip, and each check's actual directory, command, result and evidence of intended coverage. If creation/access fails, leave unlanded; never substitute the integration checkout or borrow its proof.

5. Verify scope, assigned branch/range from start, proved tip and check evidence against the agreed context. A nonzero final result fails; wrong checkout or target, zero matching tests, skipped required cases and unavailable prerequisites are unverified even on exit zero. A silent static check can pass if its invocation establishes scope; intentional TDD red is not final proof.

   Land serially via fresh merger with both absolute paths, using `git -C` for Git. Recheck step 4 gates. If integration advanced, merge its tip in the ticket worktree and rerun affected checks and any whose proof cannot be shown to still cover the merged state; record proof and the exact reconciled tip under the same rule. Reconfirm eligibility, both checkout states and the proved branch tip before `git -C <integration> merge --ff-only <ticket-branch>`. Verify landed tip before recording. Drift, access denial, conflict, failed/skipped mandatory checks, incomplete proof or failed landing: stop, name the exact blocker and next action, preserve branch/worktree and keep dependents blocked. Remove worktree only after verified landing.
6. Track landed commits and recompute frontier after each landing. Internal blockers require verified integration commits, not worker return or tracker closure. Dispatch via step 4; report blockers if the frontier empties early.
7. After all land, revalidate prerequisites and run the agreed combined checks from their corresponding absolute directories in the integration checkout at the exact landed tip. Record that tip and actual directory, command, result and coverage for each check; apply step 5's proof rule. No child result substitutes for combined proof. Once proof passes, load `code-review` with original base and exact spec path/body. Identify `implement-spec` integration; require separate Standards and Spec reviewers regardless of size. Confirmed in-scope fixes use fresh worktrees and the same eligibility, landing and proof gates; refresh combined checks and affected axes. Pause on recurring blockers; agree scope and check changes before proceeding. Failed/skipped mandatory checks, incomplete proof or incomplete review block completion; preserve evidence.
8. Report local branch/tip, proof and pending actions. Separately verify permission and destination for each push, draft creation/update, comment, ready or closure; tracker convention and commit authority grant none. Share audience-safe content only. Authorized draft after first verified landing when ahead of target: load `pr` for body; include closing references only if authorized. Complete proof/review before ready or closure; never close instead of a withheld PR. On partial remote success, read back exact state, report completed/pending actions and stop until reconciled.
