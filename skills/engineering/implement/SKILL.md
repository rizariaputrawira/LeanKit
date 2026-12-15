---
name: implement
description: Deliver and verify one approved task.
disable-model-invocation: true
---

Run only on explicit human start by name; otherwise recommend and stop. Implement the approved design path, plan, spec, conversation plan or supplied ticket within agreed scope.

**Ticket only:** Read project tracker config pointer or `<project>/docs/agents/issue-tracker.md`; never infer from remote. Missing, unreadable or conflicting: name the problem and stop before tracker access. Offer human-started `setup-leankit` with verified host command (`/skill:setup-leankit` in OMP). Ask if ticket reference is ambiguous; otherwise fetch configured ticket/spec and state its title before starting. An explicit local plan/design needs no tracker.

Resolve blockers before snapshots or edits. GitHub: configured open-blocker query and declared blocker states. GitLab: native `blocked_by` or documented body fallback. Local Markdown: file links/ticket numbers and configured resolution state. Follow configured native links or documented `Blocked by` fallback. Any open, missing, inaccessible or unknown blocker: name it and stop before edits. Labels alone never establish eligibility. This guard doesn't apply to non-ticket local plans/designs.

**Dependencies:** Use host loader (`skill://<name>` in OMP; actual collision aliases from `omp skill list --json`) or exposed installed entry, otherwise require the human's exact installed `SKILL.md` path. Verify LeanKit origin, metadata name/model invocation and host exclusions; resolve assets relative to entry. Never guess or pick ambiguous namesakes; name unavailable/unclear dependency, request installation/locator, and stop only the dependent step.

Approved plans/execution requests grant consent, not write permission in restricted plan/review mode. In active OMP plan mode only, load `egm-protocol` and follow the native Plan Review bridge in its installed `ARTIFACTS.md`; require `propose <slug>` to return successfully with approval before production edits. Other restricted hosts: use verified native transition and wait for write permission. If none, return the exact accessible plan/task artifact pointer and request the host's permitted execution route; stop before production edits. In writable mode keep approved scope and uncommitted default.

Before editing record starting commit and each target's contents and Git status (staged/unstaged/untracked; record absence). Snapshot new targets before touching them. Preserve user changes and index; report inseparable overlap, never attribute or stage it.

Load `tdd` where possible at pre-agreed seams. Run checks scoped to task changes and affected callers. For web UI run relevant available browser tests and exercise changed flow in a running browser. OMP: run available `playwright-cli` via `bash` without MCP; name session, verify expected UI state, capture screenshots when appearance matters, close session. If unavailable use another browser route; if none works report unverified flow.

Load `code-review` with starting commit, supplied design/spec or resolved ticket/spec, target list and before/after evidence so both axes see only this task. Report inseparable overlap or incomplete review.

Default uncommitted, including OMP Plan Review execution. In OMP suggest native `/commit` for selective commit; elsewhere commit only if expressly requested and only verified task changes. Never stage unrelated or inseparable edits; report them.
