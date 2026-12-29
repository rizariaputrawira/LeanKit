## What it does

`to-tickets` takes a plan, a spec, or the conversation you are in, and breaks it into a set of **tickets** on your issue tracker. Each ticket declares its **blocking edges**: the other tickets that have to finish before it can start.

Every ticket is a **tracer bullet**: a narrow but complete path through every layer of the change (schema, API, UI, tests) that you can demo on its own as soon as it lands. This is what makes the skill different from the obvious way to split work, which is to cut one layer at a time and integrate at the end. It also sizes each ticket to fit in a single fresh context window, because a session that has never seen your spec will pick the ticket up.

## When to reach for it

You start `/to-tickets` by name; see the [README quickstart](../../README.md#quickstart) for host syntax.

| Where you are | What to run |
| --- | --- |
| You have a spec issue and the build spans several sessions | `/to-tickets`, or `/to-tickets #<spec_issue>` |
| The plan or conversation is settled, with no separate spec | `/to-tickets` can slice it directly |
| One approved task fits in one context window | [implement](./implement.md), without creating tickets |
| Decisions are still open | [grill-with-docs](./grill-with-docs.md); record them with [to-spec](./to-spec.md) only if a durable spec helps |

Tickets that `to-tickets` produced are fully specified by construction. Don't run [triage](./triage.md) over them. Selection still requires every declared blocker to be verified complete; an AFK picker must exclude parent specs and open or unknown blockers, not rely on the label alone.

## Prerequisites

Use the configured tracker. Start [setup-leankit](./setup-leankit.md) only if required configuration is missing or unusable. Remote tickets use the configured `ready-for-agent` mapping unless you opt out of the label. Local Markdown uses the fixed `ready-for-agent` status and needs no remote or label mapping.

## Tracer bullets, not layers

A **horizontal** slice ships one layer of the change. Nothing works until every layer has landed, and each ticket's acceptance criteria have to reach into work that another ticket owns. A **vertical** slice (the tracer bullet) ships one thin path through all the layers at once, so it is verifiable alone and owns everything it grades.

This is the rule people break most often. One team ran a 26-ticket stack sliced by layer (corpus, producer, aggregator, selector) and got roughly twenty agent runs per closed ticket, about three quarters of them rework. Their own post-mortem traced every failure class back to the horizontal slicing rather than to the implementations.

Before publishing, `to-tickets` orders prefactoring first and verifies unique references and resolved, acyclic dependencies. The [proposal gate](./egm-protocol.md#the-goldfish-boundary) assesses the exact slices and edges, including material revisions, even when the input spec was approved. Cross-ticket ordering calls for separate design and readiness checks without a plan heading; if readiness genuinely has no scope, the agent records why. Complete required review before approval. Separately approve the exact tickets, edges, labels and destination before tracker writes; publication does not authorize implementation.

If publication stops partway through, `to-tickets` retains confirmed ticket IDs and pending links or labels. Reconciliation comes before any retry, so a failed link does not create a duplicate ticket.

## Blocking edges

The edges are the point of the artifact. They work in two ways, depending on the tracker:

| Tracker | Where the edges live |
| --- | --- |
| Local Markdown | `Blocked by` in `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, beside the parent `spec.md` when there is one |
| Remote | Native blocking links or explicit body fallback; parent links are separate |

Resolve and verify local and remote edges, including external blockers. Numbering or creating tickets blockers first does not make the first ticket eligible. A ready label is not proof; a parent spec is not a ticket. See the [delivery choices](../../AGENT-WORKFLOW.md#work-that-spans-sessions) for how each route verifies completion.

## The wide-refactor exception

One shape breaks the tracer-bullet rule. A **wide refactor** is a single mechanical change (rename a column, retype a shared symbol) whose **blast radius** covers the whole codebase. One edit breaks thousands of call sites, so no vertical slice can land green.

`to-tickets` sequences that as **expand–contract** instead:

- **Expand**: add the new form beside the old, so nothing breaks.
- **Migrate**: move call sites over in batches sized by blast radius (per package, per directory), one ticket per batch, each blocked by the expand. CI stays green because the old form still exists.
- **Contract**: delete the old form once no caller remains, in a ticket blocked by every migrate batch.

Where even the batches can't stay green alone, they share an integration branch and all block a final integrate-and-verify ticket. CI only has to be green at that ticket.

## Common questions

**It produced twelve tickets for a three-line change.**
Over-decomposition is the most reported problem with this skill, and many users see it. The model defaults to atomic units and loses the grouping that would make them meaningful. The quiz step is where you fix this. Ask it to merge tickets, and it will. There is also a lower limit. If the whole change fits in one context window, you don't need this skill at all. Go straight to [implement](./implement.md).

**The tickets came out one per layer: all the schema in one, all the API in another.**
This is the failure the vertical-slice rule is written against, and the skill still produces it sometimes. Catch it at the quiz step by asking one question per ticket: what can I demo when this is done? A ticket with no answer is a horizontal slice. Some people add a "demo path" line to each ticket for this reason, and report that it pushes the model toward vertical slices.

**On GitHub the tickets weren't created as sub-issues of the spec issue.**
`to-tickets` makes each ticket a sub-issue of its source issue, and the GitHub tracker template gives the command (`gh issue create --parent <n>`, `gh` 2.94+). Re-run [setup-leankit](./setup-leankit.md) to refresh an older `docs/agents/issue-tracker.md`.

**"Blocked by" was written into the issue body instead of a real blocking link.**
GitHub supports native blocking relationships: `gh issue create --blocked-by 12,15`. Because the skill publishes blockers first, their numbers are available at creation time. Body text is a fallback for trackers with no native edge; the ticket template omits `## Blocked by` when the edges are native.

**Where do the local tickets go? The v1.1 notes said a root-level `tickets.md`.**
They did, and that was a bug. A single shared file also caused race conditions when parallel agents wrote to it. Local mode now writes one file per ticket under `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, in dependency order, matching the layout the local tracker template already described. The `NN` prefix is a real ticket ID, so `/implement 03` works instead of retyping a long title.

**It kept truncating when it tried to read my spec.**
A large remote issue can be truncated. Preserving useful context helps, but when you explicitly supply a spec the agent still reads the full body and comments. Give it a complete readable source if the remote fetch falls short.

**The acceptance criteria graded nothing: some passed before any work was done.**
The template asks for criteria and says nothing about whether they can fail, so this happens. Three shapes recur: a criterion already true at the base commit, a criterion that only work in another ticket can satisfy, and one that restates the request rather than deriving from the artifact. Vertical slicing prevents most of it, because a slice that delivers new behaviour fails at the base commit by construction. The check is still worth doing by hand. For each criterion, name the observation that would show it false, and confirm it fails at the commit the implementer starts from.

**The tickets are published. How do I actually run them?**
This skill stops after publication. Choose [one approved ticket, serial spec delivery, or worktree delivery](../../AGENT-WORKFLOW.md#work-that-spans-sessions) separately.

## It's working if

- Every ticket has an answer to "what can I demo when this is done?", and the answer is behaviour, not a layer.
- The list comes back to you numbered, with a "Blocked by" line on each, before anything is published.
- Every blocker, including an external one, has an exact verified reference. An open blocker still holds its dependent.
- Nothing in a ticket body is a file path or a line number, except a snippet a prototype produced.
- Each ticket reads like something a fresh session could finish without you in the room.
- Prefactoring, where it found any, is at the front of the order rather than mixed into feature tickets.

## Where it fits

`to-tickets` makes the graph from a [durable spec](./to-spec.md) or directly from settled inputs. It does not run the graph. See the [flow map](./ask-leankit.md#flows-not-skills) for drafting and delivery choices.
