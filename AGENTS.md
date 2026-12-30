# Repository Guidelines

## Project Overview

myKit ships harness-agnostic agent workflows for software engineering and everyday tasks. Oh My Pi (OMP) is the tested marketplace route. Tracker workflows use confirmed project configuration; there is no default provider. The repository ships prompts and their companion files, not an application.

## Architecture & Data Flow

- The [OMP marketplace catalog](./.omp-plugin/marketplace.json) lists skill directories on the repository-root plugin entry. `SKILL.md` is a skill's entry point. Keep referenced assets with the owning skill.
- [`ask-mykit`](./skills/engineering/ask-mykit/SKILL.md) maps every user-reachable skill and recommends commands without running them. Re-read and update the map when adding, renaming, removing, or changing how a user-reachable skill fits a workflow.
- `setup-mykit` records tracker, triage, and domain-doc configuration in the consuming project. Require setup only when a workflow cannot proceed without that configuration. Workflows keep durable state in workspace artifacts and configured trackers, not an application store.

## Key Directories

- `skills/engineering/` contains code workflows; `skills/productivity/` contains general workflows. Each has a bucket `README.md`.
- `docs/<bucket>/` holds published, human-facing skill guides; `docs/agents/` holds this repository's agent-facing policies.
- `scripts/` contains Bash development helpers and Node validation and release tools. `extensions/` contains the OMP-only Goldfish adapter; its rubrics belong to `egm-protocol`, separate from skill-local Codex metadata.

## Development Commands

Run from the repository root. There is no build, app server, or generic lint/test script.

- `npm ci`: install maintainer dependencies from `package-lock.json`.
- `scripts/list-skills.sh`: list `SKILL.md` paths across the checkout, excluding `node_modules`.
- `scripts/link-skills.sh`: link skills from both buckets into `~/.claude/skills` and `~/.agents/skills`. The script checks both destinations before writing and never replaces existing entries. Move any reported conflicts aside, then re-run. Re-run after adding or renaming a skill; remove stale symlinks after deletion.
- For plugin testing, use the [OMP quickstart](./README.md#quickstart) and inspect `filePath` and `hide` with `omp skill list --json` to distinguish hidden skills from missing or shadowed ones.

## Code Conventions & Common Patterns

- Use a kebab-case skill directory matching the YAML `name` in `SKILL.md`. For user-invoked skills, set `disable-model-invocation: true` in frontmatter and `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. For model-invoked skills, omit both. Use a short human-facing description for the former and explicit triggers for the latter.
- Follow the [invocation contract](./.agents/invocation.md): load named model-invoked dependencies through the host and resolve assets relative to their `SKILL.md`. If a dependency is missing, stop before the dependent step. Let the human start user-invoked prerequisites. In OMP, distinguish a human's `/skill:<name>` from a model dependency's `skill://<name>`.
- In every skill that delegates, request a fresh subagent context and disable inherited conversation where supported. Use the host's result mechanism.
- Follow the existing Node ESM (`.mjs`) and Bash helpers in `scripts/`: resolve repository paths from the script and report validation failures with actionable errors and nonzero exits. The host supplies skill tools and delegation; there is no application DI or async framework.
- Write prose without em dashes. Rewrite the sentence rather than blindly substituting punctuation.

## Important Files

- `README.md`, both bucket indexes, and `.omp-plugin/marketplace.json`: list every shipped skill in the top-level and owning bucket indexes with one-line descriptions and direct `SKILL.md` links under **User-invoked** or **Model-invoked**. Keep the catalog entry's `skills` array in sync.
- [Guide rules](./.agents/writing-docs.md): update `docs/<bucket>/<skill-name>.md` when adding, renaming, or changing a skill; mark the guide archived on removal. Use repo-relative links, send readers to the [top-level README](./README.md) for installation, and check `rizariaputrawira/mykit` issues for reader questions when reachable.
- [Canonical install blocks](./.agents/install-block.md): copy blocks verbatim. Lead with a task and portable installation, with hosted `rizariaputrawira/mykit` and local checkout side by side. Lead with the checkout route only within the OMP disclosure. Manual installs use complete skill directories.
- [NOTICE](./NOTICE), per-skill `SOURCES.md`, and `LICENSE*`: maintain source mappings and keep applicable third-party notices unchanged in each distributed package.
- `.changeset/config.json` and `.github/workflows/release.yml`: Changesets handles version PRs and tags. `npm run version` writes release metadata and syncs the OMP catalog entry's version from `package.json`; `npm run check-plugin-version` checks parity without writing.

## Runtime/Tooling Preferences

Use Node 22 to match CI and npm (`npm@10.9.4` in `package.json`) for maintainer tooling, not Bun. Use Bash for the shell helpers. Put `omp` on `PATH` for marketplace smoke testing (documented baseline: 19.4.4).

## Testing & QA

- CI runs `npm run check-frontmatter` for YAML metadata, invocation pairing, and catalog membership; `npm run check-notices` for source mappings and license bytes; `npm run check-release` for offline versioning; `npm run check-goldfish` for the adapter's dialog-free dispatch, input isolation, and failure handling with a fake completion; and `node --test scripts/check-link-skills.test.mjs` for developer linker safety. These checks do not verify prompt or provider behavior.
- Run `npm run check-omp` for installation or discovery changes. This optional installation/discovery smoke checks selected assets, collision handling, and same-version refresh in a temporary home, not every companion file or a live reviewer dispatch. When the catalog size changes, update the count assertion in `scripts/check-omp.mjs` too.
- For prompt behavior changes, exercise the affected host route and check the resulting recommendation or artifact, not just the metadata. Read through each changed named dependency branch for catalog membership, invocation metadata, missing-dependency stop, and asset containment; read through changed host branches both with and without optional capabilities. Report routes not exercised as unverified.

## Agent skills

### Triage labels

See [triage labels and policy](./docs/agents/triage-labels.md) for the canonical labels and how to record decisions on issues in this repository.
