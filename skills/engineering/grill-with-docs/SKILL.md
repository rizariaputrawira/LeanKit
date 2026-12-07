---
name: grill-with-docs
description: A relentless interview to sharpen a plan or design, which also creates docs (ADR's and glossary) as we go.
disable-model-invocation: true
---

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Load the named skill using the active harness. In Oh My Pi, read `skill://<name>`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name the dependency, request installation or the intended locator as applicable, and stop before the dependent step.

Load `grilling`, then `domain-modeling`.
