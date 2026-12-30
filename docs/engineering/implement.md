## What it does

`implement` builds an approved design, plan, ticket, or spec. It drives [tdd](./tdd.md) at agreed seams, runs scoped checks and [code-review](./code-review.md), and leaves changes uncommitted by default.

It carries the approved scope into implementation rather than reopening the design. Unchanged approved work needs no new design review. The post-build review still uses the starting commit and pre-edit evidence to distinguish the task from existing work.

## When to reach for it

You invoke this by typing `/implement` yourself, and the agent won't reach for it on its own. Other skills can recommend it, but only you can start it. See the [top-level README](../../README.md) for installation and OMP syntax.

Where the work currently lives decides whether this is the right skill:

| The work is… | Reach for |
| --- | --- |
| A ticket on the tracker | `/implement #42`, one ticket per session, clearing context between tickets |
| A spec, not yet split up, and the build spans sessions | [to-tickets](./to-tickets.md) first, then `/implement` per ticket |
| A spec, and the build is small | `/implement` directly against the spec |
| Only in the conversation you just had, and it's still small | `/implement` right there, in the same window |
| Not written down anywhere yet | [grill-with-docs](./grill-with-docs.md), or [grill-me](../productivity/grill-me.md) if there's no codebase |
| One concrete behaviour you want test-first, with no spec | [tdd](./tdd.md) directly |
| Already built, and you want it checked | [code-review](./code-review.md) directly |

You can supply an approved design path or a plan already agreed in the conversation. A local design does not require tracker setup. Ticket references require the tracker configured by [setup-mykit](./setup-mykit.md).

For a referenced ticket, open or unknown blockers stop the run before edits; the label alone is not enough. A local approved design or plan needs no tracker. An approved plan or explicit execution request is task consent, not permission to bypass a host's write restrictions:

- In active OMP plan mode, the settled request goes through native Plan Review; successful return and approval are required before production edits.
- In another host's restricted mode, use its verified native transition and wait for write permission. If none is exposed, the agent gives you the exact accessible artifact pointer and asks you to return through the host's permitted execution route, stopping before production edits.
- In writable mode, the approved scope can proceed under the existing task consent.

In-scope debugging and test fixes continue without another design round. If a material contradiction or new decision would change the scope, acceptance criteria or agreed checks, the agent pauses the affected work before departing from the approved plan. It uses the [proposal gate](./egm-protocol.md#review-is-not-approval) for the new decision and obtains approval for the change before resuming. A handoff cannot turn incomplete mandatory review into approval.

## What one run does

A run records the starting commit and target contents. Before behavior edits it loads [tdd](./tdd.md), agrees on any missing or changed public seam, and observes the intended failing test before the fix. Without a faithful automated seam it explains the limit and uses repeatable inspection only if automation isn't mandatory.

It runs scoped final checks and gives [code-review](./code-review.md) the base, explicit spec when supplied, and target before/after evidence. With both axes available, a complete text change of at most 300 added-plus-deleted lines and 5 files normally uses one fresh child with separate report sections. Larger or unmeasurable changes and explicit independent reviews use separate fresh children.

For web UI changes, scoped verification includes exercising the changed flow in a browser. OMP can run [Playwright CLI](https://playwright.dev/docs/getting-started-cli) directly through its shell without MCP, so it can check the resulting UI state and capture screenshots for visual review.

Existing staged, unstaged, and untracked work stays yours. If overlapping changes cannot be separated, the agent reports that limitation instead of staging them or claiming they belong to the task. On OMP, use native `/commit` when you want a selective commit. On other hosts, request a commit explicitly; only verified task changes may be included.

## Pre-agreed seams

The skill's central idea is the **seam**, the public boundary you observe behaviour at without reaching inside. Tests live at seams. When the seam is agreed before any code exists, the tests last, and you can rewrite the implementation underneath without changing them.

Reuse explicit approval of the public seam and what the test catches and misses. A missing or changed seam needs agreement before writing the test. Do not silently switch seams or bypass an approved test-first requirement.

## Common questions

**It finished, but my ticket is still open and the acceptance criteria are still unchecked.**

Correct, and expected. `implement` leaves the ticket open and does not tick its acceptance criteria. Reconcile those criteria and close the ticket yourself. This matters on dependency chains because [to-tickets](./to-tickets.md) treats tickets with open blockers as blocked.

**Can I point it at all my tickets at once, or run several in parallel?**

Not with `/implement`: one invocation, one ticket. For a whole spec in one run, use [implement-spec](./implement-spec.md), which gives each ticket on the ready frontier to a subagent in its own worktree, then merges the results onto one integration branch. Running several `/implement` sessions side by side in one checkout is worse than unsupported. One field report describes a `git commit --amend` in one session landing on another session's commit, a stash vanishing from `refs/stash`, and commits landing on the wrong branch, all in a single afternoon across three issues. The sessions share one working directory, one index, and one HEAD. Users work around this with git worktrees, but `refs/stash` is shared across worktrees too, so worktrees alone do not fix the stash case.

**Does it commit or open a pull request?**

It does neither by default. OMP users can run native `/commit` selectively; elsewhere request a commit explicitly. [pr](./pr.md) shapes a pull request body when you are ready.

**Can I keep the review out of the run?**

No. `implement` calls [code-review](./code-review.md) after scoped checks and reports the review status separately. Standalone review against a fixed point is available independently, not a bypass.

**How do I resume an interrupted build?**

For a direct single task, return with the exact approved task and evidence of what's already done; verify the current scope, checkout and authority before editing. For interrupted integrated execution, give the exact private `execution.md` and follow the [checkpoint resume route](./egm-protocol.md#common-questions) instead of starting `implement` over.

**One ticket burned 150k tokens. Am I using it wrong?**

A large ticket can consume substantial context through exploration, test-first slices, checks, and review. If it no longer fits a fresh window, split it with [to-tickets](./to-tickets.md).

**`/implement #2` in a fresh session worked on something completely unrelated.**

The agent resolved `#2` against another numbered list in context, such as a todo file or checklist, rather than the configured tracker. `implement` now fetches a passed reference (and its spec, if any) from the issue tracker, states the ticket's title before starting, and asks when the reference is ambiguous. Check that title matches the ticket you meant; passing the issue URL or `owner/repo#2` removes the ambiguity entirely.

## It's working if

- The session opens by reading the ticket or spec and restating what it will build, rather than asking you what to build.
- The trace shows the agent loading `tdd`, not just tests appearing in the diff.
- Before edits, the agent names the working directory, command and expected result for checks of the change and affected callers. The result shows what actually ran; a passing root command that missed the package or a skipped required test does not count.
- The review receives the starting commit and task-specific evidence, and its status is reported separately from checks.
- The run leaves HEAD and unrelated staged work unchanged unless you explicitly arrange a commit.
- The diff is one ticket's worth of change: a vertical slice through every layer, not several tickets swept together.

## Where it fits

`implement` delivers one approved task, with [tdd](./tdd.md) at agreed seams and [code-review](./code-review.md) after checks. An eligible ticket is one possible input, not a prerequisite. See the [flow map](./ask-mykit.md#flows-not-skills) for local planning and whole-spec alternatives.
