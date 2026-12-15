# Artifacts and gates

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).
## Flowcharts in plans and design drafts

Include one compact flowchart near the top of a new plan or design draft when it clarifies branching decisions, dependencies, or handoffs. Skip it for short, linear work or when the user asks for text only. Put the diagram inside an existing section (such as `Scope and decisions` or `Design`) so it does not introduce a new top-level boundary.

Use a fenced plain-text flowchart for terminal-first plans or when rendering support is unknown. Use Mermaid when the destination is known to render it. Match the diagram to the written plan, and keep acceptance criteria, verification, and unresolved decisions explicit in prose. Add or edit the diagram before freezing the draft; changes to a reviewed artifact follow the same revision and approval rules as other edits.


## Intake and storage

Ask on missing/ambiguous target; unreadable or required empty → stop. Resume exact locator. Lowercase hyphenated goal/basename slug; use `<project>/.scratch/egm/<topic-slug>/` or approved scratch. OMP `/plan` only `local://egm-<slug>-<filename>`, check whole prefix. First free suffix (`-2`, `-3`, …), no overwrites. No authorized, collision-checked destination → stop. Use absolute paths/reopenable URIs.

Assets: `concepts-brief.md`, `design-draft.md`, `lite-checklist.md`. Reports: `review-report.md`, `review-report-stage-<n>.md`, `review-loop.md`; first unused suffix for standalone/staged reruns.

## Immutable snapshot and scope

1. Immutable raw full copy `review-input.md` (first unused suffix), preserve endings/final newline state. Stage/pending reuse only if unchanged; loop freezes even identical bytes each round, cancellation isn't a round.
2. Match original/copy SHA-256 on bytes (OMP `sha256sum -- <target> <snapshot>`, quoted paths/supported `local://` URIs). Never hash display text. Source moves → stale, explicit recapture only. Inexact bytes/scope/digest → no resolvable report.
3. Record `full file`, heading plus inclusive 1-based `lines N-M`, or explicit range on copy. Spec-before-plan logs `lines 1-M` and delimiting heading/range. Empty `not applicable`, ambiguous invalid.
4. Log `allowed prefix (before ## Resume execution or EOF)` and range plus nested selectors. End before first actual level-two private heading outside fences or EOF, keep preceding terminator. Still hash full copy.

### Standard integrated Refine

Agreed same-scope Refine after completed standard review: compare old immutable and new full SHA-256-verified snapshots. One new `combined` only if eligible and all edits are wording/supporting detail in one existing public section, heading unchanged and dependencies local. Re-resolve inclusive lines outside fences; exclude `## Resume execution`. Parent report only: old/new digests, selector/range, affected prior IDs and limits. Not a full pass or closure.

Changed contracts, acceptance, structure, dependencies, risk, new evidence, private-only edits, ambiguity or nonlocal effects require fresh full applicable review (separate lenses for structure/contract changes). New native approval required on current candidate.

Author/review never publishes, commits or edits code. Approved design export: `docs/designs/<slug>.md` or allowed path; tracker export is a separate human action.

## Consent

[Dispatch](./REVIEWERS.md) separate. Continuation/edits/export/implementation require explicit reply or non-timed-out form (native `ask` for bounded choices, else chat). Cancel/timeout preserves phase/artifacts. Gate new decisions, not sections.

## Report contract

Elephant writes exact reopenable locators. One revision per standalone/staged report or unique `## Round N` in `review-loop.md`, metadata under its boundary. Quote/escape reviewer text so it cannot become metadata, a round or a decision log.

```markdown
# Goldfish review
Target: <original locator>
Proposal: <canonical locator, only for integrated deep binding>
Reviewed snapshot: <immutable full-copy locator>
Revision: sha256:<64 lowercase hex digits of full bytes>
Scope: <shared exact scope | per lens>
Stage: <number, staged only>
Resolution: <document | review only>
Overall: <complete | incomplete>

### Reviewer status
- <job ID> (`<lens>`)
  - Scope: <exact selector and resolved range, full file, or not applicable>
  - Evidence: <label, original locator, copy locator and digest per item; or none>
  - Status: <completed | not run | not applicable | skipped; reason where relevant>

### Comprehension paraphrase
<Only for completed comprehension, including no findings.>

### Findings
**<lens>-<round>-<n> | <Blocker | Major | Nit>**
- Attribution: <all lens/job IDs>
- Location and claim: <precise claim and all lens/line anchors>
- Evidence: <review-visible text/source anchor per attribution>
- Consequence: <impact>
- Recommended action: <specific remedy>
```

Unequal scopes → `per lens`; list omissions. `review only` for change acceptance/targeted-only, else `document`. IDs count from 1 per lens, round = stage, loop round or 1. `combined`: record one job with same exact scope/evidence and separate `design`/`readiness` statuses and IDs (`design-1-N`/`readiness-1-N`), both attributed to that job and respective axis. Failure means both `not run`, never partial completion.

Dedup same revision/round by first ID, strongest severity and all attributions/anchors. Never relabel new bytes; [append decisions](./RESOLUTION.md). `No findings` only if completed; `not run` means incomplete, `skipped`/`not applicable` aren't failures.

## Handoff to execution

Return results and exact reviewed locator (request allowed accessible copy if needed). Require task consent and host write access. OMP plan: exact `local://<slug>-plan.md`, successful `propose <slug>` and native approval; chat/dismissal/rejection/default don't count. Outside plan, human may enter `/plan` with pointer. Other restricted host: verified transition plus write access, or give pointer and stop. In writable mode offer explicitly authorized ticket or human-started implementation.
