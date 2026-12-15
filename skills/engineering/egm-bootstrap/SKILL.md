---
name: egm-bootstrap
description: Bootstrap source-backed directory contracts.
disable-model-invocation: true
---

> Modified for leankit from the Elephant-Goldfish Model. See [SOURCES.md](./SOURCES.md) and [LICENSE.egm](./LICENSE.egm).

# Bootstrap subtree contracts

Human start only: otherwise recommend `egm-bootstrap` and stop.

Load `egm-protocol` via host loader/installed path (OMP: `skill://egm-protocol`, collision alias from `omp skill list --json`); human-supplied exact installed `SKILL.md` only if neither exposed. Verify leankit origin, name, model-invoked metadata and host exclusions; resolve assets beside it. Missing/inaccessible/ambiguous: name dependency, request installation/locator, stop dependent step. Follow artifact rules.

1. Ask for missing/ambiguous subtree; require readable code scope. Inventory without following symlinks; honor Git ignores when available. Keep code directories/intermediate parents; exclude generated, dependencies and test-only directories. Stop/explain if none. Contract basename defaults to `EGM.md`; optional explicit `.md` basename only, no path components. Leave human `README.md` unless explicitly selected.
2. Read destinations; preview exact files and sections, warn if >15 subdirectories. Get explicit approval before writes, including README. Use native `ask` or chat; cancellation/timeout leaves files unchanged and phase open.
3. Inspect bottom-up inline or with at most five concurrent independent read-only scouts: fresh contexts, disable inherited chat if offered, evidence only, no writes/spawns. If unavailable inspect directly. OMP: use live `task` schema with `context` + `tasks[]` and each `solutionSpace`; flat or one-element `steps` only if offered. Use inline/automatic delivery or blocking `wait`, never poll. Each claim needs exact file + symbol/line; names aren't evidence. Distinguish absent from inaccessible; unreadable subtree is `incomplete`, not guessed.
4. Parent writes approved contracts bottom-up. Code dirs: `Interface`, `Invariants`, `Side Effects`, `Verification` with exact evidence (relevant source-backed commands for Verification), or `None found` if absent. Parents: `Overview` and relative index of actual child contracts, plus code sections if direct code. Preserve human text outside agreed/generated sections; no source/config/Git changes.
5. Validate/fix every generated claim, relative link and cited symbol. Report inaccessible evidence, incomplete subtrees and exact created/edited paths. Offer human-started `egm-drift-report` with path; not OMP `/init` or `setup-leankit`.
