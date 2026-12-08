---
name: egm-protocol
description: Use only when an active Elephant-Goldfish workflow asks for shared artifacts, reviewer briefs, or finding resolution.
---

# Elephant-Goldfish protocol

> Modified for leankit from the Apache-2.0 Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

This is a shared reference, not a phase to run independently. The Elephant is the context-rich parent and sole artifact author. Goldfish are fresh, read-only reviewers. The human decides whether to dispatch, edit, continue, export, or implement; a report is never authorization for the next action.

- For intake, run destinations, snapshots, gates, report format and implementation handoff, read [ARTIFACTS.md](./ARTIFACTS.md).
- Before dispatching any Goldfish, read [REVIEWERS.md](./REVIEWERS.md). Apply its isolation, evidence, retry and reporting rules to every requested lens.
- Before classifying or applying findings, read [RESOLUTION.md](./RESOLUTION.md). Its stale-snapshot and consent rules also apply when an active loop performs resolution inline.
- For an explicit deep review or its targeted revision check, read [DEEP-REVIEW.md](./DEEP-REVIEW.md) from this installed skill. If unavailable, name the missing companion and stop the deep step; do not switch modes.

Follow the active entry's phase and scope. Another user-invoked phase is a command for the human to run, not a skill dependency or automatic transition. Give the exact artifact path in each handoff.
