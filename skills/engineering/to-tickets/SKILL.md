---
name: to-tickets
description: Publish tracer-bullet tickets with dependencies.
disable-model-invocation: true
---

# To Tickets

Run only on explicit human selection or request by name; otherwise recommend and stop.

Before tracker access, read the project's tracker pointer or `docs/agents/issue-tracker.md`; never infer from remotes. For remote `ready-for-agent` unless opted out, read the label pointer or `docs/agents/triage-labels.md`. Local Markdown uses fixed status. Missing, unreadable or conflicting config: name it, stop tracker work and offer human-started `setup-leankit` (`/skill:setup-leankit` in OMP).

## Process

### 1. Gather context

Use current conversation; for a supplied spec path, issue number or URL fetch the full body and comments.

### 2. Explore the codebase (optional)

If needed, inspect code for prefactoring. Use glossary terms in titles/descriptions and respect ADRs.

### 3. Draft vertical slices

One narrow, demoable path across layers, sized to a fresh context. Prefactor first. Declare only blockers that must finish before work starts. Describe user-visible behavior; inline only attributed, decision-bearing prototype excerpts (e.g. state machine or schema).

**Wide mechanical refactor:** If vertical slices won't stay green, expand–contract: add compatible form; migrate package/directory batches blocked by expand; delete old form after all batches. If batches can't land green alone, use a shared integration branch; all block final integrate-and-verify, green only there.

### 4. Quiz the user

Number proposals with title, blockers and end-to-end behavior. Ask about size, gating edges and merges/splits. Assess exact settled slices and edges before final approval; repeat for material revisions. For required challenge load verified installed `egm-protocol` via host loader (`skill://egm-protocol` in OMP; aliases from `omp skill list --json`) or exposed installed entry, else the human's exact installed `SKILL.md` path. Verify leankit provenance, name, model invocation and host exclusions; resolve assets beside it. Missing/inaccessible/ambiguous: name it, request install/locator and stop the dependent step. Apply its `ARTIFACTS.md` review gate. Return here, not to implementation. Get separate approval of exact tickets, edges, labels and destination before writes.

### 5. Publish the tickets to the configured tracker

Before writing, require unique ticket references, resolve all blockers (including external ones), and reject self-edges, cycles or unknown/conflicting edges. Revalidate after changes. Follow the configured tracker identity checks and publish approved tickets blockers first.

| Tracker | Operation |
| --- | --- |
| Local | One new file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`; blockers by number/title. |
| Remote | One issue each. Use native edges with exact IDs or the tracker's `Blocked by` fallback. For a source issue in the configured tracker, use its parent-link operation or fallback. Apply mapped `ready-for-agent` unless opted out. |

Leave parent content and state untouched. AFK eligibility is the **verified frontier**: exclude parent specs and any ticket whose blockers are not all verified complete, regardless of labels or status.

On failed or uncertain write, read back exact state, record confirmed IDs/paths and completed/pending/uncertain links, labels and other operations; stop. Reconcile against the verified tracker before resuming. Confirm remaining approved writes and fill only verified gaps; never recreate confirmed tickets or retry unverifiable creation.

<local-ticket-template>

# <NN>: <Ticket title>

**What to build:** <end-to-end behavior>

**Blocked by:** <ticket numbers/titles or "None (can start immediately)">

**Status:** ready-for-agent

- [ ] Acceptance criterion 1
- [ ] Acceptance criterion 2

</local-ticket-template>

<issue-template>

## Parent (optional)

Parent title and tracker reference.

## What to build

End-to-end behavior.

## Acceptance criteria

- [ ] Criterion 1
- [ ] Criterion 2

## Blocked by

Exact blocker references or "None (can start immediately)"; use tracker syntax and omit with native edges.

</issue-template>
