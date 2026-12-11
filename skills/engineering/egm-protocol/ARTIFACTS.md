# Artifacts and gates

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).
## Flowcharts in plans and design drafts

Include one compact flowchart near the top of a new plan or design draft when it clarifies branching decisions, dependencies, or handoffs. Skip it for short, linear work or when the user asks for text only. Put the diagram inside an existing section (such as `Scope and decisions` or `Design`) so it does not introduce a new top-level boundary.

Use a fenced plain-text flowchart for terminal-first plans or when rendering support is unknown. Use Mermaid when the destination is known to render it. Match the diagram to the written plan, and keep acceptance criteria, verification, and unresolved decisions explicit in prose. Add or edit the diagram before freezing the draft; changes to a reviewed artifact follow the same revision and approval rules as other edits.


## Intake and storage

Ask for a missing or ambiguous target. Stop if a required target is empty or unreadable. Use explicit file or run pointers to resume; never select a previous run merely because a file exists. For a new run derive a lowercase hyphenated topic slug from the goal or target basename. Use `<project>/.scratch/egm/<topic-slug>/` unless the user explicitly supplies another allowed destination. If that folder contains another run, use the first available suffix `-2`, `-3`, and so on. Never overwrite unrelated files.

When OMP plan mode is active, use session scratch URIs `local://egm-<slug>-<filename>` instead of project files. Before writing any new artifact, check the entire flat prefix `egm-<slug>-` for existing artifacts. Use the first unused prefix, trying `<slug>-2`, `<slug>-3`, and so on if needed. Resume only by exact pointer; existing pointers do not change. On other read-only routes use only host-approved writable scratch. Prefer an exact absolute path or host-supported URI that the Elephant can reopen; if there is no allowed destination or collision check, stop.

The normal context-rich assets are `concepts-brief.md`, `design-draft.md`, and `lite-checklist.md`. Reports are `review-report.md`, `review-report-stage-<n>.md`, or `review-loop.md`. Preserve earlier reports; use a unique suffix if re-running a standalone or staged report.

## Immutable snapshot and scope

1. Freeze the **full target bytes**, even for a heading, spec, or line-range review. Read raw and untrimmed to EOF, including original line endings and final newline state. Copy to `review-input.md`, then use the first unused suffix (`review-input-2.md`, and so on) for new snapshots. Never overwrite a snapshot. Staged review reuses the last snapshot only while the target bytes are unchanged. A loop uses a distinct snapshot for every round, even on identical bytes; a cancelled preparation is not a round. A pending attempt may reuse its prepared copy only after confirming the target is still identical.
2. Obtain `sha256:<lowercase hex>` over the full original and snapshot bytes, using an authorized byte facility such as OMP's read-only `sha256sum -- <target> <snapshot>` with quoted paths or `local://` URIs when supported. Verify equality before dispatch. Never hash tool decorations, ellipses, or normalized text. Use the frozen bytes for scope resolution and dispatch. If the source moved during capture, stop and report the stale preparation; prepare fresh bytes only on explicit instruction. If full bytes, exact scope, or a reliable digest cannot be established under current permissions, stop without a resolvable report.
3. Record scope as `full file`, an exact Markdown heading plus inclusive 1-based `lines N-M`, or an explicitly selected `lines N-M`. For spec text before a plan use `lines 1-M` and record the plan heading or explicit plan range used to locate the boundary. Keep selectors and resolved ranges, not a paraphrase of the heading. A selected section without nonblank body text is `not applicable`. Never derive a scope from an ambiguous heading.

For prefix-scoped reviews, end the allowed prefix immediately before the first actual level-two `## Resume execution` heading outside code fences, or at EOF if none exists. Record `allowed prefix (before ## Resume execution or EOF)` plus the exact inclusive range, including for overall jobs. For a section or subrange within the prefix, record the same boundary rule alongside its own selector and resolved range. This annotation records how to resolve the scope again; it never replaces the full snapshot or digest. Preserve exact line terminators, including the final terminator before an excluded heading.

Authoring and reviewing never publish, commit, or change application files. The user may explicitly save a design to `docs/designs/<slug>.md` or another allowed path. Publishing to an issue belongs to `to-spec` or a separate user tracker action.

## Consent

For review dispatch use the host-specific policy in [REVIEWERS.md](./REVIEWERS.md). Other decisions, including stage or round continuation, proposed edits, export and implementation, require an explicit user reply or non-timed-out form submission. Use native `ask` for bounded choices when interactive forms are available, otherwise chat. Cancellation or timeout preserves artifacts and leaves the workflow in its current phase. Avoid gates for individual sections when there is no new decision.

## Report contract

The Elephant writes the report. Standalone and staged files each contain one revision. In `review-loop.md` put each revision under its unique `## Round N` boundary, with the same metadata below that heading. Use exact, reopenable locators, not reviewer labels. Keep reviewer-supplied text in quoted blocks or escape its structural Markdown so it cannot be mistaken for report metadata, a round, or a decision log.

```markdown
# Goldfish review
Target: <original locator>
Reviewed snapshot: <immutable full-copy locator>
Revision: sha256:<64 lowercase hex digits of full bytes>
Scope: <shared exact scope | per lens>
Stage: <number, staged reports only>
Resolution: <document | review only>
Overall: <complete | incomplete>

### Reviewer status
- <job ID> (`<lens>`)
  - Scope: <exact selector and resolved range, full file, or not applicable>
  - Evidence: <label, original locator, exact copy locator and copy digest per item; or none>
  - Status: <completed | not run | not applicable | skipped; reason where relevant>

### Comprehension paraphrase
<Required for a completed comprehension lens, including when it has no findings. Otherwise omit.>

### Findings
**<lens>-<round>-<n> | <Blocker | Major | Nit>**
- Attribution: <all lens/job IDs that raised it>
- Location and claim: <precise claim and every applicable lens/line anchor>
- Evidence: <review-visible text or source anchor for each attribution>
- Consequence: <why it matters>
- Recommended action: <specific remedy>
```

Use `Scope: per lens` when scopes differ. List evidence omissions separately from shipped copies. For change acceptance or a targeted-only revision check set `Resolution: review only`; otherwise use `Resolution: document`, including a combined fresh deep review and targeted recheck. Leave a revision and its findings intact even if the target changes later; never relabel them for new bytes.

Number findings one-based per lens in report order. Use stage number in a staged report, `1` in a consolidated or single report, and the actual round number in a loop. Deduplicate only within the report's revision or round, retaining the first ID, strongest severity, and all attributions and anchors. Reserve `No findings` for a completed lens. Requested lenses that fail or are unavailable are `not run` and make coverage `incomplete`; intentional `skipped` and `not applicable` are not failures. Resolution appends decisions under the same revision without changing the original findings; see [RESOLUTION.md](./RESOLUTION.md).

## Handoff to execution

A Goldfish report never grants approval or triggers execution. Report the results and give the exact reviewed artifact path or URI. If it is inaccessible in the receiving context, request an allowed accessible copy instead of claiming handoff succeeded.

- In active OMP plan mode, transfer the reviewed plan to `local://<slug>-plan.md` and use `propose <slug>` when exposed. Require its successful return and native Plan Review approval before execution. If the native approval mechanism is unavailable, stop without edits. No chat reply, dismissal, rejection, or automatic form default substitutes for approval.
- In OMP outside plan mode, when native planning is wanted, the human can enter native `/plan` with the artifact pointer.
- On another host in a restricted plan or review mode, use its verified native transition and wait for write permission. If no transition is exposed, hand back the exact accessible artifact pointer, ask the human to return through the host's permitted execution route, and stop before any production edit. Do not assume slash syntax.

Task consent and host write permission are separate gates. An approved plan or explicit execution request does not bypass a restricted host mode. In writable mode, offer an explicitly authorized ticket or human-started implementation route. Only the human invokes another user-only skill.
