---
name: egm-drift-report
description: Compare Markdown contracts with working-tree code in both directions.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Report contract drift

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Load `egm-protocol` using the active harness. In Oh My Pi, read `skill://egm-protocol`. Otherwise prefer the host's skill loader or exposed installed `SKILL.md` path; if neither is exposed, accept an exact installed `SKILL.md` path supplied by the human. Verify the file's `name` and model-invoked status from metadata and honor known host disables or exclusions. Resolve companions relative to that file and follow its instructions. Never search guessed host directories or silently choose an ambiguous namesake. If missing, inaccessible or ambiguous, name `egm-protocol`, request installation or the intended locator as applicable, and stop before the dependent step. Follow its artifact rules.

1. Accept one explicit Markdown contract or a directory of contracts. Ask if the target is missing or ambiguous; stop on unreadable or empty input. For a directory, enumerate Markdown contracts within it while skipping scratch, prior drift reports and symlink escapes. If no contracts remain, stop without creating a report.
2. For each document, establish its stated scope, claims and source references. Resolve document-relative links from its directory and inspect the corresponding working-tree source with native read/search or LSP where appropriate. Locate relevant source for uncited claims, without treating names alone as evidence. Check both document-to-code discrepancies and code-to-document omissions within that scope, including interfaces, invariants and side effects where applicable. Treat inaccessible or unresolved evidence as `unverified`, not a match. Ordinary inline inspection is appropriate; this maintenance task is not a fresh Goldfish review.
3. Create one `YYYY-MM-DD-drift-report.md` in the shared run destination, using the shared collision and plan-mode rules. Write one section per document with document and source anchors for each discrepancy, the evidence and consequence, and suggestions distinguishing a document change from a code change. For unverified claims cite the document anchor, identify the missing source evidence and explain why verification failed. Say `No drift detected` only for a document whose checks completed and found no discrepancy. Identify incomplete coverage explicitly. Do not modify source or checked-in contracts, publish, commit, or operate a tracker. Give the report's exact path.
