---
name: egm-brainstorm
description: Stress-test an idea and write a concepts brief with human decisions.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Brainstorm

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

The Elephant explores the idea with the human; fresh Goldfish challenge the written hypothesis. The human settles decisions. Authoring and review never change application files, commit, or publish.

## Dependencies

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol` and follow its instructions. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed path supplied by the human. Verify the file's `name` and model-invoked status from metadata, and honor known host disablement or exclusion. Resolve companions relative to that installed `SKILL.md`. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible, or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Follow its artifact, reviewer and consent contracts throughout.

Load `grilling` when clarifying undecided requirements using the same evidence and failure rules. In Oh My Pi, read `skill://grilling` and follow its instructions. Otherwise prefer the host's loader or exposed installed path, or accept an exact installed path supplied by the human if neither is exposed. Verify its name and model-invoked metadata, honor known host disablement or exclusion, and resolve companions relative to that file. If missing, inaccessible, or ambiguous, name `grilling`, request installation or the intended locator as applicable, and stop before the dependent step.

## Process

1. Take the supplied idea; if missing or ambiguous, ask for it. Explore the relevant repository evidence and use grilling to ask only questions that change the problem, constraints, or success criteria. Distinguish decisions from assumptions and open questions. Use a native `ask` form for bounded decisions when interactive forms are exposed, otherwise chat. Cancellation or timeout is not consent.
2. Create a run and write a working hypothesis as `concepts-brief.md` under the protocol's artifact rules. Include `Problem`, `Goals and constraints`, `Alternatives`, `Decisions`, `Open questions`, and `Evidence`. Preserve the user's actual decisions, including specific boundaries; do not turn suggestions into decisions. Present the hypothesis and exact path.
3. Freeze the hypothesis and prepare full-file `zoom-out` and `design` jobs. Use `egm-protocol`'s `REVIEWERS.md` host dispatch policy. If interrupted before dispatch, pause until the human explicitly resumes and the prepared revision is rechecked. Otherwise write the shared report, present material objections, and ask the human how to settle them.
4. Update the brief only to reflect the user's choices, retaining unresolved objections as open questions. On explicit re-review request, snapshot the changed hypothesis and use the same host dispatch policy. Ask the human to confirm the resulting brief; no response, timeout, or cancellation leaves this phase open.
5. Give the exact brief and report paths. On confirmation, offer the human the named next action: start `egm-draft` with the exact brief path, or stop with the brief. Give a command only if verified for the current host; in OMP, offer `/skill:egm-draft <brief-path>` when verified. A phase transition is the human's action, not an implicit skill call.
