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
| Settled work needs approval | Ask for a plan from the exact settled artifact. | No production edits during planning. In OMP `/plan`, approve through successful native Plan Review, not Save or chat assent. |
| One task is already approved | Start [implement](./docs/engineering/implement.md) **(User)** with the exact task or eligible ticket. | Scoped work and proof in writable mode. No repeat design review of unchanged approved work. |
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
| You need a fact from a primary source | [research](./docs/engineering/research.md) **(User / Model)** leaves a cited note you can bring to clarification or design. In restricted planning, use permitted scratch, not a repo write. |
| Only another person knows the answer | [to-questionnaire](./docs/productivity/to-questionnaire.md) **(User)** drafts a questionnaire for you to send. Bring the answers to `grill-with-docs`, or to `to-spec` once the decisions are settled. |
| Conversation cannot answer the design question | [prototype](./docs/engineering/prototype.md) **(User / Model)** needs an authorized runnable workspace and returns evidence and a verdict, not production code. Use portable `handoff` only if that context must travel. |
| The decision is settled | Ask for an engineering plan from its exact artifact, or choose a [local](#start-with-the-smallest-route) or [durable](#work-that-spans-sessions) route. |

## Start from incoming work

| What arrived? | Route |
| --- | --- |
| A raw bug report or request | [triage](./docs/engineering/triage.md) **(User)** needs tracker and label configuration. It recommends a state before changes. Use an eligible ticket as exact input to planning or standalone `implement`. Do not triage tickets created by `to-tickets`. |
| A hard bug or regression | [diagnosing-bugs](./docs/engineering/diagnosing-bugs.md) **(User / Model)** aims for a tight reproduction and regression evidence. Restricted planning permits diagnosis, not a production fix. Optionally start `retro` in the same session or with an accessible transcript. If the problem is the lack of a testable seam, consider `improve-codebase-architecture`. |
| A large unresolved effort | [wayfinder](./docs/engineering/wayfinder.md) **(User)** maps **decision tickets**, not implementation tickets or code. Once settled, ask for a plan or use `to-spec`; don't send a raw map to `implement`. |

## Work that spans sessions

[to-spec](./docs/engineering/to-spec.md) **(User)** captures settled decisions in a durable spec. [to-tickets](./docs/engineering/to-tickets.md) **(User)** turns that spec, a settled plan or a settled conversation into end-to-end slices. Ticket drafting does not require a separate spec. A parent spec is not an eligible ticket. Triage and wayfinder may supply inputs, not start delivery.

| Route | Entry and ownership | What releases work and what stays open |
| --- | --- | --- |
| [implement](./docs/engineering/implement.md) **(User)** | Explicitly start it for one approved task or eligible ticket. For a ticket, verify all blockers complete in the tracker before edits. | Scoped checks and conformance; changes stay uncommitted by default. You reconcile and close the ticket. |
| “Deliver `<spec>` serially” | Explicitly request it and approve the exact spec, graph and applicable writes. Main delivers serial slices on one integration branch, without concurrent writers. | An internal dependent needs both a verified landed commit and its matching parent acceptance checkpoint. Resume from the exact parent, plus the private execution checkpoint for an interrupted slice. Leave tickets open. |
| [implement-spec](./docs/engineering/implement-spec.md) **(User)** | Explicitly start it with the approved spec and graph, fresh writable children, separate Git worktrees and compatible delegated checks. Run ready tickets concurrently where possible or dispatch serially; always land serially. | Only verified integration commits release internal dependents. Retain a paused decision's assignment and checkout; land independent proved work before a blocking question. Combined checks and separate Standards and Spec reviewers gate completion. |

Both whole-spec routes require tracker-proven completion of external blockers, not a label or a worker's return. Use the configured tracker, including Local Markdown where configured; never infer it from a Git remote. Start [setup-leankit](./docs/engineering/setup-leankit.md) **(User)** only if required configuration is missing or unusable. Push, PR actions and closure need separate authorization.

If the host reserves checks for main, `implement-spec` stops before branching. Use a compatible execution turn, explicitly request serial delivery, or explicitly start `implement` per eligible ticket. None of those alternatives starts itself.

For one concrete test-first behavior without a spec, request [tdd](./docs/engineering/tdd.md) **(User / Model)** directly.

## Who does what

- **You** set scope, resolve consequential choices, explicitly start human-only phases and handle real approvals.
- **Main agent** is the session you are talking to. It can do simple work directly. When delegating, it supplies scoped tasks and exact artifact pointers, integrates results and owns final evidence.
- **Worktree workers** are fresh children in `implement-spec`. They check and prove their own assigned worktrees; main owns decisions and integration. Serial delivery uses main-owned slices on the integration branch instead. Review children on either route are read-only.

In OMP, [orchestrate](./docs/engineering/omp-orchestration.md) applies only to explicitly requested independent work when enabled and `task` is available, with main owning checks. It does not select `implement-spec`, replace approval or combine with the ticket-child check contract.

## Challenge a design before coding

Ask for the outcome, not a command. Use the [nine replacement requests](./docs/engineering/egm-protocol.md#what-to-ask-for) instead of the retired commands. The model selects the relevant branch, not a mandatory chain.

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
| After coding, check conformance | [code-review](./docs/engineering/code-review.md) **(User / Model)** against a fixed point | Separate Standards and Spec sections; one reviewer may cover both for a small complete text diff. Worktree integration and explicitly independent review require separate reviewers. Request Standards-only to omit Spec. If there is no spec, report `no spec available`. An unavailable requested axis is `incomplete`, not a pass or an inline substitute. A local spec or Standards-only review needs no tracker setup. |

Standalone reviews do not imply the others. Delivery workflows still require their own scoped execution proof and fixed-point conformance. The model selects proposal review for concrete material decisions before approval or publication, not merely on entering `/plan`. A routine proposal gets a brief skip reason. Interactive main OMP announces scope, lenses, evidence and separate authorized first-party model quota before dispatch. Use the full plugin with matched skill/adapter versions; see the [13-skill core and dependencies](./README.md#single-skill-dependencies) for skills-only limits. No author transcript is sent.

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

Keep the exact recovery pointer that matches the job:

- **Review loop:** exact `review-loop.md`; add a round number for finding resolution in a multi-round report, not for loop resume.
- **Integrated build:** exact private `execution.md`, with current same-scope write authority or a verified native transition.
- **Serial whole-spec delivery:** exact parent checkpoint and the private `execution.md` for an interrupted slice.
- **Paused worktree assignment:** use the [retained assignment and checkout](./docs/engineering/implement-spec.md), not a new run.

A portable handoff, checkpoint, native Save or chat assent in restricted mode never grants execution authority. Keep private recovery material private. Native OMP `/handoff` compacts the current session; `/skill:handoff` writes portable Markdown. See [the phase boundary](./docs/engineering/ask-leankit.md#the-phase-boundary).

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
