# Deliver a whole spec

Use only for an explicit request to deliver the entire spec. This companion owns serial slice selection and recovery. Each slice runs the same four transitions in [SKILL.md](./SKILL.md); an approved graph needs no separate phase start. A compatible parent Goldfish review covers an unchanged slice within its reviewed scope. A material slice decision outside that scope goes through the same independent challenge gate. Production edits require writable execution mode.

## Assemble and approve

Read the project-provided tracker configuration pointer or `<project>/docs/agents/issue-tracker.md`. Honor its intended repository, project and operations; never infer a target from a Git remote. If missing, conflicting or unusable, stop before tracker access and offer human-started `setup-leankit`. Honor configured GitHub repository verification before the first mutation.

Resolve the explicitly supplied spec and child links when available. For a new tracker-backed effort or a spec without children, draft the settled problem, decisions, acceptance and test seams, and a numbered graph of independently verifiable end-to-end slices with explicit blocker edges. Use an existing spec as parent rather than publishing a second one. Reject duplicate, cyclic or unresolved graph members; do not infer edges from priority or ready labels. Present the parent, numbered graph, edges and exact tracker writes for human approval. Run the scoped design challenge before graph publication, not after irreversible writes.

## Preflight and publish

Verify Git, configured tracker operations, a clean index and production tree, and an approved exact non-default integration branch name and base commit. Exclude only identified tracker or scratch artifacts from cleanliness and every implementation commit. Obtain explicit authorization for graph publication if needed, creation or use of that branch, scoped commits, and appending the listed delivery progress to the specified parent. Stop before mutations if authorization, writable mode or a prerequisite is absent. Reuse a preexisting branch only when explicitly approved and its recorded base and identity match; never reset it. Use serial slices without parallel writers or separate worktrees. `code-review` children remain fresh and read-only as that skill specifies.

Publish the approved graph with configured operations. Local Markdown uses `.scratch/<feature-slug>/spec.md` and `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, one ticket per file in dependency order, with `Status: ready-for-agent` and `Blocked by` (explicit `None (can start immediately)` when empty). Remote publication creates a parent only if absent, then children blockers-first. Link each child by a native parent relation or `Part of <exact-parent-ref>`; use native blocking edges when supported or an explicit `Blocked by` body fallback. Apply remote `ready-for-agent` only from configured triage labels, or omit labels with explicit opt-out. Labels do not prove eligibility.

On partial writes, read back and list confirmed identifiers and missing or incomplete operations. Stop without blindly retrying or overwriting; resume by reconciling exact confirmed identifiers and obtaining approval for remaining writes. Create or switch to the approved integration branch only after all graph references and edges verify.

## Checkpoint and resume

Append one `## Delivery checkpoint` graph record in a parent issue comment or under the Local Markdown parent's `## Comments`, with `Integration branch`, `Base commit`, `Spec revision`, and `Tickets`: ordered exact references, approved body revisions and exact `Blocked by` references or `none`. After each accepted slice append one progress comment with `Spec revision`, `Accepted ticket`, `Commit`, and `Proof` (observed checks and review status), not another graph copy. Revisions are SHA-256 of exact tracker bodies or exact local Markdown before `## Comments`, or the whole file if absent. Publish only approved tracker-audience proof and verified durable pointers, never transcripts or private review material.

A later session explicitly starts `egm` with the parent spec pointer. Verify current ticket bodies and edges, approved branch and base, and acceptance commit ancestry; reconfirm mutation consent. Missing branch, conflicting records, unprovable ancestry, drift or ambiguous partial writes stop the run. If a commit succeeds but checkpointing fails, report branch, commit, ticket and proof. Verify that exact commit and proof before appending the missing record; never silently create another commit.

For an interrupted slice, resume its exact private execution checkpoint with the parent pointer and reconcile its identity against this graph before any new selection. Follow [EXECUTION.md](./EXECUTION.md) for the recorded-delta exception to clean-tree preflight and for checkpointing acceptance proof before the authorized commit. Keep private scratch out of tracker progress and commits.

## Select and deliver

Before every selection, slice Frame, first slice edit or resume, re-read actual blocker edges and verify graph identity against the approved parent, ticket revisions and integration branch. If graph identity, scope or edges changed, stop before edits and return to Frame for a new graph decision.

- **Internal blocker:** its ticket is a member of the approved graph. Require both its matching accepted tracker checkpoint for that graph revision and the recorded commit verified as landed on the approved integration branch. The ticket may still be open.
- **External blocker:** its ticket is outside the approved graph. Require verifiable completion in the configured tracker.

A missing or inaccessible blocker, missing or mismatched acceptance checkpoint or commit, open external blocker or unknown state makes the dependent ineligible. A label, commit alone or worker proof never unblocks it. For selection, take the first eligible unaccepted ticket in approved order. If none can start, report the preventing edges; if the current slice is ineligible on Frame or resume, stop before edits.

Run the four transitions in `SKILL.md` with the parent as context and only that slice as scope. After acceptance, create its scoped integration commit and publish the accepted checkpoint. A failed check, incomplete review or failed checkpoint stops before selecting dependents. Keep all tickets open for normal closure after code lands through the human's repository process.

## Prove integration

After all slices are accepted, run the agreed integration checks and load `code-review` using the entry's loader and stop rules, against the integration base and exact whole spec. A late defect returns to Build and prove on the affected slice: prove the correction, append its superseding commit and proof, then rerun affected final checks and review axes. A scope contradiction returns to Frame: present exact changes to spec, criteria and graph, and obtain fresh review and approval before tracker or production writes. Append the newly approved graph checkpoint without replacing history. Retain acceptance only where exact ticket, edges and scope are unchanged and proof still applies; re-prove affected existing code against reapproved criteria before accepting it again.

Report incomplete runs as incomplete. Never push, mark a PR ready or close issues. Report verified branch and parent pointers, accepted slices and unresolved evidence.
