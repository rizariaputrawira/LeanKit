# Deliver a whole spec

Only for explicit whole-spec delivery. Run [the four transitions](./PLANNING.md) per slice, no new phase start. A compatible parent review covers unchanged slice scope; challenge new material decisions. No production edits while restricted.

## Assemble and approve

Use project tracker pointer or `<project>/docs/agents/issue-tracker.md`; no remote inference. Missing/conflicting/unusable configuration stops tracker access; offer human-started `setup-leankit`. Honor configured project/repo and GitHub verification before mutation.

Resolve exact spec and child links; use existing parent, no duplicate. For a new graph draft settled problem, decisions, acceptance, test seams and verifiable slices with explicit blocked-by edges. Reject duplicate, cyclic or unresolved members; no priority/label inference. Apply [Completion](./ARTIFACTS.md#completion) for required review before approval, publication or executing a changed slice. Approve exact parent, tickets, edges and writes separately.

## Preflight and publish

Require Git, authorized tracker operations, clean index/production tree, exact approved non-default integration branch and base, writable mode and explicit consent for graph publication as needed, branch use/creation, scoped commits and parent progress. Exclude only identified tracker/scratch from cleanliness and commits. Existing branch needs approval and matched recorded identity/base; never reset. Serial slices, no parallel writers/worktrees; review children stay fresh and read-only.

Local Markdown: `.scratch/<feature-slug>/spec.md` and `issues/<NN>-<slug>.md` there, blockers first, `Status: ready-for-agent`, `Blocked by` with `None (can start immediately)` when empty. Remote: parent only if absent, children blockers first; native parent/edge links or `Part of <exact-parent-ref>` and explicit `Blocked by` fallback. Remote ready label from configured triage only, or omit with explicit opt-out. On partial write read back confirmed IDs and missing operations; stop, reconcile and approve remaining writes, no blind retry. Switch/create branch only after refs and edges verify.

## Checkpoint and resume

Append one `## Delivery checkpoint` to parent issue or local parent's `## Comments`: `Integration branch`, `Base commit`, `Spec revision`, `Tickets` (ordered exact refs, body revisions and `Blocked by` refs or `none`). After each accepted slice append only `Spec revision`, `Accepted ticket`, `Commit`, `Proof` (observed checks and review status). Publish approved proof/audience-safe durable pointers only, no chat/private materials.

SHA-256 exact tracker bodies or local bytes before unique real H2 `Comments` outside fences (whole file without it, except first append). If creating `Comments`, prepare authorized append with matching line ending only if needed (LF if none); retain original bytes/endings. Verify unique boundary and hash resulting prefix, including separator. Recheck source before appending separator, heading and checkpoint together. Read back exact append and verify prefix digest. Ambiguous boundary or unverifiable append stops. Later progress leaves prefix unchanged.

Resume with exact parent pointer: verify bodies/edges, branch/base and acceptance ancestry; reconfirm mutation consent. Missing branch, conflict, drift, unprovable ancestry or ambiguous partial write stops. If commit landed but tracker checkpoint failed, report branch, commit, ticket and proof; verify them before appending missing record, never recommit. Interrupted slices reconcile exact private checkpoint and parent against graph first; [EXECUTION.md](./EXECUTION.md) gates the sole clean-tree exception and proof before commit. Keep scratch private and uncommitted.

## Select and deliver

Before selection, slice Frame, first edit or resume, re-read blockers and verify approved graph/branch/parent and ticket revisions. Drift returns to Frame. Internal blocker needs matching accepted tracker checkpoint and exact commit landed on integration branch (ticket can be open); external blocker needs tracker-proven completion. Missing, inaccessible, unknown or mismatched evidence blocks; label, commit alone or worker proof never suffices.

Select first eligible unaccepted ticket in approved order. If none or current slice is blocked, report edges and stop. Parent is context; only slice is scope. After acceptance make the scoped commit and append checkpoint; failed checks, incomplete review or checkpoint failure stop before dependents. Leave tickets open.

## Prove integration

Revalidate the agreed check context in the integration checkout and run the agreed checks on its final tip. Apply [the execution proof rule](./EXECUTION.md#execute-and-record): record actual directory, command, result and evidence of intended coverage or observation. Failed or unverified final proof blocks integration acceptance; name the blocker and next action. Changed checks return to Frame and approval. After proof, run `code-review` against integration base and exact whole spec. Late defect: return to Build and prove on affected slice, append superseding commit and proof, rerun affected final checks/axes. Scope contradiction: return to Frame with exact spec, criteria and graph replacements; fresh review/approval before edits. Append new graph checkpoint, retain acceptance only for unchanged ticket, edges and scope with still-valid proof; re-prove affected code. Report branch, parent, accepted slices and gaps; never push, mark PR ready or close issues.
