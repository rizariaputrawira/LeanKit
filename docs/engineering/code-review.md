## What it does

`code-review` reviews changes since a fixed point you name (a commit, branch or tag) along two axes. **Standards** asks whether the code follows the repo's rules. **Spec** asks whether it delivers the agreed requirements. The two sections remain distinct even when one fresh reviewer writes both.

The skill never merges or re-ranks the two axes. The report ends with a worst issue *per axis* and declines to name a single winner across them. A change can pass one axis and fail the other. Code that follows every convention but implements the wrong thing passes Standards and fails Spec. Code that does exactly what the ticket asked but breaks the repo's conventions does the reverse. A blended verdict lets the passing axis hide the failing one.

## When to reach for it

Select the `code-review` skill using your host's exposed human command, or the agent can load it when you explicitly ask for a Standards, Spec, requirements, or conformance review, or a review since a fixed point. Slash syntax is host-specific. See the [top-level README](../../README.md) for installation and OMP syntax.

| Your situation | Reach for |
| --- | --- |
| A diff exists and you want to know if it is built right *and* is the right thing | `code-review` |
| You want newly introduced bugs hunted in an OMP diff or PR | Native `/review`, not this two-axis audit |
| You want a design or plan challenged before coding | Ask for [independent proposal review](./egm-protocol.md#what-to-ask-for) and give the exact draft path; don't run a conformance review |
| Nothing is written yet and you want it written test-first | [tdd](./tdd.md) |
| A whole spec needs building, review included | [implement](./implement.md), which calls this skill itself |
| The whole codebase has drifted, not one diff | [improve-codebase-architecture](./improve-codebase-architecture.md) |
| Something is broken and you do not know why | [diagnosing-bugs](./diagnosing-bugs.md) |

You must supply the fixed point. If you do not, the skill asks for one rather than guessing. It checks the ref and the change set before dispatch; a set containing only untracked files is not empty.

## Prerequisites

The Standards axis reads the repo's rules (`CODING_STANDARDS.md`, `CONTRIBUTING.md`, and the like) and an installed smell baseline. It is incomplete if that companion is missing. No tracker setup is required for Standards.

The Spec axis needs a spec to exist and be findable. It looks in this order:

1. An explicit local spec or design path you supply.
2. Issue references in commit messages, fetched through the configured tracker.
3. A spec file under `docs/`, `specs/`, or `.scratch/` matching the branch or feature name.
4. Asking you.

Only resolving tracker references requires [setup-leankit](./setup-leankit.md). A local design and a Standards-only review need no tracker setup. With no spec, the Spec axis says "no spec available" rather than inventing requirements.

## The two axes

| | Standards | Spec |
| --- | --- | --- |
| Question | Is it built right? | Is it the right thing? |
| Reads | The repo's documented standards, plus the smell baseline | The originating issue or spec |
| Reports | Documented breaches (can be hard), and smells (always judgement calls) | Missing or partial requirements, scope creep, requirements implemented wrongly |
| Every finding cites | The standards file and the rule, or the named smell plus the hunk | The line of the spec |

This design exists to avoid a generic review skill that does not know your standards. Such a skill flags what is deliberate in your codebase and misses the invariants your codebase depends on. So the repo's own documentation is the primary source on the Standards axis, and **the repo always overrides**.

| Evidence | Reviewer selection |
| --- | --- |
| Both axes, complete text diff of at most 300 added-plus-deleted lines and 5 changed files | One fresh read-only child on the selected diff, with two report sections |
| Larger, binary or unmeasurable changes, `implement-spec` integration, or an explicit two-axis or independent review request | Separate fresh Standards and Spec reviewers when both axes are available |
| Standards-only or no spec | Standards only, with Spec `not requested` or `no spec available` |

The **smell baseline** sits under the repo's standards. It is twelve code smells from chapter 3 of Fowler's _Refactoring_: Mysterious Name, Duplicated Code, Feature Envy, Data Clumps, Primitive Obsession, Repeated Switches, Shotgun Surgery, Divergent Change, Speculative Generality, Message Chains, Middle Man, Refused Bequest. Each is a labelled heuristic ("possible Feature Envy"), never a hard violation. Each states what the smell is and how to fix it, so a finding comes with a fix attached rather than only a complaint. Both axes skip anything your linter already enforces.

## Common questions

**What if another command or skill is also named `code-review`?**

Selecting a human command is separate from preserving the exact catalog identifier `code-review` that [implement](./implement.md) and [implement-spec](./implement-spec.md) load. Confirm that the selected catalog entry is the leankit Standards and Spec skill.

Use the active catalog to select the leankit entry by identity and disable overlapping copies where supported. If identity cannot be established, report the ambiguity rather than assuming precedence.

If you deliberately fork and rename the entry, migrate both named callers and the fork's skill metadata together. Replacing only the managed copy with a renamed fork leaves those callers unable to load `code-review`.

**Its sub-agents keep invoking `/code-review` again and spawn more agents.**

Each brief now instructs its fresh leaf to work read-only and perform its axis directly without invoking `code-review` or spawning agents. This prompt guard is not access control. In OMP, results can arrive inline or be delivered automatically in the background; the caller does not poll for them.

An axis that cannot start, fails or is omitted from a combined response is `incomplete` with a reason. Valid sections are kept. When separate reviewers are needed, hosts without parallel dispatch use serial fresh children; no inline review substitutes for a missing reviewer.

**Should I run it in the same session that wrote the code?**

Review leaves are fresh even inside the authoring session, with inherited conversation disabled where supported. A combined leaf gives one opinion in two sections. Ask explicitly for independent axes if you need two opinions.

**After every ticket, or once at the end?**

Both work, and the skill does not decide for you. Per-ticket keeps each diff small enough that the Spec axis has one clear spec to check against, which is the mode `implement` uses. Batching to the end of a branch catches interactions between tickets that the per-ticket passes each miss. If you are unsure, review per ticket and run one final pass against the branch point.

**Can I trust the findings?**

Not without checking. Sub-agent output is a hypothesis, not evidence. One team reported a dozen breaking changes that prose-based reviews had missed. The skill combines the two reports as they are, or lightly cleaned. It does not re-verify each claim against the files, so a finding can cite the wrong location or overstate an impact. Read the citation on each finding before you act on it. The skill requires every finding to carry a citation (a standards rule, a smell plus its hunk, or a spec line), and that is what makes the findings checkable.

**Why does it find new problems every single time I run it?**

Each fix adds new code to review, and the judgement-call half of the Standards axis gives different results from run to run. One reader described the loop: "/code-review and /improve-code-architecture always find new stuff every time. I implement fixes, rerun these skills, and again and again." There is no convergence guarantee. Treat a pass as a list of leads. Act on the ones with a cited rule behind them, then stop. Do not run it in a loop until it comes back clean, because it never will.

**Does it review my uncommitted work?**

Yes. By default it reviews commits, staged and unstaged changes, and untracked files since the fixed point. Unrelated edits are included unless a caller supplies a task scope and pre-edit evidence, as [implement](./implement.md) does.

## It's working if

- It refuses to start on a bad ref or an empty diff, before any sub-agent is spawned.
- The report arrives as two separate blocks under `## Standards` and `## Spec`, not one merged list.
- Every Standards finding names either a rule in one of your repo's files or one of the twelve smells, with the hunk quoted; every Spec finding quotes a line of the spec.
- The closing summary gives a worst issue per axis and declines to pick an overall winner.
- With no spec available, the Spec block says so instead of listing requirements it inferred from the code.

## Where it fits

`code-review` is the review step near the tail of the build chain: `grill-with-docs → to-spec → to-tickets → implement → code-review → retro`. It also stands alone on any branch or PR you point it at.

- [implement](./implement.md) drives a build and calls this skill on its task-scoped changes without committing by default. [implement-spec](./implement-spec.md) reviews its integration branch.
- [retro](./retro.md) comes after it and tunes it. When a session shows the review missing a class of mistake, `retro` proposes the check or the `CODING_STANDARDS.md` rule the Standards axis then reads.
- [pr](./pr.md) writes the pull request body once the reviewed work goes up.
- [to-spec](./to-spec.md) and [to-tickets](./to-tickets.md) produce the document the Spec axis checks against, so a vague spec makes that axis vague.
- [improve-codebase-architecture](./improve-codebase-architecture.md) is the whole-codebase counterpart, because this skill only looks at one diff.

[ask-leankit](./ask-leankit.md) routes across the whole set when you are unsure which skill the situation wants.
