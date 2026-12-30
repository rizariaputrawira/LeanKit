## What it does

`tdd` builds a feature or fixes a bug test-first: one failing test, then just enough code to pass it, then the next behaviour. It carries the standards that make that loop produce tests worth keeping: what a good test is, where tests go, what mocks are for, and four anti-patterns to avoid.

It writes tests only at explicitly agreed public seams. It reuses existing agreement and asks only for missing or changed seams. `tdd` is a **reference**, not a driver: you or [implement](./implement.md) run the session that applies its rules.

## When to reach for it

Request `tdd` or let the agent load it when you ask for test-first work. See the [README quickstart](../../README.md#quickstart) for host syntax.

Reach for it when there is a concrete behaviour to build, with an input and an observable output, and you want tests that survive a refactor.

| Your situation | Where to go |
| --- | --- |
| A behaviour with defined inputs and outputs (business logic, a request/response contract, a transformation, validation) | `tdd` |
| The behaviour isn't pinned down yet | Settle it in a [plan](./egm-protocol.md) or record settled decisions in a [spec](./to-spec.md) |
| The question is really the shape of the interface, not the tests | [codebase-design](./codebase-design.md) |
| You have a spec or tickets and want the whole build run for you | [implement](./implement.md), which drives `tdd` per ticket |
| Config, wiring, glue, type annotations, straight CRUD delegation | Nothing here fits well; see the open gap below |

That last row is a real gap. The skill decides *where* the seams go, but nothing in it decides *whether* a change is worth the loop at all. If you run it on a change with no independent source of truth to assert against, you get a test that restates the implementation. Decide whether the loop is worthwhile yourself, or write the rule into your project's agent instructions.

## Prerequisites

Install [codebase-design](./codebase-design.md) only if the public interface shape or seam placement is unresolved. An already agreed seam does not require that dependency.

## The loop, and the seam it runs at

The skill rests on three terms.

**Red-green.** Observe the new test failing for the intended reason before writing the implementation. Then write only enough code to pass it and observe green before starting the next behaviour. There is no automatic refactor phase.

**Vertical slice.** Write one test at one seam, then the minimal implementation, then repeat. The first cycle is a **tracer bullet** that proves a single path end to end. The opposite is horizontal slicing: all the tests first, then all the code. Tests written in bulk verify *imagined* behaviour. They check the shape of things rather than what a user does, and they commit you to a test structure before you understand the implementation.

**Pre-agreed seam.** A seam is the public boundary where you observe behaviour without reaching inside. `tdd` reuses explicit prior agreement on that seam and what its test catches and misses. An unconfirmed or changed seam needs your agreement before the test is written.

The four anti-patterns it is written to prevent:

| Anti-pattern | The tell |
| --- | --- |
| Implementation-coupled | The test breaks when you rename an internal function, though behaviour did not change. Mocked internal collaborators, asserted call counts, database queries used to verify instead of the interface. |
| Tautological | The expected value is computed the way the code computes it, so the test passes by construction. Expected values have to come from somewhere else: a known-good literal, a worked example, the spec. |
| Mock drift | A test passes with the fake but would fail against the real dependency. A fake returns an empty list for a 404 even though the API client's contract says it throws. |
| Horizontal slicing | A batch of tests landed before any implementation. |

Mocks are for system boundaries only: external APIs, time, randomness, sometimes the filesystem or the database. Never mock your own modules. Check the fake's values, errors and side effects against independent evidence such as docs, types, recorded responses or contract tests. For the 404 example, make the fake throw the documented error and test how the caller handles it. Label anything the evidence does not establish as an assumption.

## Common questions

**Why doesn't it refactor? The description says "red-green-refactor".**

The phrase "red-green-refactor" can still trigger this red-green loop. A read-only [code-review](./code-review.md) can flag refactoring opportunities, but does not implement them.

**It asked me to choose a test seam and I had no idea which to pick.**

The prompt may list candidate seams without explaining what each catches or misses. Ask the agent for the trade-offs before answering: what does the component-level seam miss that the integration seam catches, and how much slower is it? You can also agree seams up front in a plan or spec.

**It wrote the implementation before the test, even though the skill says red first.**

That slice did not follow the loop. Look for the observed failure before the implementation and the observed pass after it. Green alone is not evidence that the test went red for the intended reason.

**Should it write browser or end-to-end tests first?**

Usually not, and the skill will not stop it. A user reported the agent writing a Playwright test first, then spending a long loop re-running it and concluding the *test* was broken for a feature that did not exist yet. Browser tests are slow enough that the red-green feedback loop stops paying for itself. State in your repo's `CLAUDE.md` that browser tests come after the behaviour works.

**Does `/tdd` replace `/implement`, or the course's `/do-work`?**

No. `/tdd` documents the methodology. `/implement` builds and verifies the ticket and leaves changes uncommitted by default. Use `/implement` to deliver a ticket or `/tdd` to apply the test-first loop directly.

**Where did the deep-modules and interface-design guidance go?**

Into [codebase-design](./codebase-design.md) in v1.0, generalised so several skills share one vocabulary. `refactoring.md` left at the same time. The Fowler smell baseline is now in [code-review](./code-review.md).

**Does it know about my other tickets?**

No. Run against one ticket, it can propose work that belongs to a sibling ticket because it has no view of the rest of the issue graph. Passing the spec alongside the ticket helps; right-sizing the tickets in the first place helps more.

## It's working if

- Before writing a test it identifies the seam, what it catches and misses, and your existing or new agreement.
- One test appears, goes red, gets just enough code to pass, and only then does the next test appear, not a batch of tests followed by a batch of code.
- Test names read as capabilities ("user can checkout with valid cart"), not as internals ("checkout calls paymentService.process").
- Expected values in assertions are literals you can trace to the spec, not values recomputed the way the code computes them.
- Renaming an internal function breaks nothing in the suite.
- Mocks appear only at external boundaries (the payment API, the clock) and never around your own modules.

## Where it fits

Use `tdd` directly for a concrete behaviour or as part of [implement](./implement.md) at agreed seams. [codebase-design](./codebase-design.md) helps when the seam itself is unclear. See the [flow map](./ask-mykit.md#flows-not-skills) for build and review choices.
