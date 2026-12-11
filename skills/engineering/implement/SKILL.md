---
name: implement
description: "Implement an approved design, plan, spec, or ticket with scoped verification and review."
disable-model-invocation: true
---

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Implement the approved design path, plan, spec, conversation plan, or existing ticket supplied by the user. Preserve the agreed scope.

If the user passes a ticket reference, use the project-provided tracker config pointer when available; otherwise read `<project>/docs/agents/issue-tracker.md`. Do not infer a tracker from the remote. If the required file is absent or unreadable, or configuration conflicts, report the named file or conflict and stop before accessing the tracker. When setup is needed, offer human-started `setup-leankit` using verified current-harness syntax (`/skill:setup-leankit` in Oh My Pi). Otherwise fetch the ticket and its spec, if any, from the configured tracker and state its title before starting. If the reference is ambiguous, ask. An explicit local design or plan does not require tracker setup.

For a referenced ticket, resolve its configured native blocking links or documented `Blocked by` fallback before recording snapshots or editing. On GitHub use the configured open-blocker query and inspect declared blocker states; on GitLab inspect native `blocked_by` links or the body fallback. For Local Markdown resolve file links or ticket numbers and use the configured resolution state. If any declared blocker is open, missing, inaccessible, or its completion is unknown, name it and stop before editing. A label alone never establishes eligibility. This guard does not apply to approved local designs or plans that are not tickets.

An approved plan or explicit execution request supplies task consent, not permission to write in a restricted host plan or review mode. In active OMP plan mode, load `egm-protocol` using the dependency instructions below and follow the native Plan Review bridge in its `ARTIFACTS.md`, including `propose <slug>` and a successful return with approval before production edits. Load `egm-protocol` for this bridge only on that OMP branch. In another host's restricted mode, use its verified native transition and wait for write permission. If none is exposed, hand back the exact accessible plan or task artifact pointer, ask the human to return through the host's permitted execution route, and stop before production edits. In writable mode preserve the approved scope and uncommitted default.

Before editing, record the starting Git commit and the initial contents and Git status of each target, including staged, unstaged, and untracked work; record absent files as absent. Record the initial state of additional targets before editing them. Preserve the user's changes and index; if task changes overlap pre-existing edits and cannot be separated, report that limitation instead of staging or attributing those edits to the task.

Load the named skill using the active harness. In Oh My Pi, read `skill://<name>`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name the dependency, request installation or the intended locator as applicable, and stop before the dependent step.

Load `tdd` where possible, at pre-agreed seams.

Run checks scoped to the approved changes and their affected callers.

For web UI changes, run the project's relevant browser tests when available and exercise the changed flow in a running browser. In OMP, run `playwright-cli` directly through `bash` when available; it needs no MCP server. Use a named session, check the expected UI state after the interaction, capture screenshots when appearance matters, and close that session. If the CLI is unavailable, use another available browser route. If none can run the flow, report what remains unverified.

Then load `code-review`, passing the starting commit, the explicit design or spec pointer when supplied (or the resolved ticket and its spec), the task target list, and pre-edit and current evidence so its two axes review only this task's changes. Report any inseparable overlap or incomplete review.

Leave all changes uncommitted by default, including during OMP Plan Review execution. In Oh My Pi, tell the user they can run native `/commit` for a selective commit. Elsewhere, commit only if explicitly requested, and include only verified task changes. Never stage unrelated or inseparable user edits; report them instead.
