---
name: research
description: Investigate a question against high-trust primary sources and capture the findings as a Markdown file in the repo. Use when the user wants a topic researched, docs or API facts gathered, or reading legwork delegated.
---

If you are already assigned research as a child, perform the job below directly. Otherwise, if a fresh write-capable child can start and native policy permits one-off delegation, delegate exactly one job to it, preferring background execution when offered. If no such child can start or native policy prohibits one-off delegation, perform the job directly; do not pad a batch.

For a child, disable inherited conversation when supported and include the question, any supplied output path, the job below, and this guard: "Perform the research and write the note directly. Do not invoke research or spawn another agent."

In OMP use the live `task` schema and the configured default agent, not a read-only scout. Use one item in `tasks[]` with `solutionSpace` when batching is offered; otherwise use a flat task or a one-element `steps` array when that schema is offered. Consume an inline result or automatic background delivery. Use `wait` only when blocked and available; otherwise end the turn for delivery. Never poll. Use `agent://<id>` only for artifact or truncated-output recovery. Elsewhere use the host's supported result mechanism.

The direct job:

1. Investigate the question against **primary sources** (official docs, source code, specs, first-party APIs), not a secondary write-up of them. Follow every claim back to the source that owns it.
2. Write the findings to a single Markdown file, citing each claim's source.
3. Use the caller's output path if provided. Otherwise save it where the repo already keeps such notes; match the existing convention, and if there is none, put it somewhere sensible.

Report the path only after checking that the file exists. If a started child fails, report the error and any partial path; do not launch another run or count its file as complete.
