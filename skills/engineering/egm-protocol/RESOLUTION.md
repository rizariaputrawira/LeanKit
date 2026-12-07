# Finding resolution

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

The Elephant evaluates findings in the parent context. This procedure can run within an active review loop, but the standalone user-invoked `egm-resolve` phase is started only by the human.

## Select and verify

1. Require an exact report locator. For a loop, select a unique `## Round N`. If more than one round exists, require the explicit `round N` selector and give the exact available choices. A one-round file may omit it. Stop on missing, duplicate, or ambiguous round or revision metadata; ask for an exact selector or fresh review. Refuse `Resolution: review only`.
2. Before proposing decisions, verify `Resolution: document`, target and snapshot locators, full `Revision` digest, and exact scope and evidence metadata for the affected lens attributions. Hash the full snapshot and current target by [ARTIFACTS.md](./ARTIFACTS.md); both must equal the recorded revision. Re-resolve each affected scope on the snapshot and current target; both must match its recorded selector and range. Never infer missing scope from legacy reports or apply old line numbers blindly.
3. Stop without edits if the target is unreadable, either hash differs, or an affected scope is missing or ambiguous. A change outside a scoped lens still makes its report stale. If the exact evidence needed for a contest is missing or no longer matches the recorded copy digest, it cannot support a contest or an edit; escalate the missing basis.

## Classify and propose

For each finding choose exactly one:

- **PROPOSE FIX**: Valid issue. Show the exact replacement or deletion and location, not merely a promise to fix it.
- **CONTEST**: The claim is contradicted by evidence the reviewer could actually read. Cite its document or permitted source anchor and explain the contradiction. Author intent alone is not evidence. Never contest a demonstrated comprehension gap just because the author knows the answer.
- **ESCALATE**: A decision, missing human information, or evidence unavailable to that reviewer is needed. State the question and its effect.
- **DECLINE**: A Nit the human may leave unchanged; preserve the finding and reason. Blockers and Majors cannot be declined under this category.

Present escalations and the exact proposed edits with their IDs. Offer the human the choice to apply selected IDs, apply all proposed fixes, or leave unchanged. Discussion or a request to continue is not edit consent. Use explicit replies or non-timed-out interactive forms. If selected edits overlap, show one combined replacement and ask for explicit approval of it instead of applying an unapproved merge.

## Apply and record

1. If the target or report is not writable under current host permissions, provide the exact proposed changes, do not edit the target, and never log `applied`. If the report is writable, record only valid non-edit decisions there.
2. Immediately before application, reopen the same report revision or round, confirm the approved finding IDs and scope still match, rehash snapshot and current target, and re-resolve affected scopes as above. If stale, stop and request a fresh review. Apply only approved replacements with OMP hash-anchored `edit`, or the host's verified compare-before-write equivalent. Do not force a write or try a different tool on a stale anchor. Record `applied` only after the edit tool reports success.
3. Append a `### Resolution decisions` section at the end of the selected report revision or inside its `## Round N` boundary. If the section already exists, append entries to it. Each entry records the finding ID (one ID per entry), classification (`PROPOSE FIX`, `CONTEST`, `ESCALATE`, `DECLINE`), decision (`open`, `contested`, `accepted risk`, `declined`, `applied`), and evidence or exact edit plus the human's approval when required. Cite the matching scope and evidence when settling a contest. `accepted risk` requires explicit acceptance, not inaction. Record unselected fixes and unresolved escalations as `open`. Preserve prior decisions and original IDs, evidence, attribution and severity; later decisions append rather than rewrite history. Report any decision that could not be written.
4. An edit does not certify the new bytes. For standalone resolution, offer a fresh `egm-review` of the exact target after a successful edit; provide `/skill:egm-review <target>` only if verified. In the loop, give the exact loop report and next round number; only an explicit continuation starts preparation. Never invoke another human-started phase.

## Worked failure

A report reviewed `## Implementation Plan` at `lines 20-35`. The user edits an introduction outside those lines before approving a fix. The full revision hash differs even though the scope bytes match. Do not edit; request a fresh review. A tampered snapshot is a separate integrity failure, even if the current target still matches the report.
