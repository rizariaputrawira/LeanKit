---
name: ask-leankit
description: Find the shortest LeanKit workflow.
disable-model-invocation: true
---

# Ask LeanKit

Run only when the human selects or explicitly requests `ask-leankit`; otherwise recommend it and stop. Give the shortest applicable recommendation, never start it.

## Choose the shortest route

| Situation | Next action |
| --- | --- |
| Resolved, authorized small work | Recommend doing it directly; no workflow or tracker needed. |
| Integrated planning, build or resume | “Plan this migration” with the goal or exact plan/design/ticket; “Resume `<execution.md>` within the approved scope” for a checkpoint. “Deliver `<spec>` serially” only for explicit whole-spec execution. |
| Explicit concurrent whole-spec delivery | `implement-spec` only with fresh writable children, separate Git worktrees and delegated checks. Main-only checks rule it out. If unavailable, name the gap and recommend “Deliver `<spec>` serially” or `implement` per eligible ticket. |
| Unclear design that fits one session | `grill-with-docs` in a workspace (glossary and ADRs), `grill-me` for a stateless interview, or `grilling` for the bare interview. |
| Unclear project too big for one session | `wayfinder` maps decisions, not deliverables. Once settled, ask to plan from the exact artifact. |
| Concepts or design draft | “Brainstorm a concepts brief for `<idea>`”; “Turn `<brief>` into a design draft.” |
| Proposal review or resolution | “Review `<draft>`”; staged by default. In OMP `/plan`: “Review `<draft>` deeply”, with exact prior report and finding IDs for targeted recheck. “Review `<draft>` section `<heading>` for up to two rounds” or “Resume `<loop-report>`”; “Help resolve `<report>`, round N.” |
| New bugs in a diff | Native OMP `/review`, or scoped bug-only diff review in chat if the host has none. Not a draft or Standards review. |
| Standards/spec conformance or explicit fixed point | `code-review` with the fixed point and spec when available. Not an extra gate to native `/review`. |
| Small-change checklist | “Make a checklist for `<change>`”; request checklist or paired change review explicitly. |
| Durable tracker output | `to-spec` for an agreed spec; `to-tickets` for a slice graph. `implement` delivers one approved plan, design, spec or eligible ticket. |
| Raw incoming issues or external PRs | `triage`; skip tickets already made agent-ready by `to-tickets`. |
| Hard failure, flake or regression | `diagnosing-bugs` for a tight failing signal and proof. After fixing, `retro` in the same session if reflection helps; `improve-codebase-architecture` if the seam was the obstacle. |
| Codebase upkeep or design shape | `improve-codebase-architecture` surveys opportunities; `codebase-design` designs seams. Ask to plan an accepted opportunity with its pointer. |
| Existing or missing directory contracts | “Preview `EGM.md` contracts under `<subtree>`” or “Report drift between `<contract-or-directory>` and the code.” |
| Overloaded terms, glossary or ADR decision | `domain-modeling`. |
| Primary-source question or runnable design doubt | `research` for a cited note; `prototype` for a throwaway UI or logic experiment with evidence. |
| Test-first, integration tests or PR body | `tdd` for the behavioral test seam; `pr` for drafting the body, not publishing. |
| Unknowns someone else can answer | `to-questionnaire` for a targeted questionnaire. |
| Human-only infrastructure, credentials, dashboard or cutover | `wizard` for an interactive Bash guide. |
| Last explanation didn't land; deliberate learning | `wait-what` for a plain re-pitch; `teach` for multi-session workspace learning. |
| Skills or agent instructions | `writing-for-agents`. |
| New phase or porting context | At the boundary only, consult [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered choice. `handoff` writes the portable file; native OMP `/handoff` compacts in place. Mid-phase continue or split off a contained task. |

For the plain-language engineering routes, verify the installed `egm-protocol` entry and applicable sibling passively, then recommend the exact request and available input pointer. Don't invoke it or preflight unused helpers. A local design or Standards-only review needs no tracker. At a tracker-backed branch read the configured tracker pointer or `<project>/docs/agents/issue-tracker.md` (and configured labels pointer or `docs/agents/triage-labels.md` where required), never infer from a remote. Missing, unreadable or conflicting config stops tracker access; offer human-started `setup-leankit`.

## Verify and stop

Before asserting a skill's behavior, recommending it or suggesting skipping it, passively read its installed `SKILL.md`. Verify leankit origin, `name`, invocation metadata and host exclusions; resolve any assets relative to that file. In OMP inspect `omp skill list --json` for `name`, `filePath` and `hide`: hidden is not missing, and a bare name may be shadowed. Use only the verified actual alias (`/skill:<alias>` for the human, `skill://<alias>` for model dependencies) or an exact exposed path for passive reads; never guess or substitute. On another host use its exposed locator; when unavailable or ambiguous ask for the human's exact installed `SKILL.md` path. Do not bypass exclusion.

Give verified syntax or describe the action without inventing commands. If a needed entry is confirmed missing, name it and ask the human to install it; if unverified, say so and request its exact locator before asserting behavior. Stop only the branch needing it. An incomplete injected list does not prove absence. Recommend any next phase or native command with the exact accessible artifact pointer and stop, including after a tracker or context decision.
