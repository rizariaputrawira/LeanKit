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
| One integrated design-to-proof loop | `egm` with goal or exact plan, design, ticket or spec pointer. Say explicitly if delivering the whole spec. For a planning turn in OMP the human starts the skill inside native `/plan`. |
| Explicit concurrent whole-spec delivery | `implement-spec` only with fresh writable children, separate Git worktree access and delegated checks. A main-only checks contract rules it out. If prerequisites aren't established, name what's missing and recommend serial `egm` or `implement` one eligible ticket at a time. |
| Unclear design that fits one session | `grill-with-docs` in a workspace (glossary and ADRs), `grill-me` for a stateless interview, or `grilling` for the bare interview. |
| Unclear project too big for one session | `wayfinder` maps and resolves decision tickets, not deliverables. Bring settled decisions and exact artifact to `egm`. |
| Standalone idea-to-draft chain | `egm-brainstorm` for a confirmed brief, then `egm-draft` for the design. Human starts each phase; integrated `egm` needs neither. |
| Finished design | `egm-review` with exact path; default preset unless requested otherwise. Deep or selected-finding recheck: in OMP enter `/plan` first and start the discovered command with `deep`, draft, and any prior report and IDs. `egm-resolve` applies approved finding resolutions; `egm-review-loop` runs a bounded custom loop. |
| New bugs in a diff | Native OMP `/review`, or scoped bug-only diff review in chat if the host has none. Not a draft or Standards review. |
| Standards/spec conformance or explicit fixed point | `code-review` with the fixed point and spec when available. Not an extra gate to native `/review`. |
| Standalone small change with checklist | `egm-lite` with optional independent review. |
| Durable tracker output | `to-spec` for an agreed spec; `to-tickets` for a slice graph. `implement` delivers one approved plan, design, spec or eligible ticket. |
| Raw incoming issues or external PRs | `triage`; skip tickets already made agent-ready by `to-tickets`. |
| Hard failure, flake or regression | `diagnosing-bugs` for a tight failing signal and proof. After fixing, `retro` in the same session if reflection helps; `improve-codebase-architecture` if the seam was the obstacle. |
| Codebase upkeep or design shape | `improve-codebase-architecture` surveys deepening opportunities; `codebase-design` designs interfaces/seams. Pass an accepted opportunity to `egm`. |
| Existing or missing directory contracts | `egm-drift-report` compares contracts and code; `egm-bootstrap` drafts source-backed contracts. |
| Overloaded terms, glossary or ADR decision | `domain-modeling`. |
| Primary-source question or runnable design doubt | `research` for a cited note; `prototype` for a throwaway UI or logic experiment with evidence. |
| Test-first, integration tests or PR body | `tdd` for the behavioral test seam; `pr` for drafting the body, not publishing. |
| Unknowns someone else can answer | `to-questionnaire` for a targeted questionnaire. |
| Human-only infrastructure, credentials, dashboard or cutover | `wizard` for an interactive Bash guide. |
| Last explanation didn't land; deliberate learning | `wait-what` for a plain re-pitch; `teach` for multi-session workspace learning. |
| Skills or agent instructions | `writing-for-agents`. |
| New phase or porting context | At the boundary only, consult [PHASE-BOUNDARIES.md](PHASE-BOUNDARIES.md) for the ordered choice. `handoff` writes the portable file; native OMP `/handoff` compacts in place. Mid-phase continue or split off a contained task. |

`egm-protocol` is a model dependency for EGM artifacts, review and resolution, not a human decision phase. For integrated `egm`, `grilling`, `domain-modeling`, `research`, `prototype`, `diagnosing-bugs`, `tdd`, `code-review` and `pr` apply only at the operative branches named by the installed entry. Do not preflight unused helpers. A local design or Standards-only review needs no tracker. At a genuine tracker-backed branch, read the configured tracker pointer or `<project>/docs/agents/issue-tracker.md` (and the configured labels pointer or `<project>/docs/agents/triage-labels.md` where required). Do not infer config from a Git remote. Stop before tracker access on missing, unreadable or conflicting configuration; offer human-started `setup-leankit`.

## Verify and stop

Before asserting a skill's behavior, recommending it or suggesting skipping it, passively read its installed `SKILL.md`. Verify leankit origin, `name`, invocation metadata and host exclusions; resolve any assets relative to that file. In OMP inspect `omp skill list --json` for `name`, `filePath` and `hide`: hidden is not missing, and a bare name may be shadowed. Use only the verified actual alias (`/skill:<alias>` for the human, `skill://<alias>` for model dependencies) or an exact exposed path for passive reads; never guess or substitute. On another host use its exposed locator; when unavailable or ambiguous ask for the human's exact installed `SKILL.md` path. Do not bypass exclusion.

Give verified syntax or describe the action without inventing commands. If a needed entry is confirmed missing, name it and ask the human to install it; if unverified, say so and request its exact locator before asserting behavior. Stop only the branch needing it. An incomplete injected list does not prove absence. Recommend any next phase or native command with the exact accessible artifact pointer and stop, including after a tracker or context decision.
