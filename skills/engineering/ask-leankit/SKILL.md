---
name: ask-leankit
description: Ask which skill or flow fits your situation. A router over the skills in this repo.
disable-model-invocation: true
---

# Ask LeanKit

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

You don't remember every skill, so ask.

Before stating what a skill does, recommending it, or recommending a step be skipped, passively read its installed `SKILL.md` from this kit or an exact path supplied by the human. Verify its `name`, source and invocation metadata, and honor known host exclusions. Catalog evidence can identify the intended installed file; never start the skill or substitute a same-name skill from another source. The summaries here are for orientation only.

For every route and handoff, name the intended action or skill and give a command or alias only if verified for the current host. Otherwise describe how the human starts it without inventing syntax. The `/name` labels below are skill names, not host-independent commands. In OMP, human-started skill labels use `/skill:<name>` when verified. An incomplete injected list is not evidence that a user-only entry is missing. If the catalog confirms the intended entry is missing, name it and say the human needs to make it available. If neither file access nor catalog evidence establishes availability, name the candidate as unverified and ask for its exact installed path before asserting its behavior or recommending it be skipped. If the intended file is inaccessible or ambiguous, ask for its exact path rather than choosing a namesake. Recommend the flow without starting it.

In OMP distinguish hidden, missing, and shadowed skills: hidden skills can still be started explicitly; missing skills cannot; a same-name skill from another source may shadow this kit. Use an actual catalog alias or leankit source path when available, never a guessed namespace or an unrelated skill. If ambiguous, ask the human to inspect `omp skill list --json` for `name`, `filePath`, and `hide`. Do not bypass exclusion. Human starts use `/skill:<name>`; enabled model dependencies use `skill://<name>`.

## Choose the shortest route

- Resolved, authorized small work: act directly, without a workflow skill or tracker setup.
- A settled same-session change needing read-only planning and approval: recommend the host's planning and approval feature if available (OMP native `/plan`). Otherwise recommend writing a plan and obtaining explicit approval before execution; do not claim a native gate passed.
- Unsettled work: recommend `grill-with-docs` in a workspace or `grill-me` for a stateless interview.
- Recommend `egm-lite` for its checklist and optional independent review, not as a mandatory planning gate. Use `to-spec` and `to-tickets` for durable tracker outputs.
- For a finished design, recommend the human-started `egm-review` skill with the draft path. For newly introduced diff bugs, recommend the host's bug-review flow (OMP native `/review`), or a scoped bug-only diff review in chat if no native flow is available. For Standards and Spec against a fixed point recommend `code-review`. These are distinct jobs, not serial gates.

Give the shortest applicable recommendation and stop; never start a recommended phase.

A **flow** is a path through the skills. Most paths run along one **main flow**, and two **on-ramps** merge onto it. Everything else is standalone, or a vocabulary layer that runs underneath.

## The main flow: idea → ship

The route most work travels. You have an idea and want it built.

1. **`/grill-with-docs`** sharpens the idea by interview. Start here whenever you are **working in a working directory**: it's stateful, retaining what it learns in `GLOSSARY.md` and ADRs. (No working directory? Use `/grill-me` instead, covered under Standalone. Both run the same `/grilling` primitive; `grill-with-docs` is the one that leaves a paper trail, which makes it the better of the two whenever a repo is there to leave it in.)
2. **Branch: can you settle every question in conversation?** If a question needs a runnable answer, recommend **`/prototype`** and return its verdict to the idea thread. Use **`/handoff`** only when crossing a real context boundary; retain the runnable evidence in the agreed workspace without assuming a commit or tracker.
3. **Branch: is this a multi-session build?**
   - **Yes** → **`/to-spec`** (turn the thread into a spec), then **`/to-tickets`** to split it into tracer-bullet tickets, each declaring its **blocking edges**. Then work the tickets one of two ways:
     - **`/implement`** per ticket, starting clean between each one. In OMP use `/new` to start a separate session for the next ticket. On a local tracker that's one file per ticket under `.scratch/<feature>/issues/`, worked blockers-first by hand; on a real tracker the edges become native blocking links. Each run needs only its ticket and the spec.
     - **`/implement-spec`** for the whole spec in one run, when fresh write-capable children and separate Git checkouts are available. It runs implementers across the ready **frontier** and lands their work on one **integration branch**. Otherwise use `/implement` per ticket.
   - **No** → **`/implement`** right here, in the same context window.

   Either way, the code gets built by driving **`/tdd`** (one red-green slice at a time) and closes out with **`/code-review`**, a two-axis review (Standards + Spec) of the diff. `/implement` runs both per ticket; `/implement-spec`'s implementers each drive `/tdd`, and it runs one `/code-review` over the integration branch. Reach for **`/tdd`** on its own when you just want to build a concrete behaviour test-first without a full spec, and **`/code-review`** on its own whenever you want to review a branch or PR against a fixed point.

   When the work goes up as a pull request, **`/pr`** shapes the body: the smallest visual that shows the change, before/after evidence that it works, and a one-way or two-way door call. It's model-invoked, so the agent reaches for it whenever it writes a PR.

4. **`/retro`** closes the loop. After a build, and especially one that went sideways, it looks back over the session and suggests changes to the agent's **environment**, not the code: navigation pointers, automated checks, the coding standards `/code-review` enforces, steering files, tooling. Mechanical mistakes become deterministic checks; judgement calls become coding standards. The next build then starts from a better environment.

### Optional design path

After grilling or research, recommend `egm-brainstorm`. If the resulting brief is not confirmed, recommend completing confirmation in that phase, not starting `egm-draft`. After the human confirms the brief, recommend `egm-draft` with its exact path, then `egm-review` with the draft path, and `egm-resolve` when findings need decisions or approved edits. The human starts each named phase; apply the current-host command rule above. The Elephant authors with context; fresh Goldfish reviewers challenge the artifact, and the human decides what to change and whether to proceed.

- A ready draft → `egm-review` with the exact draft path. In OMP the human starts `/skill:egm-review <draft>` when available. Before coding, it challenges the draft, not the implemented diff. OMP native `/review` is a separate command.
- Bespoke, repeatable review → **`/egm-review-loop <draft>`**.
- One small change with a checklist → **`/egm-lite <change>`**.
- Subtree contracts → **`/egm-bootstrap <subtree>`**; verify existing contracts against code with **`/egm-drift-report <file-or-directory>`**.
- **`/egm-protocol`** is the shared model-invoked artifact and reviewer reference used by these workflows, not another human decision phase.

EGM workflows do not require tracker setup unless the user chooses a tracker-backed handoff. A reviewed design can be kept, passed explicitly to `to-spec` or `to-tickets`, or handed to planning with its exact artifact path. In OMP outside plan mode the human can enter native `/plan` with that pointer. For implementation review, distinguish `code-review` (Standards + Spec against a fixed point) from a bug-only diff review (OMP native `/review`). Neither is a required second execution gate because the other ran.


### Context hygiene

Keep the grilling, spec, and tickets together when their reasoning remains needed and fits. Each `/implement` can then start fresh from its ticket and spec. Run `/retro` in the session it's looking back on, or provide an accessible exact transcript locator.

At each phase boundary, consider whether the next phase needs primary transcript evidence or fits the effective context window. If not, apply the ordered decision tree below.

## On-ramps

A starting situation that generates work, then merges onto the main flow.

- **Bugs and requests piling up** → **`/triage`**. It moves issues through triage roles and produces agent-ready issues, which **`/implement`** later picks up.

  Triage is only for issues **you didn't create**: bug reports, incoming feature requests, anything that arrives raw. Tickets that `/to-tickets` produced are already agent-ready, so **don't triage them**.

- **Something's broken** → **`/diagnosing-bugs`**. For the hard ones: the bug that resists a first glance, the intermittent flake, the regression that crept in between two known-good states. It refuses to theorise until it has a **tight feedback loop** (one command that already goes red on *this* bug), then fixes with a regression test. Once the fix is in, run **`/retro`** in the same session to ask what would have prevented the bug; where the real finding is that there's no good seam to lock it down, that's a job for **`/improve-codebase-architecture`**.

- **A huge, foggy effort: a greenfield project or a huge feature build, too big for one session** → **`/wayfinder`**, the most cognitively demanding flow here. When the way from here to the destination isn't visible yet, it charts a **shared map** of **decision tickets** on the issue tracker and resolves them one at a time, producing **decisions, not deliverables**, until the fog is pushed back and the way is clear. Where **`/grill-with-docs`** sharpens an idea you can hold in one session, wayfinder is for the idea you can't, and it's slower and denser, so save it for exactly that, never a well-scoped feature.

  When the map clears, **it hands off, it doesn't build**: merge onto the main flow at **`/to-spec`**, which collapses the map's linked decisions into a buildable plan, then `/to-tickets` and `/implement` as usual. Looping the map straight into `/implement` skips that collapse and throws the linked detail away, so go straight to `/implement` only when the effort turned out genuinely small.

## Codebase health

Not feature work, just upkeep.

- **`/improve-codebase-architecture`** runs whenever you have a spare moment to keep the codebase good for agents to operate in. It surfaces **deepening opportunities**; picking one _generates an idea_ you can take into the main flow at `/grill-with-docs`. It's the survey that finds the candidates; **`/codebase-design`** (below) is the bench you design the chosen one on.

## Vocabulary underneath

Two model-invoked references that run *beneath* the other skills, each the single source of truth for its vocabulary. Reach for them directly when the **words**, not the process, are the problem; or let the skills above pull them in.

- **`/domain-modeling`**: sharpen the project's *domain* language: challenge a fuzzy term, resolve an overloaded word ("account" doing three jobs), record a hard-to-reverse decision as an ADR. It's the active discipline `/grill-with-docs` drives to keep `GLOSSARY.md` a clean glossary.
- **`/codebase-design`** is the deep-module vocabulary (module, interface, depth, seam, adapter, leverage, locality) for designing a module's *shape*: a lot of behaviour behind a small interface at a clean seam. `/tdd` and `/improve-codebase-architecture` both speak it.

## Phase boundaries

A **phase** is a chunk of work inside a session: the grilling, the implementation, the QA. At the **boundary** between two of them you have five options, and picking between them is the fuzziest decision in this whole map:

- **Continue**: stay put. Costs nothing, loses nothing.
- **Start clean**: discard working context when nothing here matters to what's next. Start a separate session when the old transcript should stay separate.
- **Handoff** writes a portable markdown file. Use it for a **new harness**, a **new directory**, a **colleague**, or forking a side task **mid-phase**.
- **Subagent**: send a tightly-scoped task to its own window and get a report back, when delegation is available.
- **Compact in place**: summarize relevant context within the current session. The **default**, at the bottom of the tree rather than the first reach.

In OMP, `/new` starts a separate session, `/clear` drops working context in the same session, `/compact <focus>` summarizes in place, and native `/handoff <focus>` performs a structured compact in the same session. Use `/skill:handoff` for a portable file. Elsewhere recommend the host's actual command if exposed, or describe the action without guessing syntax. If compaction is unavailable and relevant history cannot fit, recommend a human-run handoff into a fresh session. Recommend these operations, never execute them.

Read [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered tree: the five questions, the reasoning behind each branch, and why the primary-source cost makes **Continue** the one to rule out first. Make the decision **at** a boundary; mid-phase, continue or split the rest into subagents when available.

## Standalone

Off the main flow entirely.

- **`/grill-me`**: the same relentless interview as `/grill-with-docs`, but **stateless**: it saves nothing locally and builds no `GLOSSARY.md`. Reach for it when you are **not working in a working directory** (sharpening a plan, a design, a piece of writing, anything with no repo under it). If you are in a working directory, use `/grill-with-docs` instead: it runs the same interview and leaves a paper trail, so it is strictly the better one.
- **`/grilling`** is the interview primitive itself: rounds, the frontier, facts are the agent's job and decisions are yours. `/grill-me` and `/grill-with-docs` are the two named ways in, and `/triage`, `/wayfinder` and `/improve-codebase-architecture` all run it internally. Reach for it directly only when you want the interview with no wrapper around it.
- **`/prototype`** is a small, throwaway program that answers one design question: does this state model feel right, or what should this UI look like. Keep the runnable evidence and verdict in the agreed workspace. A commit or tracker update requires separate authorization.
- **`/research`**: investigate a question against **primary sources**, then leave a cited Markdown file in the repo. The reading is delegated when a fresh write-capable child is available; otherwise it runs directly. The file feeds the thinking in `/grill-with-docs` rather than replacing it.
- **`/to-questionnaire`** comes in when the thing blocking you isn't in your head or the codebase but in **someone else's**, and it writes them a questionnaire to fill in. It's the inverse of `/grill-me`: instead of interviewing you about the subject, it interviews you about the **send** (who it's going to, what you need back) and aims the questions at the gap. What comes back is material for `/grill-with-docs` or `/to-spec`.
- **`/wizard`** is for the steps only a **human** can take: provisioning infrastructure, setting up credentials or CI secrets, clicking through an unfamiliar third-party dashboard, running a one-off migration or cutover. It generates an interactive bash script that opens each URL, captures each value, and writes it into `.env` and GitHub secrets, so the procedure stops being something you re-explain to an agent every time. Model-invoked, so the agent reaches for it the moment it hits a wall only you can pass. If the agent could just do it itself, it should; this is for where a human is genuinely in the loop.
- **`/wait-what`** is the corrective for a message that didn't land. Use it mid-conversation, inside any other skill, and the agent re-pitches what it just said with the context you were missing, in plain English, using the `GLOSSARY.md` vocabulary. It works after the fact; `/grill-with-docs` is the upfront cure, because a shared language agreed early is what stops the jargon arriving at all.
- **`/teach`**: learn a concept over multiple sessions, using the current directory as a stateful workspace.
- **`/writing-for-agents`** is the reference for writing documents agents consume: skills, AGENTS.md, pointed-at docs.

## Precondition

Before suggesting setup for a selected tracker-backed route, use the project-provided tracker config pointer when available; otherwise read `<project>/docs/agents/issue-tracker.md`. For routes requiring triage labels, likewise use the project-provided labels pointer or `<project>/docs/agents/triage-labels.md`. Do not infer a tracker from the remote. If a required file is absent or unreadable, or configuration conflicts, report the named file or conflict and stop before accessing or publishing to the tracker. When setup is needed, offer human-started `setup-leankit` using verified current-harness syntax (`/skill:setup-leankit` in Oh My Pi). Explicit local plans and designs and Standards-only reviews need no tracker configuration. Custom issue trackers also work.
