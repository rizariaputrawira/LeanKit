---
name: egm-resolve
description: Resolve a Goldfish review report with explicit approval for document edits.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Resolve Goldfish findings

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Read its resolution and artifact references before proceeding.

1. Accept `<report-locator> [round N]`. Ask for a missing or ambiguous locator; stop on unreadable or incomplete integrity metadata. Select an exact revision by `RESOLUTION.md` before proposing anything. Multi-round reports require a round number; change-acceptance reports are review only.
2. Use `RESOLUTION.md` to verify, classify, and present exact changes and escalations. Obtain explicit approval for each selected replacement, verify again at application, and append each decision directly to that report revision. Do not edit application files, publish, or commit.
3. Give the exact target and report locators and what was applied or remains open. After a successful edit, offer a fresh human-started `egm-review` of the target using the shared handoff rule.
