# Artifacts and gates

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).
## Flowcharts in plans and design drafts

For branching decisions, dependencies or handoffs, put one compact flowchart near the top of an existing plan/design section before freezing. Skip short linear work or text-only requests. Use fenced text for terminal/unknown rendering, Mermaid if supported. Match the plan; keep acceptance, verification and open decisions in prose. Normal revision/approval rules apply.

## Intake and storage

Ask on missing/ambiguous target; unreadable or required empty → stop. Resume exact locator. Use absolute paths/reopenable URIs: `<project>/.scratch/egm/<topic-slug>/` or approved scratch; OMP `/plan` only `local://egm-<slug>-<filename>`, check whole prefix. Lowercase hyphenated goal/basename slug; first free suffix (`-2`, `-3`, …). No authorized collision-free destination → stop.

Assets: `concepts-brief.md`, `design-draft.md`, `lite-checklist.md`. Reports: `review-report.md`, `review-report-stage-<n>.md`, `review-loop.md`; first unused suffix for standalone/staged reruns.

## Immutable snapshot and scope

1. Freeze raw full bytes to EOF in immutable `review-input.md` (first unused suffix), preserving whitespace, line endings and final newline state. Stage/pending reuse only if unchanged; loop freezes even identical bytes each round, cancellation isn't a round.
2. Verify original/copy SHA-256 equality before dispatch (OMP `sha256sum -- <target> <snapshot>`, quoted paths/supported `local://` URIs). Never hash display text. Source moves → stale, explicit recapture only. All stale checks use the full digest, even for private-only edits. Inexact bytes/scope/digest → no resolvable report.
3. Resolve every review scope and heading search on the frozen **allowed prefix**: stop before the first real `## Resume execution` heading outside fences, or at EOF. Keep the preceding line terminator. Reject selectors crossing or outside it; never send blank text. Discover links, evidence and criteria only without the private suffix; exclude sources or aliases that would reintroduce it and log gaps.
4. Log the allowed prefix and resolved scope. Use `full file` only if all bytes were sent; otherwise log actual inclusive 1-based `lines N-M`, even for clipped overall scope, plus any heading or explicit selector. Spec-before-plan logs `lines 1-M` and the delimiting heading/range. Empty selected body → `not applicable`; ambiguous → invalid.

### Standard integrated Refine

Agreed same-scope Refine after complete standard review: compare old/new immutable full SHA-256-verified snapshots. One `combined` if eligible and edits only clarify wording/detail in one existing public section, same heading, local dependencies. Re-resolve scope; parent report only, with both digests, selector/range, affected IDs and limits. No full pass or closure.

Contract, acceptance, structure, dependency, risk or evidence changes, private-only edits, ambiguity or nonlocal effects → fresh applicable full review; separate lenses for structure/contract. Require new native approval.

Author/review never publishes, commits or edits code. Approved design export: `docs/designs/<slug>.md` or allowed path; tracker export is a separate human action.

## Consent

[Dispatch](./REVIEWERS.md) separate. Gate new decisions, not sections. Continue/edit/export/implement only on explicit reply (native `ask` for bounded choices, else chat). Cancel/timeout preserves phase/artifacts.

## Report contract

Elephant writes exact reopenable locators. One revision per standalone/staged report or unique `## Round N` in `review-loop.md`, metadata under its boundary. Quote/escape reviewer text so it cannot become metadata, a round or a decision log.

```markdown
# Goldfish review
Target: <original locator>
Proposal: <canonical plan locator; integrated deep document reports only>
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

Integrated deep document reports have exactly one `Proposal`, equal to canonical `Target`; omit it elsewhere. Unequal scopes → `per lens`; list omissions separately. `review only` for change acceptance/targeted-only, else `document`. IDs count from 1 per lens, round = stage, loop round or 1. `combined`: record one job with same exact scope/evidence and separate `design`/`readiness` statuses and IDs (`design-1-N`/`readiness-1-N`), both attributed to that job and respective axis. Failure means both `not run`, never partial completion.

Dedup same revision/round by first ID, strongest severity and all attributions/anchors. Never relabel new bytes; [append decisions](./RESOLUTION.md). `No findings` only if completed; `not run` means incomplete, `skipped`/`not applicable` aren't failures.

## Handoff to execution

Return results/exact locator; request allowed accessible copy if needed. Task consent and write access required. OMP plan: `local://<slug>-plan.md`, successful `propose <slug>`, native approval only. Outside plan, human may enter `/plan` with pointer. Other restricted host: verified transition + write access or stop at pointer. Writable: authorized ticket or human-started implementation.
