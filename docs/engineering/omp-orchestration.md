# OMP orchestration

The OMP 19.4.4 source exposes `orchestrate` as a standalone lowercase word in the human's execution turn. This is a source-inspected claim, not a runtime test. The keyword must be enabled and the host must provide the `task` capability. A quoted guide or skill body is not a human invocation.

Use native orchestration only for explicitly requested independent work, with main owning integration and checks. If it is unavailable, use the current host's supported coordination only when explicitly requested and useful; otherwise work directly.

A workflow defines what to do. A host identity or capability defines who may perform an assigned slice. Human permission governs what may change or leave the workspace. Main accepts results based on observed checks, not a worker's claim.

The keyword is neither a spec selector nor authority to execute, publish, commit, or bypass approvals.
