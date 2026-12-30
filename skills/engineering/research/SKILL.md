---
name: research
description: Investigate a topic, docs or API facts from primary sources and record the findings.
---

If you are already assigned research as a child, perform the job below directly. Otherwise, if a fresh write-capable child can start and native policy permits one-off delegation, delegate exactly one job to it, preferring background execution when offered. If no such child can start or native policy prohibits one-off delegation, perform the job directly; do not pad a batch.

For a child, disable inherited conversation when supported and include the question, any supplied output path, the job below, and this guard: "Perform the research and write the note directly. Do not invoke research or spawn another agent."

OMP: use live `task`, default write-capable agent, one `tasks[]` item with `solutionSpace` or supported flat/one-element `steps` call. Consume inline/automatic results, use `wait` only if blocked and offered, else end turn. Never poll; `agent://<id>` only recovers artifacts/truncation. Otherwise use host delivery.

The direct job:

1. Investigate the question against **primary sources** (official docs, source code, specs, first-party APIs), not a secondary write-up of them. Follow every claim back to the source that owns it.
2. Draft one Markdown note, citing each claim's source. Use the caller's exact path if given; otherwise use the repo's notes convention or a sensible destination.
3. The writer must create the file exclusively without following or replacing an existing entry; stop if exclusive creation is unavailable. For generated names retry only collisions (`note.md`, `note-2.md`, `note-3.md`, …). If an exact path is occupied (including live or dangling symlinks), ask for a new path. Require a successful full write and byte-identical readback against the intended content. On short/failed write or failed/mismatched readback, preserve and report any partial path; no retry or success.

Report success only on verified write and readback, including the child's explicit confirmation and path. If a started child fails, times out or returns incomplete proof, report the error and any partial path; do not launch another run.
