## What it does

`setup-mykit` answers three questions about one repo: where issues live, what the triage labels are called, and where the domain docs sit. It records the answers as markdown files under `docs/agents/`.

Those files are the only thing that varies between repos. The skills themselves are identical everywhere. They read `docs/agents/issue-tracker.md` at run time and do what it says. That is why the set is not tied to GitHub, and why you never edit a skill file to point it at another tracker. Invoking it with "link the skills to a custom issue tracker" works with anything you can connect to programmatically, with no changes to the skills.

It reads your remotes, existing tracker config, root instruction files and domain docs. It proposes a configuration and waits for approval before writing files or creating labels.

The `/name` labels in these guides are shorthand. See the [README quickstart](../../README.md#quickstart) for the commands in your harness.

## When to reach for it

You invoke this by typing `/setup-mykit`; the agent won't reach for it on its own. Its metadata marks it non-invokable on purpose, so no other skill can fire it for you.

Reach for it only when the chosen workflow lacks usable required configuration. Reuse existing configuration. Local planning and draft review need no tracker.

| Route | Configuration it needs |
| --- | --- |
| Incoming [triage](./triage.md) | Tracker and label vocabulary |
| Generated [tickets](./to-tickets.md) | Tracker; a label mapping only for remote publication with `ready-for-agent` |
| Durable [spec](./to-spec.md) or decision map | Tracker |

A configured ready label does not prove eligibility. Delivery still verifies declared blockers.

## Prerequisites

It writes into the repo you run it in:

| It writes | Where |
| --- | --- |
| `issue-tracker.md` | `docs/agents/` |
| `domain.md` | `docs/agents/` |
| `triage-labels.md` | `docs/agents/`, when using `triage` or publishing remote `to-tickets` with the `ready-for-agent` label |
| An `## Agent skills` block | one canonical in-repo instruction file, identified before approval; a loaded file may also need a pointer |

You commit all of it as markdown. There is no user-level or global mode. The config lives in the repo, so every repo gets its own copy.

## The three decisions

Setup recommends label and domain defaults where applicable. It confirms a usable tracker or asks you to choose without ranking or preselecting an option. It verifies only your affirmative choice; missing support stops that option, and silence or cancellation leaves it unselected.

| Decision | What it proposes | When it asks |
| --- | --- | --- |
| **Issue tracker** | confirm usable configuration or choose Local Markdown, GitHub Issues, GitLab or Other (custom) | always; conflicts require a decision, and remotes and `.scratch/` are evidence only |
| **Triage labels** | preserve an existing mapping, otherwise keep the five canonical names (`needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`) | for `triage` or remote `to-tickets` with `ready-for-agent`; if the intended uses are unknown, setup asks about them |
| **Domain docs** | single-context: one `GLOSSARY.md` plus `docs/adr/` at the root | only if it finds several bounded contexts, and then it offers a multi-context `GLOSSARY-MAP.md` |

When `triage` is known to be available, setup defaults to configuring labels unless you explicitly choose a route without them. Missing catalog access or a skill omitted from discovery does not settle whether it is available. Local Markdown tickets use a fixed status and need no label mapping. If neither intended route needs labels, setup leaves existing label files untouched and adds no label configuration.

The tracker options:

| Option | Where issues live | Needs |
| --- | --- | --- |
| **GitHub** | the confirmed project's GitHub Issues | authenticated `gh`, a matching remote, and accessible GitHub Issues enabled on that repo |
| **GitLab** | the confirmed GitLab project, including host and all subgroups | `glab repo view` resolving that exact project before access and again before the first write |
| **Local markdown** | files under `.scratch/<feature>/` in this repo | nothing, not even a remote |
| **Other** | wherever you say | one paragraph from you describing the workflow |

GitHub, GitLab and Local Markdown ship as templates. You can choose Local Markdown with or without a remote.

Setup inspects legacy `CONTEXT.md` and `CONTEXT-MAP.md` and their references. It previews moves and link updates only for actual domain glossaries or maps with free destinations. Agent instructions, mixed-use files and occupied destinations are reported and left untouched.

"Other" is a full option too. It is how Jira, Linear, Azure DevOps and Beads all work. You describe the workflow, the skill records your prose in `docs/agents/issue-tracker.md`, and the downstream skills follow the prose. Users have already built this: a Jira-over-MCP variant, a Gitea CLI shaped like `gh`, a hand-built local dashboard.

## Common questions

**Do I have to use GitHub?**

No. GitHub, GitLab and local markdown under `.scratch/` all ship as ready-made templates, and anything else works through the "other" path. This is the most-repeated question, in roughly these words: *"hard locked to github"*, *"can I use GitLab / Jira"*, *"what about Azure DevOps"*. The answer is always the same: setup chooses the tracker, not the skill.

**Do I need to re-run it after updating the skills?**

No rerun is needed just because the setup command was renamed. Existing tracker, triage, and domain files still apply. Run setup again if you want to change trackers or regenerate the configuration.

**What if GitHub is selected but `gh` can't resolve the right repo?**

Setup asks you to confirm a GitHub target, choose among candidates, or supply a URL if none is configured. You add the matching remote or fix the `gh` default yourself. Setup waits until `gh` resolves that exact project with Issues enabled. Missing tooling, missing access, disabled Issues, and a fork resolving to its parent are blockers, not reasons to silently switch trackers.

**Which instruction file does setup edit?**

| Situation | What setup proposes |
| --- | --- |
| One existing block in root or verified loaded in-repo files | Keep it where it is. |
| Competing blocks | Ask which is authoritative and show duplicate removals in the approval draft. |
| No block, one verified loaded in-repo file | Add the block there, even if nested. |
| No block, several verified loaded files | Prefer loaded root `AGENTS.md`, then root `CLAUDE.md`; otherwise ask you to choose. |
| No verified loaded in-repo destination | Propose existing root `AGENTS.md`, then existing root `CLAUDE.md`, otherwise create root `AGENTS.md`; automatic discovery is unverified. |

An existing file alone does not prove the harness loads it. A verified import of the canonical file counts. When a verified loaded in-repo file does not load the canonical block, setup proposes one relative pointer there; with several candidates it uses the same root preference or asks you to choose. If no loaded in-repo file can be used, setup gives the exact block and configuration paths and asks you to point your host's instructions there and reload. It never edits outside the repo or changes host configuration. Nothing is written before approval.

**Does it create triage labels?**

When labels are needed and you select GitHub or GitLab, setup shows the missing triage labels and creates them on the verified tracker after you approve the draft. Existing labels and mappings are reused unless you approve changes. Remote `to-tickets` uses the `ready-for-agent` mapping unless you opt out of that label; `triage` uses the vocabulary for its decisions. Setup does not create [wayfinder](./wayfinder.md)'s separate map and ticket-type labels.

**Can I configure the other skills' behaviour here (grilling cadence, question format, tone)?**

No. Setup configures the tracker, labels, and domain-doc layout. Keep preferences as plain instructions in the root file your harness reads.

**Can I keep the config in `~/.claude` instead of committing it to every repo?**

Not today. A user who runs the skills across many repos has an open request for this, but no user-level mode exists. Every repo carries its own `docs/agents/`.

**Isn't it strange to have a skill that configures the other skills?**

One long-standing complaint says yes, in these words: *"having a skill to set up the other skill does not feel right to me: that means the LLM is configuring its own skills."* The trade-off is real. Without a setup step, every skill that touches issues would need its own copy of the tracker instructions. The output is markdown you can read and edit, and that limits the risk. You can read every file it wrote and change it by hand. Make day-to-day changes that way, not with another run.

## It's working if

- `docs/agents/issue-tracker.md` and `docs/agents/domain.md` exist, plus `triage-labels.md` when the chosen workflow needs labels.
- One `## Agent skills` section points at those files; a verified loaded in-repo file loads it directly, by import, or by the approved pointer. Otherwise discovery is explicitly unverified and manual host instructions are supplied.
- The tracker matches what you selected; for GitHub, it is the exact repo you confirmed. The label strings match your tracker.
- Afterwards, `/to-tickets` publishes without asking you where issues live; when configured, remote tickets use the approved label and `/triage` applies the approved vocabulary.
- Nothing in the skill files themselves changed. If setup edited a `SKILL.md`, something went wrong.

## Where it fits

`setup-mykit` is **configuration on demand**, not a prerequisite for every engineering skill. Its readers include [triage](./triage.md), [to-spec](./to-spec.md), [to-tickets](./to-tickets.md), and [wayfinder](./wayfinder.md). [domain-modeling](./domain-modeling.md) uses the domain-doc layout. [ask-mykit](./ask-mykit.md) routes to setup when the selected workflow lacks required configuration.
