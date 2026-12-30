---
name: wayfinder
description: Chart and resolve a map of decision tickets.
disable-model-invocation: true
---

Run only on a human's explicit selection or request by name; otherwise recommend this skill and stop.

Chart a shared tracker map for an idea too large or uncertain for one session. Its tickets resolve decisions on the way to a destination (a spec, decision, or change), across any domain.

## Tracker prerequisite

Before tracker access or writes, read the project's tracker pointer or `<project>/docs/agents/issue-tracker.md`, including **Wayfinding operations** even for local Markdown. Use configured operations only; missing config, conflict or unavailable operation stops the affected work. Report the blocker, never infer or switch providers. For setup, offer human-started `setup-mykit` (`/skill:setup-mykit` in OMP; otherwise verify host syntax).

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

Use only `wayfinder:<type>` labels on children, not triage labels. Use body blockers only if native UI-visible dependencies are unavailable. Frontier = open, unclaimed map children with all blockers closed. Link assets in answers rather than pasting them.

**Claim gate:** Verify frontier eligibility immediately before selection and again before claim. Solo: configured assignment to the driving dev or local equivalent. With competing workers, require a verified conditional claim or one designated serial claimant; otherwise stop. Read back open map membership, closed blockers and sole intended ownership (local: this writer's serialized transition to `claimed`). No work or research dispatch unless all are verified; report failed or ambiguous claims for reconciliation.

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

1. For each new research question, frame or reuse a `grilling` question for discussing the note with the human. If no decision can be framed, leave fog and create neither ticket. Before creation, save both exact titles under `Pending research wiring` in map **Notes**.
2. Exhaustively read map children, including claimed/closed. Match each pending entry's exact title and type (local title = question). Reuse unique existing IDs; create only missing counterparts, never infer absence from a failed or incomplete lookup. Record real IDs.
3. Read blockers and add missing research → grilling dependencies. Independently read back the grilling ticket's saved blockers and verify the research ID before clearing the entry. A write response isn't readback. On ambiguity or failed read/write retain unresolved entries, report pair and missing/unverified edge, and stop before selection or dispatch.

### Chart the map

1. For a loose idea, load `grilling`, then `domain-modeling`, to settle the destination first. Grill breadth-first for decisions and first takeable steps. No fog and one session suffices? Stop and ask how to proceed.
2. Create the map (`wayfinder:map`) with Destination, Notes, empty Decisions so far, and the fog. Create specifiable children, using [research wiring](#reconcile-research-wiring) to record pending pairs before creation and reuse matching children. Wire blockers and cross-references in a second pass with real IDs (`#<n>` placeholders auto-link to unrelated issues), verifying and clearing pending research entries before proceeding.
3. Delegate only **new research on the frontier**, after reconciling pending wiring. Without fresh write-capable children, leave it open/unclaimed and point to [Work through the map](#work-through-the-map). Otherwise apply the claim gate before dispatch; retain previous local `Status:` or added assignee for recovery.
4. Give each fresh child (disable inherited conversation where supported) the question, source constraints, map/ticket context, dependency contract above, output path, and exact instruction: “Load research and do the research directly in this session. Do not spawn another agent.” Children write notes only; parent owns tracker/map writes.
   - **Local:** Give the absolute project path to `<map-directory>/research/<ticket-filename-stem>.md`; write only there. Link from `issues/` as `../research/<ticket-filename-stem>.md`. No remote or worktree needed.
   - **Remote:** Per active child, create a separate worktree on `research/<ticket-id>-<slug>` from the chart's Git tip. Give absolute worktree and note paths and branch. Child verifies checkout and branch, writes at the absolute path and selects the worktree for every Git command (OMP starts tasks in parent cwd). Stage only the note; commit and push only that branch if publishing is available; return a stable commit link. No force-push or PR; no resolution for unpublished notes.
   - **Dispatch:** Batch independent jobs or run serially. OMP live `task`: `context` + `tasks[]` with `solutionSpace`, or supported flat calls/one-element `steps`. Omit overrides unless capability requires one. Consume inline/automatic delivery or blocking `wait`, else end turn. Never poll; `agent://<id>` only recovers artifacts/truncation.
5. Validate note and link (stable published commit link on remote), then serially use configured Resolve: record answer, close/resolve, and insert `- [title](link): gist` inside `## Decisions so far` (child URL or local `issues/NN-<slug>.md`). Exclusions go only under `## Out of scope` with reason. Report failures/unstarted tickets; preserve artifacts and leave unresolved work open. Undo only this run's verified claim; report unverifiable ownership for manual recovery. Stop after research results.

### Work through the map

1. Load the map overview and [reconcile pending research wiring](#reconcile-research-wiring). Apply the claim gate to the named child or first confirmed frontier child in map order. An ineligible or unknown named ticket stops selection without a substitute. With no named ticket and no ready child:
   - Report open blockers or claims without taking those tickets. If **Not yet specified** has fog, ask how to turn it into questions.
   - Hand off as complete only after a successful, exhaustive lookup confirms no open children and the fog is empty. On failed or incomplete reads, report unknown tracker state, not completion.
2. Use its `wayfinder:<type>` label, not body; if unclear, load `grilling`, then `domain-modeling`. Zoom into related or closed ticket bodies on demand. Apply the dependency contract to Notes skills; recommend human-only skills, never load them as dependencies.
3. Work the ticket directly. Research needs a validated note/link as above; failure or unavailable publishing leaves artifacts preserved and the ticket unresolved. Otherwise use configured Resolve: record answer, close/resolve, then insert `- [title](link): gist` inside `## Decisions so far` (child URL or local `issues/NN-<slug>.md`). Close excluded tickets and index only under `## Out of scope` with reason.
4. Graduate newly specifiable fog (create then wire, then remove graduated entries). Use the same pending-pair procedure for new research. Rule other mis-scoped tickets out; update or delete tickets invalidated by the decision. Expect concurrent edits from parallel sessions on unblocked tickets.
