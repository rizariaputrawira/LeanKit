---
name: setup-mykit
description: Configure tracker, labels and domain docs.
disable-model-invocation: true
---

# Setup myKit

Run only on explicit human selection or request by name; otherwise recommend and stop.

## Process

### 1. Explore

- Check sanitized remote hosts/paths (candidates only, no credentials), `.scratch/` and prior `docs/agents/` config.
- Find `## Agent skills` and imports in root `AGENTS.md`, `CLAUDE.md` and loaded in-repo files. Verify loading by host evidence or exact path confirmation, not existence; verified imports count. In OMP use `<repo-rules>` or ask the user to check `/context` (`.omp/AGENTS.md` can shadow root).
- Check root `GLOSSARY.md`, `GLOSSARY-MAP.md`, `docs/adr/`, `src/*/docs/adr/` and bounded contexts. Inspect legacy `CONTEXT.md`/`CONTEXT-MAP.md` contents and references. Preview `git mv` and link updates (including `docs/agents/domain.md`) only for actual glossary/maps with free matching destinations. Report and leave instructions, mixed use and collisions untouched.
- Note planned `triage` or remote `to-tickets` use. Establish `triage` availability by positive host evidence (e.g. OMP passive `skill://triage` read), not catalog omission, inaccessibility or sibling folders.

### 2. Present findings and ask

Summarize existing/missing config. Ask section by section, recommendation first except Section A without usable config.

**Section A: Issue tracker.** Confirm a usable existing tracker; resolve config conflicts explicitly. Otherwise present the four choices unranked and unselected; use plain text if the host forces a default. Remotes and `.scratch/` are evidence only. Wait for an affirmative choice (silence/cancel stops); verify only that option before drafting `docs/agents/issue-tracker.md`.

| Choice | Verification |
| --- | --- |
| Local Markdown | Confirm `.scratch/<feature>/`; no hosted checks. |
| GitHub Issues | Confirm target; ask which if multiple or for URL if none. [Verify](./issue-tracker-github.md#conventions) and record `nameWithOwner`. For ambiguous default or fork resolving to parent, ask the human to run `gh repo set-default <owner>/<repo>` and reverify. |
| GitLab | Confirm and [verify](./issue-tracker-gitlab.md#verify-the-intended-project) full host/project including subgroups. Fill `Intended GitLab project: <host>/<namespace>/<project>` in draft and saved config. |
| Other (custom) | Use the user's supplied workflow and its verification. |

GitHub/GitLab require a matching remote. Ask the human to wire missing remotes (`git init` if needed; `git remote add origin <url>` only if `origin` is free). Don't add remotes, set defaults or create projects. Stop on missing tooling/access, disabled issues or identity mismatch; name the prerequisite. Switch only by explicit selection. Leave the PR/MR surface flag off.

**Section B: Triage labels.** Include for `triage` or remote `to-tickets` with `ready-for-agent`; local tickets use fixed status. Default to include if `triage` is verified unless the user opts out of labels. If unclear, ask about triage, remote publication and label use. Skip only if neither route needs labels.

Prefer the existing `docs/agents/triage-labels.md`; confirm changes. Otherwise recommend self-mapped `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. Collect overrides and reuse existing labels.

**Section C: Domain docs.** Default without asking to root `GLOSSARY.md` + `docs/adr/`. Offer and confirm multi-context (root `GLOSSARY-MAP.md` linking glossaries) only for multiple bounded contexts.

### 3. Confirm and edit

Resolve write targets, including symlinks, inside the repo. Choose canonical `## Agent skills`:
- Keep a sole block in root or verified loaded files. If blocks compete, ask which is canonical and list exact duplicate removals.
- With no block, use the sole verified loaded in-repo file. Among several prefer loaded root `AGENTS.md`, then `CLAUDE.md`, else ask.
- Without a verified loaded in-repo destination, propose existing root `AGENTS.md`, then `CLAUDE.md`, else new root `AGENTS.md`.

If the canonical file isn't loaded or imported, propose one plain prose relative pointer to its `Agent skills` section (e.g. `../AGENTS.md` from `.omp/AGENTS.md`); update in place. Prefer loaded root `AGENTS.md`, then loaded root `CLAUDE.md`, else ask if several. With no usable loaded file, give exact block/config paths and ask the human to wire the host and reload. No host-config edits; mark discovery unverified.

Show exact block, config and paths, pointer, duplicate removals and remote labels to create. Require approval before config, migration or label writes.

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

For GitLab, end tracker summary with "Write merge request (MR) descriptions with the `pr` skill." Unless B ran, omit triage block/file and preserve existing label config.

Scope remote label listing/creation (`gh label ... --repo <owner>/<repo>` or GitLab targeting below). Reverify from project root before first remote write; create only missing approved labels.

Use sibling templates: [GitHub](./issue-tracker-github.md), [GitLab](./issue-tracker-gitlab.md), [Local Markdown](./issue-tracker-local.md) or freeform; [triage labels](./triage-labels.md) if B ran; [domain](./domain.md).

### 5. Done

Report config, ask the user to reload, and mark loading unverified absent host evidence or confirmation. Edit `docs/agents/*.md` for tweaks; rerun to switch tracker or restart.
