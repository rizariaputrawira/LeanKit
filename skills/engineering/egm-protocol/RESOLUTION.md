# Finding resolution

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

The Elephant evaluates findings in the parent context. This procedure can run within an active review loop, but the standalone user-invoked `egm-resolve` phase is started only by the human.

## Select and verify

1. Require an exact report locator. For a loop, select a unique `## Round N`. If more than one round exists, require the explicit `round N` selector and give the exact available choices. A one-round file may omit it. Stop on missing, duplicate, or ambiguous round or revision metadata; ask for an exact selector or fresh review. Refuse `Resolution: review only`.
2. Before proposing decisions, verify `Resolution: document`, target and snapshot locators, full `Revision` digest, and exact scope and evidence metadata for the affected lens attributions. Hash the full snapshot and current target by [ARTIFACTS.md](./ARTIFACTS.md); both must equal the recorded revision. Re-resolve each affected scope on the snapshot and current target; both must match its recorded selector and range. Never infer missing scope from legacy reports or apply old line numbers blindly.
3. Stop without edits if the target is unreadable, either hash differs, or an affected scope is missing or ambiguous. A change outside a scoped lens still makes its report stale. If the exact evidence needed for a contest is missing or no longer matches the recorded copy digest, it cannot support a contest or an edit; escalate the missing basis.

For a recorded prefix-scoped finding, re-resolve the same EOF-or-handoff boundary under the artifact scope rules before resolving the job selector. Keep each proposed replacement within its verified slice; never include private handoff bytes in a replacement.

## Classify and propose

For each finding choose exactly one:

- **PROPOSE FIX**: Valid issue. Show the exact replacement or deletion and location, not merely a promise to fix it.
- **CONTEST**: The claim is contradicted by evidence the reviewer could actually read. Cite its document or permitted source anchor and explain the contradiction. Author intent alone is not evidence. A demonstrated comprehension gap is not contestable. A contest appends a decision; it never changes the finding or its severity.
- **ESCALATE**: A decision, missing human information, or evidence unavailable to that reviewer is needed. State the question and its effect.
- **DECLINE**: A Nit the human may leave unchanged; preserve the finding and reason. Blockers and Majors cannot be declined under this category.

### Offer resolution controls

After verification and classification, show the findings and their IDs, exact proposed edits, contest evidence, and escalation questions. For overlapping edits, show one exact combined replacement with all affected IDs and require separate explicit approval of that replacement before applying it. Never include an unapproved merge in apply-all. In an active loop, run its churn check before offering authorization for any replacement, including changes proposed during this interaction.

Use one OMP `ask` single-choice form when interactive forms are available; otherwise offer the same choices in chat. Default to **Leave unchanged**. Timeout or cancellation does not authorize a write.

| Choice | Action |
| --- | --- |
| **Apply all proposed fixes** | Offer only when there are exact, non-overlapping `PROPOSE FIX` replacements ready to apply. An explicit selection approves only those shown replacements, never a contest or escalation. |
| **Walk through findings** | Work through one ID at a time. Show the exact edit and require explicit approval before including it in the authorized set. |
| **Comment by finding ID** | Use a native `ask` textarea (or chat reply without forms). Require one clear finding ID per comment, reject unknown or ambiguous IDs, and keep comments as feedback, not approval or report metadata. Reclassify or revise affected proposals as warranted; show the revised exact replacements and obtain affirmative approval before applying them. |
| **Leave unchanged** | Make no target edit. Leave unsettled IDs open, not accepted risk. |

Ad-hoc questions suspend triage. Answer within existing permissions and return to the same unresolved IDs. Neither a question, a comment nor a request to continue authorizes an edit or dispatch. Collect approval before writing so all approved replacements can be checked against the same reviewed bytes.

## Apply and record

1. If the target or report is not writable under current host permissions, provide the exact proposed changes, do not edit the target, and never log `applied`. If the report is writable, record only valid non-edit decisions there.
2. Immediately before application, reopen the same report revision or round, confirm the approved finding IDs and scope still match, rehash snapshot and current target, and re-resolve affected scopes as above. If stale, stop and request a fresh review. Apply only approved replacements with OMP hash-anchored `edit`, or the host's verified compare-before-write equivalent. Do not force a write or try a different tool on a stale anchor. Record `applied` only after the edit tool reports success.
3. Append a `### Resolution decisions` section at the end of the selected report revision or inside its `## Round N` boundary. If the section already exists, append entries to it. Each entry records the finding ID (one ID per entry), classification (`PROPOSE FIX`, `CONTEST`, `ESCALATE`, `DECLINE`), decision (`open`, `contested`, `accepted risk`, `declined`, `applied`), and evidence or exact edit plus the human's approval when required. Cite the matching scope and evidence when settling a contest. `accepted risk` requires explicit acceptance, not inaction. Record unselected fixes and unresolved escalations as `open`. Preserve prior decisions and original IDs, evidence, attribution and severity; later decisions append rather than rewrite history. Report any decision that could not be written.
4. An edit does not certify the new bytes. For standalone resolution, offer a fresh `egm-review` of the exact target after a successful edit; provide `/skill:egm-review <target>` only if verified. In the loop, give the exact loop report and next round number; only an explicit continuation starts preparation. Never invoke another human-started phase.

## Worked failure

A report reviewed `## Implementation Plan` at `lines 20-35`. The user edits an introduction outside those lines before approving a fix. The full revision hash differs even though the scope bytes match. Do not edit; request a fresh review. A tampered snapshot is a separate integrity failure, even if the current target still matches the report.
