---
name: egm-draft
description: Turn a brief or notes into a complete design draft.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Draft

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol` and follow its instructions. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed path supplied by the human. Verify the file's `name` and model-invoked status from metadata, and honor known host disablement or exclusion. Resolve companions relative to that installed `SKILL.md`. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible, or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Follow its artifact and consent contracts throughout.

1. Read the explicitly supplied brief or notes. If none were supplied, use the current conversation only if it supplies enough problem and design context; otherwise ask for the missing input. Never select an older artifact merely because it exists. Stop on empty or unreadable input.
2. Inspect relevant repository terminology and interfaces. Reconcile the proposed design with confirmed brief decisions: identify contradictions and material new architectural, interface, or dependency decisions, and ask the human to settle them. Preserve undecided matters as open questions rather than inventing decisions.
3. Under the protocol's run and storage rules, write `design-draft.md` with `Problem`, `Goals and constraints`, `Design`, `Alternatives`, `Risks`, `Implementation Plan`, and `Verification`. Name ordered edits, relevant paths and interfaces, tests, and remaining unknowns. Explain alternative trade-offs and the rationale for actual decisions. Do not change application files.
4. Present the complete draft and its exact path, not a gate for each section. The human may request revisions, keep it, explicitly save it to `docs/designs/<slug>.md` or another allowed path, or start review. Save or export only after explicit consent; a timeout or cancellation keeps the artifact in the current phase. Respect plan-mode storage restrictions in the protocol.
5. For review, offer the human the named next action: start `egm-review` with the exact draft path. Give a command only if verified for the current host; in OMP, offer `/skill:egm-review <draft-path>` when verified. Do not invoke that user-only skill yourself. Never publish to a tracker, commit, or initiate implementation as a side effect.
