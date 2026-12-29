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

**Select proof before editing.** For the targets and affected callers, trace the owning workspace and supported invocation from applicable project instructions, manifests or task definitions, toolchain pins or lockfiles, and relevant CI working directories. Read only relevant evidence. Distinguish a root orchestrator with an explicit package selector from a package-local command. Don't pick a package manager from one filename or default to npm. Reuse supplied checks that cover the change and retain every explicitly required check, adding scoped checks for uncovered behavior. State the checkout-relative working directory, exact command with selectors, relevant runtime or service prerequisites (no secret values), and expected observation for each check. Resolve differences from repository evidence; if a required check remains ambiguous, ask one concrete question before edits. Don't install dependencies, start external services or change configuration to discover checks.

Before editing record starting commit and each target's contents and Git status (staged/unstaged/untracked; record absence). Snapshot new targets before touching them. Preserve user changes and index; report inseparable overlap, never attribute or stage it.

Unchanged approved work needs no new design report or prompt. Continue in-scope debugging and test fixes autonomously. For a new material decision or contradiction pause the affected work before departing from scope. Load `egm-protocol` via **Dependencies** and use its installed `ARTIFACTS.md` review gate on the exact new proposal, reusing valid parent coverage. An incomplete mandatory review cannot become approval by handoff. Require explicit approval for changed scope or checks; revalidate checkout, scope and check context before resuming. Headless execution cannot bypass the gate.

Load `tdd` where possible at pre-agreed seams. Run the selected checks on the final changes. Report actual directory, command, result and evidence of the intended selection or observation. A nonzero final result fails; wrong target, zero matching tests, a skipped required case or an unavailable prerequisite leaves that requirement unverified even on exit zero. A silent static check can pass if its invocation establishes the intended scope. Intentional TDD red is not final proof. If no automated check exists, specify and perform a repeatable behavioral or artifact inspection and report expected and actual results. An inspection cannot replace a mandatory automated check.

For web UI run relevant available browser tests and exercise changed flow in a running browser. OMP: run available `playwright-cli` via `bash` without MCP; name session, verify expected UI state, capture screenshots when appearance matters, close session. If unavailable use another browser route; if none works report unverified flow. For missing proof, report the exact blocker and next action; do not claim verified completion or commit unverified changes. Report review status separately.

Load `code-review` with starting commit, supplied design/spec or resolved ticket/spec, target list and before/after evidence so both axes see only this task. Report inseparable overlap or incomplete review.

Default uncommitted, including OMP Plan Review execution. In OMP suggest native `/commit` for selective commit; elsewhere commit only if expressly requested and only verified task changes. Never stage unrelated or inseparable edits; report them.
