# leankit

## 2.0.0

### Major Changes

- [b54534ee9f40](https://github.com/rizariaputrawira/leankit/commit/b54534ee9f4085acc9b9af6b75de47c0a024a15b) (R Rizky Aria Putra Wirakusumah): Replace the nine `/egm*` commands with the intent-driven `egm-protocol` workflow. The old commands have no aliases. Ask for a plan, design draft, review, or other EGM task in chat; name the exact file for an existing draft or `execution.md` checkpoint. Draft review is staged by default. Ask for deep review explicitly and start it from native `/plan` in OMP.

  Live Goldfish review in OMP requires an interactive main session and the matching, permitted adapter. Headless and nested sessions stop without sending review content or falling back to another reviewer. On other hosts, live review requires proven isolation and explicit consent to each batch.

## 1.1.3

### Patch Changes

- [3d338b3b5f2e](https://github.com/rizariaputrawira/leankit/commit/3d338b3b5f2e997279b080a1ac4e58a8b04d4767) (R Rizky Aria Putra Wirakusumah): Fix Goldfish batch sizing and use token-aware context checks. Add an OMP marketplace smoke check to CI, clarify Goldfish confirmation behavior, and document direct Playwright UI checks in OMP.

## 1.1.2

### Patch Changes

- [5d2894ed8927](https://github.com/rizariaputrawira/leankit/commit/5d2894ed8927cf0bd3ab190ee10f8bcd6a016be5) (rizariaputrawira): Improve EGM review scoping and enforce Goldfish lens input isolation.

## 1.1.1

### Patch Changes

- [17a071d78447](https://github.com/rizariaputrawira/leankit/commit/17a071d78447e3a34dbde5dd484bed9a0b5881a2) (rizariaputrawira): Start requested Goldfish reviews in interactive OMP without a second confirmation or its 60-second timeout. Native Plan Review approval and per-batch confirmation on other hosts are unchanged.

## 1.1.0

### Minor Changes

- [7fabe4de4eb1](https://github.com/rizariaputrawira/leankit/commit/7fabe4de4eb158d201c2f0bfdc2ce3a7e5f44753) (LeanKit history repair): - Start `egm` to carry one plan through independent design review, approval, implementation and verification. After scoped checks pass, independent Standards and Spec review checks the implemented change, not the design again.
  - Opt in to deep Goldfish review for two independently approved batches on one frozen revision. After a revision, recheck selected prior findings without sharing the rest of the previous report. A targeted recheck does not replace full proposal coverage or grant execution approval.
  - The developer helper `scripts/link-skills.sh` does not overwrite existing skill entries. If it reports a conflict, move the conflicting entry aside deliberately and rerun it.
  - Install or upgrade `leankit@rizariaputrawira` through the OMP-native catalog. For other hosts, install complete skill directories directly or use `skills.sh`.

## 1.0.0

- First skills-kit release: portable skills for OMP and Claude Code, with GitHub Issues as the default tracker and Elephant-Goldfish review workflows.
