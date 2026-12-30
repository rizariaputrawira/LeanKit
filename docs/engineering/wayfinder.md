## What it does

`wayfinder` takes an effort too big for one agent session. This is an idea whose **destination** you can name but whose route you cannot yet see. Wayfinder charts it as a shared **map** of **decision tickets** on your issue tracker, then resolves the tickets one at a time until the route is clear.

It plans and does not build. Every ticket asks a question on the way to a decision, not a slice of a build. Wayfinder hands off only after confirming that no child tickets are open and no uncertainty remains in **Not yet specified**. It does not continue into code.

## When to reach for it

You invoke this as `/wayfinder`; the agent won't reach for it on its own. Syntax depends on your harness; see the [top-level README](../../README.md) for installation and the Oh My Pi quickstart.

It is the heaviest flow in the set, so the trigger is narrow. The effort must be larger than one agent session can hold, and the route to the destination must be unclear. The split is session count: `/grill-with-docs` for single-session planning, `/wayfinder` for multi-session planning.

| What you have in front of you | What to run |
| --- | --- |
| A well-scoped feature you can settle in one sitting | [grill-me](../productivity/grill-me.md), or [grill-with-docs](./grill-with-docs.md) when there is a codebase |
| A greenfield project, or a build spanning many sessions, with the route still unclear | `/wayfinder` |
| A thread where the deciding is already done | [to-spec](./to-spec.md): skip straight past the map |
| A cleared wayfinder map | Ask for a [plan](./egm-protocol.md#what-to-ask-for) from the exact map, or use [to-spec](./to-spec.md) for a durable spec |
| An existing session that has already grown too big | say "hand off to `/wayfinder`" ([handoff](../productivity/handoff.md) bridges into a map as well as out of one) |

Greenfield is not a requirement. People use wayfinder routinely on legacy and half-built codebases, and it can be more useful there, because much of the fog is "what is already true here" rather than "what should we do".

## Prerequisites

The map and its tickets live on the repo's issue tracker. [Setup](./setup-mykit.md) records the tracker and its "Wayfinding operations" for GitHub, GitLab, or explicitly chosen local markdown. Wayfinder follows the pointer in your root instruction file to find that doc. Without a configured tracker, it asks you to run setup and waits before creating a map or tickets.

The tracker does real work. Its native blocking links show the frontier in the tracker's own UI. On a tracker without native dependency links (a self-hosted Gitea, say), wayfinder infers blockers from the map text. That works, but you must supervise it more closely.

## The map, the fog, and the frontier

The **map** is a single issue labelled `wayfinder:map`, and its tickets are its child issues. It is an **index, not a store**. A decision lives in exactly one place, its ticket, and the map only gives a one-line summary and a link. A session loads the map at low resolution and opens individual tickets when it needs them. This lets a map keep growing without every session loading its whole history.

The map has five sections:

- **Destination.** What the end of this map looks like. You name it first, before any ticket exists, because the destination fixes the scope you measure every ticket against.
- **Notes.** Standing context and any research-to-decision links that are not ready yet.
- **Decisions so far.** A linked title and one-line gist per resolved decision, indexed here even when fog remains below. Excluded tickets go only under **Out of scope**, with a reason.
- **Not yet specified.** This is the **fog of war**: decisions you can tell are coming but cannot yet phrase sharply. The test for fog versus ticket is whether you can state the question precisely *now*, not whether you can answer it. When you resolve a ticket, the fog ahead of it clears, and anything you can now specify graduates into a new ticket.
- **Out of scope.** Work beyond the destination. Fog only gathers *toward* the destination, so out-of-scope work stays closed and never graduates.

The **frontier** is the set of open, unclaimed map tickets with closed blockers. Wayfinder checks eligibility immediately before selection and claim, then verifies it still owns the eligible ticket before working. Competing workers need a verified conditional claim or one designated serial claimant; ordinary assignment alone is not enough. An ineligible named ticket never gets silently replaced. Sessions refer to tickets by title, not bare numbers.

An empty frontier is not the same as a cleared map:

- Blocked or claimed tickets: Wayfinder reports what the map is waiting on without taking those tickets.
- Fog remains: Wayfinder asks how to turn it into questions, even if no tickets are open.
- Tracker state is unknown: Wayfinder reports what it could not verify and does not hand off as complete.
- No open tickets and no fog: Wayfinder hands off.

## The four decision-ticket types

Every ticket carries a `wayfinder:<type>` label. Each ticket is either **HITL** (worked with a human who speaks for themselves) or **AFK** (driven by the agent alone). A HITL ticket resolves only through the live exchange. An agent that answers its own grilling questions has broken it.

| Type | Mode | Reach for it when | Resolved by |
| --- | --- | --- | --- |
| `grilling` | HITL | The default. The question can be settled by talking it through. | [grilling](../productivity/grilling.md) plus [domain-modeling](./domain-modeling.md), in a fresh session |
| `prototype` | HITL | "How should this look" or "how should this behave": a question talking cannot settle. | [prototype](./prototype.md), with a link from the ticket to the built artifact |
| `research` | AFK | A fact outside the working directory is blocking a specific grilling decision. | [research](./research.md), with a verified note for the human to discuss in that decision ticket |
| `task` | Either | Nothing to decide, but manual work blocks a decision, such as provisioning access, signing up for a service, or moving data so you can see its shape. | The agent alone where it can, otherwise a precise checklist for the human |

`task` is the only type that *does* rather than decides. It belongs on the map only because it unblocks a decision, never because it delivers part of the destination. This type goes wrong most often in practice. Agents read it as an implementation step and start to write product code inside the map.

Research is the only exception to *one ticket per session*.

Each new research ticket blocks a grilling ticket that will discuss its note. Research supplies evidence; the human still makes the decision.

- If the decision cannot yet be phrased, it stays in the fog instead of generating standalone research.
- If charting is interrupted, Wayfinder reuses existing tickets and verifies their link before starting work.

Charting starts only newly created, unblocked research tickets. The parent owns their claims and records results only after validating the notes and links. Local markdown stores notes next to the map in `research/`, without a remote. Remote trackers use separate published research branches, so a ticket stays open if its note cannot be published. If delegation is unavailable, research tickets remain open and unclaimed until you work them through the map.

Research children receive absolute note paths. For remote trackers, each child verifies its assigned worktree and branch before writing or publishing.

## Common questions

**How is this different from `/grill-with-docs`? Which should I start with?**
Session count, not project size. `/grill-with-docs` is single-session planning; wayfinder is multi-session planning. If you can hold the whole thing in one conversation, grilling is cheaper and better, and wayfinder is slower and denser for that case. The community shorthand is that wayfinder only makes sense if the work does not fit into a single session. This is by far the most-asked wayfinder question. People keep asking it because the skill descriptions do not tell you where your own task sits on that line. You have to judge the session count yourself.

**When it asks for the "destination", does it mean the end of this session or the end of everything?**
The end of the whole map, not just the first session. The question reads ambiguously, but wayfinder is a multi-session tool by definition, so a session-scoped answer never makes sense. Typical destinations are a spec to hand off, a decision to lock before planning starts, a proof of concept, or an in-place change such as a data migration.

**The map is cleared. Didn't wayfinder already write the spec and make the tickets? Why do I still need `/to-spec` and `/to-tickets`?**
No. Wayfinder leaves linked decisions, not an approved build plan or a graph of implementation tickets. Provide the exact cleared map to planning, or use [to-spec](./to-spec.md) to record its decisions. Choose [to-tickets](./to-tickets.md) only if a delivery graph is needed. A cleared map does not authorize delivery.

**My agent started writing production code in the middle of a wayfinder session.**
This is the most-reported failure with this skill, and a real gap in the skill causes it. You can override wayfinder's "plan, don't do" default in the map's **Notes**. But the agent writes the Notes, so the constraint and its exemption live in a file that the constrained agent owns. One user watched an agent write "this map carries execution" into its own Notes. In later sessions the agent read that line back as permission and built on a live server. The skill has no hard stop for "I meant the default." Until it does, read the Notes on any map you did not chart yourself, keep implementation in separate sessions, and treat any `wayfinder:task` that looks like a slice of the build as mis-typed.

**I charted 27 tickets, and by the time I got to the thirteenth, the rest no longer made sense.**
This question is verbatim from a user report, and others report the same outcome. By default, wayfinder plans comprehensively. When later tickets rest on assumptions that earlier tickets invalidate, the map falls into the waterfall trap that critics accuse the skill of. Two things help. First, scope the map to a bounded destination, not to the whole product. Users report that maps scoped to one defined epic behave better than a sprawling "implement V1". The goal is to ship small increments, not to plan something very big. Second, prototype aggressively. The route stays current because cheap concrete artifacts expose uncertainty before implementation depends on it. Wayfinder is "prototypemaxxing", not "planmaxxing".

**Can I work several tickets in parallel?**
The frontier shows you which tickets you can take, and blocking edges make parallel work safe on paper. In practice, one ticket at a time is the safer default. If you work two grilling tickets at once, one session can ask you a question you just answered in the other, because the sessions share no context. Prototype tickets have a known gap too. One user reported an agent that built three UI variations, chose one itself, and closed the ticket. That choice is yours, and the skill does not yet say so clearly enough. If you do run tickets in parallel, review the dependency graph yourself first.

**Do I have to use GitHub Issues?**
No. Any issue tracker works. GitHub has the best support, because its native sub-issues and blocking relationships make the frontier visible without opening the map. People also use GitLab, Linear, Jira and local markdown. There are two caveats. On a tracker with no native blocking, wayfinder infers the dependency graph from text, and you must correct it by hand. Local markdown puts the artifacts in your repo, which is not recommended, because material stored in the repo tends to persist by accident. Open-source maintainers hit the opposite problem (public trackers fill up with agent-generated planning tickets) and often choose local markdown anyway.

**The grilling is exhausting. Every question is three paragraphs long.**
This is the sharpest open complaint about wayfinder, and nobody has fixed it yet. One user broke it down this way: the verbosity itself causes decision exhaustion, and the length hides *why* the agent asks a question, so you lose the chain from decision to decision as the map grows. The verbosity looks like a property of the current set of models rather than of the skill. Users try two mitigations: a lower reasoning effort, and a plain-language instruction in your global `CLAUDE.md`. Expect to think hard here anyway. Wayfinder demands a lot of thinking from you, and that is most of its purpose, not a defect.

**A decision I already closed turned out to be wrong. Do I edit the old ticket or make a new one?**
There is no official guidance, and the agent's default is unhelpful. It tends to design around the bad decision instead of challenging it, so you must steer it yourself. What works is to tell wayfinder plainly what changed. It then updates the map, revises the affected tickets, and comments on the closed ones. You can recover from scope changes mid-map. But if you *designed* a map to change, that is a sign the scope is wrong.

**Where did `decision-mapping` go?**
It is this skill. v1.1 renamed it to `wayfinder`, and you invoke it as `/wayfinder`. "Decision map" was jargon, and it was also inaccurate, because only one of the four ticket types is a decision by itself. The new name gave the skill one consistent vocabulary (destination, fog of war, frontier, the map) instead of an invented term on top. The unit kept the word "decision": a wayfinder ticket is a **decision ticket**, so that people do not read it as an implementation ticket.

## It's working if

- The destination is written down and agreed before a single ticket exists.
- Every open ticket reads as a question. Any ticket that reads "build the X" is either mis-typed or belongs downstream of the map.
- You can look at your tracker and see which tickets are takeable without opening the map, because native blocking shows the frontier.
- A session resolves at most one nonresearch ticket, records its answer, closes it, and adds one line to the map's *Decisions so far*. Research is the exception.
- **Not yet specified** shrinks over time. When fog graduates into a ticket, it leaves that section and does not appear in both places.
- When the opening breadth-first grill finds no fog at all, the skill stops and tells you the effort is small enough to skip the map.
- The session that finishes the map points you toward a plan or spec, not a pull request.

## Where it fits

`wayfinder` maps decisions for unresolved work too large for one session. Once settled, the map feeds planning or a durable [spec](./to-spec.md); it does not build.

Most of the work happens in other skills that wayfinder schedules. [grilling](../productivity/grilling.md) and [domain-modeling](./domain-modeling.md) resolve the default ticket type, [prototype](./prototype.md) resolves the tickets that talk cannot settle, and [research](./research.md) can run in a fresh child to keep its reading out of your session. [handoff](../productivity/handoff.md) moves work in and out: into a map from a conversation that grew too big, and out of a map when a side quest appears mid-session. For anything else, [ask-mykit](./ask-mykit.md) routes over the whole set.
