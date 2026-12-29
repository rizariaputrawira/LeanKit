# leankit Skill Usage

[Quickstart](./README.md#quickstart) · [How agents work](./AGENT-WORKFLOW.md)

What should I ask for, and what will I get? These hypothetical examples use an internal support-request queue where staff assign, filter and resolve requests. They do not describe actual runs.

## Start here

- Small, settled and authorized work: ask directly.
- Integrated design through verification: ask for a plan with your goal or exact artifact. Local work needs no tracker.
- Unsure which skill fits: start [ask-leankit](./docs/engineering/ask-leankit.md). It recommends and stops.
- For standalone clarification, start [grill-with-docs](./docs/engineering/grill-with-docs.md) in a repo, or [grill-me](./docs/productivity/grill-me.md) without one.
- A known workflow needs tracker configuration and it is missing: start [setup-leankit](./docs/engineering/setup-leankit.md) in the consuming repo.

This is not a required chain. In OMP, start the router with `/skill:ask-leankit`. A host-neutral explicit request is “Use `<skill-name>` to …”. See the [Quickstart](./README.md#quickstart) for host commands.

In the tables, **User** means only you explicitly start the named skill; a recommendation is not a start. **User / Model** means you can request it or the agent can load it when relevant and available. Host metadata can hide a skill from discovery without uninstalling it. Skills do not supply missing tools or grant new permissions. See the [invocation rules](./README.md#reference).

For User routes, select the named skill first. The model can select [egm-protocol](./docs/engineering/egm-protocol.md) from plain language; see the [nine replacement requests](./docs/engineering/egm-protocol.md#what-to-ask-for). See the [13 core skills and conditional dependencies](./README.md#single-skill-dependencies). Live OMP Goldfish needs the full plugin with matched skill/adapter versions, not skills-only installation.

## Choose and clarify

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [ask-leankit](./docs/engineering/ask-leankit.md) | User | Which skill fits an undecided assignment rule? | A recommendation, not execution. |
| [setup-leankit](./docs/engineering/setup-leankit.md) | User | Propose project settings for tracking queue work. | Tracker, labels where needed, and domain-doc locations; approval before applying. |
| [grill-me](./docs/productivity/grill-me.md) | User | Challenge my priority policy without saving project docs. | A stateless interview. |
| [grill-with-docs](./docs/engineering/grill-with-docs.md) | User | Work through what “assigned” means in this repo. | Decisions and an evolving glossary or decision records where applicable. |
| [grilling](./docs/productivity/grilling.md) | User / Model | Ask me the questions that change who can reassign a request. | An interview without a wrapper or assumption that the agent decides. |
| [domain-modeling](./docs/engineering/domain-modeling.md) | User / Model | Separate “resolved” from “closed” in our vocabulary. | Tested definitions and, for a lasting decision, an ADR (architecture decision record). |
| [research](./docs/engineering/research.md) | User / Model | Check the provider's official docs for notification delivery guarantees. | A cited Markdown note. In restricted planning, use permitted scratch; don't assume a repo note was written. |
| [to-questionnaire](./docs/productivity/to-questionnaire.md) | User | Draft questions for the support lead about escalation; don't send them. | A Markdown questionnaire for the person who has the missing knowledge. |
| [prototype](./docs/engineering/prototype.md) | User / Model | Try the reopen rules in a throwaway state demo. | Runnable evidence and an answer to one question, not production code. Needs an authorized runnable workspace, including during planning. |

## Plan and deliver

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [egm-protocol](./docs/engineering/egm-protocol.md) | User / Model | Plan the queue API migration with rollback and verification. | One plan, material proposal challenge before approval, then scoped implementation with proof if authorized. |
| Same | User / Model | Resume `<exact execution.md path>` within the approved scope. | Resume missing work or proof from the private checkpoint after verifying approval, workspace and current authority. |
| Same | User / Model | Deliver `.scratch/queue-rollout/spec.md` serially. | After graph approval, one integration branch with no concurrent writers; verified landings and matching parent acceptance records release dependents. |
| [wayfinder](./docs/engineering/wayfinder.md) | User | Map unresolved decisions for a multi-team queue rollout. | A tracker map of decisions to resolve, not implementation tickets or code. |
| [triage](./docs/engineering/triage.md) | User | Assess the incoming duplicate-notification issue and recommend a state before changing it. | Evidence and a triage recommendation; not for tickets already written by `to-tickets`. |
| [to-spec](./docs/engineering/to-spec.md) | User | Turn our agreed escalation rules into a spec on the configured tracker. | A spec that records settled decisions, not another interview or a ready-to-implement ticket. |
| [to-tickets](./docs/engineering/to-tickets.md) | User | Split the spec into small end-to-end tickets and show their blockers for approval. | Independently verifiable tickets and real dependencies; tracker publication follows approval. |
| [implement](./docs/engineering/implement.md) | User | Implement the approved local queue filter plan and leave changes uncommitted. | A bounded change with scoped checks and Standards + Spec review. |
| [implement-spec](./docs/engineering/implement-spec.md) | User | Deliver the queue rollout spec and its ready ticket graph. | One integration branch from fresh workers in separate checkouts, subject to prerequisites and final verification. |

## Fix and review

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [diagnosing-bugs](./docs/engineering/diagnosing-bugs.md) | User / Model | Find why a reopened request disappears from the queue. | A tight failure signal and diagnosis. In restricted planning, no production fix; in writable execution, a scoped fix with regression evidence if authorized. |
| [tdd](./docs/engineering/tdd.md) | User / Model | Build the reopened-request filter test-first. | A behavior test observed failing as intended, then the smallest change that makes it pass. |
| [code-review](./docs/engineering/code-review.md) | User / Model | Review changes since `main` against the filter spec. | Separate Standards and Spec findings, not a bug-only diff pass. |
| [pr](./docs/engineering/pr.md) | User / Model | Draft the filter PR body; don't post it. | Changed behavior, before/after evidence if available, and merge risk. |

## Challenge a design and check contracts

| Skill | Start | Example request | What you get |
| --- | --- | --- | --- |
| [egm-protocol](./docs/engineering/egm-protocol.md) | User / Model | Brainstorm a concepts brief for queue escalation. | A written brief with options and unresolved choices, not a build plan. |
| Same | User / Model | Turn our settled escalation decisions into a design draft. | A draft for review, not approval to build. |
| Same | User / Model | Review `design.md` before coding. | Staged report-only review by default; continue explicitly. |
| Same | User / Model | In OMP `/plan`: Review `design.md` deeply; report only. | Deep independent review of one frozen revision; no edits. |
| Same | User / Model | Review the escalation section in `design.md` for up to two rounds. | A bounded review with a `review-loop.md` report pointer. |
| Same | User / Model | Resume `<exact review-loop.md path>`. | Resume within the original allowance; no new rounds granted. |
| Same | User / Model | Help resolve `<exact review-loop.md path>`, round 2. | Options for the findings in round 2, without edits. |
| Same | User / Model | Apply only the agreed replacement for finding `F-02` to `design.md` and recheck it. | Only the authorized draft change, with review on the changed bytes; no build authority. |
| Same | User / Model | Make a checklist for the small filter change. | Scope and proof, optional review, separate `proceed` decision. |
| Same | User / Model | Preview `EGM.md` contracts for the queue subtree. | Exact destinations before consent; a separate drift request compares contracts with code without editing either. |

A review report is not an execution checkpoint or approval. Use the private checkpoint for an interrupted build, not the review report or a portable handoff.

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
