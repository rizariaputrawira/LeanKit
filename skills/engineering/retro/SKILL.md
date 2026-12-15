---
name: retro
description: Extract lessons from a coding session.
disable-model-invocation: true
---

Run only on a human's explicit selection or request by name; otherwise recommend this skill and stop. Suggest environment improvements for future runs.

## Steps

1. Load and follow `writing-for-agents` through the host loader or exposed installed path. In OMP read `skill://writing-for-agents` using the actual alias on collision and LeanKit origin from `omp skill list --json`. Require verified LeanKit provenance, expected name and model-invoked metadata; honor host exclusions and resolve companions relative to the installed file.
   Without a loader or exposed path, accept the human's exact installed `SKILL.md` path; never guess. If missing, inaccessible or ambiguous, name the dependency, request installation or the intended locator, and stop its dependent step only.
2. Read primary evidence via the host's exact readable transcript locator (OMP: supplied registered/child `history://<id>` or readable local session path), or a user-supplied redacted transcript/excerpt. Use current chat only when no target was specified. Don't switch sessions, compact, upload or assume access. If inaccessible, explain and ask for a readable locator or redacted evidence; don't substitute.
3. Find improvements by trigger:

   | Trigger | Candidate |
   | --- | --- |
   | Slow discovery or hidden dependency | Navigation pointer. |
   | Catchable error or no hook/CI running lint, types or tests | Automated guardrail. Read the repo's `lint`/`check` commands and CI first; unwired or broken existing checks are findings, not reasons to reinvent. |
   | Reviewer missed a violation | Mechanical (syntax, banned API, import shape, file location): use the cheapest deterministic linter rule, hook or CI job over prose. Judgment (cross-file consistency, matches surrounding style): add, remove or clarify a reviewer rule. |
   | Large repo or global `AGENTS.md` | Move standards and mechanical checks out. |
   | Expensive tool call | Streamline token-heavy calls, including CLI/MCP tools. |
   | Unwieldy steering files | Remove instructions that don't change behavior. |
   | Crucial information unavailable | Improve access, e.g. tee dev-server logs or grant read-only service access. |

4. Present candidates in severity order.

## Reference

### Implementation vs Review

Implementation spends context on exploration, code and debugging. Review starts from a diff and generally needs less context or code work; assign standards enforcement to review.

### Files

- `CLAUDE.md`/`AGENTS.md`: always-loaded; keep mainly navigation pointers.
- `CODING_STANDARDS.md`: review only; point into docs if over 1,000 lines.
- Docs: prefer existing reference files and reach via pointers.
- Skills: reference docs with discoverable descriptions or human-started commands; follow `writing-for-agents`.
