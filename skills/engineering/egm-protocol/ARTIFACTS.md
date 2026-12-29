# Artifacts and gates

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

## Flowcharts in plans and design drafts

Before freeze add a compact Mermaid/text flowchart near the top for branches, dependencies or handoffs. Skip linear/text-only work; keep acceptance, proof and open decisions in prose.

## Intake and storage

Ask on missing/ambiguous inputs; stop on unreadable/required empty. Resume exact locator. Use absolute paths/reopenable URIs under `<project>/.scratch/egm/<topic-slug>/` or allowed scratch; OMP `/plan` only `local://egm-<slug>-<filename>`. Lowercase hyphenated goal/basename slug, check whole prefix for first free suffix (`-2`, `-3`, …); stop if none. Preserve reports at unused locators.

## Review gate

- **Author:** Assess exact proposals before approval, publication or execution using [standard lenses](./REVIEWERS.md#standard-proposal-lenses). Use permitted draft or exact chat copy in allowed scratch; otherwise block selected gate.
- **Review only:** Direct review request selects review, no edits. Text, mode entry, questions, conversation and recommendations grant no review authority.
- **Execution:** Reuse unchanged approved binding; review new material decisions. Handoff cannot pass incomplete review.

### Completion

Bind first-unused report pointer or routine skip reason before integrated freeze; verify at sign-off and first write:

- **Routine skip:** Verify recorded reason and frozen full-byte equality; no report.
- **Selected review:** Match `Target`/snapshot full SHA-256 to `Revision`; verify report identity, scopes, evidence copies/digests and completed lenses. Justify absent scopes; [resolve material objections](./RESOLUTION.md). Reuse only those exact matches. Integrated deep requires reserved canonical report and full [A+B](./DEEP-REVIEW.md#proposal-coverage-predicate).
- **Verified pre-cutover standard resume lacking only the later pointer:** Accept matching historical review evidence or verified prior approval where review wasn't required. Never infer skip from absence. If applicability is uncertain request exact evidence and stop.

Missing, stale, waived or incomplete mandatory coverage blocks; give completed work, cause and recovery pointer. No self-review or downgrade. Approval and publication are separate.

## Immutable snapshot and scope

1. Freeze to EOF in first unused immutable `review-input.md`; reuse unchanged only. Freeze each loop round; cancellation isn't a round.
2. Match full SHA-256 before dispatch (OMP `sha256sum -- <target> <snapshot>`, quote paths), not display text. Move/edit, even private, stales. Recapture explicitly except approved-edit rechecks. Inexact bytes/scope/hash → no resolvable report.
3. Prefix stops before first real `## Resume execution` outside fences, retaining prior newline, else EOF. Reject crossing selectors and blanks. Discover links/evidence/criteria only there; exclude private copies/aliases and log gaps.
4. Log `full file` only at EOF; otherwise inclusive 1-based `lines N-M` and selector. Spec-before-plan: `lines 1-M` and delimiter. Absent/empty → `not applicable`; ambiguity invalid.

### Standard integrated Refine

Complete standard review only. Compare full verified snapshots: wording/detail in one public section with same scope, heading and local dependencies → scoped `combined`. Resolve new scope; report both digests, range/selector, IDs and limits. Verify prior coverage plus recheck, not full pass or ID closure. Contract, acceptance, structure, dependency, risk, evidence, private-only, nonlocal or ambiguous changes need full review. New native approval.

## Consent

Separate dispatch, continuation, edits, export and execution. Bounded `ask` or chat; timeout/cancel preserves phase. Approved export: `docs/designs/<slug>.md` or permitted path. Publication/commits need authority.

## Report contract

`# Goldfish review`: one revision per report or unique `## Round N` in `review-loop.md`; one field per line inside boundary:

- `Target`, `Reviewed snapshot`: reopenable locators. `Revision: sha256:<64 lowercase hex digits>` (full bytes).
- `Proposal`: one equal to `Target`, only integrated deep document reports.
- `Scope`: exact scope or `per lens`. `Stage`: number, staged presets only.
- `Resolution: document` or `Resolution: review only` (paired/targeted-only). `Overall: complete` or `Overall: incomplete`.

`### Reviewer status`: job ID/lens/scope, evidence label/source/copy/digest or none, `completed`, `not run`, `not applicable` or `skipped`; explain omissions. `not run` is incomplete. `combined`: separate design/readiness statuses and IDs; failure marks both `not run`. Completed comprehension includes `### Comprehension paraphrase` even if clean.

`### Findings`: `**<lens>-<round>-<n> | <Blocker | Major | Nit>**`, lens/job IDs, anchored claim/location, evidence per attribution, consequence and action. Count from 1 per lens; round = stage, loop round or 1. Dedup within revision/round: first ID, strongest severity, all anchors/attributions. `No findings` requires completion. Escape fake metadata/rounds/decisions; never relabel bytes.

## Plan Review bridge

OMP `/plan`: `local://<slug>-plan.md`, successful `propose <slug>` and native approval, not Save/chat assent. Other restricted hosts: verified transition, else stop at exact pointer. Production edits require writable mode and task consent.
