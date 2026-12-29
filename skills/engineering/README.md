# Engineering

Skills I use daily for code work.

## User-invoked

Start these by selecting the named skill or explicitly asking to run it by name. An automatic match or another skill's recommendation is not a human start. Claude Code and OMP use `disable-model-invocation: true`; Codex uses `policy.allow_implicit_invocation: false` in `agents/openai.yaml`. These host-specific discovery policies are not universal execution gates, and other hosts may still expose the descriptions.

- **[ask-leankit](./ask-leankit/SKILL.md)**: Recommend the shortest direct request or named skill without running it.
- **[grill-with-docs](./grill-with-docs/SKILL.md)**: Grilling session that also builds your project's domain model, sharpening terminology and updating `GLOSSARY.md` and ADRs inline.
- **[triage](./triage/SKILL.md)**: Move issues through a state machine of triage roles.
- **[improve-codebase-architecture](./improve-codebase-architecture/SKILL.md)**: Scan a codebase for deepening opportunities, present them as a visual HTML report, then grill through whichever one you pick.
- **[setup-leankit](./setup-leankit/SKILL.md)**: Configure the issue tracker, triage labels, and domain docs when a chosen workflow lacks required configuration.
- **[to-spec](./to-spec/SKILL.md)**: Synthesize settled decisions into a durable spec and write it to the configured tracker after approval.
- **[to-tickets](./to-tickets/SKILL.md)**: Slice settled inputs into tracer-bullet tickets with verified blocking edges on the configured tracker.
- **[implement](./implement/SKILL.md)**: Build one approved task or eligible ticket with scoped checks and conformance review, uncommitted by default.
- **[implement-spec](./implement-spec/SKILL.md)**: Deliver an approved spec through fresh ticket worktrees, serial landings and final conformance.
- **[wayfinder](./wayfinder/SKILL.md)**: Plan a huge chunk of work (more than one agent session can hold) as a shared map of decision tickets on the issue tracker, resolved one at a time until the way to the destination is clear.
- **[retro](./retro/SKILL.md)**: Suggest improvements to the coding agent's environment (navigation, automated checks, coding standards, steering files, tooling) after a session, most severe first.

## Model-invoked

Model- or user-reachable (rich trigger phrasing so the model can reach for them).
- **[egm-protocol](./egm-protocol/SKILL.md)**: Plan and review in plain language, resolve findings, execute approved work and check code contracts.

- **[prototype](./prototype/SKILL.md)**: Build a throwaway prototype to answer a design question: a single shareable HTML file for state/logic, or several toggleable UI variations.

- **[diagnosing-bugs](./diagnosing-bugs/SKILL.md)**: Disciplined diagnosis loop for hard bugs and performance regressions: build a feedback loop that goes red on this bug → minimise → hypothesise → instrument → fix → regression-test.
- **[research](./research/SKILL.md)**: Investigate a question against high-trust primary sources and capture the findings as a cited Markdown file in the repo, delegated when available.
- **[tdd](./tdd/SKILL.md)**: Test-driven development with a red-green loop. Builds features or fixes bugs one vertical slice at a time.
- **[domain-modeling](./domain-modeling/SKILL.md)**: Actively build and sharpen a project's domain model by challenging terms, stress-testing with scenarios, and updating `GLOSSARY.md` and ADRs inline.
- **[codebase-design](./codebase-design/SKILL.md)**: Shared discipline and vocabulary for designing deep modules: small interfaces, clean seams, testable through the interface.
- **[code-review](./code-review/SKILL.md)**: Review Standards and Spec conformance against a fixed point, with separate reviewers when independence is required.
- **[pr](./pr/SKILL.md)**: The shape a pull request body should take: a summary as the smallest visual that makes the change clear, before/after evidence that it works, and a merge-danger call (one-way or two-way door, plus blast radius).
- **[wizard](./wizard/SKILL.md)**: Generate an interactive bash wizard that walks a human through steps only they can perform: provisioning infrastructure, setting up credentials or CI secrets, walking an unfamiliar third-party dashboard, or running a one-off migration or cutover.
