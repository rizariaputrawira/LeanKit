---
name: grill-me
description: Sharpen a design through a focused interview.
disable-model-invocation: true
---

Only run on explicit human selection or request by name; otherwise recommend the skill and stop.

Load LeanKit `grilling` via the host loader (OMP `skill://grilling`, or `skill://<alias>` using the actual LeanKit-origin alias from `omp skill list --json` on collision). Without a loader use the exposed installed path, else the human's exact installed `SKILL.md`.
Verify LeanKit origin, `name: grilling` and model-invoked metadata; honor host exclusions. Follow it using installed-relative companions. If missing, inaccessible or ambiguous, name `grilling`, request installation or the intended locator, and stop the dependent step; don't guess paths.
