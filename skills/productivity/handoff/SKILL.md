---
name: handoff
description: Compact the current conversation into a handoff document for another agent to pick up.
argument-hint: "What will the next session be used for?"
disable-model-invocation: true
---

Run this workflow only when the human explicitly starts this named skill. If it was loaded implicitly or by another workflow, recommend it to the human and stop before executing any step.

Write a handoff document summarising the current conversation so a fresh agent can continue the work. Honor an explicitly supplied writable destination that the receiving session can access. Otherwise use the OS temporary directory (`$TMPDIR`, else `/tmp`; `%TEMP%` on Windows) only if it is writable and suitable for the receiving session. If the handoff crosses environments and access to temp is uncertain, ask the human for a writable, recipient-accessible destination before writing. Never overwrite an existing file without the human's approval. If no write is possible, offer the redacted Markdown in chat as an unsaved draft. Report the exact saved path, or explicitly say that no file was written.

In Oh My Pi, `/skill:handoff` is this portable file; native `/handoff <focus>` is a structured compact within the same session. When the conversation stays in OMP, recommend native `/compact <focus>` or `/handoff <focus>` instead. Recommend `/new` for an independent session, and this skill when a file must travel. Do not reset sessions programmatically.

Start the document with the date and time you wrote it, and tell the next agent that every claim was true then but may have moved on: check any state (branches, PRs, issues) before acting on it.

Include a **Suggested skills** section. Suggest user-invoked skills to the human to start in the receiving harness, not to its agent; give command syntax only if verified for that harness. Identify other relevant skills for the receiving agent.

Do not duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by recipient-accessible path or URL instead. Replace private or host-local locators the recipient needs with accessible file or URL pointers when available; otherwise list what the human must copy or supply.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.
