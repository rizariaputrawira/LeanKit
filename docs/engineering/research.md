## What it does

`research` answers a question by reading the sources that own the answer, then leaves a cited Markdown note. It works only from **primary sources**: official docs, source code, specs, first-party APIs. It follows every claim back to the source that owns it, so it will not repeat a blog post's account of an API when the API's own docs are reachable.

It does not answer you in the conversation. The output is a file, with a link on each claim, written to the project's notes location or to permitted planning scratch. You get a document you can react to, hand to another agent, or throw away, rather than an answer that is gone when the session ends.

## When to reach for it

Request `research` or let the agent load it when a task needs primary-source reading. See the [README quickstart](../../README.md#quickstart) for host syntax.

Reach for it when the next step is *finding something out* from outside the working directory (how a third-party API behaves, what a spec says, whether a version claim holds), and you'd rather not stall your own thread doing the reading. What you need decides which skill:

| What you need | Reach for |
| --- | --- |
| An external fact a decision is waiting on | `research` |
| A decision made *with* you, by interview | [grilling](../productivity/grilling.md) |
| A durable architecture decision, written into `GLOSSARY.md` and ADRs | [grill-with-docs](./grill-with-docs.md) |
| To find out whether an approach works in your codebase | [prototype](./prototype.md) |
| A plan too big to hold in one session | [wayfinder](./wayfinder.md) |

The line between `research` and `grill-with-docs` is the **shelf life of what comes back**. Research produces short-lived facts, such as what this library's auth mechanism does as of this week. An ADR records a decision you keep. If what you are producing is a decision rather than a fact, you are grilling, not researching.

## Delegated legwork

The reading can run in a fresh write-capable subagent, in the background when the host supports it. If delegation is unavailable or native policy prohibits one-off delegation, or research is already running in a child, the same job runs directly. Either way it writes one cited Markdown file. Research is legwork, not a decision you outsource.

In standalone use, supply an exact path or let the agent use the repo's notes convention. In [planning](./egm-protocol.md), use permitted scratch. The writer creates the file without replacing an existing entry and reports success only after exact readback. Generated names can take a numeric suffix; an occupied exact path needs a new choice. If exclusive creation or a verified write isn't possible, expect a blocker and any partial path, not a completed note.

## Common questions

**It spawned a second research agent. Is that meant to happen?**

No. The child brief says to do the research directly and not spawn another agent. This prompt guard is not access control.

**Where should the file live, and should I commit it?**

An explicit output path wins. Otherwise the skill uses the repo's notes convention, or chooses a suitable path when there is none. That answers where to write the note, not whether to commit, archive or discard it later. A research note records what was true when written; keep it only where future readers can recognize that context.

**What counts as a "high-trust" primary source, and who decides?**

The model does. The skill names the *kinds* of source that qualify (official docs, source code, specs, first-party APIs), and there is no allowlist, no domain gate, and no verification pass. This was the loudest objection when the skill was first proposed, and nobody has answered it publicly: "Five research subagents pointed at junk just gives you five confident wrong answers faster. How are you gating what counts as high-trust sources?" Your only protection is the citation on each claim. Follow two or three of them. If they land on a summary of the thing rather than the thing, the run failed.

**Does a later session reuse what an earlier run found?**

No. Nothing loads a past research file automatically. The file stays in the repo until a human or a skill points at it. This was the strongest early challenge to the design: "the value's the markdown becoming context the agent re-reads later, not the fetch itself. A write-once dead file is just a fancy search." The shipped skill does not solve it. In practice, the file is useful only when you feed it into the next step yourself: attach it to a spec, quote it into a grilling session, point a ticket at it.

**Why not just ask the agent to go read the docs?**

You can. The skill gives you a consistent primary-source constraint and cited-file output, and delegates the reading when a suitable child is available. Compared with a harness's own deep-research mode, the difference is the file and the primary-source rule, not the search. If a two-line prompt gets you what you need on a small question, use the two-line prompt.

**When does it stop reading?**

The skill has no stopping criterion. This shows up as two complaints that look opposite but have the same cause: agents that go far too deep, and agents that cover a topic broadly but miss the one detail that mattered. One practitioner put it as "deep-research skills are a bit too deep sometimes. And telling an agent to research usually results in missing crucial details." You have to set the scope. A narrow, answerable question (one API, one behaviour, one version claim) comes back far better than "research X".

**`/wayfinder` created research tickets. Do I resolve those myself?**

During charting, `wayfinder` dispatches newly created, unblocked research tickets when it can start fresh children. With no delegate, those tickets stay open for a later one-ticket session. Local maps link notes beside the map; remote trackers use published research branches and stable commit links.

## It's working if

- If delegation is available, at most one research child starts and it does not spawn another.
- One new Markdown file shows up, in the folder the repo already uses for notes, and the agent tells you the path.
- Every claim in it carries a link, and following two at random lands you on an official doc, a spec, or the source file itself, not on someone's write-up of it.
- You can make the decision you were stuck on from the file alone, without going back to the sources yourself.

## Where it fits

`research` is a reach-for-it-anytime standalone. It feeds the thinking skills and is not a step in the build chain. You take its file *into* the flow. [grilling](../productivity/grilling.md) and [grill-with-docs](./grill-with-docs.md) ask sharper questions when they already have the facts, and [to-spec](./to-spec.md) can synthesise against it. [wayfinder](./wayfinder.md) invokes it for research tickets. For the whole map, see [ask-mykit](./ask-mykit.md).
