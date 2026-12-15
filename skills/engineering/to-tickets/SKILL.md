---
name: to-tickets
description: Publish tracer-bullet tickets with dependencies.
disable-model-invocation: true
---

# To Tickets

Run only on a human's explicit selection or request by name; otherwise recommend this skill and stop. Turn a plan, spec or conversation into dependency-ordered tracer-bullet tickets.

Before tracker access or publication, read the project's tracker pointer or `<project>/docs/agents/issue-tracker.md`; never infer the tracker from a remote. For remote tickets unless opted out of `ready-for-agent`, also read the label pointer or `<project>/docs/agents/triage-labels.md`. Local Markdown uses fixed status. Name any missing/unreadable required file or config conflict and stop tracker work. Offer human-started `setup-leankit` (`/skill:setup-leankit` in OMP).

## Process

### 1. Gather context

Use current conversation; for a supplied spec path, issue number or URL fetch the full body and comments.

### 2. Explore the codebase (optional)

If not already explored, inspect relevant code. Use glossary terms in titles and descriptions; respect applicable ADRs. Look for prefactoring that makes the change easy.

### 3. Draft vertical slices

One narrow complete path through all layers (schema, API, UI, tests), not a layer-only task; demoable/verifiable on its own and sized to one fresh context. Prefactor first. Declare only blockers that must finish for this ticket to start.

**Wide refactor exception:** A mechanical change across many call sites (e.g. column rename or shared retype) that cannot slice green uses **expand–contract**: add compatible new form; migrate in blast-radius batches (package/directory) each blocked by expand, keeping CI green; delete old form only after every batch. If batches can't land green alone, keep the sequence on a shared integration branch and make all block final integrate-and-verify; promise green only there.

### 4. Quiz the user

Number each proposal with title, blockers and end-to-end behavior. Ask about granularity, actual gating edges, and merges/splits; iterate to approval before publishing.

### 5. Publish the tickets to the configured tracker

Publish only approved tickets, blockers first:

| Tracker | Operation |
| --- | --- |
| Local | One file per ticket at `.scratch/<feature-slug>/issues/<NN>-<slug>.md`, numbered from `01`; blockers by number/title. |
| Remote | One issue each; use native edges with real identifiers or the fallback **Blocked by** section. If sourced from an issue, use the configured sub-issue operation. Apply mapped `ready-for-agent` unless opted out. |

Do not close or modify parent issues. AFK eligibility is the **verified frontier**: all declared blockers verified complete. Exclude parent specs and tickets with open/unknown blockers even if labeled or marked ready; a linear chain proceeds top to bottom.

Describe user-visible behavior rather than implementation layers. Avoid paths/snippets except when prototype code precisely encodes a decision (state machine, reducer, schema, type shape); inline only the decision-bearing excerpt and attribute it to the prototype.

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

Blocking ticket references or "None (can start immediately)"; omit with native edges.

</issue-template>
