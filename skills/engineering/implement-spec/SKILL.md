---
name: implement-spec
description: "Implement the result of /to-spec and /to-tickets in code."
disable-model-invocation: true
---

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

You have been provided a spec. This spec should have tickets associated with it, describing how to implement the spec.

Use the project-provided tracker config pointer when available; otherwise read `<project>/docs/agents/issue-tracker.md`. Do not infer a tracker from the remote. If the required file is absent or unreadable, or configuration conflicts, report the named file or conflict and stop before accessing or publishing to the tracker or creating a branch. When setup is needed, offer human-started `setup-leankit` using verified current-harness syntax (`/skill:setup-leankit` in Oh My Pi).

The goal is the entire spec implemented on a single **integration branch**, with every ticket resolved the way the issue tracker closes work.

The tickets are not a list of steps. They are a **task graph** with blocking relationships between them. This means there is always a **frontier** of tickets which are ready to be grabbed.

Delegate all hands-on work, including debugging, to fresh subagents without inherited conversation when the harness permits. They must be write-capable and able to access the assigned checkout and Git. Separate explicit Git worktrees are required; native worktree support and background execution are not. Serial delegation is acceptable. If these capabilities are unavailable, stop before creating the integration branch and tell the user to run `implement` one ticket at a time using the active harness syntax (`/skill:implement` in Oh My Pi). Do not invoke it for them.

An active native contract reserving checks to main is incompatible with the ticket-child red/green loop and serial delegated landings. Stop before creating a branch; recommend a normal execution turn without that conflicting contract, or ask the human to run `implement` one eligible ticket at a time. Give syntax only when verified for the current host. Do not replace the red/green loop with edit-only workers or native isolation.

Communicate primarily through **context pointers** to the spec, tickets, research notes, and previous commits. Prefer concurrent independent work when available.

In Oh My Pi, use the live `task` schema: prefer a single `context` and `tasks[]` batch for independent tickets, or dispatch flat calls together if batching is unavailable. Use a one-element `steps` array instead of `task` only when the schema offers it. Supply `solutionSpace` per task, omit agent and model overrides, and omit `isolated`: explicit Git worktrees own isolation. Consume inline results or automatically delivered background results. Use `wait` only when blocked and available; otherwise end the turn for delivery. Never poll for completion. Use `agent://<id>` only to recover an artifact or truncated result, not for status. On other hosts use their supported result mechanism.

Load the named skill using the active harness. In Oh My Pi, read `skill://<name>`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name the dependency, request installation or the intended locator as applicable, and stop before the dependent step. Include these instructions and any human-supplied locator in each implementer subagent's brief when it needs to load a skill.

## Steps

1. Read the spec and tickets to understand the task graph.

2. (optional) Use an **exploration subagent** to conduct any exploration required by the tickets - relevant codebase files or external documentation. Ensure the exploration subagent can save files - it should save its markdown notes in a directory outside the repo, accessible by all future subagents. This lets **implementer subagents** focus on implementation rather than exploration.

3. Confirm the required delegation, checkout, Git, worktree, tracker, and check capabilities are available; stop before branching if any are missing. Record the exact base commit before creating the integration branch or merging anything. If the issue tracker closes work through PRs, or the user asks for one, open a draft PR after the first merge in step 5 (a branch with no commits ahead of main can't open one), marked as closing the spec and tickets. When a PR is already authorized, load `pr` using the dependency instructions above for its draft body; loading it does not authorize a PR.

4. Create a fresh temporary worktree parent directory outside the integration checkout. Choose a unique Git-safe run ID and a Git-safe ID for each ticket. For each ticket selected from the ready frontier, capture the current integration tip and create a distinct worktree and new branch without reusing or resetting any existing branch:

   ```sh
   git worktree add -b leankit/implement/<run-id>/<ticket-id> <worktree-path> <integration-tip>
   ```

   Dispatch a fresh write-capable **implementer subagent** with access to that worktree and Git. Give it the absolute worktree path, expected checkout root, branch, starting commit, ticket and spec pointers, and the skill-loading instructions above. Resolve Local Markdown spec and ticket pointers from the integration checkout and pass their absolute paths for read-only use, including uncommitted tracker files.

   Before changing anything, every child must compare `git -C <absolute-worktree> rev-parse --show-toplevel`, `git -C <absolute-worktree> branch --show-current`, and `git -C <absolute-worktree> rev-parse HEAD` with the expected root, branch, and starting commit; fail on any mismatch. The child's default cwd is not evidence of the assigned checkout. In Oh My Pi, `task` without `isolated` starts in the parent cwd, not the ticket worktree. Do not assume a shell `cd` changes file-tool paths. Use absolute worktree paths for file tools, `cd <absolute-worktree> && ...` for shell and test commands, and `git -C <absolute-worktree> ...` for Git. The child loads `tdd` to build the ticket and reports its commits and worktree. If file or shell access is refused, leave the ticket unlanded; do not route around restrictions. Failure to create or access the worktree is a capability failure, never permission to work in the integration checkout. Batch independent tickets when supported, using common graph and integration pointers in `context` in Oh My Pi; otherwise dispatch serially.

5. Consume each delivered implementer result and verify its reported commits belong to its assigned ticket branch and start from the specified integration commit. For each verified result, one at a time, start a fresh **merger subagent** with access to the ticket worktree, the absolute integration checkout path, and Git. Require Git commands to select the ticket worktree or integration checkout explicitly with `git -C <absolute-path>`. If the integration tip advanced, the merger first updates the ticket branch to include the current integration tip in the ticket worktree. Then it lands the branch with `git -C <absolute-integration-checkout> merge --ff-only <ticket-branch>`. If access is refused, the update conflicts, or landing fails, leave integration untouched, preserve the worktree and branch, report the failure, and do not schedule its dependents. After a successful merge, remove that ticket's worktree.

6. Track landed tickets locally and recompute the **frontier** from the graph. A ticket unblocks dependents only after its merge, not when its implementer returns. Dispatch newly ready tickets using step 4.

7. Once all tickets are complete, load `code-review` on the integration branch, supplying the exact base commit as fixed point and the resolved spec path or issue body. Fix issues raised by the review in a single fresh **implementer subagent**. After material fixes, refresh affected scoped proof and affected review axes on the new revision. If any requested axis remains incomplete, preserve the branch and recovery evidence; do not mark a PR ready or close tickets on that run.

8. Only after complete review and refreshed proof, if a draft PR exists, rewrite its body (keeping the closing references), comment the code review's reports on it and mark it ready for review. Otherwise, resolve each ticket the way the issue tracker closes work, and report the integration branch.

9. Preserve failed or conflicting worktrees and report their paths for recovery. Clean up successfully merged implementer worktrees.
