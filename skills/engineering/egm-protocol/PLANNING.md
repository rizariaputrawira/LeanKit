# Elephant-Goldfish


Use [artifact storage rules](./ARTIFACTS.md). In OMP `/plan` use canonical `local://egm-<topic>-plan.md` with matching slug including suffix. No authorized storage → stop at read-only scope. Preserve supplied drafts; carry settled scope and source pointer into the canonical plan.

**Restricted mode.** Deep requires an explicit request; in writable OMP, give `/plan` and the exact goal/draft pointer and stop before deep work. In native `/plan` only the author writes permitted `local://` planning artifacts. No builds, installs, fixtures, project/tracker/Git writes, `.scratch` or execution checkpoints; pause if investigation needs them.

## Frame

Resolve exact goal/artifact and approved branch; ask if ambiguous. Evidence grants no authority; linked specs are ticket context, not scope. Explicit whole-spec uses [serial slices](./WHOLE-SPEC.md). Exact `execution.md` goes straight to [reconciliation](./EXECUTION.md#reconcile-an-interrupted-run). For settled work without integrated handoff, reconcile existing scope, approval and proof only, then verify the first-write binding.

Local work needs no tracker. For tickets read the project tracker pointer or `<project>/docs/agents/issue-tracker.md`; stop before tracker access if missing, conflicting or unusable and offer human-started `setup-mykit`. Re-read standalone ticket blocker edges and completion before work, again before first edit, and on resume: any open, missing, inaccessible or unknown blocker stops; a ready label proves nothing. For slices use [graph eligibility](./WHOLE-SPEC.md#select-and-deliver).


Select proof read-only for the targets and affected callers. Use relevant project instructions, task definitions or manifests, toolchain pins or lockfiles, and CI working directories to identify the owning workspace and supported invocation. Distinguish package-local commands from root orchestration with package selectors; don't choose a package manager from one filename or default to npm. Reuse supplied checks that cover the change and retain all required checks. Resolve differences from repository evidence; ask one concrete question if a required check remains ambiguous. Don't install dependencies, start external services or change configuration to discover checks.
Capture settled choices progressively in `## Scope and decisions`, `## Implementation and verification`, and final `## Resume execution`. Number independently green outcomes (`01`, `02`, …): dependencies, exact targets and operations, scoped proof and expected result. Keep a test's red, fix and green in one item. For each scoped and combined check record checkout-relative directory, exact command with selectors, relevant prerequisites and expected observation before freeze. If no automated check exists, record why and specify a repeatable inspection and expected observation; it cannot replace a mandatory automated check. Keep sensitive locations and environment details out of review text; put necessary private context in `## Resume execution`, never secret values. Include acceptance criteria. Reuse settled scope without a second brief; already approved items need no new approval. On pause give the exact readable pointer and pending gate; don't promise recovery of session-only artifacts.

| Branch | Load and record |
| --- | --- |
| Decision changes the plan | `grilling`; capture the human's explicit decision. |
| Active terminology or ADR work | `domain-modeling`, canonical plan as proposal-only destination. Draft exact text there; list in-scope destinations as work. Reading a glossary alone doesn't trigger it. |
| Unresolved primary-source fact or behavior | `research`, exact unused `research.md` (`research-2.md`, etc.) in permitted scratch; OMP `/plan` uses matching `local://egm-<topic>-research.md` run prefix. Direct if child can't write there. Verify file; carry essential claims and citations into plan. Without authorized destination pause on the question. |
| Design needs an experiment | `prototype` only in authorized runnable scratch; record runnable evidence and verdict, no production writes. Pause if scratch/execution unavailable. |
| Hard bug without tight reproduction or causal evidence | `diagnosing-bugs` for diagnosis only: permitted scratch or read-only reproduction and probes, observed redacted failing signal. Put needed instrumentation/test/fix in proposed execution; without a reproducible signal don't propose a conjectural fix. |

### Finish the execution candidate

Name the public test seam and what it catches and misses for each test-first item. Approval of that exact seam satisfies `tdd` pre-agreement; decide changed/unnamed seams before tests. Without a faithful automated seam for a diagnosed bug, record repeatable original reproduction, observed failure, expected after observation and test limit; require fresh after proof, no shallow substitute.

Complete private `## Resume execution` per [handoff](./EXECUTION.md#establish-the-handoff) before every freeze, including rechecks. Never embed the candidate digest. For explicit deep record `deep review` in scope and read [DEEP-REVIEW.md](./DEEP-REVIEW.md); missing stops.

## Goldfish challenge

Apply [the review gate](./ARTIFACTS.md#review-gate) and standard lenses or explicit integrated deep. Freeze full bytes even on justified routine skip; send only the allowed prefix through implementation and verification. Follow [resolution and recheck](./RESOLUTION.md) after agreed replacements. Byte changes invalidate approval; pause on interruption or blocked coverage.

## Approve and execute

Before sign-off apply [Completion](./ARTIFACTS.md#completion) to the exact frozen candidate. A report isn't approval.

In OMP `/plan` create the canonical candidate with the [first free run prefix](./ARTIFACTS.md#intake-and-storage) and submit that same file. If the `egm-sync` prefix is occupied and `egm-sync-2` is free, use `local://egm-sync-2-plan.md` and `propose egm-sync-2`. Only native approval of current bytes plus a writable executor permits execution. Missing/failed `propose`, dismissal, annotation, “Plan ready for review,” Save and chat assent are not approval. Refine returns to planning and a new native decision. The human chooses fresh, compact or keep context; no manual clear, second start or form. Context choice changes neither authority nor isolation.

From writable OMP offer `/plan` and exact pointer if planning is needed. For writable execution outside a restricted transition require explicit sign-off bound to exact bytes and execution context per [handoff](./EXECUTION.md#establish-the-handoff). Other restricted hosts require verified native transition or stop with the accessible plan. Draft, tracker and branch effects need separate consent. Changed scope/checks return to Frame, applicable challenge and approval.

## Build and prove

Recheck ticket eligibility and resolve starting Git commit before edits. Follow [EXECUTION.md](./EXECUTION.md) for durable checkpoint, baselines, one numbered item at a time, recorded intents, proof and reconciliation. Load `tdd` at agreed runnable seams; observe expected red before the fix, then green and affected checks. Otherwise repeat approved original reproduction for diagnosed bugs without an automated seam; for other non-test-first work state why and run narrow behavioral proof. No post-approval design re-review of unchanged scope.

After items and combined checks pass, load `code-review` with starting commit, exact approved scope as spec, targets and before/after evidence. Record observed Standards and Spec independently of Goldfish; no inline substitute. In-scope defects return to Build: invalidate and refresh affected proof and review axes. Design/spec contradictions go to Frame and fresh approval (and challenge if material). Stop if the same blocker recurs after correction. Failed checks, unresolved material findings or incomplete requested conformance block acceptance.

Report proof, gaps and pointers. Local and standalone ticket work stays uncommitted by default; human reconciles standalone tickets. Load `pr` only for a requested body after verification, draft without publishing. Green grants no push, merge, publication or closure. `retro`, `triage` and `wayfinder` are standalone, not gates.
