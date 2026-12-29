---
name: code-review
description: Review standards, spec, conformance or changes since a fixed point.
---

Review implemented changes against **Standards** and **Spec**. Bug-only OMP diff/PR review: native `/review`. Draft: recommend “Review `<exact-draft>`” via `egm-protocol`, not conformance; ask if the path is missing.

## Process

### 1. Pin the fixed point and measure

Ask if no commit/branch/tag/fixed point was supplied; verify it resolves to a commit before dispatch. Select one evidence route:

| Route | Review evidence and size |
| --- | --- |
| Caller supplied scope and pre-edit snapshots | Compare only selected before/after pairs and intended targets. Use fixed point only as history context. Count added + deleted lines and distinct changed targets (a rename once); absent versus present-empty changes count as a file even with zero lines. Exclude unrelated dirty work. If overlap cannot be separated, disclose the inseparable evidence and limit coverage. |
| Default | Use `git diff --merge-base <fixed-point>` (including staged/unstaged) and `git log <fixed-point>..HEAD --oneline`. Measure additions + deletions with `git diff --numstat -z --merge-base <fixed-point>`; parse NUL-safe records, count renames once. Include all untracked paths from `git ls-files --others --exclude-standard -z` as additions, including empty files and a final unterminated line. Count distinct changed files. |

Use actual diffs, not display truncation, net growth, file size or estimates. For untracked text, `git diff --no-index --numstat -z -- /dev/null <path>` gives its added lines (exit 1 means differences); count the path even with zero lines. Binary (`-` in numstat), incomplete snapshots or unknown line/file counts never qualify for the fast path. Reject an empty selected change set; untracked-only is not empty.

### 2. Identify the spec source

Explicit Standards-only: skip discovery; Spec `not requested`. Otherwise prefer, in order:

1. Supplied local spec/design or resolved issue body.
2. Issue refs in commit messages. Before fetching read the project tracker pointer or `<project>/docs/agents/issue-tracker.md`; never infer tracker from remote. Missing/unreadable/conflicting config → report and stop tracker access, offer human-started `setup-leankit` with verified syntax, continue local fallback and Standards.
3. Matching branch/feature spec under `docs/`, `specs/` or `.scratch/`.
4. Ask where the spec is; if none, mark Spec `no spec available`, don't start it.

### 3. Prepare Standards

Find all documented rules, including `CODING_STANDARDS.md`/`CONTRIBUTING.md` when present. Only for Standards, read [SMELL-BASELINE.md](./SMELL-BASELINE.md) relative to this installed entry and include its table in the brief. Missing/unreadable companion makes Standards `incomplete`; do not silently omit it. Documented rules override smells, which are advisory even without repo rules. Skip tooling-enforced issues.

### 4. Dispatch fresh read-only leaves

| Available work | Jobs |
| --- | --- |
| Both axes, measured text ≤300 added+deleted lines and ≤5 files, no override | One `ReviewCombined` with both briefs; require separate `## Standards` and `## Spec` sections. |
| Both axes, explicit two-axis/independent request, `implement-spec` integration, larger, binary or unknown/incomplete scope | `ReviewStandards` and `ReviewSpec` in parallel if possible, otherwise serial in separate fresh contexts. |
| One available axis | One child for that axis; report why the other didn't run. |

All children fresh, inherited chat off if supported. Each brief: “Work read-only. Perform the requested sections directly. No writes, `code-review` invocation, delegation or nested tasks.” Include fixed point and exact evidence for the selected route only: scoped target pairs, or diff commands and commit list. OMP: live `task`, shared `context` + `tasks[]` with `solutionSpace` per child, flat calls if no batch, one-element `steps` only if offered. Omit model/agent overrides. Consume inline/auto-delivered results, blocking `wait` if available, otherwise end turn until delivery. Never poll; `agent://<id>` only to recover an artifact or truncated result. Else use host delivery.

- **Standards** (≤400 words): use documented rules and pasted smell table. Cite file/hunk plus standards file and rule; distinguish documented breaches from named possible smells with quoted hunks. Repo rules win; skip tool-enforced items.
- **Spec** (≤400 words): use supplied spec path/body. Report missing/partial requirements, scope creep or wrong implementation; quote the spec line for every finding.

### 5. Aggregate

Keep `## Standards` and `## Spec` separate, verbatim or lightly cleaned. A child that cannot run, fails or omits a required section leaves that axis `incomplete` with reason; retain valid sections, never substitute inline work or a pass. Report `not requested` and `no spec available` as such. Summarize total findings and worst issue per completed axis; never blend or rank across axes. After a fix refresh affected proof and review axes on the changed revision.

## Why two axes

Code can obey every rule but miss the spec, or implement every requirement while breaking conventions. One result cannot stand in for the other.
