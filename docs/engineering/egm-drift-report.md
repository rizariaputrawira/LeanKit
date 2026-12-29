> **Archived.** Removed without an alias in the unreleased workflow cutover. Ask for a contract drift report through [engineering planning and review](./egm-protocol.md#what-to-ask-for). The commands and rules below are historical.

## What it does

`egm-drift-report` compares Markdown contracts with working-tree code and writes a dated report. It checks in both directions, including code that the contract omits, without changing the contract or source.

## When to reach for it

Run `/egm-drift-report <file-or-directory>` yourself when an existing design or subtree contract may no longer describe the code. To create source-backed subtree contracts first, use [egm-bootstrap](./egm-bootstrap.md). The [top-level README](../../README.md) covers installation and Oh My Pi command syntax. Install `egm-protocol` alongside this skill when selecting skills individually.

## Drift and uncertainty

The report anchors each discrepancy in both the document and source and distinguishes changing the documentation from changing the code. Missing or inaccessible evidence is marked `unverified`, not treated as proof of a match.

## Common questions

**Will it update the documents for me?**

No. It reports discrepancies for your decision and leaves checked-in documents and source untouched.

**Can an empty directory be reported as clean?**

No. The skill stops without a report when it finds no contracts to check.

## It's working if

- Every reported mismatch points to the contract and the relevant source.
- Inaccessible evidence is called out instead of producing a clean verdict.
- The dated report path is shown, and neither source nor checked-in contracts change.

## Where it fits

This is periodic maintenance for an existing contract. [egm-bootstrap](./egm-bootstrap.md) creates subtree contracts; [egm-review](./egm-review.md) challenges a proposed design before coding. [ask-leankit](./ask-leankit.md) maps the wider set.
