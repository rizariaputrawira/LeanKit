---
name: setup-leankit
description: "Configure the issue tracker, triage labels, and domain docs when a chosen workflow lacks required configuration."
disable-model-invocation: true
---

# Setup LeanKit

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Scaffold the per-repo configuration that the engineering skills assume:

- **Issue tracker**: where issues live (recommend an existing configuration, otherwise GitHub Issues)
- **Triage labels**: the strings used for the five canonical triage roles
- **Domain docs**: where `GLOSSARY.md` and ADRs live, and the consumer rules for reading them

This is a prompt-driven skill, not a deterministic script. Explore, present what you found, confirm with the user, then write.

## Process

### 1. Explore

Look at the current repo to understand its starting state. Read whatever exists; don't assume:

- `git remote -v` and `.git/config`: what tracker hosts and project repositories are candidates? Treat remotes as evidence, not as a choice.
- Inspect both existing root `AGENTS.md` and `CLAUDE.md` for `## Agent skills`. Establish the exact project instruction paths the host actually loads using exposed host context or explicit user confirmation; existence alone does not prove loading. Inspect verified loaded in-repo files for the block and imports. A verified import of the canonical file counts as loading it.
- On Oh My Pi, use injected `<repo-rules>` as evidence; if unavailable, ask the user to check `/context`. A higher-priority file such as `.omp/AGENTS.md` can shadow root `AGENTS.md`. On other hosts use exposed evidence or ask the user to confirm exact loaded paths.
- `GLOSSARY.md` and `GLOSSARY-MAP.md` at the repo root, and the legacy `CONTEXT.md` / `CONTEXT-MAP.md`. If a legacy file exists, offer to `git mv` it to its `GLOSSARY` name and rewrite those names in `docs/agents/domain.md`.
- `docs/adr/` and any `src/*/docs/adr/` directories
- `docs/agents/`: does this skill's prior output already exist?
- `.scratch/`: a sign that a local-markdown issue tracker convention is already in use
- Establish whether `triage` is available from positive host evidence, such as a successful passive read of `skill://triage` on Oh My Pi. Missing catalog access, omission from model discovery, or a sibling folder alone establishes neither availability nor absence. Note any already stated plans to use `triage` or publish remote tickets with `to-tickets`.
- Identify bounded contexts: boundaries within which a domain model and its terms have consistent meanings. The same term may mean something different in another context. Almost every repo has just one.

### 2. Present findings and ask

Summarise what's present and what's missing. Then take the sections in order. One section, one answer, then the next.

Lead each section with the recommended answer so the user can accept it in a word. Give a one-line explainer only when the choice genuinely branches; skip a section when its need is settled as absent (Section B when neither intended route needs labels, Section C when there's only one bounded context).

**Section A: Issue tracker.**

> Explainer: The "issue tracker" is where issues live for this repo. Skills like `to-tickets`, `triage`, and `to-spec` read from and write to it. They need to know whether to call `gh issue create`, write a markdown file under `.scratch/`, or follow some other workflow you describe. Pick the place you actually track work for this repo.

Recommend the existing tracker if `docs/agents/issue-tracker.md` already configures one. Otherwise recommend **GitHub Issues via `gh`**, even without a GitHub remote. Mention evidence such as a GitLab-only remote or a `.scratch/` convention without choosing that tracker for the user. Show the alternatives and wait for the user to confirm a choice, even if they accept the recommendation:

- **GitHub**: issues live in the repo's GitHub Issues (uses the `gh` CLI)
- **GitLab**: issues live in the repo's GitLab Issues (uses the `glab` CLI)
- **Local markdown**: issues live as files under `.scratch/<feature>/` in this repo (good for solo projects or repos without a remote)
- **Other** (Jira, Linear, etc.): ask the user to describe the workflow in one paragraph; the skill will record it as freeform prose

After confirming the tracker and checking its prerequisites, draft `docs/agents/issue-tracker.md`. The GitHub and GitLab templates carry a "PRs as a request surface" flag, defaulted **off**. Leave it off and don't raise it: a user who wants external PRs in the triage queue can flip the flag in the file later.

**When GitHub is chosen:**

1. Propose the GitHub remote that appears to belong to this project and have the user confirm the target. With multiple candidates, ask them which repo to use; with none, ask for its GitHub URL.
2. Require a matching Git remote. If there isn't one, ask the user to add the confirmed repo as a remote; suggest `git remote add origin <url>` only if `origin` is free. Run `gh repo view --json nameWithOwner,hasIssuesEnabled` from the project root without a repo override. It must return the confirmed repo and `hasIssuesEnabled: true`.
3. If `gh` is missing, authentication or repo access fails, issues are disabled, or `gh` resolves the wrong repo, explain the specific prerequisite and pause. For an ambiguous default or a fork resolving to its parent, suggest that the user run `gh repo set-default <owner>/<repo>` for the confirmed target, then verify again. Continue with another tracker only if the user explicitly selects it. Do not add remotes, set the default, or create a repo for them.

Put the verified `nameWithOwner` in the GitHub tracker draft as the intended repository.

**When GitLab is explicitly chosen:** Use the GitLab remote. If none points at the intended project, ask the user for its URL and to wire it up (`git init` if needed; `git remote add origin <url>` only if `origin` is free). From the project root, `glab repo view` must resolve that project before continuing. If it can't, stop and explain what's missing.

**Section B: Triage label vocabulary.** Use the user's already stated workflow to decide whether labels are needed: include this section for `triage` or for remote tickets published with `to-tickets` using `ready-for-agent`. Local Markdown tickets use their fixed status and do not need a label mapping. A user may explicitly opt out of the remote label.

If `triage` availability is positively established, default to including this section unless the user expressly chooses a route without labels. Otherwise, if the need is still unknown, ask whether they intend to use `triage` or publish remote tickets with `to-tickets`, and whether they want the remote `ready-for-agent` label. Skip Section B only when neither intended route needs labels.

When Section B is needed, present any existing `docs/agents/triage-labels.md` mapping and recommend preserving it. Otherwise ask:

> Do you want to keep the default triage labels? (recommended: **yes**)

The defaults are the five canonical roles, each label string equal to its name: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. On **yes**, use them as-is. If the user wants different names, collect the overrides so existing tracker labels are reused instead of creating duplicates. Confirm any changes to an existing mapping with the user.

**Section C: Domain docs.** Default to **single-context** (one `GLOSSARY.md` + `docs/adr/` at the repo root). This fits almost every repo; write it without asking.

Offer **multi-context** (a root `GLOSSARY-MAP.md` pointing to per-context `GLOSSARY.md` files) only when exploration found several bounded contexts. Then confirm which layout they want.

### 3. Confirm and edit

Resolve the instruction files before presenting the draft. Resolve every proposed write target inside the repository, including symlinks; never write outside it.

- Find blocks in the root files and verified loaded in-repo files. Keep a sole existing block where it is. If blocks compete, ask which is authoritative and list exact duplicate block removals in the approval draft.
- With no block, use the sole verified loaded in-repo file, even if nested. If several are loaded, prefer root `AGENTS.md`, then root `CLAUDE.md`; otherwise ask the user to choose among the verified loaded paths.
- If no loaded in-repo destination can be established, propose root `AGENTS.md` if present, otherwise existing root `CLAUDE.md`, otherwise create root `AGENTS.md`. Label automatic discovery unverified.

If the canonical file is not loaded, and a verified loaded in-repo file can point to it, propose one relative pointer in that file, updating an existing pointer in place. Use a plain instruction such as `Read the "Agent skills" section in <relative-path> for the tracker, triage, and domain pointers`; do not assume host-specific import syntax. If several files can point, prefer loaded root `AGENTS.md`, then loaded root `CLAUDE.md`; otherwise ask the user to choose. Resolve the target relative to the pointer file's directory, for example `../AGENTS.md` from `.omp/AGENTS.md`. A verified import already loading the canonical file needs no redundant pointer. Preserve unrelated text.

If no loaded in-repo path can be identified or used, do not change host configuration or edit outside the repo. Give the exact canonical block and `docs/agents/issue-tracker.md`, `docs/agents/domain.md`, and `docs/agents/triage-labels.md` only when configured. Tell the user to point their host's loaded project instructions to the canonical block and configuration paths, then reload using the host's mechanism. Do not claim discovery succeeded without verification.

Show the user a draft of:

- The `## Agent skills` block and its exact canonical instruction file
- The contents of `docs/agents/issue-tracker.md`, `docs/agents/domain.md`, and, when Section B is needed, `docs/agents/triage-labels.md`
- Any pointer in a verified loaded file, its exact path and relative target, and all duplicate block removals

List any GitHub or GitLab triage labels that will be created. Let the user edit the draft, then wait for approval before any config, file migration, or label writes.

### 4. Write

Use the instruction file approved in step 3. Update its existing `## Agent skills` block in place, or add the block there if it has none. Apply only approved duplicate removals and pointer changes; preserve unrelated text and never copy the block to a second file.

Tell the user to reload through the host's mechanism. Report loading as unverified unless established by host evidence or explicit confirmation.

The block:

```markdown
## Agent skills

### Issue tracker

[one-line summary of where issues are tracked]. See `docs/agents/issue-tracker.md`.

### Triage labels

[one-line summary of the label vocabulary]. See `docs/agents/triage-labels.md`.

### Domain docs

[one-line summary of layout: "single-context" or "multi-context"]. See `docs/agents/domain.md`.
```

On GitLab, end the `### Issue tracker` summary with: "Write merge request (MR) descriptions with the `pr` skill."

Include the `### Triage labels` sub-block and write `docs/agents/triage-labels.md` only when Section B ran. Otherwise omit new label configuration and leave any existing label file untouched.

When Section B ran on GitHub or GitLab, create each approved label the verified tracker lacks (`gh label create --repo <owner>/<repo>` on GitHub, `glab label create` on GitLab). Use the confirmed repository, not a guessed upstream target.

Then write the docs files using the seed templates in this skill folder as a starting point:

- [issue-tracker-github.md](./issue-tracker-github.md): GitHub issue tracker
- [issue-tracker-gitlab.md](./issue-tracker-gitlab.md): GitLab issue tracker
- [issue-tracker-local.md](./issue-tracker-local.md): local-markdown issue tracker
- [triage-labels.md](./triage-labels.md): label mapping (only when Section B ran)
- [domain.md](./domain.md): domain doc consumer rules + layout

For "other" issue trackers, write `docs/agents/issue-tracker.md` from scratch using the user's description.

### 5. Done

Tell the user what was configured and whether discovery was verified. Mention they can edit `docs/agents/*.md` directly later; re-running this skill is only necessary if they want to switch issue trackers or restart from scratch.
