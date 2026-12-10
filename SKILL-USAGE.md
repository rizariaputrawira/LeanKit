# leankit Skill Usage

[Quickstart](./README.md#quickstart) · [How agents work](./AGENT-WORKFLOW.md)

What should I ask for, and what will I get? These hypothetical examples use an internal support-request queue where staff assign, filter and resolve requests. They do not describe actual runs.

## Start here

- Small, settled and authorized work: ask directly.
- Integrated design through verification: start [egm](./docs/engineering/egm.md) with your goal or exact accessible artifact. Local work needs no tracker.
- Unsure which skill fits: start [ask-leankit](./docs/engineering/ask-leankit.md). It recommends and stops.
- For standalone clarification, start [grill-with-docs](./docs/engineering/grill-with-docs.md) in a repo, or [grill-me](./docs/productivity/grill-me.md) without one.
- A known workflow needs tracker configuration and it is missing: start [setup-leankit](./docs/engineering/setup-leankit.md) in the consuming repo.

This is not a required chain. In OMP, start the router with `/skill:ask-leankit`. A host-neutral explicit request is “Use `<skill-name>` to …”. See the [Quickstart](./README.md#quickstart) for host commands.

In the tables, **User** means only you explicitly start the named skill; a recommendation is not a start. **User / Model** means you can request it or the agent can load it when relevant and available. Host metadata can hide a skill from discovery without uninstalling it. Skills do not supply missing tools or grant new permissions. See the [invocation rules](./README.md#reference).

The example fragment follows your selection of the skill or an explicit request naming it. `egm-protocol` is a shared reference for active workflows, not a standalone review or another phase to start.

## Choose and clarify

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [ask-leankit](./docs/engineering/ask-leankit.md) | User | Which skill fits an undecided assignment rule? | A recommendation, not execution. |
| [setup-leankit](./docs/engineering/setup-leankit.md) | User | Propose project settings for tracking queue work. | Tracker, labels where needed, and domain-doc locations; approval before applying. |
| [grill-me](./docs/productivity/grill-me.md) | User | Challenge my priority policy without saving project docs. | A stateless interview. |
| [grill-with-docs](./docs/engineering/grill-with-docs.md) | User | Work through what “assigned” means in this repo. | Decisions and an evolving glossary or decision records where applicable. |
| [grilling](./docs/productivity/grilling.md) | User / Model | Ask me the questions that change who can reassign a request. | An interview without a wrapper or assumption that the agent decides. |
| [domain-modeling](./docs/engineering/domain-modeling.md) | User / Model | Separate “resolved” from “closed” in our vocabulary. | Tested definitions and, for a lasting decision, an ADR (architecture decision record). |
| [research](./docs/engineering/research.md) | User / Model | Check the provider's official docs for notification delivery guarantees. | A cited Markdown note in the repo. |
| [to-questionnaire](./docs/productivity/to-questionnaire.md) | User | Draft questions for the support lead about escalation; don't send them. | A Markdown questionnaire for the person who has the missing knowledge. |
| [prototype](./docs/engineering/prototype.md) | User / Model | Try the reopen rules in a throwaway state demo. | Runnable evidence and an answer to one question, not production code. |

## Plan and deliver

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [egm](./docs/engineering/egm.md) | User | Carry the unsettled queue filter rule from design through verification. | One evolving plan, independent challenge where needed, approval and scoped implementation with proof. |
| [wayfinder](./docs/engineering/wayfinder.md) | User | Map unresolved decisions for a multi-team queue rollout. | A tracker map of decisions to resolve, not implementation tickets or code. |
| [triage](./docs/engineering/triage.md) | User | Assess the incoming duplicate-notification issue and recommend a state before changing it. | Evidence and a triage recommendation; not for tickets already written by `to-tickets`. |
| [to-spec](./docs/engineering/to-spec.md) | User | Turn our agreed escalation rules into a spec on the configured tracker. | A spec that records settled decisions, not another interview or a ready-to-implement ticket. |
| [to-tickets](./docs/engineering/to-tickets.md) | User | Split the spec into small end-to-end tickets and show their blockers for approval. | Independently verifiable tickets and real dependencies; tracker publication follows approval. |
| [implement](./docs/engineering/implement.md) | User | Implement the approved local queue filter plan and leave changes uncommitted. | A bounded change with scoped checks and Standards + Spec review. |
| [implement-spec](./docs/engineering/implement-spec.md) | User | Deliver the queue rollout spec and its ready ticket graph. | One integration branch from fresh workers in separate checkouts, subject to prerequisites and final verification. |

## Fix and review

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [diagnosing-bugs](./docs/engineering/diagnosing-bugs.md) | User / Model | Find why a reopened request disappears from the queue. | A tight way to reproduce the failure, its cause, and a scoped fix with regression evidence. |
| [tdd](./docs/engineering/tdd.md) | User / Model | Build the reopened-request filter test-first. | A failing behavior test, minimal fix and refactor with passing proof. |
| [code-review](./docs/engineering/code-review.md) | User / Model | Review changes since `main` against the filter spec. | Separate Standards and Spec findings, not a bug-only diff pass. |
| [pr](./docs/engineering/pr.md) | User / Model | Draft the filter PR body; don't post it. | Changed behavior, before/after evidence if available, and merge risk. |

## Challenge a design and check contracts

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [egm-brainstorm](./docs/engineering/egm-brainstorm.md) | User | Challenge the proposed queue priority rules. | A concepts brief with human decisions and scoped reviewer findings when available. |
| [egm-draft](./docs/engineering/egm-draft.md) | User | Turn the confirmed priority brief into a design draft. | A draft suitable for review, not implementation approval. |
| [egm-review](./docs/engineering/egm-review.md) | User | Review the named priority design file before coding. | An independent scoped report when authorized and available; no edits to the draft. |
| [egm-review-loop](./docs/engineering/egm-review-loop.md) | User | Repeat a focused review of the named escalation section. | Bounded rounds with human control, not an unattended loop. |
| [egm-resolve](./docs/engineering/egm-resolve.md) | User | Help me decide which findings in this report to apply. | Selections and only explicitly approved draft edits. |
| [egm-lite](./docs/engineering/egm-lite.md) | User | Make a checklist for the small filter change. | Scope and acceptance checklist, optional independent review, and a separate execution decision. |
| [egm-bootstrap](./docs/engineering/egm-bootstrap.md) | User | Preview contract files for the queue subtree. | A preview, then source-backed contracts on approval without replacing human READMEs by default. |
| [egm-drift-report](./docs/engineering/egm-drift-report.md) | User | Compare the queue contracts with current code. | A discrepancy and coverage report, without changing code or checked-in contracts. |
| [egm-protocol](./docs/engineering/egm-protocol.md) | User / Model | No standalone request; loaded by an active Elephant-Goldfish workflow. | Shared artifact, host-specific dispatch, and reviewer coverage rules. |

## Improve the codebase and agent setup

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [improve-codebase-architecture](./docs/engineering/improve-codebase-architecture.md) | User | Find places where the queue code is hard to change. | An HTML report of candidates and discussion of the one selected, not a code refactor. |
| [codebase-design](./docs/engineering/codebase-design.md) | User / Model | Design a simpler interface for queue assignment rules. | A clearer module boundary and where callers can test it. |
| [retro](./docs/engineering/retro.md) | User | Review this session for preventable agent mistakes. | Prioritized suggestions for tooling, checks, navigation, or instructions. |
| [writing-for-agents](./docs/productivity/writing-for-agents.md) | User / Model | Rewrite our queue agent instructions so it can find the right checks. | Concise agent guidance with useful links, not changes to application behavior. |

## Learn, explain and transfer context

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [handoff](./docs/productivity/handoff.md) | User | Write a portable handoff for the next session working on this queue. | A Markdown file with current work and accessible pointers, not automatic continuation. |
| [teach](./docs/productivity/teach.md) | User | Teach me database transactions over several sessions in this workspace. | Lessons and a persistent learning record in that directory. |
| [wait-what](./docs/productivity/wait-what.md) | User | Re-explain why reopening does not create a second request. | A clearer explanation of the previous point, not a new rule. |
| [wizard](./docs/engineering/wizard.md) | User / Model | Draft a Bash wizard for the admin-only settings steps; don't run it. | A script guiding human-only steps, not completed provider setup. |
