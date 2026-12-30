---
name: implement-spec
description: Deliver a spec through its ticket graph.
disable-model-invocation: true
---

Human start by name only; otherwise recommend and stop. Prove the whole spec on one local **integration branch**, working from the ready **frontier** of its blocking **task graph**.

Use the configured tracker pointer or `<project>/docs/agents/issue-tracker.md`, never the remote. Missing/unreadable/conflicting config: name it and stop before tracker access or branching; offer human-started `setup-mykit` (`/skill:setup-mykit` in OMP).

Delegate hands-on work, including debugging, to fresh children with inherited chat off where supported, assigned-worktree write access and Git. Require explicit worktrees, not native isolation or backgrounding. Before branching, stop on missing capability or native main-only checks (incompatible with child red/green and serial landings). Recommend normal execution if the contract conflicts, or human-started `implement` per eligible ticket (`/skill:implement` in OMP), not edit-only workers. Verify host syntax.

Pass spec, ticket, notes and commit pointers. Prefer independent batches. OMP live `task`: shared `context` + `tasks[]` or flat calls; `solutionSpace` per task, one-element `steps` instead of `task` only when offered. Omit agent/model overrides and `isolated`. Use inline/automatic delivery; `wait` only when blocked and offered, else end turn. Never poll; `agent://<id>` for artifacts/truncation only. Elsewhere use host delivery.

**Dependencies:** Use host loader (OMP `skill://<name>`; aliases via `omp skill list --json`) or exposed installed entry, else exact human-supplied `SKILL.md` path. Verify myKit origin, name/model invocation and host exclusions; resolve assets beside entry. Never guess. Missing/inaccessible/ambiguous: name it, request install/locator and stop dependent step. Pass guard and locator to implementers.

## Steps

1. Read exact spec, ticket bodies and tracker edges. Require a nonempty acyclic graph, unique IDs and explicit resolved edges (or confirmed none). Unknown/conflicting edges stop; external blockers need verified tracker completion before dependent dispatch.
2. Optional exploration child: research code/docs and save shared Markdown notes outside the repo.
3. Verify delegation, checkout, Git, worktrees, tracker and check authority before branching. Load `tdd`; require explicit agreement on each public seam and what it catches/misses; exact prior approval counts.

   Before branching, agree on ticket and combined proof for targets and callers. Read project instructions, tasks/manifests, pins/lockfiles and CI directories to distinguish root selectors from package-local commands. Don't guess the package manager. Reuse covering checks; keep mandatory ones. Record directory relative to checkout, exact command/selectors, prerequisites (no secrets) and expected evidence. Resolve ambiguity from the repo or ask one concrete question. No installs, service starts or config changes for discovery; inspection cannot replace mandatory automation or `tdd`.

   Require a clean index and tree; only identified Local Markdown tracker artifacts may remain unstaged and must stay out of commits. Require authorization for scoped commits and a fresh non-default branch at an exact base. Run `git switch -c <integration-branch> <base-commit>` in integration; verify root/branch/HEAD. Never reuse/reset branches.

   Main tracks each ticket per run: **pending**, **in flight** (including returned proof awaiting merger), **paused**, or **landed** with verified integration commit. Recompute the frontier after returns, verified landings and authorized resumes. Only verified integration commits release internal dependents.
4. Dispatch only pending tickets with verified blockers. Reread scope/blockers and verify integration root/branch/expected tip and cleanliness; stop on drift. Use a fresh temp worktree parent outside integration, unique Git-safe run/ticket IDs and that tip:

   ```sh
   git worktree add -b myKit/implement/<run-id>/<ticket-id> <worktree-path> <integration-tip>
   ```

   Record the assignment and mark in flight before dispatch; retain it through landing. Brief implementers with absolute worktree/root, branch/start commit, spec/ticket pointers, agreed check context (checkout-relative directories and selectors), seam and catches/misses, and loading guard. Resolve Local Markdown in integration; pass absolute read-only paths even for uncommitted files. Share graph/integration pointers in OMP `context` or dispatch serially.

   Before edits verify worktree root, branch, HEAD and check prerequisites; stop on mismatch/unavailability. OMP children start in parent cwd: use absolute file paths, `cd <absolute-directory> && ...` under the worktree, and `git -C <worktree>`. Load `tdd`; agree missing/changed seams before tests. Check the exact clean ticket tip from assigned absolute directories. Return worktree, commits, proved tip and actual directory, command, result and coverage per check. No substitutes or borrowed proof from integration if creation/access fails.

   Unchanged approved work needs no per-ticket design review; keep in-scope debugging and test fixes autonomous. For a new material decision or contradiction, pause affected work before departing scope. Return exact ticket, decision and affected contract, worktree/branch/tip, evidence pointers, pending work and blockers to the parent. Do not commit or land the affected change or dispatch review from a worker.

5. Match returns to assignment and dispatch ID (fresh ID on resume); retain prior outcomes. Ignore identical repeats, including completed returns; stop on conflicting evidence. Verify scope, assigned branch/range, proved tip and checks. Nonzero fails; wrong checkout/target, zero matching tests, skipped required cases or unavailable prerequisites are unverified even on zero. Silent static checks need scoped invocation; TDD red isn't final proof.

   Land serially via fresh merger with both absolute paths and `git -C`. Recheck step 4 gates. If integration advanced, merge its tip in the ticket worktree, rerun affected checks and any without valid merged coverage, record proof and reconciled tip. Reconfirm eligibility, both checkouts and proved tip before `git -C <integration> merge --ff-only <ticket-branch>`. Main verifies landed tip and records commit/state before removing worktree. Drift, access denial, conflict, failed/skipped checks, incomplete proof or failed landing: preserve checkout, block dependents and report blocker/next action.
6. Decision return, not failed landing: main verifies source and checkout, marks paused, retains assignment, worktree/branch/tip, pending changes and evidence, and records the pending proposal. Dispatch independent pending work, process returns and serially land eligible proved work before any blocking decision prompt. While independent jobs remain, process delivered results or follow the wait rules above.

   Main loads `egm-protocol` via **Dependencies** and owns the installed `ARTIFACTS.md` gate for the exact proposal. Keep proposals, snapshots, evidence and reports in authorized private scratch outside integration and removable worktrees. No ignore changes, staged scratch or cleanliness exceptions. Missing safe scratch or required review capability holds only that path, including headless OMP. If stalled, report pauses, blocked edges and recovery pointers.

   After required review and actual approval for changed scope/checks, recheck authority, graph, assignment, retained changes, tip and checks. Mark in flight and resume once in the same worktree without the creation command. Preserve uncommitted work, then use step 5 for integration reconciliation, fresh affected proof and verified serial landing.
7. After all land, recheck prerequisites and run combined checks at the exact integration tip from agreed absolute directories. Record tip and step 5 proof; child results cannot substitute. On green load `code-review` with original base, exact spec and scoped base/tip pairs, excluding dirty tracker files. Require separate Standards and Spec. Fix confirmed in-scope issues in a separate authorized pass in fresh worktrees with the same gates; refresh combined proof and affected axes. Pause recurring blockers; agree scope/check changes first. Failed/skipped mandatory checks or incomplete proof/review block completion; preserve evidence.
8. Report local branch/tip, proof and pending actions. Local-only without publication stops here. Use configured operations only; report unavailable operations without switching providers. Verify permission and destination separately for push, draft creation/update, comment, ready and closure. Commit authority grants none. Authorized early draft after first verified landing ahead of target: load `pr`; include only authorized closing references.

   After final proof and conformance, read the current draft and verify its tip/body against the proved tip and expected remote state. If authorized, refresh from that body via `pr`, preserving human text and authorized closing references. Stop on drift or unclear references. Without update authority require a verified current body before commenting or marking ready; a stale body blocks both.

   In order, perform only authorized actions: body update, audience-safe Standards/Spec comment, ready. Skip unrequested actions; ready does not require an unrequested comment. Before each action verify destination, proved tip and expected current body. On failure or ambiguity stop subsequent actions, read back and record completed/pending actions. Resume only reconciled outstanding authorized actions, never duplicate a completed action; stop if tip/body changed. Never close instead of a withheld PR.
