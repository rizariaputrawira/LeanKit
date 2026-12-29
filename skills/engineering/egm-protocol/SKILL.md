---
name: egm-protocol
description: Use for plans, concepts briefs, drafts/reviews, findings, checklists, spec delivery, execution.md resume and contracts.
---

# Engineering planning and review

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

Select by intent, not mode. Use [the review gate](./ARTIFACTS.md#review-gate) on new concrete proposals before approval, publication or execution. Direct review means review-only; unchanged approved work needs no new review. Main owns artifact and dispatch; callers use only the gate, then return.

| Intent | Route |
| --- | --- |
| Integrated plan | [Plan](./PLANNING.md) |
| Authorized build or exact `execution.md` resume | [Execute](./EXECUTION.md) |
| Explicit serial whole-spec delivery | [Deliver](./WHOLE-SPEC.md) |
| Concepts brief, not conversation-only grilling | [Brainstorm](./BRAINSTORM.md) |
| Design from settled inputs | [Draft](./DRAFT.md) |
| Independent draft review | [Review](./REVIEW.md): staged default, consolidated/spec/plan/deep on request |
| Bounded rounds or exact loop resume | [Loop](./REVIEW-LOOP.md) |
| Exact report/round finding resolution | [Resolve](./RESOLUTION.md) |
| Small checklist or paired change review | [Checklist](./LITE.md) |
| Subtree contracts or two-way drift (not review) | [Bootstrap](./BOOTSTRAP.md) or [Drift](./DRIFT-REPORT.md) |

Ask for missing/ambiguous inputs; never pick old work. Use [ARTIFACTS.md](./ARTIFACTS.md) for storage and gates, [REVIEWERS.md](./REVIEWERS.md) for dispatch, [RESOLUTION.md](./RESOLUTION.md) for findings. Explicit deep needs [DEEP-REVIEW.md](./DEEP-REVIEW.md). Missing assets block dependent steps; give exact recovery pointers.

**External model dependencies at use:** Host loader or installed entry (OMP `skill://<name>`, aliases from `omp skill list --json`); else human's exact installed `SKILL.md`. Verify leankit origin, name, model invocation and exclusions. Resolve assets beside entry. Missing/inaccessible/excluded/ambiguous: name helper, request install/locator, stop dependent step. No self-load or guessing.
