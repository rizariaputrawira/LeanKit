---
name: to-spec
description: Publish a spec from an agreed conversation.
disable-model-invocation: true
---

Run only on a human's explicit selection or request by name; otherwise recommend this skill and stop. Synthesize current conversation and code understanding; don't interview.

Before tracker access or publication, read the project's tracker pointer or `<project>/docs/agents/issue-tracker.md`; never infer the tracker from a remote. Name a missing/unreadable file or config conflict and stop tracker work. Offer human-started `setup-leankit` (`/skill:setup-leankit` in OMP).

## Process

1. Explore relevant code if needed; use glossary terms and respect ADRs.
2. Propose the fewest, highest test seams (ideally one), preferring existing seams. Confirm them with the user.
3. Draft the exact spec and assess materiality before approval or publication. For required challenge, load verified installed `egm-protocol` via host loader (`skill://egm-protocol` in OMP; aliases from `omp skill list --json`) or exposed installed entry, else the human's exact installed `SKILL.md` path. Verify leankit provenance, name, model invocation and host exclusions; resolve assets beside it. Missing/inaccessible/ambiguous: name it, request install/locator and stop the dependent step. Apply its `ARTIFACTS.md` review gate to these bytes. Recheck material revisions; return here, not to planning or implementation.
4. Verify configured tracker identity and get authorization for the exact spec and destination before writing. Publish as a planning input without a `ready-for-agent` label or local status: it isn't an implementation ticket.

<spec-template>

## Problem Statement

Problem from the user's perspective.

## Solution

Solution from the user's perspective.

## User Stories

Exhaustive numbered list: `1. As an <actor>, I want a <feature>, so that <benefit>`.

## Implementation Decisions

Agreed modules/interfaces, developer clarifications, architecture, schema, API contracts and interactions.

Avoid specific paths/snippets unless a prototype excerpt encodes a decision better than prose (state machine, reducer, schema or type shape); inline only the decision-bearing portion and attribute it to the prototype.

## Testing Decisions

Test external behavior, not internals; name modules under test and prior art.

## Out of Scope

Excluded work.

## Further Notes

Additional feature notes.

</spec-template>
