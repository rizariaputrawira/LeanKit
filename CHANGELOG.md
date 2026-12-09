# leankit

## 1.1.0

### Minor Changes

- [7fabe4de4eb1](https://github.com/rizariaputrawira/leankit/commit/7fabe4de4eb158d201c2f0bfdc2ce3a7e5f44753) (LeanKit history repair): - Start `egm` to carry one plan through independent design review, approval, implementation and verification. After scoped checks pass, independent Standards and Spec review checks the implemented change, not the design again.
  - Opt in to deep Goldfish review for two independently approved batches on one frozen revision. After a revision, recheck selected prior findings without sharing the rest of the previous report. A targeted recheck does not replace full proposal coverage or grant execution approval.
  - The developer helper `scripts/link-skills.sh` does not overwrite existing skill entries. If it reports a conflict, move the conflicting entry aside deliberately and rerun it.
  - Install or upgrade `leankit@rizariaputrawira` through the OMP-native catalog. For other hosts, install complete skill directories directly or use `skills.sh`.

## 1.0.0

- First skills-kit release: portable skills for OMP and Claude Code, with GitHub Issues as the default tracker and Elephant-Goldfish review workflows.
