# Phase boundaries

A **phase** is a chunk of work inside a session: the grilling, the implementation, the QA. The definition is fuzzy on purpose: a phase ends when you think *"ok, we're done with that"*.

The **phase boundary** is the gap between two phases, and it is the only place this decision belongs. Mid-phase continue, or split the work that's left into subagents when available. Compacting mid-phase makes the agent lose the thread.

## The five options

| Option       | What it does                                                    |
| ------------ | --------------------------------------------------------------- |
| **Continue** | Stay in the session. No context switch at all.                    |
| **Start clean** | Discard working context, or start a separate session. |
| **Handoff** | Write a portable markdown file and seed a session anywhere with it. |
| **Subagent** | Send the task to its own context window and get a report back. |
| **Compact in place** | Summarize context within the current session. |

In OMP, `/new` starts a separate session, `/clear` drops working context in the same session, `/compact <focus>` summarizes in place, and native `/handoff <focus>` performs a structured compact in the same session. Use `/skill:handoff` when a portable file must travel. Elsewhere recommend the host's actual command if exposed, or describe the action without guessing syntax. These are recommendations for the human, not operations to execute.

## The tree

Work top to bottom at the boundary. The first **yes** wins.

**1. Can you continue in this session?** Continue when the next phase needs this phase as a **primary source**, or when it fits the effective context window. Grilling → implementation is the standard yes: the implementation wants the reasoning verbatim, not a summary of it. Continue costs nothing and loses nothing, so rule it out before anything else.

**2. Is the context irrelevant to what comes next?** Is everything in this session (the exploration, the decisions, the dead ends) disposable? If so, **Start clean**. Choose a separate session when the old transcript should stay separate, such as the next ticket. In OMP use `/new` for that, or `/clear` to drop working context in the same session.

The cost of getting this wrong is one-way. Clear a *relevant* context and you lose the **why** behind what you built, and no amount of reading the diff back gets it returned.

**3. Do you need to hand off?** Handoff is narrow. You need it when you are:

- swapping to a **new harness** (Claude → Codex),
- moving to a **new directory** or repo,
- sending the work to a **colleague**,
- or forking a side task you found **mid-phase** without derailing what you're doing.

What handoff buys is **portability**: a file that travels. It is also the fallback when compaction is unavailable and relevant history cannot fit: recommend a human-run handoff into a fresh session.

**4. Can the task be done AFK?** Is it scoped tightly enough to run with you away from the keyboard, no steering? If delegation is available, send it to a **subagent** and leave this session untouched. Automated review is the standard case. Otherwise skip this branch.

**5. Otherwise, Compact in place.** Relevant context, same harness, same directory, and you need to stay in the loop: this is where the tree lands, and it lands here often. Supply a focus for what the next phase needs. In OMP recommend `/compact <focus>` or native `/handoff <focus>` for a structured compact. If compaction is unavailable and relevant history cannot fit, recommend a human-run portable handoff into a fresh session.

**Compact in place** is the **default, not the first reach**. It sits at the bottom because the four questions above it are all cheaper or more precise. The failure mode is a session confidently wrong about a decision the summary flattened.

## Primary and secondary sources

Every move except **Continue** turns a **primary source** into a **secondary source**: the session as it happened, replaced by a summary of it. The trade is always the same shape:

| Source                            | Information | Noise | Room to move |
| --------------------------------- | ----------- | ----- | ------------ |
| Primary (Continue)                | Full        | Lots  | Little       |
| Secondary (compact, handoff) | Lossy       | Less  | Lots         |

This is why question 1 comes first. You only pay the lossiness when staying costs more than it saves.

## These are judgement calls

The questions are not objective: each has taste in it, and the same boundary can go two ways on two days. The value is in asking them **in order**, at the boundary rather than in the middle of the work.
