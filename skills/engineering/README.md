# Engineering

Skills I use daily for code work.

## User-invoked

Start these by selecting the named skill or explicitly asking to run it by name. An automatic match or another skill's recommendation is not a human start. Claude Code and OMP use `disable-model-invocation: true`; Codex uses `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. These host-specific discovery policies are not universal execution gates, and other hosts may still expose the descriptions.

- **[ask-leankit](./ask-leankit/SKILL.md)**: Ask which skill or flow fits your situation. A router over the user-invoked skills in this repo.
- **[egm](./egm/SKILL.md)**: Plan, independently review, and verify a change in one Elephant-Goldfish loop.
- **[grill-with-docs](./grill-with-docs/SKILL.md)**: Grilling session that also builds your project's domain model, sharpening terminology and updating `GLOSSARY.md` and ADRs inline.
- **[triage](./triage/SKILL.md)**: Move issues through a state machine of triage roles.
- **[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[setup-leankit](./setup-leankit/SKILL.md)**: Configure this repo for the engineering skills (issue tracker, triage labels, domain doc layout). Run once per repo.
- **[to-spec](./to-spec/SKILL.md)**: Turn the current conversation into a spec and publish it to the issue tracker.
- **[to-tickets](./to-tickets/SKILL.md)**: Break any plan, spec, or conversation into a set of tracer-bullet tickets, each declaring its blocking edges, whether as text in a local file or as native blocking links on a real tracker.
- **[implement](./implement/SKILL.md)**: Build an approved design, plan, spec, or ticket with scoped checks and `/code-review`, leaving changes uncommitted by default.
- **[implement-spec](./implement-spec/SKILL.md)**: Implement a whole spec on one integration branch. Works the tickets as a task graph, running implementer subagents across the ready frontier for maximum concurrency, then closes out with `/code-review`.
- **[wayfinder](./wayfinder/SKILL.md)**: Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on the issue tracker, resolved one at a time until the way to the destination is clear.
- **[retro](./retro/SKILL.md)**: Suggest improvements to the coding agent's environment (navigation, automated checks, coding standards, steering files, tooling) after a session, most severe first.
- **[egm-brainstorm](./egm-brainstorm/SKILL.md)**: Challenge an idea with fresh reviewers and record the human's decisions.
- **[egm-draft](./egm-draft/SKILL.md)**: Turn an agreed brief or notes into a design draft.
- **[egm-review](./egm-review/SKILL.md)**: Review a design through independent Goldfish lenses.
- **[egm-review-loop](./egm-review-loop/SKILL.md)**: Iterate scoped reviews with human-controlled resolution.
- **[egm-resolve](./egm-resolve/SKILL.md)**: Decide which review findings to address in a document.
- **[egm-lite](./egm-lite/SKILL.md)**: Settle a small change in a checklist before implementation.
- **[egm-bootstrap](./egm-bootstrap/SKILL.md)**: Document subtree contracts without replacing human READMEs.
- **[egm-drift-report](./egm-drift-report/SKILL.md)**: Compare documented contracts with working-tree code.

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).
- **[egm-protocol](./egm-protocol/SKILL.md)**: Shared artifacts, reviewer briefs, and finding resolution for active Elephant-Goldfish workflows.

- **[prototype](./prototype/SKILL.md)**: Build a throwaway prototype to answer a design question: a single shareable HTML file for state/logic, or several toggleable UI variations.

- **[diagnosing-bugs](./diagnosing-bugs/SKILL.md)**: Disciplined diagnosis loop for hard bugs and performance regressions: build a feedback loop that goes red on this bug → minimise → hypothesise → instrument → fix → regression-test.
- **[research](./research/SKILL.md)**: Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, delegated when available.
- **[tdd](./tdd/SKILL.md)**: Test-driven development with a red-green-refactor loop. Builds features or fixes bugs one vertical slice at a time.
- **[domain-modeling](./domain-modeling/SKILL.md)**: Actively build and sharpen a project's domain model by challenging terms, stress-testing with scenarios, and updating `GLOSSARY.md` and ADRs inline.
- **[codebase-design](./codebase-design/SKILL.md)**: Shared discipline and vocabulary for designing deep modules: small interfaces, clean seams, testable through the interface.
- **[code-review](./code-review/SKILL.md)**: Two-axis review of the diff since a fixed point: **Standards** (does it follow the repo's coding standards, plus a Fowler smell baseline?) and **Spec** (does it faithfully implement the originating issue/spec?), run in independent sub-agents.
- **[pr](./pr/SKILL.md)**: The shape a pull request body should take: a summary as the smallest visual that makes the change clear, before/after evidence that it works, and a merge-danger call (one-way or two-way door, plus blast radius).
- **[wizard](./wizard/SKILL.md)**: Generate an interactive bash wizard that walks a human through steps only they can perform: provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover.
