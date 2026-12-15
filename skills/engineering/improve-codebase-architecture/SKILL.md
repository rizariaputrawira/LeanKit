---
name: improve-codebase-architecture
description: Surface and explore architecture improvements.
disable-model-invocation: true
---

# Improve Codebase Architecture

Run only on explicit human start by name; otherwise recommend and stop. Surface **deepening opportunities** for testability and AI navigation.

Load `codebase-design` for module, interface, depth, seam, adapter, leverage, locality and its deletion/interface/adapter principles. Use its terms (not component, service, API or boundary) and name domain concepts from `GLOSSARY.md` (Order intake module, not FooBarHandler or Order service). Respect ADRs in `docs/adr/`.

**Dependencies:** Use host loader (`skill://<name>` in OMP; find actual collision alias via `omp skill list --json`) or exposed installed entry, otherwise require human's exact installed `SKILL.md` path. Verify LeanKit origin, metadata name/model invocation and exclusions; resolve assets relative to entry. Never guess or pick an ambiguous namesake; name missing, inaccessible or unclear dependency, request installation/locator and stop only the dependent step.

## Process

### 1. Explore

Scope first (YAGNI): use user's direction or find repeatedly changed hotspots via `git log --oneline`; widen if scattered. Read glossary and relevant ADRs first. Prefer working native LSP for semantic calls/references; fall back to source/history.

Prefer fresh read-only child with inherited chat off where supported; else survey here. In OMP use live `task`, with `context`, `tasks[]` and `solutionSpace`; flat or one-element `steps` only as offered. Omit agent/model overrides unless needed for capability. Use inline/automatic delivery or `wait` when blocked and offered; otherwise end the turn for delivery. Never poll; other hosts use supported delivery.

Explore organically: look for hopping across modules to understand one concept, interfaces nearly as complex as implementations, testable pure functions whose callers hide bugs, coupling that leaks across seams, and behavior hard to test through its interface. Use deletion test: if deleting a module concentrates complexity rather than just moving it, consider deepening.

### 2. Present candidates as an HTML report

Use [HTML-REPORT.md](HTML-REPORT.md). Write `<tmpdir>/architecture-review-<timestamp>.html` in permitted OS temp (`$TMPDIR`, fallback `/tmp` or `%TEMP%` on Windows). If unwritable or inaccessible to human and no viewer can show it, use an approved writable path; if none, request one and stop before claiming success. Show in exposed viewer when available; always give absolute path without requiring an external launch.

Render static self-contained HTML, embedded CSS and static HTML/inline SVG diagrams; no network, JavaScript dependencies or new renderer. Candidate cards list files/modules, friction, plain-English solution, locality/leverage/test benefits, custom side-by-side before/after, and strength badge (`Strong`, `Worth exploring`, `Speculative`). Only surface ADR conflicts worth reopening due to real friction; mark the ADR and why. End with top recommendation and rationale. Don't propose interfaces yet; ask which candidate to explore after writing.

### 3. Grilling loop

After selection, load `grilling` then `domain-modeling`. Walk constraints, dependencies, module shape, what's behind the seam and tests that survive.

| Decision | Inline action |
| --- | --- |
| Missing or fuzzy domain term | Add/sharpen in `GLOSSARY.md`; create lazily. |
| User rejects for load-bearing, non-obvious reason | Offer ADR to prevent future re-suggestions; skip ephemeral reasons. |
| Explore alternative interfaces | Use installed-relative `codebase-design` `DESIGN-IT-TWICE.md`: fresh parallel/serial designs, or explicitly agreed same-session fallback. |
