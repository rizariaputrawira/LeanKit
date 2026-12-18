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
3. Verify delegation, checkout, Git, worktrees, tracker and check authority before branching. Load `tdd`; agree mandatory ticket and combined checks. Require explicit agreement on each public seam and what it catches/misses; exact prior approval counts. Require a clean index and tree; only identified Local Markdown tracker artifacts may remain unstaged and must stay out of commits. Require authorization for scoped commits and a fresh non-default branch at an exact base. Run `git switch -c <integration-branch> <base-commit>` in integration; verify root/branch/HEAD. Never reuse/reset branches.
4. Before dispatch, reread ticket scope/blockers and verify eligibility, integration root/branch/expected tip and cleanliness. Stop on drift. Use a fresh temp worktree parent outside integration, unique Git-safe run/ticket IDs and that tip:

   ```sh
   git worktree add -b leankit/implement/<run-id>/<ticket-id> <worktree-path> <integration-tip>
   ```

   Brief implementers with absolute worktree/root, branch/start commit, spec/ticket pointers, checks, agreed seam and catches/misses, and loading guard. Resolve Local Markdown in integration; pass absolute read-only paths, including uncommitted files. Share graph/integration pointers in OMP `context` or dispatch serially.

   Before edits, verify assigned root/branch/HEAD (`rev-parse --show-toplevel`, `branch --show-current`, `rev-parse HEAD`); stop on mismatch. OMP children start in parent cwd; use absolute file-tool paths, `cd <worktree> && ...` for shell/tests and `git -C <worktree>` for Git. Load `tdd`; missing/changed seams need agreement before tests. Return worktree, commits, proved tip and checks. If creation/access fails, leave unlanded; never substitute integration.

5. Verify scope, assigned branch/range from start, proved tip and checks. Land serially via fresh merger with both absolute paths, using `git -C` throughout. Recheck step 4 gates. If integration advanced, merge its tip in the ticket worktree and rerun/record affected checks on that exact commit. Reconfirm eligibility, both checkout states and the proved branch tip before `git -C <integration> merge --ff-only <ticket-branch>`. Verify landed tip before recording. Drift, access denial, conflict, failed/skipped mandatory checks, incomplete proof or failed landing: stop, preserve branch/worktree, keep dependents blocked. Remove worktree only after verified landing.
6. Track landed commits and recompute frontier after each landing. Internal blockers require verified integration commits, not worker return or tracker closure. Dispatch via step 4; report blockers if the frontier empties early.
7. After all land, run combined checks on exact tip; load `code-review` with original base and exact spec path/body. Identify `implement-spec` integration; require separate Standards and Spec reviewers regardless of size. Confirmed in-scope fixes use fresh worktrees and the same eligibility, landing and proof gates; refresh combined checks and affected axes. Pause on recurring blockers; agree scope changes. Failed/skipped mandatory checks or incomplete review block completion; preserve evidence.
8. Report local branch/tip, proof and pending actions. Separately verify permission and destination for each push, draft creation/update, comment, ready or closure; tracker convention and commit authority grant none. Share audience-safe content only. Authorized draft after first verified landing when ahead of target: load `pr` for body; include closing references only if authorized. Complete proof/review before ready or closure; never close instead of a withheld PR. On partial remote success, read back exact state, report completed/pending actions and stop until reconciled.
