---
name: egm-lite
description: Plan, implement and optionally review one small change with explicit gates.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Small-change checklist

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Follow its artifact, reviewer and resolution references. Apply the same loading contract to other named dependencies.

## Critique and checklist

Accept a small change, or ask for it if missing. Inspect the named targets, relevant callers, tests and contracts; challenge scope, assumptions, risks and alternatives. Ask only the questions needed to settle scope. If the change is too large for one small checklist, explain and offer a human-invoked design workflow instead. Do not make production edits during critique.

Create `lite-checklist.md` using the shared artifact location and naming rules. Include the settled scope, acceptance criteria, runnable scoped test commands or an explicit reason none apply, assumptions and unknowns, and each exact file to create, modify or delete. Identify unresolved decisions rather than inventing them. Give the exact path and offer `review checklist`, `revise`, or `proceed`. An explicit reply or non-timed-out form submission is consent; cancellation or timeout leaves the checklist and remains in this phase. Use native `ask` for bounded decisions when available, otherwise chat.

## Optional checklist review

On explicit `review checklist`, freeze the checklist and prepare a full-file `readiness` job under `egm-protocol`'s `REVIEWERS.md` host dispatch policy. If interrupted before dispatch, pause until the human explicitly resumes and the prepared revision is rechecked, or the human chooses a different checklist action. Otherwise present the shared report with status, findings and exact paths, then stop for the user's next instruction. Revise the checklist only as requested.

## Execution

Only an explicit `proceed` authorizes the task, and only with an existing checklist and settled scope. Task consent does not grant write permission in a restricted host plan or review mode. In active OMP plan mode, follow the Plan Review bridge in `egm-protocol`'s `ARTIFACTS.md`, including native `propose <slug>` and a successful return with approval before production edits. In another host's restricted mode, use its verified native transition and wait for write permission. If none is exposed, hand back the exact accessible checklist pointer, ask the human to return through the host's permitted execution route, and stop before production edits.

Once writing is permitted, before the first edit, freeze the approved checklist under the shared snapshot rules. Record the starting Git revision when available and capture the exact initial bytes or explicit absence of every approved target, including staged, unstaged and untracked content. Distinguish zero bytes from absence. Store these task-specific baselines in the run's allowed artifact storage. Do not stage files to capture them. If baseline coverage cannot be recorded, stop before editing.

Execute only approved targets and run only scoped checks. If the user requested test-first work, load `tdd` using the dependency loading contract above before test-first execution. Preserve unrelated user changes, including pre-existing staged and untracked work. Report scope, results and any unverified checks; do not commit, push or close tickets. Offer `review changes` and stop.

## Optional change review

On explicit `review changes`, require the frozen checklist and complete before/after coverage of the approved targets. If any baseline or after state cannot be established, do not dispatch. Make explicit review-time copies of both sides and dispatch the `change-acceptance` lens under `REVIEWERS.md`'s host policy. Send only the frozen checklist as the full-file snapshot and two evidence items per target, labeled `before <relative-path> [present|empty|absent]` and `after <relative-path> [present|empty|absent]` with the actual state. For nonempty present files use exact text; for `empty` use `File present (0 bytes)`, for `absent` use `File absent`. Existing edits in the baseline are not task changes. On interruption before dispatch pause without a verdict; resume only on explicit instruction after rechecking the prepared revision and evidence. Otherwise write a `Resolution: review only` report, even if incomplete. Review never authorizes follow-up changes.

For a standalone diff bug hunt, recommend native `/review` in OMP or the host's bug-review flow. For a fixed-point Standards and Spec audit, ask the human to run `code-review` using the host's skill command. Neither is an automatic gate.
