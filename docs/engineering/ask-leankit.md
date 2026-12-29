## What it does

`ask-leankit` is the router over the skills in this repo. You describe the situation you are in (an idea you cannot start, a pile of incoming bug reports, a session that has run long), and it names the skill or the sequence of skills that fits, plus where the human decisions in that sequence sit.

It recommends and stops. It reads the relevant skill instructions as reference, but it does not grill, write a spec, or start the skill it names. It maps the skills in this repo, not everything you have installed.

## When to reach for it

You invoke `/ask-leankit` yourself; the agent won't reach for it on its own. The `/name` labels in these guides are shorthand; see the [README quickstart](../../README.md#quickstart) for the commands in your harness.

| Your situation | What the router gives back |
| --- | --- |
| Settled, authorized spelling fix | Ask “Fix the typo in `README.md`” directly; no workflow or tracker needed. |
| Planning only | Ask “Plan the API migration with rollback and verification; don't implement yet” through [engineering planning and review](./egm-protocol.md). Entering `/plan` alone does not start the workflow. |
| An interrupted approved build | “Resume `<exact execution.md path>` within the approved scope.” A recommendation is not write authority. |
| Bugs and requests arriving from other people | The [triage](./triage.md) on-ramp, and why tickets you generated yourself don't belong on it |
| Two skills that look interchangeable | The line between them, and it is usually one concrete test rather than a matter of taste. [grill-me](../productivity/grill-me.md) or [grill-with-docs](./grill-with-docs.md) turns on whether you are in a working directory; [grill-with-docs](./grill-with-docs.md) or [wayfinder](./wayfinder.md) turns on whether the effort fits one session |
| A long session and a decision about the context | The ordered tree over the five options at a phase boundary |
| A design to challenge before coding | Ask for [independent draft review](./egm-protocol.md#what-to-ask-for) and give the exact draft path |
| A settled change needing planning and approval | The host's planning and approval action, such as OMP native `/plan`, or a written plan and explicit approval |
| A diff to review | A bug-only diff review (OMP native `/review`), or [code-review](./code-review.md) for Standards + Spec against a fixed point |
| A skill you have already picked | Nothing useful. Invoke that skill directly. |

## Prerequisites

The router names skills; it does not install them. Everything it points at has to be installed for the recommendation to be actionable, and it only knows the promoted skills in this repo.

Tracker-dependent routes such as `triage`, `to-spec`, `to-tickets`, and `wayfinder` need a configured issue tracker. Run [setup-leankit](./setup-leankit.md) only when the selected route lacks required configuration. Local plans and draft reviews need no tracker; whole-spec tracker delivery does.

## Flows, not skills

The **flow** is a suggested route, not a mandatory pipeline or permission to invoke a skill. Model-invoked skills may also be reached directly. Tracker setup is needed only when the selected route lacks its required configuration.

```mermaid
flowchart TD
  Router["ask-leankit: verifies, recommends and stops"]
  Router --> Direct["Recommend direct work for a settled local change"]
  Router --> Planning["Engineering planning: goal or exact artifact"]
  Router --> Triage["triage: incoming issues"]
  Router --> Wayfinder["wayfinder: unresolved large effort"]
  Triage -->|human requests planning for eligible ticket| Planning
  Wayfinder -->|human requests planning from settled decisions| Planning
  Planning --> Loop["Frame and challenge when warranted; build and prove only if authorized"]
  Router --> Slices["Explicit serial whole-spec request: deliver eligible slices"]
  Router --> Review["Standalone design or diff review"]
  Router --> Concurrent["Explicit concurrent delivery with compatible worktrees and delegated checks: implement-spec"]
  Router --> Standalone["Standalone skills and context tools"]
```

The router reads installed skill instructions before recommending them and verifies the intended source and invocation metadata. It then stops: for planning and proposal review it gives you an example request and the exact artifact pointer to supply, rather than starting the workflow or dispatching reviewers. A hidden OMP entry is not necessarily missing; check `omp skill list --json` for its path and visibility if the source is ambiguous.

These are actual named model-load edges, not human phase handoffs:

```mermaid
flowchart LR
  Protocol["egm-protocol"] -->|unsettled decisions| Grilling
  Protocol -->|active domain work| Domain
  Protocol -->|primary-source question| Research
  Protocol -->|authorized runnable experiment| Prototype
  Protocol -->|hard unresolved bug or regression| Diagnose["diagnosing-bugs"]
  Protocol -->|agreed runnable behavioral seam| TDD
  Protocol -->|after scoped and integration checks| Review["code-review"]
  Protocol -->|requested PR body| PRBody["pr"]
  GrillMe["grill-me"] --> Grilling["grilling"]
  GrillDocs["grill-with-docs"] --> Grilling
  GrillDocs --> Domain["domain-modeling"]
  Triage["triage"] -->|if clarification needed| Grilling
  Triage -->|same condition| Domain
  Wayfinder["wayfinder"] --> Grilling
  Wayfinder --> Domain
  Wayfinder -->|research decision| Research["research"]
  Wayfinder -->|prototype decision| Prototype["prototype"]
  Wayfinder -->|enabled model skill named in ticket| Named["named skill"]
  Architecture["improve-codebase-architecture"] --> Design["codebase-design"]
  Architecture -->|candidate selected| Grilling
  Architecture -->|candidate selected| Domain
  Implement["implement"] -->|where applicable| TDD["tdd"]
  Implement --> Review["code-review"]
  Whole["implement-spec"] -->|inside ticket children| TDD
  Whole --> Review
  Whole -->|authorized PR body only| PRBody["pr"]
  Implement -->|active OMP Plan Review or new material decision| Protocol
  Whole -->|new material decision in main session| Protocol
  Spec["to-spec"] -->|if challenge required before publication| Protocol
  Tickets["to-tickets"] -->|if challenge required before publication| Protocol
  TDD -->|interface in question| Design
  Retro["retro"] --> Writing["writing-for-agents"]
```

For explicitly requested independent work in OMP, use native orchestration if available, with main owning integration and checks. See [OMP orchestration](./omp-orchestration.md) for activation and limits.

## Standalone design and review

The model selects [engineering planning and review](./egm-protocol.md#what-to-ask-for) from a concrete request. Ask for only the artifact or review you need; there is no required brainstorm-to-build pipeline.

| Situation | Example request or route |
| --- | --- |
| Explore approaches or write up a settled design | “Write a concepts brief for bulk import” or “Write a design draft from `concepts-brief.md`” |
| Challenge an existing draft | “Review `design.md`.” Staged, report-only by default; continue explicitly. For deep review in OMP, ask “Review `design.md` deeply” from native `/plan`. |
| Recheck selected findings after a revision | “Run a targeted deep recheck of the selected findings,” with the exact target, prior report and finding IDs |
| Start or resume bounded review | “Review `design.md` for up to two rounds using `criteria.md`” or “Resume `<exact review-loop.md path>`.” |
| Resolve findings without authorizing edits | “Help resolve `<exact review-loop.md path>`, round 2; propose edits first.” |
| Deliver the approved graph without concurrent writers | “Deliver `<spec>` serially.” This is a separate choice, not the next step after an ordinary build. |
| One small change | “Make a checklist for this local setting rename and wait before implementing” |
| Document a subtree or check existing contracts | “Preview `EGM.md` contracts for `src/billing/`” or “Write a dated two-way drift report for `src/billing/EGM.md`” |
| Review implemented changes against Standards + Spec | [code-review](./code-review.md) |
| Find newly introduced diff bugs | The host's bug-review flow, such as OMP native `/review`, or a scoped bug-only review in chat |

Keep the reviewed design, pass it explicitly to [to-spec](./to-spec.md) or [to-tickets](./to-tickets.md), or hand its exact path to planning and approval as described in the [protocol guide](./egm-protocol.md). In OMP outside plan mode, the human can enter native `/plan` with that pointer. No extra spec or artifact is mandatory for that handoff. The review choices serve different purposes, not sequential execution gates.

## The phase boundary

The skill's other key idea is the **phase boundary**. A phase is a chunk of work inside a session (the grilling, the implementation, the QA), and the boundary between two of them is the only place the question "what do I do with this context?" belongs. Mid-phase there is nothing to decide: continue, or split what is left into subagents.

| Option | Take it when |
| --- | --- |
| **Continue** | The next phase wants this one verbatim, or fits comfortably in the effective context window. It is the only move that keeps the session as a [primary source](./reference-terms.md#primary-source), so rule it out first |
| **Start clean** | Everything behind you is disposable. Start a separate session if the old transcript should stay separate |
| **[handoff](../productivity/handoff.md)** | Something has to travel: a new harness, a new directory, a colleague, a side task forked mid-phase |
| **Subagent** | Delegation is available and the task is scoped tightly enough to run with you away from the keyboard |
| **Compact in place** | None of the above, and the host supports compaction. It is the default, and the tree often ends here |

In OMP, `/new` starts a separate session, `/clear` drops working context in the same session, `/compact <focus>` summarizes in place, and native `/handoff <focus>` performs a structured compact in that same session. `/skill:handoff` writes a portable file. Other hosts use their own commands. If compaction is unavailable and relevant history cannot fit, use a human-run handoff into a fresh session.

Handoff buys portability. Compacting is the last option in the tree, not the first, because each of the four options above it is cheaper or more precise.

## Common questions

**Isn't there just a list of the skills in the right order?**

[Engineering planning and review](./egm-protocol.md) is selected by intent, not by a static sequence. Resolved small work may need no workflow, while standalone reviews and explicitly requested concurrent delivery have their own routes.

**It told me half the skills aren't installed.**

Some user-invoked skills set `disable-model-invocation: true`, so the harness can leave them out of the skill list it injects into the agent's context. That list is not an inventory of installed skills. In a reported session the router treated the spec-and-tickets flow as absent and rerouted to bare `/grilling` and `/tdd`. Check [the OMP catalog](../../.omp-plugin/marketplace.json) for the packaged skills and use the appropriate human command.

**It described a skill's behaviour, and the skill doesn't do that.**

The summaries in the router are for orientation. A past report described a recommendation to skip [to-spec](./to-spec.md) without reading it. The router now explicitly asks the agent to read the skill before describing it or recommending that you skip it. If the trace shows no read, ask it to consult the skill before acting on that advice.

**Why didn't it give me the full sequence?**

The router picks the shortest branch and stops. It opens the context decision tree only at a phase boundary. You can ask for [independent review](./egm-protocol.md#what-to-ask-for) of a finished design or take a bug-only diff to native `/review`. The router starts neither. With a selective install, it asks for a missing skill only when the selected branch needs it.

**Can it route over my own skills, or another author's?**

No. Three separate proposals have asked for a router that reads your local `skills/` directory and recommends from whatever is installed. `ask-leankit` is not that. It is a map of one set, maintained by hand, and it knows nothing about skills you wrote or installed from elsewhere.

**It told me to edit a SKILL.md.**

That advice is often correct, but the edit rarely lasts. Someone asked it how to make [implement](./implement.md) close tickets, was told to add a line to the skill, and saw the problem at once. `npx skills update` overwrites the file, and the plugin install is read-only. Put standing behaviour in your own `CLAUDE.md` or `AGENTS.md`, or say it in the invocation. Changes you make in the prompt survive updates. People point the flow at Linear instead of GitHub this way, or ask it which open tickets could run in parallel.

**It named a skill I don't have, or missed one I do.**

For the nine removed Elephant-Goldfish commands, use the [replacement requests](./egm-protocol.md#what-to-ask-for). Check the changelog for other renames before assuming a skill is gone. `writing-great-skills` became [writing-for-agents](../productivity/writing-for-agents.md) with no alias, `to-prd` became [to-spec](./to-spec.md), and `pathfinder` became [wayfinder](./wayfinder.md). Four skills were retired outright into the skills that absorbed them: `ubiquitous-language`, `design-an-interface`, `qa` and `request-refactor-plan`. If it misses a skill you have, that is the router's own lag, described above.

## It's working if

- It ends by naming what to type and stops there, instead of starting the work itself.
- At a phase boundary it recommends one context action; it does not apply that decision tree mid-phase.
- Where two skills are close, it says which one and why the other is wrong for you.
- Any claim it makes about another skill's behaviour shows up in the trace as it reading that skill's `SKILL.md`.
- You recognise your own situation in what it hands back, rather than the nearest generic scenario.

## Where it fits

`ask-leankit` is a **standalone router** that sits over the whole set. It recommends and stops rather than starting a chain. For integrated planning it points to [engineering planning and review](./egm-protocol.md); [triage](./triage.md) is an on-ramp for incoming work.

It is a secondary source over the skills it describes. Where the router and a `SKILL.md` disagree, the `SKILL.md` is right.
