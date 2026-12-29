## What it does

`to-spec` turns settled decisions into a durable **spec**, then writes the approved spec to the configured tracker as a planning input.

It does not interview you. When you reach for it, the deciding is already done. So it synthesises what is known (from the thread, the codebase, your `GLOSSARY.md` and ADRs) and does not start a new round of questions. The spec records decisions you already made. It is not a place to make new ones.

## When to reach for it

You start `/to-spec` by name; see the [README quickstart](../../README.md#quickstart) for host syntax. Use it when decisions need a durable record, often because the work spans sessions.

| Where you are | What to run |
| --- | --- |
| You haven't decided anything yet | [grill-with-docs](./grill-with-docs.md) first |
| One settled, approved task | [implement](./implement.md), without a separate spec |
| Settled decisions need a durable record | `/to-spec` |
| Settled inputs need slices, not a separate record | [to-tickets](./to-tickets.md) directly |
| A [wayfinder](./wayfinder.md) map has cleared | `/to-spec #<map_issue>` |

## Prerequisites

Use the project's configured tracker. Start [setup-leankit](./setup-leankit.md) only if that configuration is missing or unusable.

- **Remote:** publish one approved issue on the verified tracker.
- **Local Markdown:** write the approved `.scratch/<feature-slug>/spec.md`; any implementation tickets go in `issues/<NN>-<slug>.md` under the same feature directory.

## The spec is a decision record

The spec exists because context windows end. You settled many things while grilling: the shape of the solution, the choices you argued through, and what you deliberately refused. All of that is in one conversation that you are about to clear. The spec keeps it.

The spec records what you decided, in your project's own vocabulary, so a fresh session can pick up the work without you explaining it again. If the spec states something you never said, that is a defect.

## Seams before prose

Before it writes anything, `to-spec` sketches the **seams** where the feature will be tested, and checks them with you. It prefers existing seams to new ones, and picks the highest seam it can. The ideal number of seams for a change is one.

Other skills use those agreed seams later. [tdd](./tdd.md) works only at seams you agreed in advance. [code-review](./code-review.md) reviews the diff against the spec, so a seam nobody agreed to shows up as a review finding. Both connections go through this document. That is why you should take the seam conversation seriously here, and not leave it for implementation.

After the seams are settled, the agent assesses the exact draft at the [proposal gate](./egm-protocol.md#the-goldfish-boundary). A design-only spec gets a design challenge with a reason for omitting readiness. A high-risk spec with concrete rollout, rollback, ordering or verification gets a separate readiness check even if those details are in prose. Incomplete required coverage blocks publication. Changed decisions come back to you; approval to write the exact draft to the verified destination is separate and does not start implementation.

## Common questions

**Where did `/to-prd` go?**
It is this skill, renamed in v1.1. "Spec" is now the one term used throughout, and the old `to-prd` slug no longer works, so reinstall under the new name. The old vocabulary is replaced by the pair *spec* and *tickets*. The spec is the destination and the decisions that fix it. The tickets are the steps that get there. If direction changes, reconcile the affected tickets with the new decisions.

**Can an AFK agent mistake the parent spec for a ticket?**
New specs are planning inputs and do not receive `ready-for-agent`. Existing issues are not migrated. An AFK picker must exclude parent specs and verify all declared blockers are complete before selecting an implementation ticket, even if it has that label.

**Why not go straight from grilling to `/to-tickets` and skip the spec?**
Slice the settled conversation directly if the graph is all you need. A spec is useful when later sessions need a durable record of decisions and exclusions. Neither a settled conversation nor a written spec grants implementation approval.

**I just finished a wayfinder map. What do I feed it?**
Give it the main map issue, `/to-spec #<map_issue>`, not the individual decision tickets. [wayfinder](./wayfinder.md) produces decisions spread across a map, not deliverables. `to-spec` collapses them into one document you can build from. If you loop the map straight into `/implement`, you lose that step.

**Is the spec for me to review, or is it just for the agent?**
Mostly for the agent, and it reads that way: complete, dense, and full of references. Read the seams and the out-of-scope section. In those two places, a wrong decision is cheapest to catch now and most expensive to find later. People do complain about reading the whole thing, and there is no summary mode. But if the spec surprises you, the grilling was too shallow; the spec is not too long.

**Do I keep the spec frozen once tickets start, or let the agent rewrite it?**
Nothing keeps it in sync. In practice it is a snapshot of what you knew at that moment, and it goes out of date the first time implementation teaches you something. Treat it as disposable after the work ships. Your `GLOSSARY.md` and ADRs are the files meant to last. If you learn something during implementation that should last, put it there, not in an edited spec.

**My work is a refactor or a module boundary, not a feature. Does the template fit?**
Less well, and this is a known limitation. The template relies heavily on user stories, which do not fit architectural work. You end up writing stories nobody asked for around decisions that are really about interfaces and invariants. Use the implementation-decisions and testing-decisions sections instead. Record the lasting architectural decisions as ADRs through [grill-with-docs](./grill-with-docs.md), not in the spec.

**Will it check the tracker for related work, or cite the ADRs it's respecting?**
No to both. It reads and follows the ADRs for the area it touches, but it does not link them. It also does not search the tracker for overlapping issues before it writes, so a spec can duplicate work that someone already filed, and nothing warns you. If the area is busy, search the tracker yourself first.

**`/to-tickets` couldn't read my spec: it kept truncating.**
Large remote issue bodies can be truncated by the reader. Keeping context helps, but `to-tickets` must still read an explicitly supplied spec in full, including its comments. Provide a complete readable source if the fetch cannot return it.

## It's working if

- It starts writing instead of asking you a new round of questions.
- It shows you the seams before it writes, and proposes as few as it can.
- It uses your project's nouns, not generic product-management boilerplate.
- You remember making every decision in it. It invented nothing to fill a section.
- The out-of-scope section lists real things. The things you refused are usually the most useful lines on the page.

## Where it fits

`to-spec` preserves settled decisions from a conversation or a cleared [wayfinder](./wayfinder.md) map. [to-tickets](./to-tickets.md) can slice the spec or skip it when the settled inputs suffice. See the [flow map](./ask-leankit.md#flows-not-skills) and [delivery choices](../../AGENT-WORKFLOW.md#work-that-spans-sessions).
