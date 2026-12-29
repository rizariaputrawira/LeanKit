## What it does

`handoff` compacts the conversation you are in into a **handoff document**: one Markdown file that a fresh agent can read to pick the work up. It uses a destination you supply when writable and accessible to the receiving session, or the OS temporary directory when that is writable and suitable for the recipient.

What it gives you is **portability**, not just compression. You need a file when the work has to *travel*: to a new harness, a new directory, a colleague, or a side task you want to fork off. In OMP, native `/compact` and `/handoff <focus>` keep the same session, while `/new` starts an independent one. A subagent can take a scoped task when delegation is available.

## When to reach for it

You invoke the portable skill yourself. In OMP type `/skill:handoff`, optionally followed by what the next session is for. Other hosts use their own skill syntax; see the [README quickstart](../../README.md#quickstart).

There are four triggers, and only four:

| Situation | Why a file |
| --- | --- |
| Swapping harness (Claude → Codex) | The new harness cannot see the old context |
| Moving to a different directory or repo | A prototype directory is the common case |
| Sending the work to a colleague | They need something they can read |
| Forking a side task found mid-phase | You keep working; a second agent takes the fork |

For the same OMP conversation, use native `/compact <focus>` or `/handoff <focus>` instead. Use `/new` for an independent session. [ask-leankit](../engineering/ask-leankit.md) has the ordered tree over all five options at a phase boundary.

## Branching is the use people skip

The skill's description reads like session resumption: write a summary, end here, resume there. Read that way, it looks like a worse `/compact`, so people skip it. The fork case is the one worth knowing. You **stay in your session** and hand a copy of the accumulated context to a second agent working in parallel.

That is what the detour through [prototype](../engineering/prototype.md) uses. You are deep in a design conversation, you hit a question that only running code will settle, and you do not want to spend the thread you built on finding out. Hand off to a prototype session, get the answer, hand the answer back, and reference it from the original thread. The work crosses over twice, your original conversation stays live, and you re-explain nothing.

At a phase boundary, native OMP `/compact` and `/handoff` summarize within the session, `/clear` discards working context, and `/skill:handoff` preserves the work's ability to move.

## What travels, and what doesn't

The document carries the live thread (what's in flight, why, and what's next) plus a **suggested skills** section. User-invoked skills are suggested to the human to start in the receiving harness, not to its agent. The skill redacts secrets before writing or offering a draft.

It deliberately does not duplicate anything already written down. Reference audience-safe specs, plans, ADRs, issues, commits and diffs by recipient-accessible path or URL. Keep private evidence in its authorized workspace; if it cannot travel, note the access limitation without copying it.

A handoff is not a checkpoint or approval. For authorized recovery, use the [exact operational pointer](../../AGENT-WORKFLOW.md#evidence-and-handoff): the private `execution.md` for integrated execution, the parent checkpoint as well for an interrupted serial slice, or `review-loop.md` for bounded review. Add the round number only when resolving findings from a multi-round report. Verify write authority separately from the summary.

## Common questions

**Handoff or compact?**
In OMP, use `/compact <focus>` or native `/handoff <focus>` unless a file must travel. Native `/handoff` is a structured compact in the same session; `/skill:handoff` writes the portable file.

**So what's the actual difference between compact, clear and handoff?**
Each one preserves something different. Native OMP `/compact` and `/handoff <focus>` summarize within this session. `/clear` drops its working context; that is correct when everything behind you is disposable, and you cannot undo it if it isn't. `/skill:handoff` writes a portable file, so the work survives a move elsewhere; `/new` starts an independent session. Compaction and portable handoff turn a **[primary source](../engineering/reference-terms.md#primary-source)** (the conversation as it happened) into a **[secondary source](../engineering/reference-terms.md#secondary-source)** (a summary of it). Continuing is the only option that doesn't, which is why you rule it out first.

**Where did my handoff file go?**
The skill reports the exact saved path. It honors a writable destination you supply if the receiving session can access it. Otherwise it uses `$TMPDIR`, else `/tmp` (`%TEMP%` on Windows), only when writable and suitable for the recipient. If access to temp is uncertain across environments, it asks you for a writable shared destination before writing. It never overwrites an existing file without your approval. If no write is possible, it offers redacted Markdown in chat as an unsaved draft and says no file was written.

**My handoff vanished between sessions.**
Some environments clear temp between sessions, and temporary files are not durable. Choose a recipient-accessible durable destination when needed, and make sure the receiving session can also access the artifacts the handoff references.

**How do I actually hand it to the next agent?**
Open the fresh session and point it at the path: read this file, then continue. Point at the file rather than pasting the summary into a shell command. The shell mangles a summary that contains backticks or `$(...)` when you interpolate it into `claude "<summary>"`. The usual result is silent truncation rather than an error, so the new agent starts with an incomplete brief and nothing tells you.

**Is this the same as `/branch`, `--fork-session`, or the built-in `/handoff`?**
They are similar, not identical. In OMP, native `/handoff <focus>` is a structured compact in the same session, while `/skill:handoff` writes a targeted portable file. A fork inherits an exact copy of the context. Where a fork will do, it can be less work; the file is better when the destination cannot access it.

**When does something belong in `CLAUDE.md` instead?**
Ask whether it's true next month. `CLAUDE.md` is standing context about the project, loaded into every session whether it's relevant or not. A handoff is about one piece of work in flight and is useless once that work lands. If you keep re-explaining a fact, it belongs in `CLAUDE.md`. A half-finished task belongs in a handoff.

**It captures the what, not the why.**
This is a fair criticism, and people raise it often. Two things help. Pass the argument (tell it what the next session is for), so the skill keeps the reasoning that bears on *that* rather than flattening it. And watch for confident claims the session never verified, such as "X isn't built" or "Y is done". The document is dated, and it tells the next agent to check branches, PRs and issues before acting, but a belief written as a fact can still become a false premise for everything that follows. Read the document before you hand it over, and downgrade anything you only assumed.

**Why is it a skill rather than a slash command?**
Both work; they suit different situations. As a skill, it ships and updates through the same install path as everything else here, which makes it shareable. Its human-start requirement applies even when a host does not enforce its frontmatter as an invocation gate.

## It's working if

- The document is a small fraction of the conversation, and the specs, issues and diffs appear in it as paths and URLs rather than as copied text.
- You can read it cold, without the original session open, and know what to do next.
- The fresh agent starts working instead of asking you to re-explain the setup.
- In the fork case, your original session is unchanged when you come back to it.
- The suggested-skills section names the skill you'd have reached for yourself.
- Nothing in it is a key, a token, or a password.

## Where it fits

`handoff` is a **reach-for-it-anytime standalone**. It works between sessions rather than inside a build chain. It is a narrow one, and you'll use it less often than the other four options at a phase boundary. Its closest neighbour is [prototype](../engineering/prototype.md), because a prototype lives in its own directory and the round trip out and back is the move this skill is for. When you're at a boundary and unsure whether to continue, clear, hand off, delegate or compact, [ask-leankit](../engineering/ask-leankit.md) has the tree that orders those five, and routes you across the rest of the set.
