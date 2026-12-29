> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Report contract drift



1. Accept one explicit Markdown contract or a directory of contracts. Ask if the target is missing or ambiguous; stop on unreadable or empty input. For a directory, enumerate Markdown contracts within it while skipping scratch, prior drift reports and symlink escapes. If no contracts remain, stop without creating a report.
2. For each document, establish its stated scope, claims and source references. Resolve document-relative links from its directory and inspect the corresponding working-tree source with native read/search or LSP where appropriate. Locate relevant source for uncited claims, without treating names alone as evidence. Check both document-to-code discrepancies and code-to-document omissions within that scope, including interfaces, invariants and side effects where applicable. Treat inaccessible or unresolved evidence as `unverified`, not a match. Ordinary inline inspection is appropriate; this maintenance task is not a fresh Goldfish review.
3. Create one `YYYY-MM-DD-drift-report.md` in the shared run destination, using the shared collision and plan-mode rules. Write one section per document with document and source anchors for each discrepancy, the evidence and consequence, and suggestions distinguishing a document change from a code change. For unverified claims cite the document anchor, identify the missing source evidence and explain why verification failed. Say `No drift detected` only for a document whose checks completed and found no discrepancy. Identify incomplete coverage explicitly. Do not modify source or checked-in contracts, publish, commit, or operate a tracker. Give the report's exact path.
