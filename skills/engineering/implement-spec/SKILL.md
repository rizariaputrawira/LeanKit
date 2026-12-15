---
name: implement-spec
description: Deliver a spec through its ticket graph.
disable-model-invocation: true
---

Run only on explicit human start by name; otherwise recommend it and stop. Deliver the entire spec on one **integration branch**, resolving every ticket via tracker convention. Tickets form a blocking **task graph**; work from its ready **frontier**.

Use the project tracker config pointer or `<project>/docs/agents/issue-tracker.md`, never infer from the remote. If missing, unreadable or conflicting, name the problem and stop before tracker access, publishing or branching. Offer human-started `setup-leankit` when needed; give verified host syntax only (`/skill:setup-leankit` in OMP).

Delegate all hands-on work, including debugging, to fresh children with inherited conversation off where supported, write access to their assigned checkout and Git. Use explicit Git worktrees; no native isolation/background requirement. If unavailable, stop before branching and recommend human-started `implement` one eligible ticket at a time (`/skill:implement` in OMP). If a native contract reserves checks to main, stop before branching: it conflicts with child red/green and serial landings. Recommend a normal execution turn or human-started single-ticket `implement`, not edit-only workers or native isolation. Verify any command for the current host.

Pass pointers to the spec, tickets, research notes and commits. Prefer parallel independent work; serial is fine. In OMP use live `task`: shared `context` + `tasks[]` with `solutionSpace` per task, or flat calls when batching is unavailable; one-element `steps` instead of `task` only when offered. Omit agent/model overrides and `isolated`. Consume inline/automatic delivery; only `wait` when blocked and offered, otherwise end the turn for delivery. Never poll; `agent://<id>` is for artifacts/truncated results only. Elsewhere use supported delivery.

**Dependencies:** Use the host loader (`skill://<name>` in OMP; discover actual collision aliases via `omp skill list --json`) or exposed installed entry; without either require a human-supplied exact installed `SKILL.md` path. Verify LeanKit origin, metadata name/model invocation and host exclusions; resolve assets relative to that installation. Never guess or pick an ambiguous namesake. Name missing, inaccessible or unclear dependencies, request installation/locator and stop only the dependent step. Pass this guard and any human locator to implementer children.

## Steps

1. Read spec and tickets; resolve the task graph.
2. Optional exploration child: research relevant code or external docs, saving Markdown notes outside the repo where all later children can read them.
3. Confirm delegation, checkout, Git, worktree, tracker and check capabilities before branching. Record exact base before creating the integration branch or merging. If the tracker closes through PRs or the user requests one, open a draft after the first merge in step 5 (requires commits ahead of main), with closing references for spec and tickets. Load `pr` for its draft body only once authorized; loading is not authorization.
4. Create a fresh temp worktree parent outside integration. For each ready ticket, capture integration tip; use unique Git-safe run ID and Git-safe ticket ID; never reuse/reset a branch:

   ```sh
   git worktree add -b leankit/implement/<run-id>/<ticket-id> <worktree-path> <integration-tip>
   ```

   Brief a fresh write-capable implementer with absolute worktree path, expected root/branch/start commit, ticket/spec pointers and loading guard. Resolve Local Markdown pointers in integration and pass absolute read-only paths, including uncommitted tracker files. Batch independent tickets (OMP shared graph/integration pointers in `context`) or dispatch serially.

   Before edits, compare `git -C <absolute-worktree> rev-parse --show-toplevel`, `git -C <absolute-worktree> branch --show-current` and `git -C <absolute-worktree> rev-parse HEAD` with expected values; fail on any mismatch. OMP non-isolated children start in parent cwd; shell `cd` doesn't move file tools. Use absolute paths in file tools, `cd <absolute-worktree> && ...` for shell/tests, `git -C <absolute-worktree> ...` for Git. Load `tdd` to build; report commits and worktree. Creation/access failures leave the ticket unlanded; never bypass restrictions or use integration instead.
5. Verify delivered commits belong to the assigned branch and start at the assigned integration commit. Land one verified result at a time via fresh merger with Git and both absolute checkout paths; all Git commands use `git -C <absolute-path>`. If integration advanced, incorporate its current tip in the ticket worktree first; then run `git -C <absolute-integration-checkout> merge --ff-only <ticket-branch>`. On denied access, conflict or failed landing, leave integration untouched, preserve branch and worktree, report failure, and don't schedule dependents. Remove the ticket worktree only after successful merge.
6. Track landed tickets locally; recompute frontier after each merge (child return never unblocks dependents). Dispatch new ready tickets via step 4.
7. After all tickets land, load `code-review` with the exact integration base and resolved spec path or issue body. Identify this as `implement-spec` integration; require separate Standards and Spec reviewers regardless of size. Fix findings in one fresh implementer, refresh affected proof and review axes on new bytes. Incomplete requested axis: preserve branch and recovery evidence; neither mark ready nor close tickets.
8. Only with complete review and refreshed proof: if draft exists, rewrite body preserving closing references, comment the review reports, mark ready. Otherwise resolve each ticket via tracker convention and report integration branch.
9. Preserve failed/conflicting worktrees and report recovery paths; clean up successfully merged worktrees.
