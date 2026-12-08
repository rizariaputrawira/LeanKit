# leankit

Harness-agnostic agent skills for software engineering and everyday workflows, with Oh My Pi as the default and tested path, and GitHub Issues as the default tracker.

[Skill usage](./SKILL-USAGE.md) · [How agents work](./AGENT-WORKFLOW.md)

Based on [upstream skills](https://github.com/mattpocock/skills). The root [LICENSE](./LICENSE) covers original leankit material, while [LICENSE.matt](./LICENSE.matt) retains the upstream MIT notice and [LICENSE.egm](./skills/engineering/egm-protocol/LICENSE.egm) covers Apache-2.0 upstream-derived portions. See [NOTICE](./NOTICE) for scope and other attribution. When redistributing an individual skill, keep its complete directory, including all `LICENSE*` files and `SOURCES.md`.

## Quickstart

Pick one installation route per harness. If switching, disable overlapping upstream or copied installs.

### Install in Oh My Pi

From the `leankit` repository root:

```bash
omp plugin marketplace add "$PWD"
omp plugin install leankit@rizariaputrawira
```

Alternatively, if you can access the published repository:

```bash
omp plugin marketplace add rizariaputrawira/leankit
omp plugin install leankit@rizariaputrawira
```

Use one source, not both: they share the marketplace name `rizariaputrawira`. Start a new `omp` session after installation.

To refresh manually, update the catalog and then reinstall the cached plugin. A catalog update alone does not recopy a local install; the named upgrade reinstalls it even at the same version:

```bash
omp plugin marketplace update rizariaputrawira
omp plugin upgrade leankit@rizariaputrawira
```

In an existing OMP TUI, run `/reload-plugins` to reload the skills.

Run `omp skill list --json` to diagnose discovery. Each `filePath` should point to the leankit cache, not an upstream copy; `hide: true` is expected for user-invoked skills, including `setup-leankit`, `ask-leankit` and `egm`. If a bare name resolves to an overlapping installation, disable or remove that installation, reload, and inspect again.

**Migrating from skills-kit:** The new `leankit@rizariaputrawira` is a separate install ID, not an upgrade of the old ID. For an existing OMP marketplace configuration, first run `omp plugin marketplace update rizariaputrawira`, then install the new ID in the same scope as the old install. If switching to a local checkout, replace the old marketplace source with the local source instead of adding a second source with the same marketplace name.

After the new install succeeds, disable the old ID with `omp plugin disable skills-kit@rizariaputrawira --scope user`. Use `--scope project` for a project-scoped install, and handle every scope where the old ID was installed. Start a new session. For direct installs, replace the old `ask-skills-kit` and `setup-skills-kit` copies or symlinks with the new names. Existing project configuration does not need to be recreated.

Maintainers: run `npm ci` then `npm run check-omp` with OMP on PATH to verify the marketplace locally (tested baseline: 19.4.4).

### Set up your project

For integrated design through verification, start `/skill:egm` with your goal or the exact accessible plan, design, ticket or spec. Local work needs no tracker setup. For a small, settled change, you can also ask directly; if unsure which route fits, start `/skill:ask-leankit`, which recommends a route and stops.

When the chosen workflow lacks required project configuration, run `/skill:setup-leankit` from **your project's root**. Setup recommends GitHub Issues unless the project already has a configured tracker. You can explicitly choose GitLab, local Markdown, or another tracker. Existing repo configuration still works after the command rename.

`/skill:<name>` is OMP's syntax for the `/name` labels in the [guides](./docs). With the Claude Code plugin, use `/leankit:egm`, `/leankit:ask-leankit` and, when needed, `/leankit:setup-leankit` instead.

## Other installation routes

The hosted commands below require access to the published `rizariaputrawira/leankit` repository. The marketplace adapters share the Claude-compatible catalog; Gemini installs the two buckets directly. OMP is the tested runtime. The other adapters are documented routes, not runtime verification of this fork. If your host or version cannot load its marketplace adapter, use the directory route below.

<details>
<summary><strong>Claude Code</strong></summary>

```bash
claude plugin marketplace add rizariaputrawira/leankit
claude plugin install leankit@rizariaputrawira
```

For third-party marketplaces, enable auto-updates in Claude Code if you want automatic refreshes.

</details>

<details>
<summary><strong>Codex</strong></summary>

```bash
codex plugin marketplace add rizariaputrawira/leankit
codex plugin add leankit@rizariaputrawira
```

Refresh the marketplace catalog with `codex plugin marketplace upgrade rizariaputrawira`. This does not guarantee that an installed plugin refreshes automatically.

</details>

<details>
<summary><strong>GitHub Copilot</strong> (CLI and VS Code)</summary>

```bash
copilot plugin marketplace add rizariaputrawira/leankit
copilot plugin install leankit@rizariaputrawira
```

Then, once, add to `~/.copilot/settings.json`:

```json
{
  "extraKnownMarketplaces": {
    "rizariaputrawira": { "source": { "source": "github", "repo": "rizariaputrawira/leankit" }, "autoUpdate": true }
  }
}
```

In VS Code, run **Chat: Install Plugin From Source** and enter `https://github.com/rizariaputrawira/leankit`. VS Code checks for updates daily by default.

</details>

<details>
<summary><strong>Gemini CLI</strong> (manual updates)</summary>

```bash
gemini skills install https://github.com/rizariaputrawira/leankit.git --path skills/engineering
gemini skills install https://github.com/rizariaputrawira/leankit.git --path skills/productivity
```

Re-run both commands to update.

</details>

<details>
<summary><strong>Local checkout or manual skill directories</strong></summary>

From the consuming workspace, run:

```bash
npx skills@latest add "/absolute/path/to/leankit"
```

Choose the runner and skills when prompted. Use `-a <agent>` to select a runner, or `--copy` to install copies. Check the [same-scope dependency table](#single-skill-dependencies). To update, update the checkout and rerun the same add command for the same selection.

Alternatively, manually copy each complete skill directory you need from those listed in [the manifest](./.claude-plugin/plugin.json) to your active harness's supported skill location. Preserve each skill's directory name, assets, `agents/openai.yaml`, and notices. Do not overwrite an existing install from a different source.

</details>

<details>
<summary><strong>Any other agent, or editable files</strong> (manual updates)</summary>

```bash
npx skills@latest add rizariaputrawira/leankit -a <agent>  # cursor, opencode, devin, windsurf, amp, pi; omit -a to choose
```

When the installer asks which skills to take, include `setup-leankit` only for routes that need its configuration. To update, run `npx skills@latest update`, and re-run `add` to pick up new skills.

For selective installs, check [single-skill dependencies](./README.md#single-skill-dependencies).

To install or update a single skill:

```bash
npx skills@latest add rizariaputrawira/leankit --skill=<name>
```

```bash
npx skills@latest update <name>
```

For separately installed entries, check [single-skill dependencies](./README.md#single-skill-dependencies).

</details>

### Single-skill dependencies

Install each listed dependency in the same harness and scope before the corresponding step, recursively applying this table to each dependency. Core means the normal route that reaches that step, not preflight for every input. For selective installs, select dependencies from both engineering and productivity buckets; for separate installs, use the same `--skill=<name>` recipe for each selected entry. Do not assume the installer resolves dependencies automatically.

| Entry | Core | Conditional |
| --- | --- | --- |
| `egm` | `egm-protocol` for artifacts, challenge and resolution, and native Plan Review | `grilling` for unsettled decisions; `domain-modeling` for active domain work; `research` for a source question; `prototype` for an authorized runnable experiment; `diagnosing-bugs` for a hard unresolved bug or regression; `tdd` at an agreed runnable seam; `code-review` after scoped and integration checks; `pr` only for a requested PR body |
| `egm-bootstrap`, `egm-draft`, `egm-drift-report`, `egm-resolve`, `egm-review`, `egm-review-loop` | `egm-protocol` | |
| `egm-brainstorm` | `egm-protocol` | `grilling` for undecided requirements |
| `grill-me` | `grilling` | |
| `grill-with-docs` | `grilling`, `domain-modeling` | |
| `implement` | `code-review` | `tdd` where a test-first seam is used; `egm-protocol` in active OMP plan mode |
| `implement-spec` | `tdd` in ticket children; `code-review` on integration | `pr` when a draft PR is authorized |
| `improve-codebase-architecture` | `codebase-design` | `grilling`, `domain-modeling` after selecting an opportunity |
| `egm-lite` | `egm-protocol` | `tdd` for requested test-first execution |
| `retro` | `writing-for-agents` | |
| `tdd` | | `codebase-design` when the interface shape is in question |
| `triage` | | `grilling`, `domain-modeling` when the request needs fleshing out |
| `wayfinder` | `grilling`, `domain-modeling` when charting | `research` for research tickets, `prototype` for prototype tickets, and installed model-invoked skills a ticket explicitly names |

Start `setup-leankit` and other human-started next steps through the host's mechanism only when the workflow calls for them. `ask-leankit` passively reads the entry it recommends; it does not require installing the entire kit.

The OMP marketplace package includes the Goldfish adapter. Restart OMP after installing or updating it. In an interactive main session the adapter asks you to approve the exact review batch, then sends only the approved texts to your active authorized first-party OpenAI or Codex model, using its quota separately. Skills-only installs and sessions that hide the adapter record the lenses as `not run` and coverage as `incomplete`. The OMP installation check verifies packaged files, not live dispatch. Other hosts need a proven fresh reviewer restricted to the supplied inputs; see [egm-protocol](./docs/engineering/egm-protocol.md).

The eight Elephant-Goldfish commands use the original `egm-` names (for example, `/skill:egm-review` in OMP); the shared `egm-protocol` helper is local to leankit. OMP's native `/review` still reviews diffs. If the upstream plugin is also installed, inspect `omp skill list --json` and select the command pointing to the leankit cache rather than assuming the bare name belongs to this package.

## Typical workflow

Start [egm](./docs/engineering/egm.md) with a goal or exact accessible artifact for the default integrated workflow: the Elephant frames one plan, independent Goldfish challenge material decisions, you approve execution, and the executor builds and proves the result, returning to the plan when findings require it. An explicit whole-spec request runs the same loop on eligible slices. Local runs need no tracker. Review consent, execution approval and any tracker or branch writes are separate decisions.

Matt's clarification, research, diagnosis and test-first tools are reached at the relevant phase. The individual Elephant-Goldfish commands, [grill-with-docs](./docs/engineering/grill-with-docs.md), [to-spec](./docs/engineering/to-spec.md), [to-tickets](./docs/engineering/to-tickets.md), [implement](./docs/engineering/implement.md), and concurrent [implement-spec](./docs/engineering/implement-spec.md) remain standalone choices, not a required chain. For shorter routes and the distinction between recommendations and model dependencies, see the [flow and relationship map](./docs/engineering/ask-leankit.md#flows-not-skills).

## Reference

**User-invoked** skills run only when a human explicitly starts the named skill, either by selecting it in the host or explicitly asking to run it by name. An automatic host match or another skill's recommendation is not a human start. If loaded implicitly or by another workflow, the agent recommends the skill and stops before executing it. Passive reading, as the router does to describe a skill, is not invocation.

Invocation metadata is host-specific discovery policy, not a universal execution gate. In OMP, `disable-model-invocation: true` hides user-invoked descriptions from model discovery, but explicit `/skill:<name>` commands (when enabled) and `skill://<name>` remain available. Other hosts can interpret or omit this metadata differently; the human-start contract still applies.

**Model-invoked** skills can be invoked by you or reached automatically by the agent. Dependencies load through `skill://<name>` in OMP or the active host's loader or exposed installed path. If neither is exposed, an exact installed `SKILL.md` path supplied by the human can identify the dependency. Verify its name and model-invoked metadata, honor known host exclusions, and resolve companions relative to that installed file. If the dependency is missing, inaccessible, or ambiguous, name it and request installation or the intended path before the dependent step.


### Engineering

Skills for day-to-day software engineering.

**User-invoked**

- **[ask-leankit](./skills/engineering/ask-leankit/SKILL.md)**: Ask which skill or flow fits your situation. A router over the user-invoked skills in this repo.
- **[egm](./skills/engineering/egm/SKILL.md)**: Plan, independently review, and verify a change in one Elephant-Goldfish loop.
- **[grill-with-docs](./skills/engineering/grill-with-docs/SKILL.md)**: Grilling session that also builds your project's domain model, sharpening terminology and updating `GLOSSARY.md` and ADRs inline.
- **[triage](./skills/engineering/triage/SKILL.md)**: Move issues through a state machine of triage roles.
- **[improve-codebase-architecture](./skills/engineering/improve-codebase-architecture/SKILL.md)**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[setup-leankit](./skills/engineering/setup-leankit/SKILL.md)**: Configure the issue tracker, triage labels, and domain docs when a chosen workflow lacks required configuration.
- **[to-spec](./skills/engineering/to-spec/SKILL.md)**: Turn the current conversation into a spec and publish it to the issue tracker. No interview, just synthesizes what you've already discussed.
- **[to-tickets](./skills/engineering/to-tickets/SKILL.md)**: Break any plan, spec, or conversation into a set of tracer-bullet tickets, each declaring its blocking edges, written as text in a local file, or as native blocking links on a real tracker.
- **[implement](./skills/engineering/implement/SKILL.md)**: Build an approved design, plan, spec, or ticket with scoped checks and `/code-review`, leaving changes uncommitted by default.
- **[implement-spec](./skills/engineering/implement-spec/SKILL.md)**: Implement a whole spec on one integration branch. Works the tickets as a task graph, running implementer subagents across the ready frontier for maximum concurrency, then closes out with `/code-review`.
- **[wayfinder](./skills/engineering/wayfinder/SKILL.md)**: Plan a huge chunk of work, more than one agent session can hold, as a shared map of decision tickets on the issue tracker, and resolve them one at a time until the way to the destination is clear.
- **[retro](./skills/engineering/retro/SKILL.md)**: Suggest improvements to the coding agent's environment (navigation, automated checks, coding standards, steering files, tooling) after a session, most severe first.
- **[egm-brainstorm](./skills/engineering/egm-brainstorm/SKILL.md)**: Challenge an idea with fresh reviewers and record the human's decisions.
- **[egm-draft](./skills/engineering/egm-draft/SKILL.md)**: Turn an agreed brief or notes into a design draft.
- **[egm-review](./skills/engineering/egm-review/SKILL.md)**: Review a design through independent Goldfish lenses.
- **[egm-review-loop](./skills/engineering/egm-review-loop/SKILL.md)**: Iterate scoped reviews with human-controlled resolution.
- **[egm-resolve](./skills/engineering/egm-resolve/SKILL.md)**: Decide which review findings to address in a document.
- **[egm-lite](./skills/engineering/egm-lite/SKILL.md)**: Settle a small change in a checklist before implementation.
- **[egm-bootstrap](./skills/engineering/egm-bootstrap/SKILL.md)**: Document subtree contracts without replacing human READMEs.
- **[egm-drift-report](./skills/engineering/egm-drift-report/SKILL.md)**: Compare documented contracts with working-tree code.

**Model-invoked**

- **[egm-protocol](./skills/engineering/egm-protocol/SKILL.md)**: Shared artifacts, reviewer briefs, and finding resolution for active Elephant-Goldfish workflows.

- **[prototype](./skills/engineering/prototype/SKILL.md)**: Build a throwaway prototype to answer a design question, either a single shareable HTML file for state/logic questions, or several radically different UI variations toggleable from one route.
- **[diagnosing-bugs](./skills/engineering/diagnosing-bugs/SKILL.md)**: Disciplined diagnosis loop for hard bugs and performance regressions: build a feedback loop that goes red on this bug → minimise → hypothesise → instrument → fix → regression-test.
- **[research](./skills/engineering/research/SKILL.md)**: Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, delegated when available.
- **[tdd](./skills/engineering/tdd/SKILL.md)**: Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[domain-modeling](./skills/engineering/domain-modeling/SKILL.md)**: Actively build and sharpen a project's domain model: challenge terms against the glossary, stress-test with edge-case scenarios, and update `GLOSSARY.md` and ADRs inline.
- **[codebase-design](./skills/engineering/codebase-design/SKILL.md)**: Shared discipline and vocabulary for designing deep modules: a lot of behaviour behind a small interface, placed at a clean seam, testable through that interface.
- **[code-review](./skills/engineering/code-review/SKILL.md)**: Two-axis review of the diff since a fixed point: **Standards** (does it follow the repo's coding standards, plus a Fowler smell baseline?) and **Spec** (does it faithfully implement the originating issue/spec?), run in independent sub-agents so neither pollutes the other.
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
