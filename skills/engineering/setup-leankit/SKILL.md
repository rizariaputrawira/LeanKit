---
name: setup-leankit
description: Configure tracker, labels and domain docs.
disable-model-invocation: true
---

# Setup LeanKit

Run only on a human's explicit selection or request by name; otherwise recommend this skill and stop. Explore, recommend and confirm, then write per-repo tracker, triage and domain pointers/config.

## Process

### 1. Explore

- `git remote -v`, `.git/config`: candidate trackers, not a tracker choice. `.scratch/` suggests local Markdown; inspect prior `docs/agents/` output.
- Read root `AGENTS.md` and `CLAUDE.md` and verified loaded in-repo instructions for `## Agent skills` and imports. File existence doesn't prove loading; a verified import does. In OMP use injected `<repo-rules>` or ask the user to check `/context` (`.omp/AGENTS.md` can shadow root). Else use host evidence or explicit confirmation of exact loaded paths.
- Check root `GLOSSARY.md`, `GLOSSARY-MAP.md`, legacy `CONTEXT.md`/`CONTEXT-MAP.md`, `docs/adr/` and `src/*/docs/adr/`. Offer to `git mv` any legacy files to their `GLOSSARY` names and update `docs/agents/domain.md`. Identify bounded contexts: spaces with internally consistent terms, where the same term can differ across boundaries.
- Verify `triage` availability by positive host evidence (e.g. passive successful `skill://triage` read in OMP). Catalog inaccessibility, hidden discovery or a sibling directory alone prove neither presence nor absence. Note stated intentions to use `triage` or publish remote `to-tickets`.

### 2. Present findings and ask

Summarize present/missing config. Ask one section at a time, recommendation first; explain only real branches. Skip B/C when settled as below.

**Section A: Issue tracker.** Recommend the existing configured tracker, else GitHub Issues via `gh` even without a GitHub remote. Present relevant evidence (e.g. GitLab-only remote or `.scratch/`) without choosing for the user. Show alternatives and require confirmation.

| Choice | Verify before drafting `docs/agents/issue-tracker.md` |
| --- | --- |
| GitHub | Propose and confirm the project's GitHub remote; ask which with multiple, ask for URL with none. Require a matching remote; suggest the human run `git remote add origin <url>` only if `origin` is free. In project root, without repo override, run `gh repo view --json nameWithOwner,hasIssuesEnabled`; require the confirmed repo and `hasIssuesEnabled: true`. Record verified `nameWithOwner`. Pause with the specific prerequisite on missing `gh`, authentication/access failure, disabled issues or wrong repo. For ambiguous default or a fork resolving to its parent, have the human run `gh repo set-default <owner>/<repo>` and reverify. Don't add remotes, set defaults or create repos yourself; switch only by explicit selection. |
| GitLab | Confirm the intended remote project; if absent ask for URL and wiring (`git init` if needed; `git remote add origin <url>` only if free). Require `glab repo view` from project root to resolve it; otherwise stop and explain. |
| Local Markdown | Files under `.scratch/<feature>/`; suitable for solo/no remote. |
| Other (Jira, Linear, etc.) | Get a one-paragraph workflow and draft freeform prose. |

Leave the remote templates' PR/MR request-surface flag off without raising it; users may flip it later.

**Section B: Triage label vocabulary.** Include for intended `triage` or remote `to-tickets` with `ready-for-agent`; local Markdown tickets use fixed status. Positive `triage` availability defaults to inclusion unless the user chooses a no-label route. If unclear, ask about intended `triage`, remote publishing and use of the remote label. Skip only when neither route needs labels.

Recommend preserving existing `docs/agents/triage-labels.md`; confirm mapping changes. Otherwise recommend defaults (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`, each mapped to itself) and collect overrides if declined, reusing existing labels rather than duplicating them.

**Section C: Domain docs.** Default without asking to single-context (root `GLOSSARY.md` + `docs/adr/`). Only if multiple bounded contexts exist, offer and confirm multi-context (root `GLOSSARY-MAP.md` linking per-context glossaries).

### 3. Confirm and edit

Resolve all write targets including symlinks inside the repo. Choose canonical `## Agent skills` placement:

| Evidence | Placement |
| --- | --- |
| One existing block in root or verified loaded in-repo files | Keep it there. |
| Competing blocks | Ask which is authoritative; list exact duplicate removals. |
| No block, one verified loaded in-repo file | Use it, even nested. |
| No block, several loaded | Prefer loaded root `AGENTS.md`, then root `CLAUDE.md`; otherwise ask among verified paths. |
| No verified loaded in-repo destination | Propose existing root `AGENTS.md`, then existing root `CLAUDE.md`, else new root `AGENTS.md`; mark discovery unverified. |

If canonical isn't loaded and an in-repo loaded file can point to it, propose one relative pointer (update in place if present). For multiple candidates prefer loaded root `AGENTS.md`, then loaded root `CLAUDE.md`, else ask. Use plain prose, not host-specific imports: `Read the "Agent skills" section in <relative-path> for the tracker, triage, and domain pointers` (`../AGENTS.md` from `.omp/AGENTS.md`). Skip if a verified import already loads it.

With no usable loaded in-repo path, never edit host config or files outside the repo: give exact canonical block and config paths (labels only if configured) and ask the human to point the host's instructions there and reload. Don't claim discovery without verification.

Draft the exact block and canonical path, config contents, pointer path/relative target, duplicate removals and all remote labels to create. Let the user revise; require approval before any config, migration or label write.

### 4. Write

Update/add the approved block in one canonical file; apply only approved duplicate removals and pointer changes, preserving unrelated text.

```markdown
## Agent skills

### Issue tracker

[one-line tracker summary]. See `docs/agents/issue-tracker.md`.

### Triage labels

[one-line vocabulary summary]. See `docs/agents/triage-labels.md`.

### Domain docs

[one-line "single-context" or "multi-context" summary]. See `docs/agents/domain.md`.
```

On GitLab end the tracker summary with "Write merge request (MR) descriptions with the `pr` skill." Include triage sub-block and write its file only if Section B ran; otherwise leave existing label file alone. If B ran on a remote, create only missing approved labels in the verified repo (`gh label create --repo <owner>/<repo>` or `glab label create`), never guessed upstream.

Use installed sibling templates:
- Tracker: [GitHub](./issue-tracker-github.md), [GitLab](./issue-tracker-gitlab.md), [Local Markdown](./issue-tracker-local.md), or the user's freeform description for other.
- [Triage labels](./triage-labels.md) (only if B ran); [domain consumer rules and layout](./domain.md).

### 5. Done

Report configuration; ask the user to reload via the host and mark loading unverified unless established by host evidence or explicit confirmation. Users can edit `docs/agents/*.md`; rerun only to switch tracker or restart.
