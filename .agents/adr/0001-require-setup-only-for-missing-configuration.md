# Require setup only for workflows with missing configuration

leankit skills use project-specific tracker and triage configuration where a workflow needs it. A workflow that cannot proceed without that configuration names the missing or conflicting file, stops before tracker access, and offers the human-started `setup-leankit` skill. Workflows that do not need the configuration can proceed without setup.

This keeps configuration-dependent operations from targeting the wrong tracker without making setup a prerequisite for unrelated work. Existing project configuration remains valid across the skill rename.
