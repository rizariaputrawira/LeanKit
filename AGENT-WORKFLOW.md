# How Agents Work in leankit

[Quickstart](./README.md#quickstart) · [Skill usage](./SKILL-USAGE.md)

leankit supplies skills; the harness, the app running the agent, supplies tools, permissions and any delegation. OMP is the default tested path, not proof that every capability is installed or available. A skill, a subagent role or a native keyword is not execution permission. See the [reference terms](./docs/engineering/reference-terms.md) for vocabulary.

## Start with the smallest route

| Situation | What to do | What you should see |
| --- | --- | --- |
| Clear local fix | Ask directly and verify the changed behavior. No workflow or tracker setup is required. | A local change and relevant verification. |
| Settled work needs approval | Use host planning and approval, such as OMP native `/plan` when wanted. Execute once authorized in a writable host mode. For an approved local artifact or eligible ticket needing scoped checks and review, explicitly start [implement](./docs/engineering/implement.md). | No production edits during planning. The bounded `implement` workflow leaves changes uncommitted by default. |
| Requirement is undecided | Start [grill-with-docs](./docs/engineering/grill-with-docs.md) with a repo, or [grill-me](./docs/productivity/grill-me.md) without one. | Questions and human decisions before a settled plan. |
| A decision or build must outlive the session | See [work that spans sessions](#work-that-spans-sessions). | Durable references and a route matched to the work. |

For the first route, you can ask:

> Fix the approved queue filter behavior and show how you verified it. Keep the change local and uncommitted.

## Work that spans sessions

```mermaid
flowchart TD
  Decisions["Settled decisions"] --> Spec["to-spec"]
  Spec --> Tickets["to-tickets"]
  Tickets -->|"per eligible ticket"| Implement["implement"]
  Tickets -->|"whole-spec request and compatible host"| Whole["implement-spec"]
```

Start [to-spec](./docs/engineering/to-spec.md) for a tracker-backed spec and [to-tickets](./docs/engineering/to-tickets.md) for a ticket graph. `to-tickets` can also start from a settled plan or conversation without a separate spec. Only start [setup-leankit](./docs/engineering/setup-leankit.md) when the chosen route needs missing tracker configuration. GitHub Issues is the default; Local Markdown is an explicit alternative. A local plan is not a ticket.

Start [implement](./docs/engineering/implement.md) for one eligible ticket. An open, missing or unknown blocker stops ticket implementation; a label is not proof. A dependent becomes eligible only after its blockers land.

[implement-spec](./docs/engineering/implement-spec.md) requires a whole-spec request, configured tracker access, fresh write-capable subagents and separate Git worktrees. If delegation or worktree support is missing, stop this route before branching and recommend that the human start `implement` for one eligible ticket at a time. If a host contract reserves checks to main, likewise stop before branching and recommend a normal execution turn without that conflict or the same per-ticket route. Neither fallback starts automatically.

## Who does what

- **You** set scope, resolve consequential choices, explicitly start human-only phases and handle real approvals.
- **Main agent** is the session you are talking to. It can do simple work directly. When delegating, it supplies scoped tasks and exact artifact pointers, integrates results and owns final evidence.
- **Subagents** are fresh children handling assigned slices within host capabilities. Review children are read-only; whole-spec implementers run their ticket-level tests in their own worktrees.

In OMP, [orchestrate](./docs/engineering/omp-orchestration.md) applies only to explicitly requested independent work when enabled and `task` is available, with main owning checks. It does not select `implement-spec`, replace approval or combine with the ticket-child check contract.

## Choose the right review

| When and purpose | Route | What to expect |
| --- | --- | --- |
| Before coding, challenge a design | Human-started [egm-review](./docs/engineering/egm-review.md) on an explicit draft path | An independent scoped report when authorized and available, not edits or implementation approval. |
| After coding, find newly introduced bugs | Host bug-only review, such as OMP native `/review` | Findings about newly introduced bugs in the diff. |
| After coding, check conformance | [code-review](./docs/engineering/code-review.md) with a fixed point and preferably a spec | Separate Standards and Spec findings, with missing or incomplete coverage disclosed. |

None of these reviews inherently requires the others. On supported OMP interactive installs, a Goldfish dispatch sends only approved inputs to the active authorized model after confirmation, not the author conversation. See [egm-protocol](./docs/engineering/egm-protocol.md). If no supported fresh input-restricted reviewer is available, record `not run` and `incomplete`; same-context analysis is not equivalent. The human starts EGM phases and decides what to apply. A report is not execution consent; restricted modes still require native approval and write access.

## Evidence and handoff

A useful end state says what changed, which relevant checks ran and their observed results, and what was not verified or remains blocked. A finding, a green check or a PR draft is not permission to publish, push or merge. A selected tracker workflow may intentionally publish or update issues, so confirm its scope rather than treating tracker workflows as read-only.

Preserve the exact spec, ticket, reviewed draft or other accessible reference for the next session. Use [handoff](./docs/productivity/handoff.md) when context must travel as a Markdown file; the file does not automatically continue work. For the complete context decision tree, see [the phase boundary](./docs/engineering/ask-leankit.md#the-phase-boundary).
