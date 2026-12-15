---
name: egm-brainstorm
description: Turn brainstorm decisions into a concepts brief.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Brainstorm

Human start only: otherwise recommend `egm-brainstorm` and stop. Elephant explores, fresh Goldfish challenge the hypothesis, human decides. No application edits, commits or publishing.

## Dependencies

Load `egm-protocol` for artifacts, review and consent; load `grilling` when clarifying undecided requirements. Use host loader/installed path (OMP: `skill://egm-protocol`, `skill://grilling`, collision aliases from `omp skill list --json`); human-supplied exact installed `SKILL.md` only if neither exposed. Verify leankit origin, name, model-invoked metadata and host exclusions; assets relative to installed file. Missing/inaccessible/ambiguous: name dependency, request installation/locator, stop dependent step.

## Process

1. Ask for missing/ambiguous idea. Inspect repository evidence; grill on decisions that change problem, constraints or success criteria. Separate decisions, assumptions and open questions. Use native `ask` or chat; cancellation/timeout is not consent.
2. Create run and `concepts-brief.md`: `Problem`, `Goals and constraints`, `Alternatives`, `Decisions`, `Open questions`, `Evidence`. Preserve actual decisions/boundaries, not suggestions. Present hypothesis and exact path.
3. Freeze and prepare full-file `zoom-out` + `design` per `REVIEWERS.md`. Pre-dispatch interruption pauses until explicit resume and revision check. Otherwise write protocol report, present material objections, ask how to settle them.
4. Update only per human choices; unresolved objections stay open. On explicit re-review freeze changed brief and reuse dispatch policy. Request confirmation; no response/timeout/cancel keeps phase open.
5. Give exact brief/report paths. After confirmation, offer stop or human-started `egm-draft` with exact brief (verified OMP: `/skill:egm-draft <brief-path>`). No implicit transition.
