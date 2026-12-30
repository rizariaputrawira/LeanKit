---
name: wayfinder
description: Chart and resolve a map of decision tickets.
disable-model-invocation: true
---

Run only on a human's explicit selection or request by name; otherwise recommend this skill and stop.

Chart a shared tracker map for an idea too large or uncertain for one session. Its tickets resolve decisions on the way to a destination (a spec, decision, or change), across any domain.

## Tracker prerequisite

Before tracker access or writes, read the project's tracker pointer or `<project>/docs/agents/issue-tracker.md`, including **Wayfinding operations** for local Markdown too. Never infer a tracker from a remote. Name any missing/unreadable file or conflict and stop tracker work; for setup, offer human-started `setup-mykit` (`/skill:setup-mykit` in OMP; otherwise verify host syntax).

## Plan, don't do

Produce decisions, not deliverables, unless map **Notes** explicitly include execution. Hand off when the route is clear.

## Refer by name

Use issue titles in human-facing text and pointers, wrapping links in the titles rather than citing bare IDs, numbers, or slugs.

## The Map

One canonical `wayfinder:map` issue with child tickets, using the configured tracker's storage, blocking and frontier operations. The map indexes answers, which live only on their tickets.

### The map body

Load this overview once per session; query open children rather than listing them here.

```markdown
## Destination
<spec, decision, or change; one or two lines>

## Notes
<domain, skills to consult, standing preferences>

## Decisions so far
- [<closed ticket title>](link): <one-line answer gist>

## Not yet specified
<in-scope fog>

## Out of scope
<ruled-out work>
```

### Tickets

One child issue per question, identified by tracker ID and sized to one 100K-token session:

```markdown
## Question
<decision or investigation>
```

Use only `wayfinder:` labels: `wayfinder:<type>` on children, never triage labels such as `ready-for-agent`. Claim via assignment to the driving dev before work (or configured local equivalent). Only use body-based blocking when native, UI-visible dependencies are unavailable. Frontier = open, unassigned/unclaimed children with all blockers closed. Record answers on resolution, linking assets rather than pasting them.

## Ticket Types

HITL resolves only through live exchange: never answer for the human. AFK is agent-driven.

**Load and follow one skill at a time in order.** Use the host loader/installed path; in OMP read `skill://<name>` using the actual alias on collision and myKit origin from `omp skill list --json`. Require verified myKit provenance, expected name and model-invoked metadata, honor host exclusions, and resolve companions relative to the installed file.
Without a loader or exposed path, accept the human's exact installed `SKILL.md` path; never guess. Name missing, inaccessible or ambiguous dependencies, request installation or the intended locator, and stop only their dependent steps. Include this contract and any exact locator in research briefs.

| Type | When and how |
| --- | --- |
| `research` · AFK | A specific human decision needs outside knowledge (docs, third-party APIs, knowledge bases). The research blocks a `grilling` ticket that discusses its note. Charting delegates eligible new tickets; otherwise load `research` and work here. A verified note resolves only the research, never the human decision. |
| `prototype` · HITL | Appearance or behavior is the question. Load `prototype`; link the asset. |
| `grilling` · HITL | Default conversation route: load `grilling`, then `domain-modeling`. |
| `task` · AFK/HITL | Manual prerequisite to a decision, not delivery of the destination (signup for API evaluation, provision access, move data to inspect its shape). Do it if possible, otherwise give the human a precise checklist. Resolve on completion and record actions and downstream facts (credential locations, URLs, counts). |

## Fog of war

If you can state a precise question, create a ticket even if blocked. Otherwise record in-scope uncertainty under **Not yet specified** at its current resolution; don't pre-slice. Resolving tickets can graduate one patch into several tickets or none. Exclude decisions, existing tickets and out-of-scope work.

## Out of scope

Scope is set by the destination, not by how sharp the question is. Out-of-scope work never graduates; a redrawn destination starts a fresh effort. Close any existing mis-scoped ticket and put its linked gist and exclusion reason under **Out of scope**, never **Decisions so far**.

## Invocation

Resolve at most one ticket per session, except research.

### Reconcile research wiring

Use this procedure for new research pairs and for interrupted runs, before selecting or dispatching any ticket.

1. For each new research question, reuse a matching `grilling` ticket or frame one that will discuss the note with the human. If you cannot frame the decision, keep it in **Not yet specified** and create neither ticket. Before creating either child, save a `Pending research wiring` entry under map **Notes** with both exact question titles (research and grilling).
2. For each pending entry, exhaustively read the map's children, including claimed and closed tickets. Match each title and type exactly; for local tickets use the question text as the title. Reuse each unique match with its existing ID. If neither matches, create both; if one matches, create only its counterpart; if both match, create neither. Record the real IDs for the wiring pass. Never infer absence from an incomplete or failed lookup.
3. In the wiring pass, read the actual blockers and add the missing dependency so the grilling ticket is blocked by the research ticket. Before clearing the pending entry, independently read the saved blockers from the tracker and confirm the research ID is present. A write response is not a readback. Keep any unresolved entries; stop on ambiguity or any failed read or write, report the affected pair and any missing or unverified edge, and do not select or dispatch.

### Chart the map

1. For a loose idea, load `grilling`, then `domain-modeling`, to settle the destination first. Grill breadth-first for decisions and first takeable steps. No fog and one session suffices? Stop and ask how to proceed.
2. Create the map (`wayfinder:map`) with Destination, Notes, empty Decisions so far, and the fog. Create specifiable children, using [research wiring](#reconcile-research-wiring) to record pending pairs before creation and reuse matching children. Wire blockers and cross-references in a second pass with real IDs (`#<n>` placeholders auto-link to unrelated issues), verifying and clearing pending research entries before proceeding.
3. Delegate only **new, unblocked, unclaimed research**, after reconciling all pending wiring. Without fresh write-capable children, leave research open/unclaimed and point to [Work through the map](#work-through-the-map). Otherwise claim before dispatch; retain the previous local `Status:` or added assignee for recovery.
4. Give each fresh child (disable inherited conversation where supported) the question, source constraints, map/ticket context, dependency contract above, output path, and exact instruction: “Load research and do the research directly in this session. Do not spawn another agent.” Children write notes only; parent owns tracker/map writes.
   - **Local:** Give the absolute project path to `<map-directory>/research/<ticket-filename-stem>.md`; write only there. Link from `issues/` as `../research/<ticket-filename-stem>.md`. No remote or worktree needed.
   - **Remote:** Per active child, create a separate worktree on `research/<ticket-id>-<slug>` from the chart's Git tip. Give absolute worktree and note paths and branch. Child verifies checkout and branch, writes at the absolute path and selects the worktree for every Git command (OMP starts tasks in parent cwd). Stage only the note; commit and push only that branch if publishing is available; return a stable commit link. No force-push or PR; no resolution for unpublished notes.
   - **Dispatch:** Use host results; batch independent children or run serially if necessary. In OMP use live `task` schema: `context` + `tasks[]`, each with its brief and `solutionSpace`; flat calls together only if offered when batching is unavailable, one-element `steps` instead of `task` only if offered. Omit agent/model overrides absent a specific capability. Use inline/automatic delivery or blocking `wait` if available; otherwise end the turn for delivery. Never poll; `agent://<id>` is for artifact/truncation recovery.
5. Validate note existence and usable link (published stable commit link on remote), then serially resolve, close and index each success. Report failures/unstarted tickets and reasons; leave unresolved and preserve worktrees/artifacts. Undo only this run's verified claim (remove its added assignee or restore previous local `Status:` if still this run's claim); report unverifiable ownership for manual recovery. Stop after delivered research results; charting resolves no nonresearch tickets.

### Work through the map

1. On a map pointer, load its overview and [reconcile pending research wiring](#reconcile-research-wiring). Use a named ticket or pick first on the confirmed frontier in map order; claim it before work. With no named ticket and no ready child:
   - Report open blockers or claims without taking those tickets. If **Not yet specified** has fog, ask how to turn it into questions.
   - Hand off as complete only after a successful, exhaustive lookup confirms no open children and the fog is empty. On failed or incomplete reads, report unknown tracker state, not completion.
2. Use its `wayfinder:<type>` label, not body; if unclear, load `grilling`, then `domain-modeling`. Zoom into related or closed ticket bodies on demand. Apply the dependency contract to Notes skills; recommend human-only skills, never load them as dependencies.
3. Work the ticket directly. Research must produce a validated note/link as above; on failure or unavailable publishing leave unresolved and preserve artifacts. Otherwise post a resolution comment, close, and append a linked gist using configured tracker operations. If the ticket lies beyond the destination, close/index it under **Out of scope** instead.
4. Graduate newly specifiable fog (create then wire, then remove graduated entries). Use the same pending-pair procedure for new research. Rule other mis-scoped tickets out; update or delete tickets invalidated by the decision. Expect concurrent edits from parallel sessions on unblocked tickets.
