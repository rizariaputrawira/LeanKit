## What it does

`ask-leankit` is the router over the skills in this repo. You describe the situation you are in (an idea you cannot start, a pile of incoming bug reports, a session that has run long), and it names the skill or the sequence of skills that fits, plus where the human decisions in that sequence sit.

It recommends and stops. It reads the relevant skill instructions as reference, but it does not grill, write a spec, or start the skill it names. It maps the skills in this repo, not everything you have installed.

## When to reach for it

You invoke `/ask-leankit` yourself; the agent won't reach for it on its own. The `/name` labels in these guides are shorthand; see the [README quickstart](../../README.md#quickstart) for the commands in your harness.

| Your situation | What the router gives back |
| --- | --- |
| An idea, and no idea where to start | The head of the main flow, and whether the build is small enough to skip the spec |
| Bugs and requests arriving from other people | The [triage](./triage.md) on-ramp, and why tickets you generated yourself don't belong on it |
| Two skills that look interchangeable | The line between them, and it is usually one concrete test rather than a matter of taste. [grill-me](../productivity/grill-me.md) or [grill-with-docs](./grill-with-docs.md) turns on whether you are in a working directory; [grill-with-docs](./grill-with-docs.md) or [wayfinder](./wayfinder.md) turns on whether the effort fits one session |
| A long session and a decision about the context | The ordered tree over the five options at a phase boundary |
| A design to challenge before coding | The optional Elephant-Goldfish path, or human-started [egm-review](./egm-review.md) with the ready draft path |
| A settled change needing planning and approval | The host's planning and approval action, such as OMP native `/plan`, or a written plan and explicit approval |
| A diff to review | A bug-only diff review (OMP native `/review`), or [code-review](./code-review.md) for Standards + Spec against a fixed point |
| A skill you have already picked | Nothing useful. Invoke that skill directly. |

## Prerequisites

The router names skills; it does not install them. Everything it points at has to be installed for the recommendation to be actionable, and it only knows the promoted skills in this repo.

Tracker-dependent routes such as `triage`, `to-spec`, `to-tickets`, and `wayfinder` need a configured issue tracker. Run [setup-leankit](./setup-leankit.md) only when the selected route lacks required configuration. The Elephant-Goldfish workflows do not need tracker setup unless you choose a tracker-backed handoff.

## Flows, not skills

The **flow** is a suggested route, not a mandatory pipeline or permission to invoke a skill. Model-invoked skills may also be reached directly. Tracker setup is needed only when the selected route lacks its required configuration.

```mermaid
flowchart TD
  Router["ask-leankit: recommends and stops"]
  Router --> Direct["Scoped, settled work: act directly"]
  Router --> Idea["Unsettled idea"]
  Router --> Intake["Incoming issue"]
  Router --> Bug["Hard bug"]
  Router --> Huge["Large, unresolved effort"]
  Router --> Health["Architecture or contract health"]
  Router --> Plan["Plan and obtain approval"]
  Router -->|explicit parallel local work| Coordinate["OMP orchestrate: main owns checks"]
  Idea -->|workspace| Grill["grill-with-docs"]
  Idea -->|stateless| GrillMe["grill-me"]
  Research["research"] --> Grill
  Questionnaire["to-questionnaire"] --> Grill
  Questionnaire --> Spec["to-spec"]
  Grill -->|runnable answer| Prototype["prototype"]
  Prototype -->|answer returns| Grill
  Handoff["handoff: portable file"] -.-> Prototype
  Grill -->|tracker-backed multi-session| Spec
  Grill -->|small or local| Implement["implement"]
  Intake --> Triage["triage"] --> Implement
  Bug --> Diagnose["diagnosing-bugs"] --> Retro["retro"]
  Huge --> Wayfinder["wayfinder"] --> Spec
  Setup["setup-leankit: only if tracker config is missing"] -.-> Triage
  Setup -.-> Wayfinder
  Setup -.-> Spec
  Setup -.-> Tickets["to-tickets"]
  Spec --> Tickets
  Tickets -->|one ticket| Implement
  Tickets -->|whole graph; fresh writers and separate checkouts| Whole["implement-spec"]
  Implement --> Conformance["code-review: Standards and Spec"]
  Whole --> Conformance
  Conformance -->|when writing a PR| PR["pr"]
  Conformance --> Retro
  Router -->|new diff bugs only| NativeReview["Bug-only diff review"]
  Grill -.->|optional challenge| Brainstorm["egm-brainstorm"]
  Research -.-> Brainstorm
  Brainstorm -->|confirm brief| Draft["egm-draft"] --> Design["egm-review: design before coding"]
  Design -->|findings to decide| Resolve["egm-resolve"]
  Design --> Plan
  Resolve --> Plan
  Resolve -->|optional tracker handoff| Spec
  Resolve -->|optional tracker handoff| Tickets
  Router -->|repeated scoped review| Loop["egm-review-loop: resolve inline"]
  Router -->|small checklist and human gate| Lite["egm-lite"]
  Health --> Architecture["improve-codebase-architecture"] -->|selected opportunity| Grill
  Health --> Bootstrap["egm-bootstrap"] --> Drift["egm-drift-report"]
  Router --> Standalone["Other entrances: teach, wait-what, wizard"]
```

These are actual named model-load edges, not human phase handoffs:

```mermaid
flowchart LR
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
  TDD -->|interface in question| Design
  Retro["retro"] --> Writing["writing-for-agents"]
  Brainstorm["egm-brainstorm"] -->|clarify open requirements| Grilling
  Brainstorm --> Protocol["egm-protocol"]
  Draft["egm-draft"] --> Protocol
  EGMReview["egm-review"] --> Protocol
  ReviewLoop["egm-review-loop"] --> Protocol
  Resolve["egm-resolve"] --> Protocol
  Lite["egm-lite"] --> Protocol
  Lite -->|test-first requested| TDD
  Bootstrap["egm-bootstrap"] --> Protocol
  Drift["egm-drift-report"] --> Protocol
```

For explicitly requested independent work in OMP, use native orchestration if available, with main owning integration and checks. See [OMP orchestration](./omp-orchestration.md) for activation and limits.

## An optional design path

The Elephant authors with context; fresh Goldfish reviewers challenge the artifact, and you decide what changes. After grilling or research, you can run [egm-brainstorm](./egm-brainstorm.md). Confirm the resulting brief before starting [egm-draft](./egm-draft.md), then start [egm-review](./egm-review.md) with the draft path. Use [egm-resolve](./egm-resolve.md) when findings need decisions. You start each phase yourself.

| Situation | Route |
| --- | --- |
| A draft already exists | [egm-review](./egm-review.md) challenges it before coding |
| Bespoke repeatable review | [egm-review-loop](./egm-review-loop.md) |
| One small change | [egm-lite](./egm-lite.md) creates a checklist |
| Document a subtree | [egm-bootstrap](./egm-bootstrap.md) |
| Verify existing contracts | [egm-drift-report](./egm-drift-report.md) |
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

People keep asking for one in the README. This skill is that list. A static table would say `wayfinder → to-spec → to-tickets → implement → code-review → retro` and be wrong for most situations. The important parts are the branches: is there a codebase, does the build span sessions, can talking settle this question. The cost is that the router is maintained by hand, so it lags behind the repo. `/grilling` shipped long before the router named it.

**It told me half the skills aren't installed.**

Some user-invoked skills set `disable-model-invocation: true`, so the harness can leave them out of the skill list it injects into the agent's context. That list is not an inventory of installed skills. In a reported session the router treated the spec-and-tickets flow as absent and rerouted to bare `/grilling` and `/tdd`. Check `.claude-plugin/plugin.json` for the packaged skills and use the appropriate human command.

**It described a skill's behaviour, and the skill doesn't do that.**

The summaries in the router are for orientation. A past report described a recommendation to skip [to-spec](./to-spec.md) without reading it. The router now explicitly asks the agent to read the skill before describing it or recommending that you skip it. If the trace shows no read, ask it to consult the skill before acting on that advice.

**Why is it prose instead of a numbered checklist?**

It is a fair complaint. An open issue argues that most of the routing is deterministic and that the narrative makes it hard to scan. Nothing stops you asking for the compressed form: "just give me the sequence" gets you the sequence. The prose carries the conditional part: the branches, where a human decision is expected, and where to clear or compact between steps. A flat checklist drops exactly that.

**Can it route over my own skills, or another author's?**

No. Three separate proposals have asked for a router that reads your local `skills/` directory and recommends from whatever is installed. `ask-leankit` is not that. It is a map of one set, maintained by hand, and it knows nothing about skills you wrote or installed from elsewhere.

**It told me to edit a SKILL.md.**

That advice is often correct, but the edit rarely lasts. Someone asked it how to make [implement](./implement.md) close tickets, was told to add a line to the skill, and saw the problem at once. `npx skills update` overwrites the file, and the plugin install is read-only. Put standing behaviour in your own `CLAUDE.md` or `AGENTS.md`, or say it in the invocation. Changes you make in the prompt survive updates. People point the flow at Linear instead of GitHub this way, or ask it which open tickets could run in parallel.

**It named a skill I don't have, or missed one I do.**

Check the changelog for a rename before assuming it is gone. `writing-great-skills` became [writing-for-agents](../productivity/writing-for-agents.md) with no alias, `to-prd` became [to-spec](./to-spec.md), and `pathfinder` became [wayfinder](./wayfinder.md). Four skills were retired outright into the skills that absorbed them: `ubiquitous-language`, `design-an-interface`, `qa` and `request-refactor-plan`. If it misses a skill you have, that is the router's own lag, described above.

## It's working if

- It ends by naming what to type and stops there, instead of starting the work itself.
- The route it gives back mentions where to clear or compact context and where you are expected to review, not just a list of skill names.
- Where two skills are close, it says which one and why the other is wrong for you.
- Any claim it makes about another skill's behaviour shows up in the trace as it reading that skill's `SKILL.md`.
- You recognise your own situation in what it hands back, rather than the nearest generic scenario.

## Where it fits

`ask-leankit` is a **standalone router** that sits over the whole set. It is never a step in a chain. It points into every chain, and the other docs pages link back to it so none of them has to redraw the graph. From here you most often land on [grill-with-docs](./grill-with-docs.md), the head of the main flow, or [triage](./triage.md), the on-ramp for work that arrived rather than work you started.

It is a secondary source over the skills it describes. Where the router and a `SKILL.md` disagree, the `SKILL.md` is right.
