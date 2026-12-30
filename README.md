# myKit

Harness-agnostic agent skills for software engineering and everyday workflows.

## Quickstart

Start with a task in your own harness:

> Use ask-mykit to recommend a workflow for this task: I need to change an API without breaking existing clients.

The router recommends a direct request or a named skill and stops. To start a user-invoked skill, select it by name in your harness or explicitly ask to run it. If you already know what you need, skip the router. For example: “Plan this API migration with rollback and verification.”

Local work needs no tracker. If your chosen workflow needs missing project configuration, start `setup-mykit` from your project's root. Confirm an existing tracker or choose Local Markdown, GitHub Issues, GitLab or a custom workflow. There is no default.

### Install

**After the repository moves to rizariaputrawira/mykit:**

```bash
npx skills@latest add rizariaputrawira/mykit
```

**From a local checkout, including before the move:**

```bash
npx skills@latest add "/absolute/path/to/mykit"
```

Substitute the actual absolute checkout path, whatever the folder is named. The installer prompts you to choose your harness and skills. Pick one installation route per harness.

<details>
<summary><strong>Selective installs</strong></summary>

Use `--skill=<name>` with either installer source to select a skill by name, `-a <agent>` to select a harness, or `--copy` to install copies. To update hosted installs, use `npx skills@latest update` and rerun `add` to pick up new skills. To update from a checkout, update the checkout and rerun `add` with the same selection.

See [single-skill dependencies](#single-skill-dependencies) before choosing what to install.

</details>

<details>
<summary><strong>Local checkout or manual skill directories</strong></summary>

If your harness does not use the interactive installer, copy or link each complete skill directory into the harness's supported location. Keep its directory name, companion files, `agents/openai.yaml` and notices. To update copies, replace them from an updated checkout. Do not overwrite an install from a different source.

Find the full directories in the [skill index](#reference).

</details>

<details>
<summary><strong>Gemini CLI</strong></summary>

After the repository moves, install each bucket separately:

```bash
gemini skills install https://github.com/rizariaputrawira/mykit.git --path skills/engineering
gemini skills install https://github.com/rizariaputrawira/mykit.git --path skills/productivity
```

Rerun both commands to update.

</details>

<details>
<summary><strong>Oh My Pi</strong></summary>

From the checkout root, regardless of the folder name:

```bash
omp plugin marketplace add "$PWD"
omp plugin install mykit@rizariaputrawira
```

After the repository moves, you can use `omp plugin marketplace add rizariaputrawira/mykit` instead of adding the checkout. Use one source: both share the marketplace name `rizariaputrawira`. Start a new `omp` session after installing.

Run `omp plugin list --json` for the new install's cache path and `omp skill list --json` for discovery. Verify that the entries' `filePath` values are inside the new plugin's cache: `hide: true` for `ask-mykit` and `setup-mykit`, and `hide: false` for `egm-protocol`. Do not assume a bare name belongs to this install if another copy shadows it.

To refresh an existing **myKit** install, update the catalog and then recopy the plugin. A catalog update alone does not recopy a local install; the named upgrade refreshes it even at the same version:

```bash
omp plugin marketplace update rizariaputrawira
omp plugin upgrade mykit@rizariaputrawira
```

Restart OMP or run `/reload-plugins` in the TUI, then check discovery again.

Use `/skill:<name>` for the guides' `/name` labels. User-invoked skills are hidden from model discovery, not from explicit selection. Model dependencies load via `skill://<name>`; verify the installed alias and resolve companions beside that entry. For introduced bugs, native `/review` reviews a diff; it does not review drafts or Standards and Spec conformance.

Use plain-language requests in chat or in native Plan Review (`/plan`); entering `/plan` alone starts no workflow. The `implement` skill also needs `egm-protocol` when using native Plan Review. A live Goldfish review needs the full plugin with matching skill and adapter versions, an interactive main session and a permitted first-party OpenAI/Codex reviewer model. The adapter announces scope, lenses, evidence labels and quota use before dispatch. Skills-only installs do not include the adapter.

#### Switching from an old OMP plugin ID

`mykit@rizariaputrawira` is a separate install, not an upgrade of `leankit@rizariaputrawira` or `skills-kit@rizariaputrawira`. Do not uninstall either predecessor during the switch.

1. Save the current `rizariaputrawira` marketplace source, plugin IDs, scopes, enabled flags and working copies. Use `omp plugin marketplace list` and `omp plugin list --json`; check from each affected project. Keep a copy of the current marketplace and plugin configuration so you can restore the recorded state without re-fetching an old source.
2. Prove the new source first with a temporary home, no inherited OMP profile and an empty project. Install the new ID there and check its own cache path and all three named entries as above. If the new source cannot be reached or discovery fails, stop; leave working installs unchanged.
3. In the real installation, update the existing marketplace if its source is still correct, or replace that one source with the verified source. Do not add a second marketplace under the same name. Install the new ID with `omp plugin install mykit@rizariaputrawira --scope user` or `--scope project` from the consuming project, in every scope that has a predecessor. Keep the old installs and their flags until the new install has passed the cache and discovery checks in the affected projects. If coexisting copies make provenance unclear, stop rather than guessing.
4. After verification, disable each previously enabled old ID with `omp plugin disable <old-id> --scope user` or `--scope project` in its matching scope. Leave previously disabled old entries disabled. If all predecessors were disabled in a scope, leave the new entry disabled there too. Restart and verify discovery for the enabled scopes and compare flags from every affected project.
5. If any check after changing the real installation fails, restore the saved marketplace source and prior enabled flags in both scopes. Use `omp plugin enable <old-id> --scope user` or `--scope project` only for previously enabled entries, and disable any newly enabled myKit entries in the matching scopes. Recheck both scopes in a fresh session. Do not remove an old install to fix failed discovery.

Maintainers can run `npm ci` and `npm run check-omp` with OMP on PATH (tested baseline: 19.4.4).

</details>

### Updating from an earlier release

For direct installs, replace old `ask-leankit`, `setup-leankit`, `ask-skills-kit` and `setup-skills-kit` copies or links with `ask-mykit` and `setup-mykit`. Update other copied skills from the same source so their references agree. Keep existing project configuration. If you installed an old plugin, use the host-specific switch instructions above rather than upgrading across IDs.

The nine named Elephant-Goldfish commands were retired without aliases. Remove stale standalone copies when updating and use the [nine replacement requests](./docs/engineering/egm-protocol.md#what-to-ask-for).

## Single-skill dependencies

The 13-skill core is a suggested selection, not a prerequisite: `ask-mykit`, `egm-protocol`, `grilling`, `grill-with-docs`, `domain-modeling`, `codebase-design`, `tdd`, `code-review`, `diagnosing-bugs`, `implement`, `pr`, `handoff`, and `setup-mykit`. Extended is every other catalog entry. Install complete directories and add only the dependencies needed by the branch you choose.

Install dependencies in the same harness and scope before the branch that needs them. In the table, Core means required on the indicated route, not preflight for every input. Select complete directories from either bucket or repeat the `--skill=<name>` recipe for each. The installer does not resolve dependencies. `research` and `prototype` are conditional additions, not substitutes; `ask-mykit` maps the full catalog and asks for installation only when the recommended branch needs it.

| Entry | Core | Conditional |
| --- | --- | --- |
| `egm-protocol` | | `grilling`, `domain-modeling`, `research`, `prototype` or `diagnosing-bugs` when the plan needs them; `tdd` at an agreed seam, `code-review` after execution checks, `pr` for a requested body |
| `to-spec`, `to-tickets` | | `egm-protocol` for a material proposal before publication |
| `grill-me` | `grilling` | |
| `grill-with-docs` | `grilling`, `domain-modeling` | |
| `implement` | `tdd` before behavior edits; `code-review` after checks | `egm-protocol` for a new material decision |
| `implement-spec` | `tdd` in ticket children; `code-review` on integration | main loads `egm-protocol` for a new material decision; `pr` when a draft PR is authorized |
| `improve-codebase-architecture` | `codebase-design` | `grilling`, `domain-modeling` after selecting an opportunity |
| `retro` | `writing-for-agents` | |
| `tdd` | | `codebase-design` when the interface shape is in question |
| `triage` | | `grilling`, `domain-modeling` when the request needs fleshing out |
| `wayfinder` | `grilling`, `domain-modeling` when charting | `research` for research tickets, `prototype` for prototype tickets, and installed model-invoked skills a ticket explicitly names |

Start `setup-mykit` and other human-started next steps through the host's mechanism only when the workflow calls for them. `ask-mykit` passively reads the entry it recommends; it does not require installing the entire kit.

Portable review requires proven isolation and explicit per-batch consent. Missing or incomplete coverage blocks a required gate, not a routine skip.

## Typical workflow

| If you want to… | Start here |
| --- | --- |
| Fix settled, authorized small work | Ask directly, e.g. “Fix the spelling in `README.md`.” No workflow or tracker needed. |
| Get a recommendation only | Ask “Use `ask-mykit` to recommend a workflow for this task.” |
| Plan a migration or review a draft | Ask “Plan this API migration with rollback and verification” or “Review `design.md` before coding.” The former challenges design and readiness when required; the latter is staged review only by default. |
| Find introduced bugs in a diff | Ask “Review the diff from `main` for introduced bugs only. Report findings without editing files.” |
| Check Standards and Spec conformance | Ask for [code-review](./docs/engineering/code-review.md) with a commit, branch, tag or merge-base and the applicable spec. |
| Build one approved task or eligible ticket | Start `implement` by name. |
| Deliver an approved spec on one branch without concurrent writers | Ask “Deliver `<spec>` serially.” |
| Deliver an approved spec through ticket worktrees | Start `implement-spec` by name when delegated checks are compatible. Eligible tickets can run in parallel; integration is serial. |

See [example requests](./SKILL-USAGE.md) and the [delivery choices](./AGENT-WORKFLOW.md#work-that-spans-sessions).

## Reference

**User-invoked** skills run only when a human explicitly starts the named skill, either by selecting it in the host or explicitly asking to run it by name. An automatic host match or another skill's recommendation is not a human start. If loaded implicitly or by another workflow, the agent recommends the skill and stops before executing it. Passive reading, as the router does to describe a skill, is not invocation.

Invocation metadata is host-specific discovery policy. A host can hide, expose or omit metadata without changing the human-start contract.

**Model-invoked** skills can be invoked by you or reached automatically by the agent. Load dependencies through the active host's loader or exposed installed path. If neither is exposed, an exact installed `SKILL.md` path supplied by the human can identify the dependency. Verify its name and model-invoked metadata, honor known host exclusions, and resolve companions relative to that installed file. If the dependency is missing, inaccessible, or ambiguous, name it and request installation or the intended path before the dependent step.

### Engineering

Skills for day-to-day software engineering.

**User-invoked**

- **[ask-mykit](./skills/engineering/ask-mykit/SKILL.md)**: Recommend the shortest direct request or named skill without running it.
- **[grill-with-docs](./skills/engineering/grill-with-docs/SKILL.md)**: Grilling session that also builds your project's domain model, sharpening terminology and updating `GLOSSARY.md` and ADRs inline.
- **[triage](./skills/engineering/triage/SKILL.md)**: Move issues through a state machine of triage roles.
- **[improve-codebase-architecture](./skills/engineering/improve-codebase-architecture/SKILL.md)**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[setup-mykit](./skills/engineering/setup-mykit/SKILL.md)**: Configure the issue tracker, triage labels, and domain docs when a chosen workflow lacks required configuration.
- **[to-spec](./skills/engineering/to-spec/SKILL.md)**: Synthesize settled decisions into a durable spec and write it to the configured tracker after approval.
- **[to-tickets](./skills/engineering/to-tickets/SKILL.md)**: Slice settled inputs into tracer-bullet tickets with verified blocking edges on the configured tracker.
- **[implement](./skills/engineering/implement/SKILL.md)**: Build one approved task or eligible ticket with scoped checks and conformance review, uncommitted by default.
- **[implement-spec](./skills/engineering/implement-spec/SKILL.md)**: Deliver an approved spec through fresh ticket worktrees, serial landings and final conformance.
- **[wayfinder](./skills/engineering/wayfinder/SKILL.md)**: Plan a huge chunk of work, more than one agent session can hold, as a shared map of decision tickets on the issue tracker, and resolve them one at a time until the way to the destination is clear.
- **[retro](./skills/engineering/retro/SKILL.md)**: Suggest improvements to the coding agent's environment (navigation, automated checks, coding standards, steering files, tooling) after a session, most severe first.

**Model-invoked**

- **[egm-protocol](./skills/engineering/egm-protocol/SKILL.md)**: Plan and review in plain language, resolve findings, execute approved work and check code contracts.

- **[prototype](./skills/engineering/prototype/SKILL.md)**: Build a throwaway prototype to answer a design question, either a single shareable HTML file for state/logic questions, or several radically different UI variations toggleable from one route.
- **[diagnosing-bugs](./skills/engineering/diagnosing-bugs/SKILL.md)**: Disciplined diagnosis loop for hard bugs and performance regressions: build a feedback loop that goes red on this bug → minimise → hypothesise → instrument → fix → regression-test.
- **[research](./skills/engineering/research/SKILL.md)**: Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, delegated when available.
- **[tdd](./skills/engineering/tdd/SKILL.md)**: Test-driven development with a red-green loop. Builds features or fixes bugs one vertical slice at a time.
- **[domain-modeling](./skills/engineering/domain-modeling/SKILL.md)**: Actively build and sharpen a project's domain model: challenge terms against the glossary, stress-test with edge-case scenarios, and update `GLOSSARY.md` and ADRs inline.
- **[codebase-design](./skills/engineering/codebase-design/SKILL.md)**: Shared discipline and vocabulary for designing deep modules: a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface.
- **[code-review](./skills/engineering/code-review/SKILL.md)**: Review Standards and Spec conformance against a fixed point, with separate reviewers when independence is required.
- **[pr](./skills/engineering/pr/SKILL.md)**: The shape a pull request body should take: a summary as the smallest visual that makes the change clear, before/after evidence that it works, and a merge-danger call (one-way or two-way door, plus blast radius).
- **[wizard](./skills/engineering/wizard/SKILL.md)**: Generate an interactive bash wizard that walks a human through steps only they can perform: provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover.

### Productivity

General workflow tools, not code-specific.

**User-invoked**

- **[grill-me](./skills/productivity/grill-me/SKILL.md)**: Get relentlessly interviewed about a plan or design until every branch of the design tree is resolved.
- **[handoff](./skills/productivity/handoff/SKILL.md)**: Compact the current conversation into a handoff document so another agent can continue the work.
- **[teach](./skills/productivity/teach/SKILL.md)**: Teach the user a new skill or concept over multiple sessions, using the current directory as a stateful teaching workspace.
- **[to-questionnaire](./skills/productivity/to-questionnaire/SKILL.md)**: Turn a decision you can't answer alone into a Markdown questionnaire for the one person who can, filled in async, or together over a meeting. It grills you about the send (who it's for, what you need back), not the subject.
- **[wait-what](./skills/productivity/wait-what/SKILL.md)**: Fire this the moment a message doesn't land. The agent re-pitches it with the context you're missing, in plain English, using your `GLOSSARY.md` vocabulary.

**Model-invoked**

- **[grilling](./skills/productivity/grilling/SKILL.md)**: Interview the user relentlessly about a plan, decision, or idea until every branch of the design tree is resolved. The reusable interview primitive behind `grill-me`, `grill-with-docs`, `triage`, `wayfinder` and `improve-codebase-architecture`.
- **[writing-for-agents](./skills/productivity/writing-for-agents/SKILL.md)**: Writing documents for agents: skills, AGENTS.md/CLAUDE.md, and any doc an agent reaches by a pointer.

## Licensing

Based on [upstream skills](https://github.com/mattpocock/skills). The root [LICENSE](./LICENSE) covers original myKit material, while [LICENSE.matt](./LICENSE.matt) retains the upstream MIT notice and [LICENSE.egm](./skills/engineering/egm-protocol/LICENSE.egm) covers Apache-2.0 upstream-derived portions. See [NOTICE](./NOTICE) for scope and other attribution. When redistributing an individual skill, keep its complete directory, including all `LICENSE*` files and `SOURCES.md`.
