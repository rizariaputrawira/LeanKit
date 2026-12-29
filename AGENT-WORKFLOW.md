# How Agents Work in leankit

[Quickstart](./README.md#quickstart) · [Skill usage](./SKILL-USAGE.md)

leankit supplies skills; the harness, the app running the agent, supplies tools, permissions and any delegation. OMP is the default tested path, not proof that every capability is installed or available. A skill, a subagent role or a native keyword is not execution permission. See the [reference terms](./docs/engineering/reference-terms.md) for vocabulary.

## Who can start each skill

- **User** (User-invoked): You explicitly select or request the skill by name. A suggestion or passive read never starts it.
- **User / Model** (Model-invoked): You can request it, or the agent can load it when relevant and available. None of the shipped entries is model-only.

In OMP, use `/skill:<name>` when skill commands are enabled. Hidden from model discovery does not mean missing. For other hosts, use the Quickstart above. See the [invocation rules](./README.md#reference).

Arrows show possible next steps, not automatic starts, required phases or approval.

## Start with the smallest route

| Situation | What to do | What you should see |
| --- | --- | --- |
| You don't know which route fits | Start [ask-leankit](./docs/engineering/ask-leankit.md) **(User)**. Skip it when you know the next step. | The router recommends a route and stops without starting it. |
| Clear local fix | Ask directly and verify the changed behavior. No workflow or tracker setup is required. | A local change and relevant verification. |
| Integrated design through proof | Ask “Plan the API migration with rollback and verification” or supply an exact artifact. [Engineering planning and review](./docs/engineering/egm-protocol.md) is model-invoked. | One plan, challenge when material, your approval, scoped execution and conformance proof. No tracker needed for local work. |
| Settled work needs approval | Request native planning or start [implement](./docs/engineering/implement.md) **(User)** for an already-approved plan, spec or eligible ticket. | No production edits during planning. OMP `/plan` needs successful native Plan Review approval, not chat assent. No repetitive design review of unchanged approved work. |
| Requirement is undecided | See [settle an idea](#settle-an-idea). | Questions and human decisions before a settled plan. |
| A decision or build must outlive the session | See [work that spans sessions](#work-that-spans-sessions). | Durable references and a route matched to the work. |

For a clear local fix, you can ask:

> Fix the approved queue filter behavior and show how you verified it. Keep the change local and uncommitted.

## Settle an idea

| What is unresolved? | Route |
| --- | --- |
| The decision depends on the repo | [grill-with-docs](./docs/engineering/grill-with-docs.md) **(User)** tests the idea against the code and uses or updates the glossary and architecture decision records (ADRs) as appropriate. |
| You want a stateless interview | [grill-me](./docs/productivity/grill-me.md) **(User)** challenges the idea without keeping project docs. |
| You want the interview without a wrapper | [grilling](./docs/productivity/grilling.md) **(User / Model)** works through the decisions with you. |
| The vocabulary or decision record itself needs work | [domain-modeling](./docs/engineering/domain-modeling.md) **(User / Model)** sharpens terms or records decisions. Simply reading a glossary is not domain modeling. |
| You need a fact from a primary source | [research](./docs/engineering/research.md) **(User / Model)** leaves a cited note you can bring to clarification or design. |
| Only another person knows the answer | [to-questionnaire](./docs/productivity/to-questionnaire.md) **(User)** drafts a questionnaire for you to send. Bring the answers to `grill-with-docs`, or to `to-spec` once the decisions are settled. |
| Conversation cannot answer the design question | [prototype](./docs/engineering/prototype.md) **(User / Model)** brings runnable evidence and a verdict back to the decision, not production code. Use portable `handoff` only if that context must travel. |
| The decision is settled | Ask for an engineering plan from its exact artifact, or choose a [local](#start-with-the-smallest-route) or [durable](#work-that-spans-sessions) route. |

## Start from incoming work

| What arrived? | Route |
| --- | --- |
| A raw bug report or request | [triage](./docs/engineering/triage.md) **(User)** needs tracker and label configuration. It recommends a state before changes. Use an eligible ticket as exact input to planning or standalone `implement`. Do not triage tickets created by `to-tickets`. |
| A hard bug or regression | [diagnosing-bugs](./docs/engineering/diagnosing-bugs.md) **(User / Model)** aims for a tight reproduction and regression evidence. Optionally start `retro` in the same session or with an accessible transcript. If the problem is the lack of a testable seam, consider `improve-codebase-architecture`. |
| A large unresolved effort | [wayfinder](./docs/engineering/wayfinder.md) **(User)** maps **decision tickets**, not implementation tickets or code. Once settled, ask for a plan or use `to-spec`; don't send a raw map to `implement`. |

## Work that spans sessions

Ask “Deliver `<exact-spec>` serially” for integrated whole-spec work. It approves the tracker graph and verifies each slice/checkpoint before dependents. Triage and wayfinder may supply inputs, not start delivery.

The following remain standalone choices when you want separate tracker drafting or explicitly requested concurrent execution:

[to-spec](./docs/engineering/to-spec.md) **(User)** captures settled decisions in a tracker-backed spec. [to-tickets](./docs/engineering/to-tickets.md) **(User)** turns a spec, settled plan or settled conversation into end-to-end slices published after approval. A separate spec is optional for ticket drafting. Keep spec and ticket drafting in one session when the reasoning is still useful and fits.

Start [setup-leankit](./docs/engineering/setup-leankit.md) **(User)** in the consuming project only if the chosen route needs missing or unusable configuration. Use the configured tracker, never infer it from a Git remote. GitHub Issues is the default; Local Markdown is an explicit choice. A local plan or design is not a tracker ticket.

- **One eligible ticket:** Start [implement](./docs/engineering/implement.md) **(User)** in a fresh session per ticket. Pass the exact ticket and any linked spec. Verify blockers: stop if any blocker is open, missing, inaccessible or has unknown completion. A label or a worker's return is not proof. You reconcile and close the ticket.
- **Whole spec:** [implement-spec](./docs/engineering/implement-spec.md) **(User)** needs an explicit whole-spec request, the spec and its ticket graph, configured tracker access, and fresh write-capable subagents that can use Git, separate explicit worktrees and run tests in each. It lands ticket work on one integration branch and selects dependents only after blockers merge. Native worktree support and parallel dispatch are not required. Incomplete final review means no PR is marked ready and no tickets are closed.
  - **Required capability missing:** Stop before branching. You can start `implement` one eligible ticket at a time.
  - **Host reserves checks to main:** Stop before branching. Use a normal execution turn without that conflict, or explicitly start the same per-ticket route. Neither fallback starts itself.

For one concrete test-first behavior without a spec, request [tdd](./docs/engineering/tdd.md) **(User / Model)** directly.

## Who does what

- **You** set scope, resolve consequential choices, explicitly start human-only phases and handle real approvals.
- **Main agent** is the session you are talking to. It can do simple work directly. When delegating, it supplies scoped tasks and exact artifact pointers, integrates results and owns final evidence.
- **Subagents** are fresh children handling assigned slices within host capabilities. Review children are read-only; whole-spec implementers run their ticket-level tests in their own worktrees.

In OMP, [orchestrate](./docs/engineering/omp-orchestration.md) applies only to explicitly requested independent work when enabled and `task` is available, with main owning checks. It does not select `implement-spec`, replace approval or combine with the ticket-child check contract.

## Challenge a design before coding

Ask for the outcome, not a command. The [nine former commands](./docs/engineering/egm-protocol.md) are retired. The model selects the relevant branch, not a mandatory chain.

| Need | Example request |
| --- | --- |
| Concepts or design | “Brainstorm a concepts brief for this API” or “Turn `<brief>` into a design draft.” |
| Independent critique or finding resolution | “Review `design.md` deeply” (OMP `/plan`) or “Help resolve `<report>`, round 2.” |
| Bounded repeated review | “Review this heading for up to two rounds using the design lens.” |
| Small checklist | “Make a checklist for this fix.” Optional checklist and paired change reviews are separate; execution requires explicit `proceed` and write access. |

After review, you can keep the draft, hand its exact accessible path to planning and approval, or explicitly start `to-spec` or `to-tickets` for a tracker handoff. Design critique itself needs no tracker setup.

## Choose the right review

| When and purpose | Route | What to expect |
| --- | --- | --- |
| Before coding, challenge a design | “Review `<exact-draft>`” via [egm-protocol](./docs/engineering/egm-protocol.md) **(User / Model)** | An independent scoped report; no edits or approval. |
| After coding, find newly introduced bugs | Bug-only native OMP `/review`, or a scoped bug-only review in chat if there is no native flow | Findings about newly introduced bugs in the diff. |
| After coding, check conformance | [code-review](./docs/engineering/code-review.md) **(User / Model)** against a fixed point | Separate Standards and Spec reports. Request Standards-only to omit Spec. If there is no spec, report `no spec available`. An unavailable requested axis is `incomplete`, not a pass or an inline substitute. A local spec or Standards-only review needs no tracker setup. |

None of these reviews requires the others. The model selects proposal review for concrete material decisions before approval or publication, not merely on entering `/plan`. A routine proposal gets a brief skip reason. Interactive main OMP announces scope, lenses, evidence and separate authorized first-party model quota before dispatch. Use the full plugin with matched skill/adapter versions; see the [13-skill core and dependencies](./README.md#single-skill-dependencies) for skills-only limits. No author transcript is sent.

Other hosts follow the linked protocol's fresh reviewer and separate explicit per-batch consent rules. Without a proven fresh, input-restricted reviewer, mark the requested lenses `not run` and coverage `incomplete`. Do not substitute same-context analysis.

Incomplete required coverage blocks that gate. Findings don't authorize edits; approved replacements are rechecked on new bytes. Native approval in OMP plan mode and write permission are still required before production edits.

## Improve the codebase and agent setup

| What needs attention? | Route |
| --- | --- |
| Find architectural opportunities | [improve-codebase-architecture](./docs/engineering/improve-codebase-architecture.md) **(User)** reports candidates rather than refactoring. Take the opportunity you select back to clarification. |
| Shape a smaller, testable interface or seam | [codebase-design](./docs/engineering/codebase-design.md) **(User / Model)** helps decide what the interface should hide and where to test it. |
| Document a subtree for agents | “Preview `EGM.md` contracts under `src/`.” Only approved contract writes; preserve human READMEs by default. |
| Check a contract against code | “Report drift between `src/EGM.md` and code.” Read-only target inspection, not an independent review. |
| Improve the next session | [retro](./docs/engineering/retro.md) **(User)** uses session evidence to improve tools, checks and instructions rather than application code. |
| Write or revise agent instructions or skills | [writing-for-agents](./docs/productivity/writing-for-agents.md) **(User / Model)** helps author those instructions. |

## Evidence and handoff

A useful end state says what changed, which relevant checks ran and their observed results, and what was not verified or remains blocked. A finding, a green check or a PR draft is not permission to publish, push or merge. A selected tracker workflow may intentionally publish or update issues, so confirm its scope rather than treating tracker workflows as read-only.

When preparing a PR, [pr](./docs/engineering/pr.md) **(User / Model)** drafts the body with behavior, evidence and risk. It does not publish it. At acceptance, consider an optional [retrospective](#improve-the-codebase-and-agent-setup) with `retro` to improve the next run.

At a phase boundary, take the first option that fits:

1. **Continue** if the next phase needs the transcript or the context still fits.
2. **Start clean** if the old context is disposable.
3. Use [handoff](./docs/productivity/handoff.md) **(User)** if context needs to travel as Markdown.
4. **Use a subagent** for scoped unattended work when delegation is available.
5. **Compact in place** otherwise, if the host supports it. If compaction is unavailable and the relevant history will not fit, use portable `handoff` into a fresh session.

Preserve the exact accessible spec, ticket, reviewed draft or other artifact pointers. A handoff file does not automatically continue the work. In OMP, native `/handoff` compacts in the same session; `/skill:handoff` writes portable Markdown. For the full decision tree, see [the phase boundary](./docs/engineering/ask-leankit.md#the-phase-boundary).

## Learn, explain and handle human-only steps

| What do you need? | Route |
| --- | --- |
| Learn a topic over multiple sessions | [teach](./docs/productivity/teach.md) **(User)** uses the current workspace. |
| Hear the previous point explained another way | [wait-what](./docs/productivity/wait-what.md) **(User)** re-explains it without creating a new rule. |
| Work through steps only you can perform | [wizard](./docs/engineering/wizard.md) **(User / Model)** drafts an interactive Bash wizard for you. It does not perform those steps. |

## Model-invoked dependencies

These are loads made by an active skill, not the handoffs between phases above. A named dependency required for a step must be available. If it is missing, inaccessible or ambiguous, the dependent step stops.

| Active skill | Model-invoked skills it loads |
| --- | --- |
| `egm-protocol` | At operative branches only: `grilling`, `domain-modeling`, `research`, `prototype`, `diagnosing-bugs`, `tdd`, `code-review`, `pr` |
| `to-spec`, `to-tickets` | `egm-protocol` for required challenge before publication |
| `grill-me` | `grilling` |
| `grill-with-docs` | `grilling`, then `domain-modeling` |
| `triage` | `grilling`, then `domain-modeling` if a request needs fleshing out |
| `wayfinder` | `grilling`, then `domain-modeling` for charting/grilling; `research` for research decisions; `prototype` for prototype decisions; an explicitly named installed and enabled Model-invoked skill in a decision ticket when applicable |
| `improve-codebase-architecture` | `codebase-design`; after the human picks a candidate, `grilling`, then `domain-modeling` |
| `implement` | `egm-protocol` for OMP Plan Review or new material decisions, `tdd` at agreed seams, `code-review` after checks |
| `implement-spec` | `tdd` in ticket workers, `egm-protocol` in main only for new material decisions, `code-review` after combined checks, `pr` for an authorized draft |
| `tdd` | `codebase-design` when the interface shape is in question |
| `retro` | `writing-for-agents` |
